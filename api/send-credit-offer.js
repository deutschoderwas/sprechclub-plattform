// Niedrig-Guthaben-Angebot per E-Mail (Brevo).
// Schüler mit nur noch 1 Stunde Guthaben bekommen automatisch eine Mail:
//  - Feedback-Frage: "Wie war's bisher im Club?"
//  - Angebot: neues Stundenpaket wählen (Link zu den Paketen)
// Wird z. B. täglich getriggert (Supabase pg_cron -> pg_net POST auf diese Route).
// email_log (kind:'credit_offer') verhindert Spam: max. 1 Mail pro Schüler in 30 Tagen.
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import { rahmen, titel, absatz, karte, knopf, gruss } from './_mail-design.js';

export default async function handler(req, res) {
  /* ---------------------------------------------------------------------
     ABGESCHALTET am 26.08.2026 auf Wunsch von Julia.

     Diese Route hat Leute angeschrieben, die 0 oder 1 Stunde Guthaben
     haben. Seit es die Community-Mitgliedschaft gibt, haben genau diese
     Mitglieder immer 0 Stunden — sie buchen ja keinen Live-Unterricht.
     Sie bekamen dadurch Mails, sie sollten Stunden nachkaufen, obwohl
     sie gerade erst bezahlt haben. Das ist peinlich und falsch.

     Regel ab jetzt: Wer keine Stunden hat, bekommt deswegen KEINE Mail.
     Neue Community-Mitglieder bekommen nur die Registrierungsmail, die
     Willkommensmail und ihre Rechnung.

     Der Code bleibt stehen, falls die Erinnerung eines Tages wieder
     gebraucht wird — dann aber mit einer sauberen Zielgruppe.
     --------------------------------------------------------------------- */
  return res.status(200).json({ ok: true, abgeschaltet: 'Guthaben-Erinnerung sendet nicht mehr' });

  /* eslint-disable no-unreachable */
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const paketeUrl = `${site}/#preise`;

  // Zielgruppe (Wunsch Julia): NUR aktive Schüler mit 0 oder 1 Stunde Guthaben,
  // die KEIN laufendes Abo haben. Abo-Mitglieder bekommen automatisch neue Stunden
  // und daher keine Kauf-Erinnerung. Status 'registriert', 'pause', 'urlaub',
  // 'beendet', 'probeschuler' erhalten ebenfalls KEINE Erinnerung.
  const { data: low } = await sb.from('profiles')
    .select('id,name,email,credits,email_optout,is_admin,is_teacher,status,stripe_customer_id')
    .in('credits', [0, 1]);
  const candidates = (low || []).filter(p =>
    p.status === 'aktiv' && p.email && !p.email_optout && !p.is_admin && !p.is_teacher
  );

  // Laufendes Abo? -> aussortieren (live bei Stripe geprüft; bei Stripe-Fehler
  // vorsichtshalber NICHT anschreiben, um kein zahlendes Abo-Mitglied zu nerven).
  const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
  const ABO_STATUS = ['active', 'trialing', 'past_due', 'unpaid'];
  const targets = [];
  for (const p of candidates) {
    if (p.stripe_customer_id) {
      if (!stripe) continue; // ohne Stripe-Key können wir Abo nicht ausschließen -> lieber nicht senden
      try {
        const subs = await stripe.subscriptions.list({ customer: p.stripe_customer_id, status: 'all', limit: 10 });
        if ((subs.data || []).some(s => ABO_STATUS.includes(s.status))) continue; // laufendes Abo -> überspringen
      } catch (e) { continue; }
    }
    targets.push(p);
  }
  if (!targets.length) return res.status(200).json({ ok:true, sent:0 });

  // Anti-Spam-Fenster:
  //  - credits == 1  -> 'credit_offer'      : max. 1 Mail / 30 Tage (sanftes Feedback-Angebot)
  //  - credits == 0  -> 'credit_offer_zero' : Erinnerung alle ~2–3 Tage (max. 1 / 60 h)
  const ids = targets.map(t => t.id);
  const since30 = new Date(Date.now() - 30*24*60*60*1000).toISOString();
  const sinceZero = new Date(Date.now() - 60*60*60*1000).toISOString(); // 60 h ≈ 2,5 Tage
  const { data: recentLow } = await sb.from('email_log')
    .select('user_id').eq('kind','credit_offer').gte('sent_at', since30).in('user_id', ids);
  const { data: recentZero } = await sb.from('email_log')
    .select('user_id').eq('kind','credit_offer_zero').gte('sent_at', sinceZero).in('user_id', ids);
  const blockedLow = new Set((recentLow || []).map(r => r.user_id));
  const blockedZero = new Set((recentZero || []).map(r => r.user_id));

  let sent = 0, errors = 0;
  for (const p of targets) {
    const isZero = (p.credits || 0) <= 0;
    const kind = isZero ? 'credit_offer_zero' : 'credit_offer';
    if (isZero ? blockedZero.has(p.id) : blockedLow.has(p.id)) continue;

    const { error: logErr } = await sb.from('email_log').insert({ kind, ref:p.id, user_id:p.id });
    if (logErr) continue; // race / schon protokolliert

    const vorname = (p.name || '').split(' ')[0] || 'du';
    const html = isZero
      ? brandedZeroEmail({ vorname, site, paketeUrl })
      : brandedOfferEmail({ vorname, site, paketeUrl });
    const subject = isZero
      ? 'Such dir dein Stundenpaket aus – und sei aktiv dabei 💛'
      : 'Nur noch 1 Stunde übrig – wie geht’s weiter? 💛';

    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method:'POST',
      headers:{ 'api-key':process.env.BREVO_API_KEY, 'Content-Type':'application/json' },
      body: JSON.stringify({
        sender: { name:'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name:'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email:p.email, name:p.name || undefined }],
        subject,
        htmlContent: html,
      }),
    });
    if (r.ok) sent++; else { errors++; await sb.from('email_log').delete().eq('kind', kind).eq('ref', p.id); }
  }
  return res.status(200).json({ ok:true, sent, errors });
}

