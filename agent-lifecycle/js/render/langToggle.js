import { h } from './dom.js';
import { UI } from '../i18n/ui.js';

// Each language is shown in its own words, with a flag. Windows draws flag
// emoji as the letters KR / US; the name beside it still says which is which.
const LANGS = [
  ['ko', '🇰🇷', UI.langKo.ko],
  ['en', '🇺🇸', UI.langEn.en],
];

// The focus ring is there for the keyboard. After a tap or click the page puts
// focus back on the redrawn drop-down, and the browser would draw the ring for
// that too. So the page remembers how it was last driven (html[data-input]),
// and the stylesheet hides this ring while that is "pointer".
const watched = new WeakSet();
function watchKeys(doc) {
  if (watched.has(doc)) return;
  watched.add(doc);
  doc.addEventListener('keydown', () => { doc.documentElement.dataset.input = 'keys'; }, true);
}

// The language picker: the device's own drop-down. `data-lang` holds the
// language in use, so a page can find the control again after it redraws
// (`[data-lang="en"]`) and put the focus back on it.
export function renderLangToggle(root, lang, onChange) {
  const select = h('select', {
    class: 'lang-select',
    'data-lang': lang,
    'aria-label': 'Language / 언어',
    onpointerdown: () => { document.documentElement.dataset.input = 'pointer'; },
    onchange: (event) => { if (event.target.value !== lang) onChange(event.target.value); },
  }, LANGS.map(([code, flag, name]) => h('option', {
    value: code, lang: code, selected: code === lang, text: `${flag} ${name}`,
  })));
  select.value = lang;
  watchKeys(document);
  root.replaceChildren(select);
}
