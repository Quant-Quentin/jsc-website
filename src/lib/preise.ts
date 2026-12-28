export interface Stufe { name: string; bis: string | null; hinweis: string }
export interface Kategorie { id: string; name: string; info: string; preise: number[] }

/** Index der Preisstufe, die an diesem Tag (JJJJ-MM-TT) gilt. Der Stichtag zählt noch mit. */
export function aktuelleStufe(stufen: Stufe[], tag: string): number {
  const i = stufen.findIndex((s) => s.bis === null || tag <= s.bis);
  return i === -1 ? stufen.length - 1 : i;
}

/** Heutiges Datum in Deutschland als JJJJ-MM-TT. */
export function heuteInDeutschland(jetzt = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(jetzt);
}

export function euro(betrag: number): string {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(betrag);
}

/** Alter am Stichtag, beide Daten als JJJJ-MM-TT. */
export function alterAm(geburt: string, stichtag: string): number {
  const jahre = Number(stichtag.slice(0, 4)) - Number(geburt.slice(0, 4));
  return stichtag.slice(5) < geburt.slice(5) ? jahre - 1 : jahre;
}

export interface Position { preis: number; geschwisterkind: boolean }

/** Rabatt je Person: zweites Geschwisterkind 20 €, drittes 50 €. Weitere sind nicht geregelt und zahlen voll. */
export function rabatte(positionen: Position[], staffel: number[]): number[] {
  let kind = 0;
  return positionen.map((p) => (p.geschwisterkind ? (staffel[kind++] ?? 0) : 0));
}

/** Summe in Cent gerechnet, damit keine Rundungsfehler entstehen. */
export function summe(positionen: Position[], staffel: number[]): number {
  const r = rabatte(positionen, staffel);
  return positionen.reduce((s, p, i) => s + Math.round(p.preis * 100) - r[i] * 100, 0) / 100;
}
