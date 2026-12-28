/** Interner Link mit dem Basis-Pfad der Seite (Testseite: /jsc-website/). */
export const url = (pfad = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + pfad;
