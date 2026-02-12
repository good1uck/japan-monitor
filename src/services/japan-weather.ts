/**
 * Japan Weather Service
 *
 * Two data sources:
 * 1. JMA (Japan Meteorological Agency) — weather warnings/advisories via XML Atom feed
 * 2. Open-Meteo — free hourly forecasts for major Japanese cities
 *
 * Replaces the US-only NWS weather integration.
 */
import type { JapanWeatherAlert, JapanCityForecast } from '@/types';
import { createCircuitBreaker } from '@/utils';

// ── Major Japanese cities for weather forecasts ──
export const JAPAN_CITIES: { city: string; cityJa: string; lat: number; lon: number }[] = [
  { city: 'Tokyo',   cityJa: '東京',  lat: 35.6762, lon: 139.6503 },
  { city: 'Osaka',   cityJa: '大阪',  lat: 34.6937, lon: 135.5023 },
  { city: 'Sapporo', cityJa: '札幌',  lat: 43.0618, lon: 141.3545 },
  { city: 'Fukuoka', cityJa: '福岡',  lat: 33.5904, lon: 130.4017 },
  { city: 'Naha',    cityJa: '那覇',  lat: 26.3344, lon: 127.7681 },
  { city: 'Sendai',  cityJa: '仙台',  lat: 38.2682, lon: 140.8694 },
  { city: 'Nagoya',  cityJa: '名古屋', lat: 35.1815, lon: 136.9066 },
  { city: 'Hiroshima', cityJa: '広島', lat: 34.3853, lon: 132.4553 },
];

// ── WMO Weather Code to description ──
const WMO_CODES: Record<number, { icon: string; label: string }> = {
  0: { icon: '☀️', label: 'Clear' },
  1: { icon: '🌤️', label: 'Mainly clear' },
  2: { icon: '⛅', label: 'Partly cloudy' },
  3: { icon: '☁️', label: 'Overcast' },
  45: { icon: '🌫️', label: 'Fog' },
  48: { icon: '🌫️', label: 'Rime fog' },
  51: { icon: '🌦️', label: 'Light drizzle' },
  53: { icon: '🌧️', label: 'Drizzle' },
  55: { icon: '🌧️', label: 'Heavy drizzle' },
  61: { icon: '🌧️', label: 'Light rain' },
  63: { icon: '🌧️', label: 'Rain' },
  65: { icon: '🌧️', label: 'Heavy rain' },
  66: { icon: '🌨️', label: 'Freezing rain' },
  67: { icon: '🌨️', label: 'Heavy freezing rain' },
  71: { icon: '🌨️', label: 'Light snow' },
  73: { icon: '❄️', label: 'Snow' },
  75: { icon: '❄️', label: 'Heavy snow' },
  77: { icon: '🌨️', label: 'Snow grains' },
  80: { icon: '🌦️', label: 'Light showers' },
  81: { icon: '🌧️', label: 'Showers' },
  82: { icon: '⛈️', label: 'Heavy showers' },
  85: { icon: '🌨️', label: 'Snow showers' },
  86: { icon: '❄️', label: 'Heavy snow showers' },
  95: { icon: '⛈️', label: 'Thunderstorm' },
  96: { icon: '⛈️', label: 'Thunderstorm + hail' },
  99: { icon: '⛈️', label: 'Severe thunderstorm' },
};

export function getWeatherCodeInfo(code: number): { icon: string; label: string } {
  return WMO_CODES[code] || { icon: '🌡️', label: `Code ${code}` };
}

// ── JMA Warning Feed parsing ──

const JMA_FEED_URL = '/api/jma-weather'; // Proxied to avoid CORS

interface JMAAtomEntry {
  title: string;
  id: string;
  author: string;
  updated: string;
  content: string;
}

/**
 * Map JMA warning types to severity levels
 */
function classifyJMAWarning(title: string): { type: JapanWeatherAlert['type']; severity: JapanWeatherAlert['severity'] } {
  if (title.includes('特別警報')) return { type: 'special-warning', severity: 'Extreme' };
  if (title.includes('警報')) return { type: 'warning', severity: 'Severe' };
  if (title.includes('注意報')) return { type: 'advisory', severity: 'Moderate' };
  if (title.includes('津波')) return { type: 'warning', severity: 'Extreme' };
  if (title.includes('地震')) return { type: 'warning', severity: 'Severe' };
  if (title.includes('噴火')) return { type: 'warning', severity: 'Severe' };
  if (title.includes('台風')) return { type: 'warning', severity: 'Severe' };
  return { type: 'advisory', severity: 'Moderate' };
}

/**
 * Attempt to geolocate a JMA region name to approximate coordinates
 * (covers major weather forecast regions)
 */
