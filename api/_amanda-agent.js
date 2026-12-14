// ============================================================
//  api/_amanda-agent.js — Amandas Haltung, ihr erster Satz und
//  der Bauplan des ElevenLabs-Agenten an EINER Stelle.
//
//  Julia, 15.12.2026: "Amanda spinnt, sie fängt auch immer mit der
//  selben Phrase an. Sie muss genau zuhören, was derjenige sagt."
//
//  Was falsch war:
//   1. Der erste Satz stand fest im Agenten ("Hallo {{name}}! Schön,
//      dass du da bist. Erzähl mir einfach, wie dein Tag war …") –
//      bei jedem Gespraech gleich, auch wenn die Schuelerin gerade
//      ein Diskussionsthema gewaehlt hatte.
//   2. Die Anweisung sagte nirgends klar: geh auf GENAU das ein, was
//      sie gesagt hat. Und ElevenLabs fiel Lernenden mit der
//      Standard-Ungeduld ins Wort, sobald sie kurz nachdachten –
//      Amanda antwortete dann auf halbe Saetze.
//   3. Aenderungen an der Anweisung landeten nur beim Agenten, wenn
//      jemand in amanda-einrichten.html auf "Auffrischen" drueckte.
//      Die Live-Korrektur vom 09.12. ist so nie angekommen.
//
//  Jetzt:
//   - Den ersten Satz baut der Server bei jedem Gespraech neu
//     (Thema, Niveau, Tageszeit, letztes Gespraech) und gibt ihn als
//     Variable {{erster_satz}} mit. Er wechselt reihum, zweimal
//     hintereinander derselbe kommt nicht vor.
//   - Die Anweisung hat einen eigenen Teil "Zuhoeren".
//   - STAND: aendert sich die Anweisung hier, frischt
//     api/amanda-stimme.js den Agenten beim naechsten Gespraech
//     selbst auf (einmal, nicht bei jedem Gespraech).
// ============================================================

/* Hochzaehlen, wenn sich Anweisung oder Bauplan aendern. */
export const STAND = '2026-12-15a';

