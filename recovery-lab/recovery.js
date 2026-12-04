// Recovery Lab page entry: mounts the lab and follows the address between tabs.
import { mountRecoveryLab } from './lab.js';

function getStorage() {
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const page = mountRecoveryLab(document.getElementById('app'), document.getElementById('lang'), getStorage(), window.location, { reducedMotion });
window.addEventListener('hashchange', () => { window.scrollTo(0, 0); page.draw({ focusTab: true }); });
