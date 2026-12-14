// Täglicher Sammel-Cron (1 Eintrag wegen Vercel-Cron-Limit): löst Erinnerungen + Geburtstags-Mails aus.
// Wird von vercel.json crons täglich aufgerufen. Ruft die bestehenden Endpoints serverseitig auf.
export default async function handler(req, res) {
  const base = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  // 'auto-nachbereitung' ist hier das Sicherheitsnetz: Der 15-Minuten-Lauf
  // macht die Arbeit, aber faellt der einmal aus, greift spaetestens dieser
  // taegliche Aufruf und holt die liegengebliebenen Stunden nach.
  const eps = ['send-reminders', 'send-birthdays', 'send-miss-you', 'send-masterclass', 'send-register-reminder', 'monatsstunden', 'auto-nachbereitung'];
  // Abgleich der Mitgliedschaften mit Stripe — braucht den internen Schlüssel.
  // freischalten?alle=1 ist das Sicherheitsnetz: Wer bezahlt hat und
  // trotzdem nicht bestätigt ist, kommt hier hinein. Niemand soll je
  // wieder tagelang vor der Tür stehen, obwohl das Geld geflossen ist.
  /* Julia, 19.10.2026: "bei allen zukünftigen Käufen die bis zum 01.11
     eingehen da auch so machen" — gemeint ist: wer vor dem Start kauft,
     zahlt erst am 01.12. wieder (Jahresabo am 01.11.2027).

     Im Normalfall erledigt das die Kasse selbst (laufzeitAbStart im
     Webhook). Dieser Lauf ist das Netz darunter: Faellt der Webhook
     wieder aus — er war vom 16. bis zum 19.10. tot, ohne dass es jemand
     merkte —, zieht der naechtliche Lauf die Abbuchung spaetestens am
     naechsten Morgen gerade. Er verschiebt ausschliesslich nach hinten
     und fasst nur Kaeufe von vor dem 1. November an; danach laeuft er
     ins Leere. */
  /* 'tagesbericht' steht bewusst ganz hinten: Er zaehlt nur, was in der
     Datenbank steht, und die ist erst richtig, nachdem
     pruefe-mitgliedschaften mit Stripe abgeglichen hat.

     Julia, 31.10.2026: "Du musst mir jeden Tag berichten per E-Mail,
     was der Stand der Dinge ist ... so dass keine Menschen drin
     bleiben, die nicht bezahlt haben." Die Mail aus dem Abgleich kommt
     nur, wenn etwas passiert ist — an einem ruhigen Tag weiss man dann
     nicht, ob nichts war oder ob der Lauf ausgefallen ist. Dieser
     Bericht kommt jeden Morgen, auch wenn nichts war. */
  /* 'stunden-woerter' (11.11.2026): fuellt die Wortliste jeder Stunde
     aus ihrer Unterrichtsseite, damit der Vokabeltrainer fuer jede
     gebuchte Stunde Woerter hat, auch ohne Tafel-Nachbereitung. */
  /* ki-team-planen haelt den Chat von Mila, Tom und Amanda gefuellt:
     Der Vorrat von Hand geplanter Beitraege war am 13.11.2026 zu Ende,
     seitdem lief der Veroeffentlicher taeglich ins Leere. */
  const intern = ['stunden-woerter', 'pruefe-mitgliedschaften', 'freischalten?alle=1', 'abbuchung-verschieben', 'ki-team-planen', 'tagesbericht'];
  const ran = {};
  for (const e of eps) {
    try { const r = await fetch(base + '/api/' + e); ran[e] = r.status; }
    catch (err) { ran[e] = String((err && err.message) || err); }
  }

  for (const e of intern) {
    try {
      const r = await fetch(base + '/api/' + e, { headers: { 'x-intern': process.env.CRON_SECRET || '' } });
      ran[e] = r.status;
    } catch (err) { ran[e] = String((err && err.message) || err); }
  }

  /* Julia 14.12.2026: Hausaufgaben automatisch korrigieren – Sicherheitsnetz für Abgaben der letzten
     2 Tage ohne Korrektur. Läuft als eigener Aufruf; wir warten höchstens 15 s, damit der Rest nicht wartet. */
  try {
    const r = await fetch(base + '/api/ha-nachholen?tage=2&max=8', { headers: { 'x-intern': process.env.CRON_SECRET || '' }, signal: AbortSignal.timeout(15000) });
    ran['ha-nachholen'] = r.status;
  } catch (err) { ran['ha-nachholen'] = 'läuft weiter'; }

  /* Julias 5-Minuten-Podcast: vier neue Folgen (A2, B1, B2, C1).

     Julia, 9.11.2026: "bitte Podcast regelmäßig A2-C1 jeden
     Montag-Mittwoch und Freitag machen und hochladen für alle
     Niveaus."

     Bis dahin wurde jeden Tag geschrieben. Das waren sieben Themen
     die Woche, von denen die Haelfte nie eingesprochen wurde — und
     jedes kostet Guthaben. Jetzt nur noch an drei Tagen.

     Das Einsprechen laeuft weiter JEDEN Tag: ein Entwurf vom Montag
     kann dienstags fertig werden, und wer am Dienstag nachsieht, soll
     ihn dann auch hoeren koennen. Nur geschrieben wird seltener. */
  /* Adressen, die Brevo beim ersten Versuch nicht angenommen hat,
     taeglich nachreichen. Julia, 11.11.2026: "keine adresse verloren". */
  try {
    await fetch(base + '/api/leads-nach-brevo', {
      headers: { 'x-intern': process.env.CRON_SECRET || '' },
      signal: AbortSignal.timeout(8000)
    });
    ran['leads-nach-brevo'] = 'angestossen';
  } catch (err) { ran['leads-nach-brevo'] = 'angestossen'; }

  const kurz = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin', weekday: 'short'
  }).format(new Date());
  // Julia 26.11.2026: zwei Podcast-Tage pro Woche (je 4 Folgen), Dienstag + Freitag.
  const SCHREIBTAGE = ['Tue', 'Fri'];
  const heuteSchreiben = SCHREIBTAGE.includes(kurz);

  if (heuteSchreiben) {
    // Nur anstoßen, nicht abwarten — der Generator braucht länger, als
    // dieser Sammel-Cron laufen darf, und arbeitet danach allein weiter.
    try {
      await fetch(base + '/api/generate-podcast', {
        method: 'POST',
        headers: { 'x-intern': process.env.CRON_SECRET || '' },
        // 1,5 Sekunden waren zu knapp — der Aufruf wurde abgebrochen,
        // bevor der Generator lief. Acht Sekunden stoßen ihn sicher an.
        signal: AbortSignal.timeout(8000)
      });
      ran['generate-podcast'] = 'angestossen';
    } catch (err) {
      ran['generate-podcast'] = 'angestossen';   // Zeitüberschreitung ist hier der Normalfall
    }
    /* Die Ankuendigung im Chat. Sie laeuft hier mit und ausserdem
       stuendlich, weil der Ton erst spaeter fertig wird — der Endpunkt
       ist absichtlich mehrfach aufrufbar und legt je Tag nur einen
       Beitrag an. */
    try {
      await fetch(base + '/api/podcast-ankuendigen', {
        headers: { 'x-intern': process.env.CRON_SECRET || '' }, signal: AbortSignal.timeout(8000)
      });
      ran['podcast-ankuendigen'] = 'angestossen';
    } catch (err) { ran['podcast-ankuendigen'] = 'angestossen'; }
  } else {
    ran['generate-podcast'] = 'heute nicht (nur Mo, Mi, Fr)';
    /* Kein Schreibtag — aber liegengebliebene Entwuerfe trotzdem
       einsprechen. Sonst wartet eine fertige Folge bis zum naechsten
       Schreibtag auf ihre Stimme. */
    try {
      await fetch(base + '/api/podcast-audio', {
        headers: { 'x-intern': process.env.CRON_SECRET || '' },
        signal: AbortSignal.timeout(8000)
      });
      ran['podcast-audio'] = 'angestossen';
    } catch (err) {
      ran['podcast-audio'] = 'angestossen';
    }
  }

  return res.status(200).json({ ok: true, ran });
}
