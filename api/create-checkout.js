// Stripe Checkout starten — Abo-Pässe (7 Tage gratis testen) & Einmalkauf (Spar Pass).
// Wird von live.html / index.html aufgerufen: POST { packageId|passId, userId, email }.
// Gibt { url } (hosted) ODER { clientSecret, publishableKey } (embedded) zurück. Nach Zahlung schreibt api/stripe-webhook.js gut.
// Benötigt ENV: STRIPE_SECRET_KEY, (optional) SITE_URL.
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { tuerenZu, istSprechclubPlan, premiumPausiert, aktionLaeuft, AKTION_PREIS, AKTION_PREIS_6M,
         testzeitAktiv, TESTZEIT_TAGE, TESTZEIT_PLAENE, TUEREN_AUF, HALBJAHR_PREIS_AB_0112,
         jahresstartLaeuft, JAHRESSTART_START, JAHRESSTART_COUPON, JAHRESSTART_GRUNDPREIS, JAHRESSTART_PROZENT, JAHRESSTART_NETTO } from './_tueren.js';

// Vorverkauf: Ab wann ist der gekaufte Bereich nutzbar? (Berlin-Zeit, ISO-Datum)
// Wer vorher kauft, zahlt sofort — die Laufzeit beginnt aber erst an diesem Tag.
// Community laeuft ab sofort. Premium startet am 1. November, Premium
// Plus am 1. Februar 2027 — bis dahin gibt es dort nur die Warteliste.
const START_AB = { community: null, premium: '2026-11-01', premiumplus: '2027-02-01' };
/* Mitternacht in Berlin, ohne Sommerzeit-Falle.
   Vorher stand hier fest '+02:00'. Der 1. November liegt aber in der
   Winterzeit — Mitternacht war damit eine Stunde zu frueh, und die
   naechste Abbuchung landete am 30.11. um 23 Uhr statt am 1.12. */
function berlinMitternacht(iso){
  for (const versatz of ['+01:00', '+02:00']) {
    const d = new Date(iso + 'T00:00:00' + versatz);
    const gezeigt = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Berlin', dateStyle: 'short', timeStyle: 'short'
    }).format(d);
    if (gezeigt === iso + ' 00:00') return d;
  }
  return new Date(iso + 'T00:00:00+01:00');
}
function startDatum(tier){
  const d = START_AB[tier];
  if (!d) return null;
  return (berlinMitternacht(d) > new Date()) ? d : null;   // schon vorbei -> sofort nutzbar
}

