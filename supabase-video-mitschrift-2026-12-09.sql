-- ============================================================
--  video_mitschrift — eigene Mitschrift für Videos (09.12.2026)
--  Eine Zeile pro YouTube-Video. Gefüllt von api/sprach-hilfe.js
--  (art: 'mitschrift') mit ElevenLabs Scribe: jedes Wort mit Zeit.
--  Nur der Server (Service-Role) liest und schreibt – darum RLS an
--  und KEINE Policy für normale Nutzer.
-- ============================================================
create table if not exists public.video_mitschrift (
  video_id        text primary key,               -- YouTube-ID (11 Zeichen)
  titel           text,
  status          text not null default 'laeuft', -- 'laeuft' | 'fertig'
  zeilen          jsonb,                          -- [{t, text, w:[[wort,start,ende],…]}]
  sprache         text,
  dauer_sek       numeric,
  quelle          text,                           -- z. B. 'scribe_v2'
  erstellt_von    uuid references auth.users(id) on delete set null,
  erstellt_am     timestamptz not null default now(),
  aktualisiert_am timestamptz not null default now()
);

create index if not exists video_mitschrift_von_idx on public.video_mitschrift (erstellt_von, erstellt_am);

alter table public.video_mitschrift enable row level security;
