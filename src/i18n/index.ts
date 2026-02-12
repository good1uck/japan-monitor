/**
 * i18n – runtime language switcher for Japan Monitor
 *
 * Usage:
 *   import { t, currentLang, setLang, LANGUAGES } from '@/i18n';
 *   const label = t('siteName');            // "Japan Monitor" (en)
 *   setLang('ja');                           // switches + persists
 *   const label2 = t('siteName');           // "ジャパンモニター"
 */

import { en, type LocaleKeys } from './locales/en';
import { ja } from './locales/ja';
import { zh } from './locales/zh';
import { ko } from './locales/ko';

// ── Supported languages ────────────────────────────────────────────
export type LangCode = 'en' | 'ja' | 'zh' | 'ko';

export interface LanguageInfo {
  code: LangCode;
  label: string;       // Native name shown in selector
  labelEn: string;     // English name (for tooltips, etc.)
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'en', label: 'English', labelEn: 'English' },
  { code: 'ja', label: '日本語', labelEn: 'Japanese' },
  { code: 'zh', label: '中文', labelEn: 'Chinese' },
  { code: 'ko', label: '한국어', labelEn: 'Korean' },
];

// ── Locale map ─────────────────────────────────────────────────────
const LOCALES: Record<LangCode, Record<LocaleKeys, string>> = {
  en,
  ja,
  zh,
  ko,
};

// ── Storage key ────────────────────────────────────────────────────
const STORAGE_KEY = 'japanmonitor-lang';

// ── State ──────────────────────────────────────────────────────────
let _currentLang: LangCode = detectLanguage();

// ── Listeners for reactive updates ─────────────────────────────────
type LangChangeListener = (lang: LangCode) => void;
const _listeners: Set<LangChangeListener> = new Set();

export function onLangChange(fn: LangChangeListener): () => void {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}

// ── Detect initial language ────────────────────────────────────────
function detectLanguage(): LangCode {
  // 1) localStorage override
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && isValidLang(stored)) return stored;
  } catch { /* SSR / privacy */ }

  // 2) URL param ?lang=ja
  try {
    const url = new URL(window.location.href);
    const param = url.searchParams.get('lang');
    if (param && isValidLang(param)) return param;
  } catch { /* noop */ }

  // 3) Browser language
  try {
    const nav = navigator.language?.slice(0, 2).toLowerCase();
    if (nav && isValidLang(nav)) return nav;
  } catch { /* noop */ }

  // 4) Default
  return 'en';
}

function isValidLang(code: string): code is LangCode {
  return code === 'en' || code === 'ja' || code === 'zh' || code === 'ko';
}

// ── Public API ─────────────────────────────────────────────────────

/** Current language code */
export function currentLang(): LangCode {
  return _currentLang;
}

/** Switch language at runtime. Persists to localStorage and notifies listeners. */
export function setLang(lang: LangCode): void {
  if (!isValidLang(lang) || lang === _currentLang) return;
  _currentLang = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* noop */ }
  document.documentElement.lang = lang;
  _listeners.forEach(fn => { try { fn(lang); } catch (e) { console.error('[i18n] listener error', e); } });
}

/**
 * Translate a key. Optionally interpolate `{n}` with a number.
 *
 *   t('minutesAgo', 5)  →  "5m ago"  (en) / "5分前" (ja)
 */
export function t(key: LocaleKeys, n?: number): string {
  const locale = LOCALES[_currentLang] ?? LOCALES.en;
  let text = locale[key] ?? LOCALES.en[key] ?? key;
  if (n !== undefined) {
    text = text.replace('{n}', String(n));
  }
  return text;
}

// Re-export type for consumers
export type { LocaleKeys };
