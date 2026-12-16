// ============================================================
//  Julias eigener Text an alle Leads.
//
//  Julia, 26.10.2026: "Ich will selbst einen Text an alle Leads
//  verfassen koennen."
//
//  Bisher gab es im Lead-Bereich nur zwei feste Mails: die
//  Willkommensmail und die Erinnerung an alle ohne Premium. Beide
//  stehen im Code, Julia konnte sie nicht aendern. Frei schreiben
//  konnte sie nur an einen einzelnen Lead.
//
//  Hier bringt sie Betreff und Text selbst mit. Der Rest — wer sie
//  bekommt, wer uebersprungen wird, der Rahmen drumherum — laeuft wie
//  bei der Erinnerung, damit es keine zweite Logik gibt, die man
//  getrennt pflegen muesste.
//
//  Ausgesiebt wird der Reihe nach:
//    1. alle leads mit einer zustellbaren Adresse, Doppelte zusammen
//    2. optional Premium, Lehrkraefte, Admins (Julia entscheidet)
//    3. alle, die sich bei Brevo abgemeldet haben
//    4. alle, die genau diesen Text schon bekommen haben
//
//  Punkt 4 haengt am Text selbst: eine neue Mail geht an alle, ein
//  zweiter Klick auf dieselbe an niemanden. So kann ein Versehen den
//  Posteingang niemandem zweimal fuellen.
// ============================================================

import { rahmen, titel, absatz, karte, knopf as mKnopf, liste, gruss, FARBE } from './_mail-design.js';

const GUELTIG = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const MAX = 400;

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Eine kurze, stabile Kennung aus Betreff und Text. Gleicher Text =
   gleiche Kennung = niemand bekommt ihn zweimal. Geaenderter Text =
   neue Kennung = darf wieder an alle. */
export function kennung(betreff, text) {
  const s = String(betreff || '') + '\u0000' + String(text || '');
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 + c, 2246822519) >>> 0;
  }
  return 'lead_rundmail_' + h1.toString(36) + h2.toString(36);
}

function vorname(name, email) {
  const n = String(name || '').trim();
  return (n.split(/\s+/)[0] || '') || String(email || '').split('@')[0];
}

/* Wer sich abgemeldet hat, bekommt nichts — auch keine Einzelmail. */
async function abgemeldet() {
  const raus = new Set();
  if (!process.env.BREVO_API_KEY) return raus;
  const liste = Number(process.env.BREVO_WAITLIST_LIST_ID || process.env.BREVO_LIST_ID || 0);
  try {
    for (let seite = 0; seite < 12; seite++) {
      const r = await fetch('https://api.brevo.com/v3/contacts?limit=500&offset=' + (seite * 500)
        + '&modifiedSince=2000-01-01T00:00:00.000Z', { headers: { 'api-key': process.env.BREVO_API_KEY } });
      if (!r.ok) break;
      const j = await r.json().catch(() => null);
      const teil = (j && j.contacts) || [];
      for (const c of teil) {
        const weg = c.emailBlacklisted
          || (liste && Array.isArray(c.listUnsubscribed) && c.listUnsubscribed.indexOf(liste) > -1);
        if (weg && c.email) raus.add(String(c.email).toLowerCase());
      }
      if (teil.length < 500) break;
    }
  } catch (e) { /* im Zweifel lieber ohne diese Liste als gar nicht */ }
  return raus;
}

/* Julias Text ist reiner Text. Leerzeile = neuer Absatz, einfacher
   Umbruch bleibt ein Umbruch, und was wie eine Adresse aussieht, wird
   anklickbar. Mehr Auszeichnung braucht es nicht — und mehr waere ein
   Einfallstor fuer kaputtes HTML in fremden Postfaechern. */
