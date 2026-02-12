/**
 * G4F Headline Translation Endpoint
 * Translates Japanese news headlines to a target language using G4F (gpt-4o-mini).
 * Expects POST { titles: string[], targetLang: 'en'|'zh'|'ko' }
 * Returns  { translations: string[] }
 */

export const config = {
  runtime: 'edge',
};

const G4F_API_URL = 'https://g4f.space/v1/chat/completions';
const MODEL = 'gpt-4o-mini';

const LANG_NAMES = {
  en: 'English',
  zh: 'Simplified Chinese (中文)',
  ko: 'Korean (한국어)',
  ja: 'Japanese',
};

export default async function handler(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { titles, targetLang = 'en' } = await request.json();

    if (!titles || !Array.isArray(titles) || titles.length === 0) {
      return new Response(JSON.stringify({ error: 'titles array required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const langName = LANG_NAMES[targetLang] || 'English';
    const titlesText = titles.map((t, i) => `${i + 1}. ${t}`).join('\n');

    const systemPrompt = [
      `You are a professional news translator. Translate these Japanese news headlines into ${langName}.`,
      `Return ONLY a JSON array of translated strings, in the same order. No numbering, no extra text.`,
      `Keep the translations concise and natural for news headlines.`,
      `Example output: ["Translated headline 1", "Translated headline 2"]`,
    ].join('\n');

    const g4fRes = await fetch(G4F_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: titlesText },
        ],
        temperature: 0.2,
        max_tokens: 2000,
      }),
    });

    if (!g4fRes.ok) {
      throw new Error(`G4F ${g4fRes.status}`);
    }

    const g4fData = await g4fRes.json();
    let content = (g4fData.choices?.[0]?.message?.content || '').trim();

    // Strip markdown code fences if present
    content = content.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    // Strip ad/spam lines
    content = content.replace(/\n*Want best.*$/si, '').replace(/\n*https?:\/\/\S+$/gi, '').trim();

    let translations;
    try {
      translations = JSON.parse(content);
      if (!Array.isArray(translations)) throw new Error('Not an array');
    } catch {
      // Fallback: try to split by newlines
      translations = content.split('\n')
        .map(line => line.replace(/^\d+\.\s*/, '').replace(/^["']|["']$/g, '').trim())
        .filter(Boolean);
    }

    // Ensure same length as input
    while (translations.length < titles.length) {
      translations.push(titles[translations.length]);
    }

    return new Response(JSON.stringify({ translations: translations.slice(0, titles.length) }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('[G4F Translate] Error:', error);
    return new Response(JSON.stringify({ error: 'Translation failed', fallback: true }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
