// ============================================================
//  Jahresstart: Startdatum fuer Kaeufer ohne Konto nachziehen
//
//  Julia, 16.12.2026: "die Schueler zahlen jetzt, koennen sich
//  registrieren, aber wenn sie Sprechclub buchen wollen, dann steht
//  bei diesen Leuten: ab dem 02.01. moeglich."
//
//  Wer kauft, BEVOR er ein Konto hat, landet in pending_purchases
//  (plan 'premium_…:jahresstart'). apply_pending_purchases() in der
//  Datenbank kennt den Jahresstart nicht und gibt tier_ab = null -
//  dann koennte er sofort buchen. Diese Zeilen holen das nach, direkt
//  nach dem Registrieren/Freischalten. book_class sperrt danach
//  serverseitig alle Stunden vor tier_ab ('mitgliedschaft_startet_spaeter').
// ============================================================
import { JAHRESSTART_START } from './_tueren.js';

export async function jahresstartStartNachziehen(sb, email) {
  try {
    const mail = String(email || '').trim().toLowerCase();
    if (!mail) return false;
    if (Date.now() >= Date.parse(JAHRESSTART_START + 'T00:00:00+01:00')) return false;
    const { data: kauf } = await sb.from('pending_purchases')
      .select('id').ilike('email', mail).like('plan', '%:jahresstart').limit(1);
    if (!kauf || !kauf.length) return false;
    const { data: p } = await sb.from('profiles')
      .select('id,tier,tier_ab').ilike('email', mail).maybeSingle();
    if (!p || p.tier !== 'premium' || p.tier_ab) return false;
    const { error } = await sb.from('profiles').update({ tier_ab: JAHRESSTART_START }).eq('id', p.id);
    if (error) { console.error('jahresstart-start', mail, error.message); return false; }
    console.log('jahresstart-start: tier_ab gesetzt', mail);
    return true;
  } catch (e) { console.error('jahresstart-start', e && e.message); return false; }
}

/* Julia 16.12.: an ALLEN Stellen (Bezahlen, Bestaetigung, Willkommensmail)
   dieselben drei Fakten: "Heute: 97 € · Dein Sprechclub startet am
   02.01.2027 · Nächste Abbuchung: 02.02.2027 (danach monatlich 97 €)". */
export function jahresstartFakten(plan) {
  const halb = /6m/.test(String(plan || ''));
  const betrag = halb ? 417 : 97;
  return {
    halb, betrag,
    heute: betrag + ' €',
    start: '02.01.2027',
    naechste: halb ? '02.07.2027' : '02.02.2027',
    danach: halb ? 'danach alle 6 Monate ' + betrag + ' €' : 'danach monatlich ' + betrag + ' €',
    zeile() { return `Heute: ${this.heute} · Dein Sprechclub startet am ${this.start} · Nächste Abbuchung: ${this.naechste} (${this.danach})`; },
    buchen: 'Termine kannst du schon jetzt buchen – ab dem 02.01.',
  };
}
/* Fuer HTML-Mails: Umlaute/Zeichen als Entitaeten (die Mails tragen keinen Zeichensatz im Kopf). */
export function htmlEnt(s) {
  return String(s).replace(/€/g, '&euro;').replace(/ä/g, '&auml;').replace(/ö/g, '&ouml;').replace(/ü/g, '&uuml;')
    .replace(/Ä/g, '&Auml;').replace(/Ö/g, '&Ouml;').replace(/Ü/g, '&Uuml;').replace(/ß/g, '&szlig;')
    .replace(/·/g, '&middot;').replace(/–/g, '&ndash;');
}
export function jahresstartKastenHtml(plan) {
  const f = jahresstartFakten(plan);
  const z = (k, v) => `<tr><td style="padding:5px 0;font-size:15px;color:#06403A">${htmlEnt(k)}</td><td style="padding:5px 0;font-size:15px;color:#06403A;text-align:right;font-weight:700">${htmlEnt(v)}</td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF4C2;border:2px solid #FFCE00;border-radius:14px;margin-bottom:12px">
    <tr><td style="padding:16px 18px">
      <div style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:17px;color:#14181B;margin-bottom:6px">&#127881; Jahresstart &ndash; deine Daten auf einen Blick</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${z('Heute bezahlt', f.heute)}
        ${z('Dein Sprechclub startet am', f.start)}
        ${z('Nächste Abbuchung', f.naechste)}
      </table>
      <div style="font-size:14px;line-height:1.5;color:#39424B;margin-top:8px">${htmlEnt('(' + f.danach + ', jederzeit kündbar)')}<br><b>${htmlEnt(f.buchen)}</b></div>
    </td></tr></table>`;
}