// ---- 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) ----
function brandedOfferEmail({ vorname, site, paketeUrl }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<':'&lt;','>':'&gt;','&':'&amp;' }[c]));
  return rahmen({
    vorschau: 'Du hast nur noch 1 Stunde – sichere dir dein neues Stundenpaket und erzähl mir, wie es war. 💛',
    inhalt: titel('⏳ Nur noch 1 Stunde übrig')
      + absatz(`Hallo ${esc(vorname)},`)
      + absatz('du hast aktuell <b>nur noch 1 Stunde Guthaben</b> im Club. Damit es für dich nahtlos weitergeht, kannst du dir jetzt ein neues Stundenpaket sichern.')
      + karte('<b>Welches Paket passt zu dir?</b><br>Vom Ab und zu Pass bis zum monatlichen Profi-Pass – mit jedem Paket besuchst du <b>alle Clubs</b> (Sprechen, Grammatik, Wortschatz, Aussprache &amp; Sprachspiele).')
      + knopf('🎟️ Stundenpaket wählen', paketeUrl)
      + absatz('<b>Und noch eine Bitte:</b> Wie war es bisher für dich im Club? 🥰')
      + absatz('Antworte einfach kurz auf diese E-Mail – schreib mir, <b>wie viele Stunden</b> du als Nächstes möchtest und wie dir der Unterricht gefällt. Dein Feedback hilft mir sehr!')
      + absatz('Bis bald im Club!')
      + gruss(),
  });
}

// ---- 0-Guthaben-Erinnerung: freundlicher Hinweis + Aufruf, ein Stundenpaket zu wählen ----
function brandedZeroEmail({ vorname, site, paketeUrl }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<':'&lt;','>':'&gt;','&':'&amp;' }[c]));
  return rahmen({
    vorschau: 'Such dir dein Stundenpaket aus und nutze die ganze Plattform – Live-Unterricht, Material, Community, Amanda & Üben. 💛',
    inhalt: titel('🎟️ Werde aktiv im Club')
      + absatz(`Hallo ${esc(vorname)},`)
      + absatz('schön, dass du im deutschoderwas club dabei bist! Aktuell hast du <b>noch kein Stundenguthaben</b> – damit ist die Plattform für dich noch gesperrt.')
      + absatz('<b>Such dir gerne dein Stundenpaket aus, um aktiv am Unterricht teilzunehmen und die ganze Plattform aktiv zu nutzen.</b>')
      + karte('<b>Das schaltest du frei:</b><br>🎤 LIVE-Unterricht in allen Clubs · 📚 Material zu jeder Stunde · 💬 Community · 🤖 Amanda (KI-Sprechpartnerin) · 🎮 Üben &amp; Quizze')
      + knopf('🎟️ Stundenpaket aussuchen', paketeUrl)
      + absatz('Fragen? Antworte einfach kurz auf diese E-Mail – ich helfe dir gern weiter. 🥰')
      + absatz('Bis bald im Club!')
      + gruss(),
  });
}
