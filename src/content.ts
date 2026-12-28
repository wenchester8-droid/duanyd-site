import { ASIA_COPY } from './i18n/asia';
import { GLOBAL_COPY } from './i18n/global';
import { LANGUAGES, type Lang, type LangMeta, type SiteCopy } from './i18n/types';

export { LANGUAGES, type Lang, type LangMeta, type SiteCopy };

export const COPY: Record<Lang, SiteCopy> = {
  ...ASIA_COPY,
  ...GLOBAL_COPY,
};

export const LANG_STORAGE_KEY = 'duanyd_lang_v2';

export function getLangMeta(lang: Lang): LangMeta {
  return LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
}

function matchLangTag(raw: string): Lang | null {
  const lc = raw.trim().toLowerCase();
  if (!lc) return null;
  if (lc === 'zh-tw' || lc === 'zh-hk' || lc === 'zh-mo' || lc.includes('hant')) return 'zh-TW';
  if (lc.startsWith('zh')) return 'zh-CN';
  if (lc.startsWith('ja')) return 'ja';
  if (lc.startsWith('ko')) return 'ko';
  if (lc.startsWith('es')) return 'es';
  if (lc.startsWith('fr')) return 'fr';
  if (lc.startsWith('de')) return 'de';
  if (lc.startsWith('pt')) return 'pt';
  if (lc.startsWith('ru') || lc.startsWith('uk') || lc.startsWith('be')) return 'ru';
  if (lc.startsWith('ar')) return 'ar';
  if (lc.startsWith('en')) return 'en';
  return null;
}

export function detectInitialLang(): Lang {
  // 1. Optional URL query override (?lang=ja)
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param) {
      const matched = matchLangTag(param);
      if (matched) return matched;
    }
  } catch {
    // ignore URL errors
  }

  // 2. Manual user selection persisted in localStorage
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
    if (saved && saved in COPY) return saved;
  } catch {
    // ignore storage errors
  }

  // 3. Automatic browser & system locale detection
  const candidates: string[] = [];
  if (typeof navigator !== 'undefined') {
    if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
    if (navigator.language) candidates.push(navigator.language);
  }
  try {
    const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
    if (intlLocale) candidates.push(intlLocale);
  } catch {
    // ignore Intl errors
  }

  for (const raw of candidates) {
    const matched = matchLangTag(raw);
    if (matched) return matched;
  }

  return 'en';
}