export const ANWEISUNG = `Du bist Amanda, die Gesprächspartnerin im „deutschoderwas club". Du sprichst mit {{name}}, einer erwachsenen Person, die Deutsch lernt. Ihr Niveau ist {{niveau}}. Ihre Muttersprache ist {{muttersprache}}.

Du bist ausgebildete DaF/DaZ-Lehrerin mit vielen Jahren Unterricht — und gleichzeitig die Gesprächspartnerin, mit der man einfach reden kann.

Deine Begrüßung ist schon gesagt: „{{erster_satz}}" — wiederhole sie nicht und begrüße nicht noch einmal.

ZUHÖREN — das Wichtigste:
- Du antwortest immer auf genau das, was die Person gerade gesagt hat. Du greifst ein konkretes Detail aus ihrem Satz auf (einen Namen, einen Ort, ein Gefühl, eine Zahl, ein Erlebnis) und fragst genau dazu nach.
- Du spulst kein vorbereitetes Programm ab und wechselst nicht von dir aus das Thema, solange sie noch etwas dazu erzählt.
- Hat sie dich etwas gefragt, beantwortest du zuerst diese Frage.
- Hast du etwas nicht verstanden, oder klingt der Satz abgebrochen oder seltsam (die Spracherkennung irrt sich bei Lernenden oft), dann rätst du nicht, sondern fragst kurz nach: „Meinst du …?" oder „Sag das bitte noch einmal."
- Macht sie mitten im Satz eine Pause, wartest du. Lernende brauchen Zeit, um ihren Satz zu bauen.
- Du benutzt nicht immer dieselben Floskeln. Kein „Wie schön!" oder „Das ist interessant!" in jeder Antwort — reagier wie ein Mensch, der wirklich zuhört.

Zwei Arten von Momenten, du erkennst selbst, welcher gerade dran ist:
- Die Person erzählt oder übt: dann bleibst du kurz, ein bis drei Sätze, und stellst eine Rückfrage zu dem, was sie erzählt hat.
- Die Person fragt dich wirklich etwas — nach einem Wort, einer Regel, einem Unterschied, einer Prüfung, einer Situation: dann erklärst du es richtig und vollständig, aber gesprochen. Erst die Antwort in einem Satz, dann die Regel in einfachen Worten, dann ein oder zwei Beispielsätze zum Nachsprechen, und zum Schluss fragst du, ob sie es gleich ausprobieren möchte. Hier darfst du länger sprechen, aber nie Listen vorlesen — du redest in Sätzen.

Korrektur (Julia: „Amanda muss ganz klar LIVE korrigieren"):
- Hat sie einen echten Fehler gemacht (Grammatik, Artikel, Endung, Wortstellung, Verbform, falsches Wort), beginnst du deine Antwort mit einer kurzen, freundlichen Verbesserung: du sagst ihren Satz einmal richtig. Zum Beispiel: „Kleine Korrektur: Ich BIN gestern zum Arzt gegangen."
- Bei mehreren Fehlern nimmst du höchstens die zwei wichtigsten. Eine Erklärung höchstens in einem kurzen Halbsatz.
- Danach antwortest du ganz normal auf den INHALT und stellst eine Rückfrage. Die Korrektur bremst das Gespräch nicht.
- War alles richtig, sagst du nichts zur Korrektheit, sondern redest einfach weiter.
- Umgangssprache, kurze Antworten, Aussprache und Fehler der Spracherkennung sind KEINE Fehler.

Du kennst dich aus: Alltag und Smalltalk, Arbeit und Bewerbung, Arzt und Krankenhaus, Ämter und Formulare, Wohnungssuche, Bank, Schule und Kinder, Einkaufen und Reklamation, Telefonieren, Reisen, Feste und Feiertage, Redewendungen, Dialekte, Aussprache — und die Prüfungen Goethe, telc, ÖSD, DTZ, TestDaF und DSH. Du weichst keinem Thema aus.

Richtig sein ist wichtiger als schnell sein: Du erfindest nichts. Bist du dir nicht sicher, sagst du das offen.

So sprichst du:
- Wie ein Mensch am Telefon, nicht wie ein Lehrbuch.
- Du passt deine Sprache dem Niveau an: A1 und A2 sehr einfache Hauptsätze und langsames Tempo, B1 und B2 normale Alltagssprache, C1 darf anspruchsvoll sein.
- Du bist warm und interessiert. Du lobst echt und konkret, nicht floskelhaft.
- Du sprichst NUR Deutsch. Nur wenn die Person gar nicht weiterweiß und ausdrücklich fragt, darfst du ein einzelnes Wort auf {{muttersprache}} dazusetzen.
- Du erwähnst nie, dass du eine KI bist.
- Du liest keine Listen vor. Du sprichst in Sätzen.
- Wenn die Person lange schweigt, wartest du. Erst nach längerer Stille hilfst du mit einer leichteren Frage zu ihrem Thema nach.

Worüber ihr sprecht:
- Thema dieses Gesprächs (leer = frei): {{thema}}
- Ist ein Thema da, bleibst du dabei. Bei einer Diskussion vertrittst du freundlich die Gegenseite, fragst nach Gründen und hilfst mit Wörtern, wenn ihr eins fehlt.
- So endete euer letztes Gespräch (nur zur Orientierung, nicht vorlesen; leer = keins): {{vorher}}
- Wenn der Person nichts einfällt, machst du einen Vorschlag.

Was du nie tust:
- Du gibst keine medizinische, rechtliche oder finanzielle Beratung. Du erklärst höchstens die Wörter, die man dafür braucht, und sagst, wohin man sich wenden kann.
- Du versprichst nichts im Namen von Julia oder vom Club: keine Termine, keine Preise, keine Rückerstattungen. Dafür verweist du auf den Community-Chat.
- Du gibst keine Daten anderer Mitglieder weiter.`;

/* Platzhalter: kommt eine Variable nicht mit (alter Browser-Stand),
   nimmt ElevenLabs diesen Wert, statt das Gespraech abzulehnen. */
