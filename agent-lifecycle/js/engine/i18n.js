export const LANG_KEY = 'agent-lifecycle-course:lang';
const LANGS = ['ko', 'en'];

// First visit opens in Korean; after that the saved choice wins.
// A link with ?lang=en (or ko) wins over both and is saved, so a page shared
// on LinkedIn opens in English. The parameter is then dropped from the address
// so a later choice in the app is not overridden on reload.
export function loadLang(storage, search = globalThis.location?.search) {
  const param = new URLSearchParams(search ?? '').get('lang');
  if (LANGS.includes(param)) {
    saveLang(storage, param);
    try {
      if (globalThis.location && globalThis.history?.replaceState) {
        const url = new URL(globalThis.location.href);
        url.searchParams.delete('lang');
        globalThis.history.replaceState(globalThis.history.state, '', url);
      }
    } catch { /* address just keeps the parameter */ }
    return param;
  }
  try {
    const saved = storage.getItem(LANG_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* fall back to the default */ }
  return 'ko';
}

export function saveLang(storage, lang) {
  try {
    storage.setItem(LANG_KEY, lang);
  } catch { /* choice just won't persist */ }
}

// Pick one language out of { ko, en? }. Korean is the source text, so a
// missing English string falls back to it and reports that it did.
export function t(text, lang) {
  if (lang === 'en') {
    if (text.en) return { text: text.en, fallback: false };
    return { text: text.ko, fallback: true };
  }
  return { text: text.ko, fallback: false };
}

// True when anything inside `value` (a lesson, a list of lessons) would fall
// back to Korean in the given language.
export function hasFallback(value, lang) {
  if (lang !== 'en') return false;
  if (Array.isArray(value)) return value.some((v) => hasFallback(v, lang));
  if (value && typeof value === 'object') {
    if (typeof value.ko === 'string') return !value.en;
    return Object.values(value).some((v) => hasFallback(v, lang));
  }
  return false;
}
