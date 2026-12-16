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