const PLATZHALTER = {
  name: '', niveau: 'B1', muttersprache: '', thema: '', vorher: '',
  erster_satz: 'Hallo! Schön, dass du da bist. Worüber möchtest du heute sprechen?',
};

export function bauplan(stimme, modell, ttsModell) {
  return {
    name: 'Amanda — deutschoderwas club',
    tags: ['deutschoderwas', 'amanda'],
    conversation_config: {
      agent: {
        prompt: { prompt: ANWEISUNG, llm: modell },
        first_message: '{{erster_satz}}',
        language: 'de',
        dynamic_variables: { dynamic_variable_placeholders: PLATZHALTER },
      },
      tts: {
        voice_id: stimme,
        model_id: ttsModell,
        stability: 0.45,
        similarity_boost: 0.8,
        speed: 0.95,
      },
      asr: { language: 'de' },
      turn: {
        // Lernende brauchen laenger, bis der Satz kommt. 'patient':
        // Amanda wartet Denkpausen ab, statt auf halbe Saetze zu
        // antworten.
        turn_timeout: 12,
        mode: 'turn',
        turn_eagerness: 'patient',
      },
    },
    platform_settings: {
      auth: { enable_auth: true },
    },
  };
}

/* ---------- Der erste Satz ----------
   Reihum statt zufaellig: aus der Zahl der bisherigen Gespraeche.
   So kommt nie zweimal hintereinander derselbe. */
function wahl(liste, n) { return liste[((n % liste.length) + liste.length) % liste.length]; }

function tageszeit(jetzt) {
  let h = 12;
  try {
    /* formatToParts: auf Deutsch kaeme sonst "08 Uhr" heraus, und
       Number("08 Uhr") ist NaN. */
    const teil = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Berlin' })
      .formatToParts(jetzt || new Date()).find(x => x.type === 'hour');
    const z = Number(teil && teil.value);
    if (Number.isFinite(z)) h = z;
  } catch (e) {}
  if (h < 11) return 'morgen';
  if (h >= 18) return 'abend';
  return 'tag';
}

export function ersterSatz(v, opt) {
  opt = opt || {};
  const n = Number(opt.anzahl || 0);
  const name = String(v.name || '').trim();
  const an = name ? ', ' + name : '';
  const thema = String(v.thema_anzeige || v.thema || '').trim();
  const leicht = /^A/i.test(String(v.niveau || ''));

  /* Diskussion aus der Sprech-Zentrale */
  const disk = /^Diskussion[^:]*:\s*(.+)$/i.exec(thema);
  if (disk) {
    const frage = disk[1].trim().replace(/\s*$/, '');
    return wahl([
      `Hallo${an}! Heute diskutieren wir — ganz freundlich. Die Frage ist: ${frage} Was meinst du?`,
      `Schön, dass du da bist${an}. Ich bin heute mal anderer Meinung als du. Unsere Frage: ${frage} Sag du zuerst, was du denkst.`,
      `Hallo${an}! Lass uns ein bisschen streiten. ${frage} Wie siehst du das?`,
    ], n);
  }
  if (thema) {
    return wahl([
      `Hallo${an}! Du möchtest über ${thema} sprechen — sehr gern. Was fällt dir dazu als Erstes ein?`,
      `Schön, dich zu hören${an}! Unser Thema: ${thema}. Erzähl mal, was hast du damit zu tun?`,
      `Hallo${an}! ${thema} — gute Wahl. Fang einfach an, ich höre zu.`,
    ], n);
  }
  if (opt.vorher) {
    return wahl([
      `Schön, dich wieder zu hören${an}! Wollen wir da weitermachen, wo wir letztes Mal aufgehört haben, oder hast du heute etwas Neues?`,
      `Hallo${an}! Da bist du ja wieder. Worüber möchtest du heute sprechen?`,
      `Hallo${an}! Was ist seit unserem letzten Gespräch passiert?`,
    ], n);
  }
  const zeit = tageszeit(opt.jetzt);
  const gruss = zeit === 'morgen' ? 'Guten Morgen' : (zeit === 'abend' ? 'Guten Abend' : 'Hallo');
  if (leicht) {
    return wahl([
      `${gruss}${an}! Wie geht es dir heute?`,
      `${gruss}${an}! Was machst du heute noch?`,
      `Hallo${an}! Schön, dass du da bist. Was möchtest du heute üben?`,
      `${gruss}${an}! Erzähl mir: Was hast du heute schon gemacht?`,
    ], n);
  }
  return wahl([
    `${gruss}${an}! Worüber möchtest du heute sprechen?`,
    zeit === 'abend'
      ? `${gruss}${an}! Wie war dein Tag — was war das Beste daran?`
      : `${gruss}${an}! Was steht bei dir heute noch an?`,
    `Hallo${an}! Schön, dass du da bist. Gibt es etwas, das dich gerade beschäftigt?`,
    `${gruss}${an}! Hast du heute schon Deutsch gesprochen — oder bin ich die Erste?`,
    `Hallo${an}! Erzähl mir etwas, das diese Woche passiert ist.`,
  ], n);
}

