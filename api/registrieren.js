// ============================================================
//  Registrieren ohne Bestätigungsmail – für alle, die bezahlt haben
//
//  10.12.2026, Türen-Öffnung: Supabase schickt beim signUp eine
//  Bestätigungsmail über Brevo-SMTP. Als um 8 Uhr der Newsletter
//  rausging, hing Brevo (503 overflow); signUp wartete > 10 s auf die
//  Mail, Supabase brach mit HTTP 504 ab und nahm das Konto wieder
//  zurück. Eine Kundin mit laufender Testphase kam nicht hinein.
//
//  Hier wird das Konto direkt angelegt und sofort bestätigt – aber
//  NUR, wenn für die E-Mail wirklich bezahlt wurde (pending_purchases
//  oder Profil mit Stufe; genauso wie api/freischalten.js). Die
//  Adresse ist durch Stripe ohnehin bekannt. Keine Mail nötig.
//
//  POST { email, password, name } -> { ok, grund }
//    ok:true          -> Konto da, Seite meldet direkt an
//    grund:'schon_konto'   -> „bitte anmelden“
//    grund:'nicht_bezahlt' -> Seite nimmt den normalen Weg (signUp)
// ============================================================
import { createClient } from '@supabase/supabase-js';
import { jahresstartStartNachziehen } from './_jahresstart-start.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return res.status(200).json({ ok: false, grund: 'nicht_konfiguriert' });

  const b = req.body || {};
  const email = String(b.email || '').trim().toLowerCase();
  const password = String(b.password || '');
  const name = String(b.name || '').trim().slice(0, 80);
  if (!email || !email.includes('@')) return res.status(400).json({ ok: false, grund: 'bad_email' });
  if (password.length < 8) return res.status(400).json({ ok: false, grund: 'passwort_kurz' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } });
  try {
    const { data: kauf } = await sb.from('pending_purchases').select('id').ilike('email', email).limit(1);
    let bezahlt = !!(kauf && kauf.length);
    if (!bezahlt) {
      const { data: prof } = await sb.from('profiles').select('tier,status').ilike('email', email).maybeSingle();
      if (prof && prof.tier && prof.status !== 'beendet') bezahlt = true;
    }
    if (!bezahlt) return res.status(200).json({ ok: false, grund: 'nicht_bezahlt' });

    const { data, error } = await sb.auth.admin.createUser({
      email, password, email_confirm: true, user_metadata: { name },
    });
    if (error) {
      if (/already|registered|exists/i.test(error.message || '')) return res.status(200).json({ ok: false, grund: 'schon_konto' });
      console.error('registrieren createUser', email, error.message);
      return res.status(200).json({ ok: false, grund: 'fehler' });
    }
    try { await sb.from('registrier_versuche').insert({ email, erlaubt: true, grund: 'registrieren_direkt' }); } catch (e) {}
    console.log('registrieren: Konto angelegt', email, data && data.user && data.user.id);
    await jahresstartStartNachziehen(sb, email);   /* Jahresstart: Buchen erst ab 02.01. */
    return res.status(200).json({ ok: true, grund: 'angelegt' });
  } catch (e) {
    console.error('registrieren', e && e.message);
    return res.status(200).json({ ok: false, grund: 'fehler' });
  }
}
