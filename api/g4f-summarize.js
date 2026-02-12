/**
 * G4F (GPT4Free) Summarization Endpoint
 * Uses g4f.space OpenAI-compatible API — free, no API key required
 * Fallback-friendly: returns { fallback: true } on failure so the chain continues
 */

export const config = {
  runtime: 'edge',
};

const G4F_API_URL = 'https://g4f.space/v1/chat/completions';
const MODEL = 'gpt-4o-mini';

// Deduplicate similar headlines (same story from different sources)
function deduplicateHeadlines(headlines) {
  const seen = new Set();
  const unique = [];

  for (const headline of headlines) {
    const normalized = headline.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const words = new Set(normalized.split(' ').filter(w => w.length >= 4));

    let isDuplicate = false;
    for (const seenWords of seen) {
      const intersection = [...words].filter(w => seenWords.has(w));
      const similarity = intersection.length / Math.min(words.size, seenWords.size);
      if (similarity > 0.6) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      seen.add(words);
      unique.push(headline);
    }
  }

  return unique;
}

export default async function handler(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { headlines, mode = 'brief', geoContext = '', variant = 'full', lang = 'en' } = await request.json();

    if (!headlines || !Array.isArray(headlines) || headlines.length === 0) {
      return new Response(JSON.stringify({ error: 'Headlines array required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const uniqueHeadlines = deduplicateHeadlines(headlines.slice(0, 8));
    const headlineText = uniqueHeadlines.map((h, i) => `${i + 1}. ${h}`).join('\n');

    const intelSection = geoContext ? `\n\n${geoContext}` : '';
    const isTechVariant = variant === 'tech';
    const dateContext = `Current date: ${new Date().toISOString().split('T')[0]}.`;
    const langNames = { en: 'English', ja: '日本語 (Japanese)', zh: '中文 (Chinese)', ko: '한국어 (Korean)' };
    const outputLang = langNames[lang] || 'English';
    const langInstruction = `You MUST respond in ${outputLang}.`;

    let systemPrompt, userPrompt;

    if (mode === 'brief') {
      if (isTechVariant) {
        systemPrompt = `${dateContext} ${langInstruction}\nThis is a Japan-focused monitor. Summarize the key tech/startup development in 2-3 sentences.\nFocus on technology, startups, AI, funding, product launches.\nStart directly with the subject. No bullet points.`;
      } else {
        systemPrompt = `${dateContext} ${langInstruction}\nThis is a Japan-focused monitor. Summarize the key development in 2-3 sentences.\nLead with WHAT happened and WHERE. Start directly with the subject.\nNEVER start with "Breaking news" or TV-style openings. No bullet points.`;
      }
      userPrompt = `Summarize the top story:\n${headlineText}${intelSection}`;
    } else if (mode === 'analysis') {
      systemPrompt = `${dateContext} ${langInstruction}\nProvide analysis in 2-3 sentences. Be direct and specific.\nLead with the insight - what's significant and why.`;
      userPrompt = `What's the key pattern or development?\n${headlineText}${intelSection}`;
    } else {
      systemPrompt = `${dateContext} ${langInstruction}\nSynthesize in 2 sentences max. Lead with substance.`;
      userPrompt = `Key takeaway:\n${headlineText}${intelSection}`;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    const response = await fetch(G4F_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 300,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.error('[G4F] API error:', response.status);
      return new Response(JSON.stringify({ error: 'G4F API error', fallback: true }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    let summary = (data.choices?.[0]?.message?.content || '').trim();
    // Strip ad/spam lines that g4f sometimes appends
    summary = summary.replace(/\n*Want best.*$/si, '').replace(/\n*https?:\/\/\S+$/gi, '').trim();

    if (!summary) {
      return new Response(JSON.stringify({ error: 'Empty response', fallback: true }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({
      summary,
      model: MODEL,
      provider: 'g4f',
      cached: false,
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=1800',
      },
    });

  } catch (error) {
    console.error('[G4F] Error:', error.name, error.message);
    return new Response(JSON.stringify({
      error: error.message,
      fallback: true,
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
