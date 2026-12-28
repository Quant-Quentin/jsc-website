import k from '../inhalte/konferenz.json';
import { url } from './url';

/** Ein Schalter (konferenz.json → "zustand") steuert Button und Texte auf der ganzen Seite. */
const zustaende: Record<string, { knopf: string; ziel: string; zeile: string }> = {
  vormerken: { knopf: 'Folge uns', ziel: k.social.Instagram, zeile: 'Die Anmeldung startet bald. Auf Instagram erfährst du es zuerst.' },
  offen: { knopf: 'Jetzt anmelden', ziel: url('anmeldung/'), zeile: 'Sichere dir deinen Platz' },
  ausgebucht: { knopf: 'Auf die Warteliste', ziel: url('anmeldung/'), zeile: 'Alle Plätze sind vergeben' },
  geschlossen: { knopf: 'Anmeldung geschlossen', ziel: url('infos/'), zeile: 'Abends bist du auch ohne Anmeldung willkommen' },
  laeuft: { knopf: 'Zu den Infos', ziel: url('infos/'), zeile: 'Die Konferenz läuft' },
};

export const zustand = zustaende[k.zustand] ?? zustaende.vormerken;
export const heute = (fallback: string) => (k.testversion ? k.testDatum : fallback);