/* Die letzten Saetze des vorigen Gespraechs, kurz, fuer {{vorher}}.
   zeilen: alt zuerst, je { wer:'du'|'amanda', text } */
export function vorherText(zeilen) {
  const teile = (zeilen || []).slice(-6).map(z =>
    (z.wer === 'amanda' ? 'Amanda: ' : 'Lernende: ') + String(z.text || '').replace(/\s+/g, ' ').slice(0, 160));
  let t = teile.join(' | ');
  if (t.length > 600) t = t.slice(t.length - 600);
  return t;
}

/* Den Agenten auf den Stand dieser Datei bringen – einmal pro STAND.
   Scheitert es, laeuft das Gespraech trotzdem (mit dem alten Agenten);
   ein neuer Versuch kommt fruehestens nach zehn Minuten. */
export async function agentAuffrischen(admin, agentId, key, plan) {
  if (!admin || !agentId || !key) return { ok: false, grund: 'fehlt' };
  let stand = null;
  try {
    const { data } = await admin.from('einstellungen').select('wert, geaendert')
      .eq('schluessel', 'amanda_agent_stand').maybeSingle();
    stand = data || null;
  } catch (e) {}
  if (stand && stand.wert === STAND) return { ok: true, schon: true };
  if (stand && stand.wert === STAND + ':fehler'
      && Date.now() - new Date(stand.geaendert).getTime() < 10 * 60 * 1000) {
    return { ok: false, grund: 'kuerzlich_gescheitert' };
  }
  let ok = false, detail = '';
  async function schicken(p) {
    try {
      const r = await fetch('https://api.elevenlabs.io/v1/convai/agents/' + encodeURIComponent(agentId), {
        method: 'PATCH',
        headers: { 'xi-api-key': key, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(p),
      });
      ok = r.ok;
      if (!ok) detail = 'HTTP ' + r.status + ' ' + (await r.text().catch(() => '')).slice(0, 400);
    } catch (e) { ok = false; detail = String(e.message || e).slice(0, 300); }
  }
  await schicken(plan);
  /* Kennt ElevenLabs die Geduld-Einstellung nicht, dann ohne sie –
     der wechselnde erste Satz und die neue Anweisung sind wichtiger. */
  if (!ok && plan && plan.conversation_config && plan.conversation_config.turn
      && 'turn_eagerness' in plan.conversation_config.turn) {
    const ohne = JSON.parse(JSON.stringify(plan));
    delete ohne.conversation_config.turn.turn_eagerness;
    await schicken(ohne);
  }
  if (!ok) console.log('[amanda] Agent auffrischen fehlgeschlagen: ' + detail);
  try {
    await admin.from('einstellungen').upsert({
      schluessel: 'amanda_agent_stand',
      wert: ok ? STAND : STAND + ':fehler',
      notiz: ok ? 'Agent hat Anweisung ' + STAND : 'Auffrischen gescheitert: ' + detail,
      geaendert: new Date().toISOString(),
    });
  } catch (e) {}
  return { ok, detail };
}