export function textZuHtml(text) {
  return String(text || '').replace(/\r\n/g, '\n').split(/\n{2,}/)
    .map((teil) => {
      const roh = teil.trim();

      /* Ein Absatz, der nur aus [Text](Adresse) besteht, wird ein
         Knopf. Julia, 23.11.2026: "Aber wie sieht die Mail dann aus?
         Professionell?" - ein nackter Link mitten im Text ist das
         nicht, und in einer Mail, die zu etwas einladen soll, ist der
         Knopf die Stelle, auf die geklickt wird.

         Als Tabelle gebaut und ohne Hintergrundbild, weil Outlook
         alles andere verschluckt. Dunkle Schrift auf Tuerkis, wie auf
         der Seite: weiss auf Tuerkis ist zu kontrastarm. */
      /* Ein Absatz, der mit ! anfaengt, wird ein gelber Kasten - fuer
         den einen Satz, der nicht uebersehen werden darf. Gold ist in
         unseren Mails die Farbe fuer "merk dir das". */
      if (/^!\s*\S/.test(roh)) {
        /* 16.12.2026: schlicht wie im Newsletter - fetter Satz mit Linie links */
        return karte('<b>' + esc(roh.replace(/^!\s*/, '')).replace(/\n/g, '<br>') + '</b>');
      }

      const knopf = roh.match(/^\[([^\]]{1,60})\]\((https?:\/\/[^\s)]+)\)$/);
      if (knopf) return mKnopf(knopf[1], knopf[2]);

      /* Eine Zeile, die mit - oder * anfaengt, wird ein Punkt mit
         Haken davor. Vorher stand dort ein nackter Bindestrich. */
      const zeilen = roh.split('\n');
      if (zeilen.length && zeilen.every((z) => /^\s*[-*\u2022]\s+/.test(z))) {
        return liste(zeilen.map((z) => esc(z.replace(/^\s*[-*\u2022]\s+/, ''))));
      }

      const inhalt = esc(roh).replace(/\n/g, '<br>')
        .replace(/(https?:\/\/[^\s<]+)/g,
          '<a href="$1" style="color:' + FARBE.tuerkisDunkel + ';font-weight:700">$1</a>');
      return absatz(inhalt);
    }).join('\n');
}

/* 16.12.2026: dasselbe schlichte Newsletter-Design wie alle Mails
   (api/_mail-design.js): weiss, Club-Logo oben, Fuss mit Impressum. */
export function rundmailHtml(betreff, text, anrede) {
  const ueberschrift = String(betreff || 'Nachricht von deutschoderwas');
  return rahmen({
    vorschau: ueberschrift,
    titelTag: ueberschrift,
    inhalt: titel(ueberschrift)
      + (anrede ? absatz('Hallo ' + esc(anrede) + ',') : '')
      + textZuHtml(text)
      + gruss(),
    grund: 'Du bekommst diese E-Mail, weil du dich in die Warteliste von deutschoderwas eingetragen hast. '
      + 'Wenn du keine Nachrichten mehr möchtest, antworte kurz mit „Abmelden“ — dann trage ich dich aus.',
  });
}

/* sb = Supabase-Client mit Service-Key.
   senden = false liefert nur die Bilanz und schickt nichts. */
