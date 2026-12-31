/**
 * Einmaliger Auftritt beim Hinscrollen: Elemente bekommen erst „wartet“, dann „da“. Die Bewegung steht im CSS.
 * Ohne JavaScript, bei „Bewegung reduzieren“ oder wenn der Abschnitt schon vorbei ist, bleibt alles einfach sichtbar.
 */
export function auftritt(auswahl: string, anteil: number) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const wache = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      const vorbei = e.boundingClientRect.bottom < 0;
      if (e.intersectionRatio < anteil && !vorbei) continue;
      e.target.classList.replace('wartet', vorbei ? 'vorbei' : 'da');
      wache.unobserve(e.target);
    }
  }, { threshold: [0, anteil] });
  for (const el of document.querySelectorAll(auswahl)) {
    if (el.getBoundingClientRect().bottom < 0) continue;
    el.classList.add('wartet');
    wache.observe(el);
  }
}