// Server-seitige Paket-Definition (Quelle der Wahrheit für Preise – nie dem Client vertrauen).
const PLANS = {
  /* --- Alte LIVE-Stundenpaesse ---
     Es gibt sie seit dem 05.10.2026 nicht mehr. Laufende Abos bleiben
     davon unberuehrt, die laufen bei Stripe weiter. Hier stehen sie
     nur noch, damit eine alte Bestellung zuzuordnen bleibt — und mit
     alt:true, damit niemand sie ueber einen alten Link doch noch
     kauft. Vorher stand im Kommentar "neu nicht mehr buchbar",
     gestimmt hat das nicht: wer die Kennung schickte, bekam sie. */
  testpass:         { alt: true, abo: true,  interval:'month', stunden: 4,  preis: 79,  label: 'Ab und zu Pass' },
  gelegenheitspass: { alt: true, abo: true,  interval:'month', stunden: 8,  preis: 139, label: 'Gelegenheitspass' },
  allinclusive:     { alt: true, abo: true,  interval:'month', stunden: 12, preis: 189, label: 'Profi-Pass' },
  sparpass:         { alt: true, abo: false, stunden: 30, preis: 399, label: 'Spar Pass' },
  /* --- Neues Modell: Community (ohne Live-Buchung) + Premium (LIVE
     unbegrenzt) --- Julia, 17.10.2026: "es gibt keine 8 Stunde mehr,
     PREMIUM ist immer Unlimited". */
  /* Julia, 3.11.2026: "Jährliches Abo bitte weg machen" und "Community
     in Basis überall umbenennen". Die Jahresplaene stehen nur noch mit
     alt:true hier, damit eine alte Bestellung zuzuordnen bleibt und
     niemand sie über einen alten Link doch noch kauft. Laufende
     Jahresabos laufen bei Stripe unberührt weiter.
     Der interne Wert bleibt 'community' — er steht so in tausenden
     Zeilen der Datenbank; umbenannt wird, was Menschen lesen. */
  community_year:  { alt: true, abo: true, interval:'year',  stunden: 0, preis: 144, tier:'community', label: 'Lernclub',
    desc: 'Die ganze Lernplattform: Kursbibliothek A1–C1, Vokabeltrainer, regelmäßiger Podcast und Community-Chat. Jahresmitgliedschaft (12 Monate).' },
  community_month: { abo: true, interval:'month', stunden: 0, preis: 16,  tier:'community', label: 'Lernclub',
    desc: 'Die ganze Lernplattform ohne Sprechclub: Kursbibliothek A1–C1, Vokabeltrainer, regelmäßiger Podcast und Community-Chat. Monatlich kündbar.' },
  // --- NEU ab 08/2026: Premium zum Seitenpreis (49 € / 37 € im Jahresabo). Das alte 149-€-Premium bleibt fuer Bestandskunden. ---
  /* ACHTUNG, stunden: 8 ist hier KEINE Stundenzahl fuers Buchen —
     Premium bucht unbegrenzt, book_class fragt bei einem Abo gar nicht
     nach Guthaben. Die 8 steuert nur noch zwei Dinge: pass_until
     (Zugang zur Lernplattform) und das Amanda-Minutenbudget. Wer sie
     auf 0 setzt, nimmt den Premium-Mitgliedern versehentlich den
     Plattformzugang. Guthaben bekommen sie seit dem 13.10.2026 keines
     mehr: apply_pending_purchases ueberspringt die Gutschrift fuer
     alle premium-Plaene, und grant() bucht bei einem Abo 0 Stunden.

     In KEINEN kundenseitigen Text darf diese Zahl geraten. Genau das
     ist am 13.10.2026 passiert: 27 Kaufbestaetigungen sprachen von
     "8 LIVE-Stunden", weil die Mail stunden aus der Metadaten las.
     Die Richtigstellung liegt in api/korrektur-premium-mail.js. */
  premium_month:   { abo: true, interval:'month', stunden: 8, preis: 49,  tier:'premium', label: 'Sprechclub',
    desc: 'Alles aus dem Lernclub + Sprechclub: täglich von Montag bis Sonntag mit echten Menschen Deutsch sprechen, unbegrenzt. Monatlich kündbar.' },
  /* Das halbe Jahr: EINE Zahlung alle sechs Monate, danach verlaengert
     es sich zum selben Preis. Darum interval 'month' mit
     intervallAnzahl 6 und nicht etwa monate: 6 - das waere eine
     Mindestlaufzeit, die das Kuendigen ausblendet. Wer ein halbes Jahr
     im Voraus bezahlt hat, soll die Verlaengerung jederzeit abstellen
     koennen; der bezahlte Zeitraum bleibt ihr ohnehin. */
  premium_6m:      { abo: true, interval:'month', intervallAnzahl: 6, stunden: 8, preis: 834, tier:'premium', label: 'Sprechclub · 6 Monate',
    desc: 'Alles aus dem Lernclub + Sprechclub: täglich von Montag bis Sonntag mit echten Menschen Deutsch sprechen, unbegrenzt. Eine Zahlung für sechs Monate, danach verlängert es sich automatisch — jederzeit kündbar.' },
  premium_year:    { alt: true, abo: true, interval:'year',  stunden: 8, preis: 468, tier:'premium', label: 'Sprechclub',
    desc: 'Alles aus dem Lernclub + Sprechclub: täglich von Montag bis Sonntag mit echten Menschen Deutsch sprechen, zu spannenden Themen. Jahresmitgliedschaft (12 Monate, 39 € pro Monat).' },
  premium:         { abo: true, interval:'month', stunden: 8, preis: 149, tier:'premium',  label: 'Sprechclub',
    desc: 'Alles aus dem Lernclub + Sprechclub: unbegrenzt LIVE-Stunden, sprechen mit echten Menschen.' },

  /* --- Premium Plus: der geschlossene Sprechclub bei Julia persoenlich ---
     8 Stunden im Monat. Drei Laufzeiten, und zu jeder zwei Zahlweisen:
     monatlich abbuchen oder die ganze Laufzeit sofort zahlen.

     Zur Mindestlaufzeit, ehrlich gesagt: Stripe kann bei monatlicher
     Abbuchung keine Bindung erzwingen. Wir merken uns das Enddatum in
     mindest_bis und blenden das Kuendigen bis dahin aus. Wer die ganze
     Laufzeit sofort zahlt, hat das Thema ohnehin nicht. */
  pp_m1: { abo: true, interval:'month', stunden: 8, preis: 149, tier:'premiumplus', label: 'Premium Plus · monatlich',
    monate: 1, desc: 'Geschlossener Sprechclub mit Julia persönlich. 8 Stunden im Monat. Monatlich kündbar.' },
  pp_m3: { abo: true, interval:'month', stunden: 8, preis: 129, tier:'premiumplus', label: 'Premium Plus · 3 Monate',
    monate: 3, desc: 'Geschlossener Sprechclub mit Julia persönlich. 8 Stunden im Monat. Mindestlaufzeit 3 Monate, danach monatlich kündbar.' },
  pp_m6: { abo: true, interval:'month', stunden: 8, preis: 99,  tier:'premiumplus', label: 'Premium Plus · 6 Monate',
    monate: 6, desc: 'Geschlossener Sprechclub mit Julia persönlich. 8 Stunden im Monat. Mindestlaufzeit 6 Monate, danach monatlich kündbar.' },

  pp_e1: { abo: false, stunden: 8,  preis: 149, tier:'premiumplus', label: 'Premium Plus · 1 Monat im Voraus', monate: 1 },
  pp_e3: { abo: false, stunden: 24, preis: 387, tier:'premiumplus', label: 'Premium Plus · 3 Monate im Voraus', monate: 3 },
  pp_e6: { abo: false, stunden: 48, preis: 594, tier:'premiumplus', label: 'Premium Plus · 6 Monate im Voraus', monate: 6 },
};

