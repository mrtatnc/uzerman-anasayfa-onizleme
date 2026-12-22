// Site sahibinin tercihi: efektler, cihazda "hareketi azalt" açık olsa da kendiliğinden başlar.
// React Bits bileşenleri bu ayarı window.matchMedia ile okur; uygulama çizilmeden önce yanıtı değiştiriyoruz.
// Cihaz ayarına yeniden uymak için main.tsx içindeki alwaysAnimate() çağrısını silmek yeterli.
export function alwaysAnimate() {
  const native = window.matchMedia.bind(window);
  window.matchMedia = query => {
    if (query.includes('prefers-reduced-motion: reduce')) return native('not all');
    if (query.includes('prefers-reduced-motion: no-preference')) return native('all');
    return native(query);
  };
}
