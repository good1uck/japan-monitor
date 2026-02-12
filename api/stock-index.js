/**
 * Stock Market Index Endpoint
 * Fetches weekly % change for a country's primary stock index via Yahoo Finance
 * Redis cached (1h TTL)
 */

import { Redis } from '@upstash/redis';

export const config = {
  runtime: 'edge',
};

const CACHE_TTL_SECONDS = 3600; // 1 hour
const CACHE_VERSION = 'stock-v1';

const COUNTRY_INDEX = {
  // Japan & regional focus
  JP: { symbol: '^N225', name: 'Nikkei 225' },
  US: { symbol: '^GSPC', name: 'S&P 500' },
  CN: { symbol: '000001.SS', name: 'SSE Composite' },
  KR: { symbol: '^KS11', name: 'KOSPI' },
  TW: { symbol: '^TWII', name: 'TAIEX' },
  HK: { symbol: '^HSI', name: 'Hang Seng' },
  AU: { symbol: '^AXJO', name: 'ASX 200' },
  SG: { symbol: '^STI', name: 'STI' },
  IN: { symbol: '^BSESN', name: 'BSE Sensex' },
};

let redis = null;
let redisInitFailed = false;
function getRedis() {
  if (redis) return redis;
  if (redisInitFailed) return null;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      redis = new Redis({ url, token });
    } catch (err) {
      console.warn('[StockIndex] Redis init failed:', err.message);
      redisInitFailed = true;
    }
  }
  return redis;
}

export default async function handler(request) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const url = new URL(request.url);
  const code = (url.searchParams.get('code') || '').toUpperCase();

  if (!code) {
    return new Response(JSON.stringify({ error: 'code parameter required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const index = COUNTRY_INDEX[code];
  if (!index) {
    return new Response(JSON.stringify({ error: 'No stock index for country', code, available: false }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const cacheKey = `${CACHE_VERSION}:${code}`;
  const redisClient = getRedis();

  if (redisClient) {
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached && typeof cached === 'object' && cached.indexName) {
        return new Response(JSON.stringify({ ...cached, cached: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } catch (e) {
      console.warn('[StockIndex] Cache read error:', e.message);
    }
  }

  try {
    const encodedSymbol = encodeURIComponent(index.symbol);
    // Use 1mo range to handle markets with different trading weeks (e.g. Sun-Thu Middle East)
    const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodedSymbol}?range=1mo&interval=1d`;

    const res = await fetch(yahooUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      },
    });

    if (!res.ok) {
      console.error('[StockIndex] Yahoo error:', res.status, index.symbol);
      return new Response(JSON.stringify({ error: 'Upstream error', available: false }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = await res.json();
    const result = data?.chart?.result?.[0];
    if (!result) {
      return new Response(JSON.stringify({ error: 'No data', available: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const allCloses = result.indicators?.quote?.[0]?.close?.filter(v => v != null);
    if (!allCloses || allCloses.length < 2) {
      return new Response(JSON.stringify({ error: 'Insufficient data', available: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Take last ~5 trading days worth of data
    const closes = allCloses.slice(-6);
    const latest = closes[closes.length - 1];
    const oldest = closes[0];
    const weekChange = ((latest - oldest) / oldest) * 100;
    const meta = result.meta || {};

    const payload = {
      available: true,
      code,
      symbol: index.symbol,
      indexName: index.name,
      price: latest.toFixed(2),
      weekChangePercent: weekChange.toFixed(2),
      currency: meta.currency || 'USD',
      fetchedAt: new Date().toISOString(),
    };

    if (redisClient) {
      try {
        await redisClient.set(cacheKey, payload, { ex: CACHE_TTL_SECONDS });
      } catch (e) {
        console.warn('[StockIndex] Cache write error:', e.message);
      }
    }

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[StockIndex] Error:', err);
    return new Response(JSON.stringify({ error: 'Internal error', available: false }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