/* Premium: Der regulaere Preis ist seit dem 3.11.2026 139 EUR im Monat.
   Julia: "Preis bei Premium setzen wir hoeher bitte auf 139 Euro (Wir
   werden anfang dezember dann einen Rabatt anbieten)". Der Preis gilt
   nur fuer NEUE Abos: jedes Abo bekommt bei Stripe seinen eigenen
   Preis mit (price_data), Aenderungen hier erreichen ein laufendes
   Abo nie. Wer im Oktober zu 49 EUR gekauft hat, zahlt weiter 49.

   Davor galt: 99 EUR im Monat bzw. 1199 EUR im Jahr.
   Im Oktober 2026 gibt es den Startrabatt fuer die Ersten:
     Monatsabo  49 EUR   (rund die Haelfte von 99 EUR)
     Jahresabo 468 EUR   (= 39 EUR pro Monat, rund 60 Prozent unter 1199 EUR)
   Wer bis zum Ende des 31.10.2026 bucht, behaelt diesen Preis dauerhaft —
   das Abo bekommt seinen eigenen Preis mit (price_data), spaetere
   Aenderungen hier erreichen es nicht mehr.
   Ab dem 1.11.2026 (Berliner Zeit) gilt fuer NEUE Abos der Normalpreis. */
const PREMIUM_REGULAER_AB = Date.parse('2026-11-01T00:00:00+01:00');
const PREMIUM_REGULAER = { premium_month: { preis: 139 }, premium_year: { preis: 999, proMonat: 83 } };
function aktuellerPlan(id){
  const p = PLANS[id];
  /* Black Week: Premium im Monat kostet 99 statt 139. Der Preis haengt
     hier und nicht im Browser, sonst koennte ihn jeder selbst setzen.
     Weil jedes Abo bei Stripe seinen eigenen Preis mitbekommt
     (price_data), behaelt ihn danach jeder dauerhaft - genau wie beim
     Startrabatt im Oktober. Julia, 12.11.2026: der Rabatt gilt
     dauerhaft fuer alle, die in der Aktionswoche kaufen. */
  if (p && id === 'premium_month' && aktionLaeuft()) {
    return Object.assign({}, p, { preis: AKTION_PREIS });
  }
  /* Dasselbe fuers halbe Jahr: 399 statt 834. Auch dieser Preis haengt
     hier und nicht im Browser. */
  if (p && id === 'premium_6m' && aktionLaeuft()) {
    return Object.assign({}, p, { preis: AKTION_PREIS_6M });
  }
  /* Ab 1.12.: Halbjahr 30 % guenstiger (583 statt 834), Julia 26.11. */
  if (p && id === 'premium_6m' && Date.now() >= TUEREN_AUF) {
    return Object.assign({}, p, { preis: HALBJAHR_PREIS_AB_0112 });
  }
  const r = PREMIUM_REGULAER[id];
  if (!p || !r || Date.now() < PREMIUM_REGULAER_AB) return p;
  /* Im Text steht "39 € pro Monat" mit Eurozeichen — gesucht wurde
     bis zum 05.10.2026 nach "39 EUR pro Monat". Das Ersetzen lief ins
     Leere: ab dem 1. November haette im Stripe-Fenster "39 € pro
     Monat" gestanden, waehrend 999 € abgebucht werden. Jetzt wird die
     Zahl gesucht, egal wie die Waehrung danebensteht. */
  const desc = r.proMonat
    ? p.desc.replace(/39\s*(?:\u20ac|EUR)\s*pro Monat/, r.proMonat + ' \u20ac pro Monat')
    : p.desc;
  return Object.assign({}, p, { preis: r.preis, desc });
}