const JMA_REGION_COORDS: Record<string, [number, number]> = {
  '北海道': [43.06, 141.35],
  '青森': [40.82, 140.74], '岩手': [39.70, 141.15], '宮城': [38.27, 140.87],
  '秋田': [39.72, 140.10], '山形': [38.24, 140.33], '福島': [37.75, 140.47],
  '茨城': [36.34, 140.45], '栃木': [36.57, 139.88], '群馬': [36.39, 139.06],
  '埼玉': [35.86, 139.65], '千葉': [35.61, 140.12], '東京': [35.68, 139.69],
  '神奈川': [35.45, 139.64], '新潟': [37.90, 139.02], '富山': [36.70, 137.21],
  '石川': [36.59, 136.63], '福井': [36.07, 136.22], '山梨': [35.66, 138.57],
  '長野': [36.23, 138.18], '岐阜': [35.39, 136.72], '静岡': [34.98, 138.38],
  '愛知': [35.18, 136.91], '三重': [34.73, 136.51], '滋賀': [35.00, 135.87],
  '京都': [35.01, 135.77], '大阪': [34.69, 135.50], '兵庫': [34.69, 135.18],
  '奈良': [34.69, 135.83], '和歌山': [34.23, 135.17], '鳥取': [35.50, 134.24],
  '島根': [35.47, 133.05], '岡山': [34.66, 133.93], '広島': [34.40, 132.46],
  '山口': [34.19, 131.47], '徳島': [34.07, 134.56], '香川': [34.34, 134.04],
  '愛媛': [33.84, 132.77], '高知': [33.56, 133.53], '福岡': [33.59, 130.40],
  '佐賀': [33.25, 130.30], '長崎': [32.74, 129.87], '熊本': [32.79, 130.74],
  '大分': [33.24, 131.61], '宮崎': [31.91, 131.42], '鹿児島': [31.56, 130.56],
  '沖縄': [26.33, 127.77],
};

function guessCoordinatesFromText(text: string): [number, number] | undefined {
  for (const [region, coords] of Object.entries(JMA_REGION_COORDS)) {
    if (text.includes(region)) return coords;
  }
  return undefined;
}

const warningBreaker = createCircuitBreaker<JapanWeatherAlert[]>({ name: 'JMA Weather' });

export async function fetchJMAWeatherAlerts(): Promise<JapanWeatherAlert[]> {
  return warningBreaker.execute(async () => {
    const response = await fetch(JMA_FEED_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const text = await response.text();
    const entries = parseAtomFeed(text);

    return entries
      .filter(entry => {
        // Only keep weather warnings, not earthquake/tsunami (those come from earthquake service)
        const t = entry.title;
        return t.includes('警報') || t.includes('注意報') || t.includes('台風') || t.includes('気象');
      })
      .slice(0, 50)
      .map((entry, i) => {
        const classification = classifyJMAWarning(entry.title);
        const coords = guessCoordinatesFromText(entry.author + entry.content);

        return {
          id: `jma-wx-${i}-${Date.now()}`,
          type: classification.type,
          event: entry.title,
          severity: classification.severity,
          headline: entry.title,
          area: entry.author || 'Japan',
          issuer: entry.author || '気象庁',
          issued: new Date(entry.updated),
          coordinates: coords,
        };
      });
  }, []);
}

/**
 * Simple Atom XML feed parser (avoids DOMParser for edge runtime compat)
 */
function parseAtomFeed(xml: string): JMAAtomEntry[] {
  const entries: JMAAtomEntry[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;

  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1]!;
    const title = extractTag(block, 'title') ?? '';
    const id = extractTag(block, 'id') ?? '';
    const updated = extractTag(block, 'updated') ?? '';
    const author = extractTag(block, 'name') ?? ''; // nested in <author><name>
    const content = extractTag(block, 'content') ?? '';

    entries.push({ title, id, author, updated, content });
  }

  return entries;
}

function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`);
  const m = regex.exec(xml);
  return m ? m[1]!.trim() : null;
}

// ── Open-Meteo Forecast ──

interface OpenMeteoResponse {
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation: number[];
    weather_code: number[];
    wind_speed_10m?: number[];
    relative_humidity_2m?: number[];
  };
}

const forecastBreaker = createCircuitBreaker<JapanCityForecast[]>({ name: 'Open-Meteo Japan' });

export async function fetchJapanForecasts(): Promise<JapanCityForecast[]> {
  return forecastBreaker.execute(async () => {
    // Build multi-city request (Open-Meteo supports one location per call)
    const forecasts = await Promise.allSettled(
      JAPAN_CITIES.map(async (city): Promise<JapanCityForecast> => {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&hourly=temperature_2m,precipitation,weather_code,wind_speed_10m,relative_humidity_2m&forecast_days=1&timezone=Asia/Tokyo`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data: OpenMeteoResponse = await response.json();

        return {
          city: city.city,
          lat: city.lat,
          lon: city.lon,
          hourly: data.hourly.time.map((t, i) => ({
            time: new Date(t),
            temperature: data.hourly.temperature_2m[i] ?? 0,
            precipitation: data.hourly.precipitation[i] ?? 0,
            weatherCode: data.hourly.weather_code[i] ?? 0,
            windSpeed: data.hourly.wind_speed_10m?.[i],
            humidity: data.hourly.relative_humidity_2m?.[i],
          })),
        };
      })
    );

    return forecasts
      .filter((r): r is PromiseFulfilledResult<JapanCityForecast> => r.status === 'fulfilled')
      .map(r => r.value);
  }, []);
}

export function getJMAWeatherStatus(): string {
  return warningBreaker.getStatus();
}

export function getOpenMeteoStatus(): string {
  return forecastBreaker.getStatus();
}

/**
 * Get severity color for JMA weather alerts
 */
export function getJMAAlertColor(severity: JapanWeatherAlert['severity']): string {
  switch (severity) {
    case 'Extreme': return '#ff0000';
    case 'Severe': return '#ff6600';
    case 'Moderate': return '#ffaa00';
    case 'Minor': return '#ffff00';
    default: return '#888888';
  }
}
