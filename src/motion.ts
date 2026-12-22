// Cihaz "hareketi azalt" diyorsa efektler durur. Ziyaretçi sayfadaki düğmeyle yine de açabilir.
const KEY = 'uzerman-hareket';
const REDUCE = 'prefers-reduced-motion: reduce';

const read = () => {
  try { return localStorage.getItem(KEY) === 'acik'; } catch { return false; }
};

let deviceReduces = false;
export const isDeviceReducing = () => deviceReduces;
export const isMotionForced = () => document.documentElement.classList.contains('motion-on');

/** Uygulama çizilmeden önce çağrılır: bileşenler tercihi window.matchMedia ile okur. */
export function initMotion() {
  const native = window.matchMedia.bind(window);
  deviceReduces = native(`(${REDUCE})`).matches;
  if (!deviceReduces || !read()) return;
  document.documentElement.classList.add('motion-on');
  window.matchMedia = query =>
    native(query.includes(REDUCE) ? 'not all' : query.includes('prefers-reduced-motion: no-preference') ? 'all' : query);
}

export function setMotion(on: boolean) {
  try {
    if (on) localStorage.setItem(KEY, 'acik');
    else localStorage.removeItem(KEY);
  } catch { /* gizli sekmede kayıt kapalı olabilir */ }
  location.reload();
}