/* Bis wann darf nicht gekuendigt werden? Nur bei den Abos mit Bindung. */
function mindestBis(plan){
  if (!plan || !plan.abo || !plan.monate || plan.monate < 2) return '';
  const d = new Date();
  d.setMonth(d.getMonth() + plan.monate);
  return d.toISOString().slice(0, 10);
}

/* ------------------------------------------------------------------
   Kurse aus der Kursbibliothek

   kurse.html und kurs.html schicken seit jeher { courseId, userId,
   email }. Gelesen wurde hier aber nur passId/packageId — jede dieser
   Anfragen lief in "unknown_plan" und kam als HTTP 400 zurueck. Die
   Seite zeigte dann nur "Konnte den Kurs nicht starten."

   Folge: Es konnte nie jemand einen Kurs starten. Die Tabelle
   enrollments war am 09.10.2026 komplett leer, und von den 17
   Lektionen in "Alltag & Integration" waren fuer alle ausser den
   zwei Gratis-Vorschauen gesperrt — auch fuer zahlende Mitglieder.

   Regeln hier:
   - Gratiskurs (price_cents 0)  -> sofort freischalten
   - Mitglied mit gueltigem Zugang -> sofort freischalten, denn die
     Kursbibliothek ist ausdruecklich Teil von Community und Premium
     ("Die ganze Lernplattform: Kursbibliothek A1-C1 ...")
   - sonst -> Stripe-Einmalkauf; freigeschaltet wird im Webhook
------------------------------------------------------------------ */
const ZUGANG_STATUS = ['aktiv', 'urlaub', 'pause'];
const ZUGANG_TIER = ['community', 'premium', 'premiumplus'];