export async function rundmailLauf(sb, {
  betreff = '', text = '', senden = false, max = MAX,
  mitAnrede = true, premiumUeberspringen = false, seit = '',
} = {}) {
  const b = String(betreff || '').trim();
  const t = String(text || '').trim();
  if (b.length < 3) return { ok: false, grund: 'betreff_fehlt' };
  if (t.length < 10) return { ok: false, grund: 'text_fehlt' };

  const KENN = kennung(b, t);

  /* 1. Leads mit zustellbarer Adresse, Doppelte zusammengefasst

        Julia, 23.11.2026: "alle LEADS die neu dazugekommen sind ab dem
        01.11.2026 die muessen eine Email erhalten, dass die Tueren
        jetzt offen sind." Darum 'seit': ohne Datum gehen alle Leads
        an, mit Datum nur die, die sich seitdem eingetragen haben. Wer
        im Oktober dabei war, hat die Oktober-Mails schon bekommen. */
  let frage = sb.from('leads')
    .select('id,name,email,created_at').not('email', 'is', null)
    /* 16.12.2026: Wartelisten der Link-Seite laufen ueber ihre eigenen
       Brevo-Listen (33–41), nicht ueber die Sprechclub-Rundmail. */
    .or('quelle.is.null,quelle.neq.linkseite');
  if (seit) frage = frage.gte('created_at', new Date(seit).toISOString());
  const { data: leads, error } = await frage.limit(2000);
  if (error) return { ok: false, grund: 'leads_nicht_lesbar' };

  const nach = new Map();
  let unbrauchbar = 0, doppelt = 0;
  for (const l of (leads || [])) {
    const m = String(l.email || '').trim().toLowerCase();
    if (!m || !GUELTIG.test(m)) { unbrauchbar++; continue; }
    if (nach.has(m)) { doppelt++; continue; }
    nach.set(m, { id: l.id, email: m, vorname: vorname(l.name, m) });
  }

  /* 2. Premium nur raus, wenn Julia das ankreuzt. Sie schreibt den
        Text ja selbst und weiss, ob er auch fuer Mitglieder passt. */
  let premium = 0;
  if (premiumUeberspringen) {
    const { data: profile } = await sb.from('profiles')
      .select('email,tier,credits,is_admin,is_teacher').not('email', 'is', null).limit(5000);
    for (const p of (profile || [])) {
      const m = String(p.email || '').trim().toLowerCase();
      if (!nach.has(m)) continue;
      const istKunde = !!String(p.tier || '') || p.is_admin || p.is_teacher || Number(p.credits || 0) > 0;
      if (istKunde && nach.delete(m)) premium++;
    }
  }

  /* 3. Abgemeldete raus */
  const weg = await abgemeldet();
  let abgemeldete = 0;
  for (const m of [...nach.keys()]) if (weg.has(m)) { nach.delete(m); abgemeldete++; }

  /* 4. Wer genau diesen Text schon hat, bekommt ihn nicht noch einmal */
  const alle = [...nach.keys()];
  const schon = new Set();
  for (let i = 0; i < alle.length; i += 200) {
    const { data } = await sb.from('email_log')
      .select('ref').eq('kind', KENN).in('ref', alle.slice(i, i + 200));
    (data || []).forEach((z) => schon.add(z.ref));
  }
  let bereits = 0;
  for (const m of alle) if (schon.has(m)) { nach.delete(m); bereits++; }

  const grenze = Math.max(0, Math.min(Number(max) || MAX, MAX));
  const offen = [...nach.values()].slice(0, grenze);
  const bilanz = {
    kennung: KENN,
    nur_ab: seit || null,
    gefunden: (leads || []).length,
    adresse_unbrauchbar: unbrauchbar,
    doppelt_zusammengefasst: doppelt,
    premium_uebersprungen: premium,
    abgemeldet_uebersprungen: abgemeldete,
    schon_bekommen: bereits,
    offen: offen.length,
  };

  if (!senden) {
    return {
      ok: true, vorschau: true, ...bilanz,
      beispiele: offen.slice(0, 5).map((o) => o.email),
      html: rundmailHtml(b, t, mitAnrede ? (offen[0] ? offen[0].vorname : 'Maria') : ''),
    };
  }
  if (!process.env.BREVO_API_KEY) return { ok: false, grund: 'kein_brevo_schluessel', ...bilanz };

  let geschickt = 0, fehler = 0;
  const schiefgelaufen = [];
  for (const o of offen) {
    /* Erst der Eintrag, dann die Mail: bricht der Lauf mittendrin ab,
       bekommt niemand sie zweimal. Geht sie nicht raus, nehmen wir den
       Eintrag wieder zurueck. */
    const { error: logErr } = await sb.from('email_log').insert({ kind: KENN, ref: o.email });
    if (logErr) continue;
    try {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { name: 'Julia · deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
          replyTo: { email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' },
          to: [{ email: o.email, name: o.vorname }],
          subject: b,
          htmlContent: rundmailHtml(b, t, mitAnrede ? o.vorname : ''),
          tags: [KENN],
        }),
      });
      if (r.ok) {
        geschickt++;
        /* Damit der Versand in der Lead-Karte auftaucht wie eine von
           Hand geschriebene Mail. */
        try {
          await sb.from('lead_mails').insert({
            lead_id: o.id, email: o.email, weg: 'rundmail', betreff: b, text: t,
          });
        } catch (e) { /* der Vermerk darf den Versand nicht aufhalten */ }
      } else {
        fehler++;
        const txt = await r.text();
        schiefgelaufen.push({ email: o.email, grund: ('brevo_' + r.status + ' ' + txt).slice(0, 120) });
        await sb.from('email_log').delete().eq('kind', KENN).eq('ref', o.email);
      }
    } catch (e) {
      fehler++;
      schiefgelaufen.push({ email: o.email, grund: String((e && e.message) || e).slice(0, 120) });
      await sb.from('email_log').delete().eq('kind', KENN).eq('ref', o.email);
    }
  }

  return { ok: true, ...bilanz, geschickt, fehler, schiefgelaufen: schiefgelaufen.slice(0, 20) };
}
