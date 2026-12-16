// ============================================================
//  api/_brevo.js — eine Adresse nach Brevo bringen
//
//  Bisher stand dieser Aufruf an drei Stellen im Code, jedes Mal
//  leicht anders, und keine davon hat festgehalten, ob er geklappt
//  hat. Wenn Brevo einmal nicht antwortete, blieb die Adresse nur
//  bei uns in der Tabelle leads liegen — vorhanden, aber von keinem
//  Newsletter erreichbar, und niemand hat es je erfahren.
//
//  Darum hier an einer Stelle, mit einer klaren Antwort: true heisst,
//  Brevo hat den Kontakt. Wer true bekommt, schreibt leads.brevo_at.
//  Wer false bekommt, laesst brevo_at leer — dann holt
//  api/leads-nach-brevo.js die Adresse spaeter nach.
//
//  Brevo-Listen (Stand 11.11.2026):
//    14  Sprechclub Interessenten   — alles von der Webseite
//    10  Newsletter
//    33–41  Wartelisten der Link-Seite (je Angebot eine Liste, Ordner
//           "deutschoderwas club", angelegt 16.12.2026)
// ============================================================

export const LISTE_WEBSEITE   = 14;
export const LISTE_NEWSLETTER = 10;

/* Welche Liste passt zu welcher Herkunft? Eine Stelle, damit
   Warteliste, Freebie und das Nachholen dieselbe Antwort geben. */
/* Julia, 16.12.2026: "wenn die sich auf die Warteliste eintragen bitte in
   die richtige Liste auf Brevo legen, so dass wir verfolgen koennen, woher
   die Leute kommen und wofuer sie sich interessieren."
   Jedes noch nicht fertige Angebot der Link-Seite hat seine eigene Liste.
   Diese Leute sind KEINE Sprechclub-Interessenten: nie Liste 14, nie die
   Sprechclub-Willkommensmail. */
export const WARTELISTEN = {
  challenge:      { liste: 33, titel: '7-Tage Speaking Challenge' },
  sprechtraining: { liste: 34, titel: '30 Tage Sprechchallenge' },
  wortschatz:     { liste: 35, titel: '30 Tage Wortschatzboost' },
  grammatik:      { liste: 36, titel: '30 Tage Grammatikboost' },
  aussprache:     { liste: 37, titel: 'Aussprachekurs' },
  intensiv:       { liste: 38, titel: 'Intensivkurse' },
  beruf:          { liste: 39, titel: 'Deutsch im Beruf' },
  buch:           { liste: 40, titel: 'Buch „Hallo Alltag“' },
  retreat:        { liste: 41, titel: 'Retreat 2027' },
};

/* Julia, 16.12.2026: "Wir brauchen alle E-Mail-Adressen, wenn sie sich fuer
   ein Produkt entscheiden." Wer auf der Link-Seite beim CLUB auf „Jetzt
   anmelden“ tippt, gibt erst Vorname + E-Mail ein und geht dann zur Kasse.
   So koennen wir auch die anschreiben, die an der Kasse abbrechen.
   Liste 42 + die Sprechclub-Liste 14 (es SIND Sprechclub-Interessenten). */
export const LISTE_CLUB_INTERESSE = 42;

/* 'sprechtraining' oder 'WL sprechtraining' (so steht es in leads.tarif) */
export function wartelisteFuer(angebot) {
  const id = String(angebot || '').trim().toLowerCase().replace(/^wl\s+/, '');
  return Object.prototype.hasOwnProperty.call(WARTELISTEN, id) ? { id, ...WARTELISTEN[id] } : null;
}

export function listeFuer(quelle, tarif) {
  const q = String(quelle || '').toLowerCase();
  if (q === 'linkseite') { const w = wartelisteFuer(tarif); return w ? w.liste : 0; }
  if (q === 'linkseite-club') return LISTE_CLUB_INTERESSE;
  if (q.includes('newsletter')) return Number(process.env.BREVO_NEWSLETTER_LIST_ID || LISTE_NEWSLETTER);
  return Number(process.env.BREVO_WAITLIST_LIST_ID || process.env.BREVO_LIST_ID || LISTE_WEBSEITE);
}

export async function leadNachBrevo({ email, name, vorname, quelle, tarif, listen, attribute }) {
  if (!process.env.BREVO_API_KEY) return false;
  const adresse = String(email || '').trim();
  if (!adresse || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(adresse)) return false;

  const vor = (vorname || String(name || '').split(/\s+/)[0] || adresse.split('@')[0] || '').trim();
  const liste = (Array.isArray(listen) && listen.length ? listen : [listeFuer(quelle, tarif)])
    .map(Number).filter(n => n > 0);

  try {
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: adresse,
        updateEnabled: true,
        attributes: Object.assign({ VORNAME: vor, NAME: name || vor, QUELLE: quelle || '' }, attribute || {}),
        listIds: liste.length ? liste : undefined,
      }),
    });
    /* 201 angelegt, 204 aktualisiert. 400 heisst meistens: die Adresse
       ist kaputt (Leerzeichen, fehlendes .de). Die holt auch ein
       zweiter Versuch nicht — sie bleibt offen und faellt im Bericht auf. */
    return r.ok || r.status === 204;
  } catch (e) {
    return false;
  }
}