async function kursCheckout(req, res, stripe, site) {
  const { courseId, userId, email } = (req.body || {});
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return res.status(500).json({ error: 'supabase_not_configured' });
  if (!userId) return res.status(401).json({ error: 'nicht_angemeldet' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: kurs, error: kursFehler } = await sb
    .from('courses')
    .select('id, slug, title, price_cents, is_published, thumbnail_url')
    .eq('id', courseId)
    .maybeSingle();
  if (kursFehler) return res.status(500).json({ error: 'kurs_lesen_fehlgeschlagen' });
  if (!kurs || !kurs.is_published) return res.status(404).json({ error: 'kurs_nicht_gefunden' });

  async function freischalten(quelle, sitzung) {
    const { error } = await sb.rpc('grant_enrollment', {
      p_user_id: userId, p_course_id: kurs.id, p_source: quelle, p_session: sitzung || null,
    });
    if (error) throw new Error('grant_enrollment: ' + error.message);
  }

  const preis = Number(kurs.price_cents || 0);
  if (preis <= 0) {
    await freischalten('gratis', null);
    return res.status(200).json({ enrolled: true, slug: kurs.slug });
  }

  const { data: profil } = await sb
    .from('profiles')
    .select('status, tier, is_admin, is_teacher, pass_until, credits')
    .eq('id', userId)
    .maybeSingle();
  const mitglied = !!profil && (
    profil.is_admin || profil.is_teacher ||
    (ZUGANG_TIER.includes(profil.tier || '') && ZUGANG_STATUS.includes(profil.status || '')) ||
    (profil.pass_until && new Date(profil.pass_until) > new Date())
  );
  if (mitglied) {
    await freischalten('mitgliedschaft', null);
    return res.status(200).json({ enrolled: true, slug: kurs.slug, grund: 'mitgliedschaft' });
  }

  const sitzung = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: email || undefined,
    client_reference_id: userId,
    allow_promotion_codes: true,
    locale: 'auto',
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'eur',
        unit_amount: preis,
        product_data: {
          name: kurs.title,
          images: kurs.thumbnail_url ? [kurs.thumbnail_url] : undefined,
        },
      },
    }],
    metadata: { kurs_id: kurs.id, kurs_slug: kurs.slug, user_id: userId },
    success_url: `${site}/kurs.html?kurs=${encodeURIComponent(kurs.slug)}&kauf=ok`,
    cancel_url: `${site}/kurse.html`,
  });
  return res.status(200).json({ url: sitzung.url });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.STRIPE_SECRET_KEY) return res.status(500).json({ error: 'stripe_not_configured' });

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  async function createSafe(params){
    try { return await stripe.checkout.sessions.create(params); }
    catch(e){
      if (params.payment_method_types && params.payment_method_types.includes('paypal')){
        const p2 = Object.assign({}, params, { payment_method_types: params.payment_method_types.filter(m=>m!=='paypal') });
        return await stripe.checkout.sessions.create(p2);
      }
      throw e;
    }
  }
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  // Kursbibliothek: eigener Weg, eigene Preise aus der Datenbank.
  if (req.body && req.body.courseId) {
    try { return await kursCheckout(req, res, stripe, site); }
    catch (e) {
      console.error('kursCheckout', e);
      return res.status(500).json({ error: 'kurs_checkout_fehlgeschlagen' });
    }
  }

  try {
    const { packageId, passId, userId, email, embedded, trial, jahresstart } = (req.body || {});
    const id = passId || packageId;
    let plan = aktuellerPlan(id);
    /* Jahresstart (Julia 16.12.2026): Option 1 - jetzt zahlen, Start 02.01.2027,
       30 % (Monat) bzw. 50 % (6 Monate) dauerhaft per Stripe-Coupon auf den
       regulaeren Preis. Nur solange die Aktion laeuft (17.12.-01.01.). */
    /* Julia 16.12.: „überall gleich“ - waehrend der Aktion ist der Jahresstart
       der Normalfall fuer jeden Sprechclub-Kauf (Startseite, Preisseite, Konto,
       Pop-up …). Nur der Knopf „3 Tage kostenlos testen“ sagt ausdruecklich
       jahresstart:false bzw. trial:true und bekommt die Testzeit zum Normalpreis. */
    const willJs = jahresstart === true || (jahresstart !== false && trial !== true);
    const jsCoupon = (willJs && jahresstartLaeuft() && plan && plan.tier === 'premium')
      ? (JAHRESSTART_COUPON[id] || null) : null;
    if (jsCoupon) plan = Object.assign({}, plan, { preis: JAHRESSTART_GRUNDPREIS[id] });
    if (!plan) return res.status(400).json({ error: 'unknown_plan' });
    /* Tueren zu: der Sprechclub laesst sich nicht kaufen, egal ueber
       welche Seite jemand kommt. Der Riegel liegt bewusst hier und
       nicht nur in der Oberflaeche — eine alte Seite im Browser-Cache,
       ein gespeicherter Link oder eine Unterseite, die jemand beim
       Umbauen uebersehen hat, kaeme sonst durch. Die Community bleibt
       offen. */
    /* Julia, 3.11.2026: "Nur die Warteliste." — und am 7.11.2026:
       "Die Basis community kann man immer kaufen also das
       abonnieren." Der Riegel gilt also nur noch fuer Premium. Dort
       kommt gar keine Kasse zustande, auch nicht ueber einen alten
       Link oder einen Knopf, der irgendwo stehen geblieben ist. */
    if (premiumPausiert() && istSprechclubPlan(id)) {
      return res.status(403).json({ error: 'verkauf_pausiert',
        hinweis: 'Gerade kann man noch nicht buchen. Trag dich auf die Warteliste ein, '
          + 'dann melden wir uns bei dir, sobald es losgeht: '
          + 'https://www.deutschoderwas-club.de/index.html#warteliste' });
    }
    if (istSprechclubPlan(id) && tuerenZu()) {
      return res.status(403).json({ error: 'tueren_zu',
        hinweis: 'Die Anmeldung für den Sprechclub ist gerade geschlossen. '
          + 'Trag dich so lange auf die Warteliste ein, '
          + 'dann bekommst du als Erste Bescheid: https://www.deutschoderwas-club.de/index.html#warteliste' });
    }
    if (plan.alt) return res.status(400).json({ error: 'plan_abgelaufen',
      hinweis: 'Diesen Pass gibt es nicht mehr. Die aktuellen Preise stehen auf deutschoderwas-club.de/preise.' });
    // userId optional: "erst zahlen, dann anmelden" wird per E-Mail zugeordnet (webhook + pending_purchases).

    /* Die Kasse soll nach deutschoderwas aussehen und nicht nach einem
       anonymen Bezahlfenster: Markenbild am Produkt, Sprache nach dem
       Browser der Kaeuferin, und ein Satz ueber dem Bezahlknopf. Logo,
       Farben und Schriftart der Kasse stellt Julia im Stripe-Konto ein
       (Einstellungen - Unternehmen - Branding), das geht nicht ueber
       die Schnittstelle. */
    const MARKENBILD = `${site}/start-bilder/stripe-sprechclub.jpg`;
    const common = {
      customer_email: email || undefined,
      client_reference_id: userId || undefined,
      allow_promotion_codes: true,
      locale: 'auto',
      custom_text: {
        submit: {
          /* Wichtigster Satz der ganzen Kasse: der Zugang wird ueber die
             E-Mail-Adresse zugeordnet. Wer hier mit einer anderen Adresse
             zahlt als er sich spaeter anmeldet, steht vor einer leeren
             Plattform - genau das soll dieser Hinweis verhindern. */
          message: plan.tier
            ? 'Melde dich anschließend mit genau der E-Mail-Adresse an, mit der du hier bezahlst. Direkt nach der Zahlung hast du den vollen Zugang zur Plattform.'
            : 'Zahle mit der E-Mail-Adresse deines Kontos — deine Stunden stehen sofort danach darin bereit.'
        }
      },
    };
    if (embedded) {
      // Eingebettete Bezahlung direkt auf deutschoderwas-club.de (Stripe Embedded Checkout)
      common.ui_mode = 'embedded';
      /* Nach der Zahlung dorthin, wo es weitergeht: Wer noch kein Konto hat
         (Community/Premium ohne userId), muss sich zuerst registrieren —
         sonst landet er im Schuelerbereich, zu dem er noch keinen Zugang
         hat. Wer eingeloggt gekauft hat, geht zurueck ins Konto.
         Dieselbe Regel wie bei success_url unten. */
      common.return_url = (plan.tier && !userId)
        ? `${site}/index.html?register=1&sid={CHECKOUT_SESSION_ID}`
        : `${site}/konto.html?bezahlt=1&session_id={CHECKOUT_SESSION_ID}`;
    } else {
      // Community/Premium (tier): nach Zahlung direkt zur Registrierung mit der bezahlten E-Mail.
      // Neu-Kaeufer ohne Konto -> Registrierung. Wer schon eingeloggt ist
      // (z. B. Community-Mitglied beim Upgrade auf Premium) -> zurueck in den Schuelerbereich.
      common.success_url = (plan.tier && !userId)
        ? `${site}/index.html?register=1&sid={CHECKOUT_SESSION_ID}`
        : `${site}/konto.html?bezahlt=1`;
      common.cancel_url = `${site}/#preise`;
    }

    let session;
    if (plan.abo) {
      // Probestunde nur EINMAL pro Person. Wer schon je eine Testphase ODER (auch gekündigt)
      // schon irgendein Abo bei Stripe hatte, zahlt sofort – kein erneutes 7-Tage-Trial.
      let trialDays = (trial === false) ? 0 : 7; // "Sofort starten" => sofort zahlen, kein Test
      if (plan.tier) trialDays = 0; // Community/Premium: keine Testphase
      /* Julia, 26.11.2026: ab 1.12. Sprechclub monatlich 3 Tage kostenlos,
         danach automatisch 139 EUR. Halbjahr ebenso (Julia 21:41). Nur einmal
         pro Person. Lernclub und Black-Week-Preise bleiben ohne Testzeit. */
      const istTestzeitPlan = plan.tier === 'premium' && TESTZEIT_PLAENE.includes(id) && testzeitAktiv();
      if (istTestzeitPlan && trial !== false) trialDays = TESTZEIT_TAGE;
      if (jsCoupon) trialDays = 0;   // Jahresstart: sofort zahlen, Laufzeit ab 02.01.
      try {
        if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
          const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
          // 1) Schon mal eine Probestunde gehabt? (schnelle Prüfung über credit_log)
          if (userId) {
            const { data: prev } = await sb.from('credit_log').select('id').eq('user_id', userId).like('reason', 'trial:%').limit(1);
            if (prev && prev.length) trialDays = 0;
          }
          /* Testzeit nur fuer wirklich Neue: wer schon je etwas gekauft hat
             (Fruehbucher, Black Week, Altschueler mit Stundenpaketen,
             Gekuendigte), bekommt keine 3 Tage. Gesucht wird ueber das
             Konto UND ueber die E-Mail - wer ohne Anmeldung zur Kasse geht,
             hat keine userId. */
          if (trialDays > 0 && istTestzeitPlan) {
            let uid = userId || null;
            if (!uid && email) {
              const { data: pe } = await sb.from('profiles').select('id').ilike('email', String(email).trim()).maybeSingle();
              if (pe) uid = pe.id;
            }
            if (uid) {
              /* 10.12.2026 Julia: „Wer schon Mitglied war, zahlt sofort den
                 ganzen Betrag.“ Frueher nur trial/abo/kauf geprueft - 14 alte
                 Mitglieder (purchase, migration, Buchungen) waeren durchgerutscht.
                 Jetzt: JEDER Eintrag im Guthaben-Log oder jede Buchung = war schon da. */
              const { data: frueher } = await sb.from('credit_log').select('id').eq('user_id', uid).limit(1);
              if (frueher && frueher.length) trialDays = 0;
              if (trialDays > 0) {
                const { data: gebucht } = await sb.from('bookings').select('id').eq('user_id', uid).limit(1);
                if (gebucht && gebucht.length) trialDays = 0;
              }
              const { data: pt } = await sb.from('profiles').select('tier').eq('id', uid).maybeSingle();
              if (pt && pt.tier) trialDays = 0;   // laeuft gerade schon eine Mitgliedschaft
            }
            if (trialDays > 0 && email) {
              const { data: pp } = await sb.from('pending_purchases').select('id').ilike('email', String(email).trim()).limit(1);
              if (pp && pp.length) trialDays = 0;
            }
          }
          // 2) Schon mal IRGENDEIN Abo bei Stripe gehabt – auch ein gekündigtes? -> keine neue Probestunde
          if (trialDays > 0) {
            const { data: prof } = userId ? await sb.from('profiles').select('stripe_customer_id').eq('id', userId).maybeSingle() : { data: null };
            const custIds = [];
            if (prof && prof.stripe_customer_id) custIds.push(prof.stripe_customer_id);
            if (!custIds.length && email) {
              try { const list = await stripe.customers.list({ email, limit: 10 }); (list.data || []).forEach(c => custIds.push(c.id)); } catch (e) {}
            }
            for (const cid of custIds) {
              try {
                const subs = await stripe.subscriptions.list({ customer: cid, status: 'all', limit: 1 });
                if (subs.data && subs.data.length) { trialDays = 0; break; }
              } catch (e) {}
            }
          }
        }
      } catch (e) { console.error('trial-check', e); }

      const zugangAb = jsCoupon ? JAHRESSTART_START : (plan.tier ? startDatum(plan.tier) : null);
      /* Julia am 18.10.2026, mit einem Bildschirmfoto aus Stripe:
         "Das hier z.B warum 8 Stunden???? Wir haben keine Abos mehr mit
         8 Stunden. Wir haben nur Unlimited Premium."

         Sie hatte recht, und das Feld war schon einmal teuer: aus
         demselben stunden:8 sind am 13.10.2026 27 Kaufbestaetigungen
         mit "8 LIVE-Stunden" entstanden. Bei einer Mitgliedschaft
         bedeutet die Zahl NICHTS — sie wird weder fuer Guthaben
         (grant bucht bei einem Abo 0) noch fuer Amanda (das haengt an
         profiles.amanda_minuten) noch fuer den Plattformzugang
         (pass_until kommt aus den Datumsrechnungen) gebraucht. Sie
         stand nur da und behauptete etwas.

         Also steht sie bei Mitgliedschaften gar nicht mehr in den
         Metadaten. Die alten Stundenpaesse behalten sie, dort ist sie
         echt. */
      const istMitgliedschaft = !!plan.tier;
      const metaBasis = { userId, plan: id, tier: plan.tier || '',
                          zugang_ab: zugangAb || '', mindest_bis: mindestBis(plan) };
      if (!istMitgliedschaft) metaBasis.stunden = String(plan.stunden);
      /* start_ab liest der Webhook: er schiebt die Laufzeit auf den 02.01.
         (naechste Abbuchung 02.02. bzw. 02.07.) und sperrt das Buchen bis dahin. */
      if (jsCoupon) { metaBasis.start_ab = JAHRESSTART_START; metaBasis.aktion = 'jahresstart'; }
      const subData = { metadata: { ...metaBasis } };
      if (trialDays > 0) subData.trial_period_days = trialDays; // nur Neue bekommen die Testzeit
      if (trialDays > 0 && istTestzeitPlan) subData.metadata.testzeit = String(trialDays);
      /* Ab wann wird abgebucht? Genau das Datum, das Stripe nimmt:
         jetzt + Testtage. Steht so in der Kasse, damit niemand ueberrascht ist. */
      const abbuchungTxt = trialDays > 0 && istTestzeitPlan
        ? new Date(Date.now() + trialDays * 86400000).toLocaleDateString('de-DE',
            { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric' })
        : '';

      /* Der Rueckfall, falls einem Plan die Beschreibung fehlt. Fuer eine
         Mitgliedschaft darf hier NIE plan.stunden landen: das Feld ist ein
         internes Budget (pass_until, Amanda-Minuten) und keine Stundenzahl
         fuers Buchen. Genau diese Verwechslung hat am 13.10.2026 27 Leuten
         "8 LIVE-Stunden" versprochen. Premium ist unbegrenzt. */
      let abodesc = plan.desc || (plan.tier
        ? 'Alles aus Community + Sprechclub: unbegrenzt LIVE-Stunden · Üben 24/7, Amanda & Community inklusive'
        : `${plan.stunden} LIVE-Stunden pro Monat · Üben 24/7, Amanda & Community inklusive`);
      if (plan.tier === 'premium' && zugangAb) {
        // Vorverkauf: jetzt zahlen, Laufzeit ab 1.11. — naechste Zahlung 1.12. bzw. 1.11. im Folgejahr.
        abodesc += (plan.interval === 'year')
          ? ' — Willkommenspreis, bleibt dauerhaft. Der Sprechclub startet am 01.11.2026, die nächste Zahlung ist erst am 01.11.2027.'
          : ' — Willkommenspreis, bleibt dauerhaft. Der Sprechclub startet am 01.11.2026, die nächste Zahlung ist erst am 01.12.2026.';
      } else if (zugangAb) {
        const dd = zugangAb.split('-');
        abodesc += ` — Start am ${dd[2]}.${dd[1]}.${dd[0]}: Die Laufzeit beginnt an diesem Tag.`;
      }
      const rhythmus = (plan.intervallAnzahl === 6) ? 'danach alle 6 Monate' : 'danach jeden Monat';
      if (abbuchungTxt) {
        /* Julias wichtigster Punkt: ganz klar sagen, dass nach 3 Tagen
           abgebucht wird - im Produkttext UND direkt ueber dem Knopf. */
        abodesc = `3 Tage kostenlos. Am ${abbuchungTxt} buchen wir automatisch ${plan.preis} € ab, ${rhythmus}. `
          + `Wenn du nicht weitermachen willst, kündige vor dem ${abbuchungTxt} in deinem Schülerbereich.`;
        common.custom_text = { submit: { message:
          `Heute zahlst du 0 €. Am ${abbuchungTxt} buchen wir automatisch ${plan.preis} € ab, ${rhythmus}. `
          + `Vorher jederzeit kündbar. Melde dich danach mit genau dieser E-Mail-Adresse an.` } };
      }
      if (jsCoupon) {
        const proz = JAHRESSTART_PROZENT[id];
        const netto = JAHRESSTART_NETTO[id];
        const nettoTxt = (netto % 1 === 0 ? String(netto) : netto.toFixed(2).replace('.', ',')) + ' €';
        const halb = plan.intervallAnzahl === 6;
        const naechste = halb ? '2. Juli 2027' : '2. Februar 2027';
        abodesc = `Jahresstart −${proz} %: ${nettoTxt} statt ${plan.preis} € ${halb ? 'für 6 Monate' : 'im Monat'}, dauerhaft. `
          + `Der Unterricht im Club startet am 2. Januar 2027 – deine bezahlte Zeit beginnt erst dann. `
          + `Nächste Abbuchung am ${naechste}, ${halb ? 'danach alle 6 Monate' : 'danach jeden Monat'}. Jederzeit kündbar.`;
        common.custom_text = { submit: { message:
          `Heute zahlst du ${nettoTxt}. Deine Mitgliedschaft startet am 2. Januar 2027, die nächste Abbuchung ist am ${naechste}. `
          + `Melde dich danach mit genau dieser E-Mail-Adresse an.` } };
        delete common.allow_promotion_codes;   // Stripe erlaubt nicht beides
        common.discounts = [{ coupon: jsCoupon }];
      }
      session = await createSafe({
        ...common,
        mode: 'subscription',
        payment_method_types: ['card', 'paypal'], // Karte (inkl. Apple/Google Pay) + PayPal - kein Stripe Link
        line_items: [{
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: plan.preis * 100,
            /* intervallAnzahl: ohne sie macht Stripe aus jedem Plan
               einen Monatstakt - aus dem Halbjahr fuer 399 EUR waere
               ein Monatsabo fuer 399 EUR geworden. */
            recurring: { interval: plan.interval || 'month',
                         interval_count: plan.intervallAnzahl || 1 },
            product_data: { name: `deutschoderwas Club – ${plan.label}`, description: abodesc, images: [MARKENBILD] },
          },
        }],
        subscription_data: subData,
        metadata: { ...metaBasis, kind: 'abo', trial: trialDays > 0 ? '1' : '0', testzeit: (trialDays > 0 && istTestzeitPlan) ? String(trialDays) : '' },
      });
    } else {
      // Einmalkauf (Spar Pass)
      session = await createSafe({
        ...common,
        mode: 'payment',
        payment_method_types: ['card', 'klarna', 'paypal'], // Karte + Klarna + PayPal - kein Stripe Link
        line_items: [{
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: plan.preis * 100,
            product_data: { name: `deutschoderwas Club – ${plan.label}`, description: `${plan.stunden} LIVE-Stunden`, images: [MARKENBILD] },
          },
        }],
        payment_intent_data: { metadata: { userId, plan: id, credits: String(plan.stunden) } },
        metadata: { userId, plan: id, credits: String(plan.stunden), kind: 'einmal' },
      });
    }

    if (embedded) {
      return res.status(200).json({
        clientSecret: session.client_secret,
        publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || ''
      });
    }
    return res.status(200).json({ url: session.url });
  } catch (e) {
    console.error('create-checkout', e);
    return res.status(500).json({ error: 'checkout_failed', detail: String(e.message || e) });
  }
}
