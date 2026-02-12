/**
 * Headline Translation Service
 * Batch-translates Japanese news headlines to the user's chosen language via G4F.
 * Uses in-memory + localStorage cache to avoid re-translating.
 */

import { currentLang, type LangCode } from '@/i18n';

const LS_KEY_PREFIX = 'headline_tr_';
const MAX_LS_ENTRIES = 500;
const MAX_BATCH = 20;

// In-memory cache: lang → Map<originalTitle, translatedTitle>
const memCache = new Map<string, Map<string, string>>();

/** Load cached translations from localStorage */
function loadLsCache(lang: string): Map<string, string> {
  try {
    const raw = localStorage.getItem(`${LS_KEY_PREFIX}${lang}`);
    if (raw) {
      const entries: [string, string][] = JSON.parse(raw);
      return new Map(entries);
    }
  } catch { /* ignore */ }
  return new Map();
}

/** Persist cache to localStorage (trim to MAX_LS_ENTRIES most recent) */
function saveLsCache(lang: string, cache: Map<string, string>): void {
  try {
    const entries = [...cache.entries()];
    const trimmed = entries.length > MAX_LS_ENTRIES
      ? entries.slice(entries.length - MAX_LS_ENTRIES)
      : entries;
    localStorage.setItem(`${LS_KEY_PREFIX}${lang}`, JSON.stringify(trimmed));
  } catch { /* storage full, ignore */ }
}

/** Get or initialize the memory cache for a language */
function getCache(lang: string): Map<string, string> {
  if (!memCache.has(lang)) {
    memCache.set(lang, loadLsCache(lang));
  }
  return memCache.get(lang)!;
}

/** Call the G4F translation endpoint */
async function callTranslateApi(titles: string[], targetLang: string): Promise<string[]> {
  const res = await fetch('/api/g4f-translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titles, targetLang }),
  });
  if (!res.ok) throw new Error(`Translate API ${res.status}`);
  const data = await res.json();
  return data.translations || [];
}

/**
 * Batch-translate an array of titles to the current language.
 * Returns a Map<originalTitle, translatedTitle>.
 * If currentLang() === 'ja', returns empty map (no translation needed).
 * Cached titles are resolved instantly; only uncached ones hit the API.
 */
export async function translateBatch(
  titles: string[],
  lang?: LangCode,
): Promise<Map<string, string>> {
  const targetLang = lang ?? currentLang();
  const result = new Map<string, string>();

  // No translation needed if already Japanese
  if (targetLang === 'ja') return result;

  const cache = getCache(targetLang);
  const uncached: string[] = [];
  const uncachedIndices: number[] = [];

  for (let i = 0; i < titles.length; i++) {
    const title = titles[i]!;
    const cached = cache.get(title);
    if (cached) {
      result.set(title, cached);
    } else {
      uncached.push(title);
      uncachedIndices.push(i);
    }
  }

  // All cached — return immediately
  if (uncached.length === 0) return result;

  // Batch API call for uncached titles
  try {
    // Split into batches of MAX_BATCH
    for (let i = 0; i < uncached.length; i += MAX_BATCH) {
      const batch = uncached.slice(i, i + MAX_BATCH);
      const translations = await callTranslateApi(batch, targetLang);

      for (let j = 0; j < batch.length; j++) {
        const original = batch[j]!;
        const translated = translations[j] || original;
        result.set(original, translated);
        cache.set(original, translated);
      }
    }

    // Persist to localStorage
    saveLsCache(targetLang, cache);
  } catch (err) {
    console.warn('[Translate] Batch translation failed:', err);
    // On error, return originals for uncached titles (they'll just show Japanese)
  }

  return result;
}
