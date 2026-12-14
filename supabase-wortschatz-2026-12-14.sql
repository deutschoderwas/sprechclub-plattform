-- ============================================================
--  Wortschatz: aktive und passive Wörter je Schüler (14.12.2026)
--
--  Julia: „Wir müssen Aktive und Passive Wörter zählen individuell."
--    PASSIV = gelernt + nachgeschlagen: Vokabeltrainer (vokabel_status,
--             vocab_known, vokabel_eigene) und jedes Wort, das in Präsi,
--             Lesen oder Sehen in der Wortkarte angetippt wurde.
--             Wer ein Wort selbst benutzt, kennt es auch – aktive Wörter
--             zählen deshalb zusätzlich zum passiven Wortschatz.
--    AKTIV  = alles, was der Schüler selbst sagt oder schreibt: Amanda
--             (Sprechen, Chat, Unterricht), Korrekturen, Hausaufgaben,
--             Community-Chat, Nachrichten UND der Live-Unterricht
--             (Mikro des Schülers wird im Klassenraum mitgeschrieben).
--  Füllwörter (der, und, ich …) zählen nicht. Gezählt wird jedes Wort
--  einmal je Schüler, klein geschrieben.
-- ============================================================

create table if not exists public.wortschatz (
  user_id    uuid not null references auth.users(id) on delete cascade,
  wort       text not null,
  art        text not null check (art in ('aktiv','passiv')),
  quelle     text,
  anzahl     integer not null default 1,
  zuerst_am  timestamptz not null default now(),
  zuletzt_am timestamptz not null default now(),
  primary key (user_id, art, wort)
);
alter table public.wortschatz enable row level security;
drop policy if exists ws_selbst_lesen on public.wortschatz;
create policy ws_selbst_lesen on public.wortschatz for select
  using (user_id = auth.uid() or public.is_admin() or public.is_teacher());

-- Füllwörter, die nicht als Wortschatz zählen
create or replace function public._ws_fuellwort(w text) returns boolean
language sql immutable as $$
  select w = any (array[
    'der','die','das','den','dem','des','ein','eine','einen','einem','einer','eines',
    'und','oder','aber','denn','sondern','doch','dass','ob','wenn','als','wie','weil',
    'ich','du','er','sie','es','wir','ihr','mich','dich','sich','uns','euch','mir','dir',
    'ihm','ihn','ihnen','mein','meine','meinen','meinem','meiner','dein','deine','sein',
    'seine','unser','unsere','euer','eure',
    'ist','bin','bist','sind','seid','war','waren','hat','habe','hast','haben','habt',
    'wird','werde','wirst','werden','kann','will',
    'in','im','an','am','auf','aus','bei','mit','nach','von','vom','zu','zum','zur',
    'für','um','über','unter','vor','hinter','neben','durch','gegen','ohne','bis','seit',
    'nicht','kein','keine','keinen','auch','noch','schon','so','ja','nein','nur','sehr',
    'mal','dann','da','hier','dort','was','wer','wo','man','alle','alles','eben','halt',
    'äh','ähm','hm','mhm','okay','ok','oh','ah','na','gut'
  ])
$$;

-- Text in einzelne Wörter zerlegen: klein, nur Buchstaben, ohne Füllwörter
create or replace function public._ws_woerter(p_text text) returns setof text
language sql immutable as $$
  select distinct w
  from regexp_split_to_table(
         lower(regexp_replace(coalesce(left(p_text, 20000), ''),   -- Links und Mailadressen raus
               '(https?://|www\.)\S+|\S+@\S+|\S+\.(de|com|org|net|io|app)\M\S*', ' ', 'gi')),
         '[^a-zäöüß]+') as w
  where length(w) between 2 and 40 and not public._ws_fuellwort(w)
$$;

-- Schlüssel, damit dasselbe Wort aus verschiedenen Tabellen nur einmal zählt
-- („das Zeitmanagement", „das-zeitmanagement", „live-zeitmanagement" → zeitmanagement)
create or replace function public._ws_schluessel(p text) returns text
language sql immutable as $$
  select regexp_replace(
           regexp_replace(
             trim(both '-' from regexp_replace(
               replace(replace(replace(replace(lower(coalesce(p,'')),'ä','ae'),'ö','oe'),'ü','ue'),'ß','ss'),
               '[^a-z0-9]+', '-', 'g')),
             '^live-', ''),
           '^(der|die|das)-', '')
$$;

-- Wörter für einen Schüler eintragen (intern, von Triggern und vom Merken genutzt)
create or replace function public._ws_eintragen(p_user uuid, p_text text, p_art text, p_quelle text)
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if p_user is null or p_text is null or p_art not in ('aktiv','passiv') then return 0; end if;
  insert into public.wortschatz as ws (user_id, wort, art, quelle)
  select p_user, w, p_art, p_quelle from public._ws_woerter(p_text) w
  on conflict (user_id, art, wort) do update
    set anzahl = ws.anzahl + 1, zuletzt_am = now();
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public._ws_eintragen(uuid, text, text, text) from public, anon, authenticated;

-- Vom Browser: Wortkarte (passiv) und Live-Unterricht (aktiv)
create or replace function public.wortschatz_merken(p_text text, p_art text, p_quelle text default null)
returns integer language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return 0; end if;
  return public._ws_eintragen(auth.uid(), left(p_text, 5000), p_art, left(p_quelle, 40));
end $$;
revoke all on function public.wortschatz_merken(text, text, text) from public, anon;
grant execute on function public.wortschatz_merken(text, text, text) to authenticated;

-- Die beiden Zahlen für „Mein Bereich"
create or replace function public.wortschatz_zahlen(p_user uuid default null)
returns table(aktiv integer, passiv integer)
language plpgsql stable security definer set search_path = public as $$
declare u uuid := coalesce(p_user, auth.uid());
begin
  if u is null then return; end if;
  if u <> auth.uid() and not (public.is_admin() or public.is_teacher()) then return; end if;
  return query
  with p as (
    select public._ws_schluessel(wort) k from public.wortschatz where user_id = u
    union select public._ws_schluessel(term) from public.vocab_known where user_id = u
    union select public._ws_schluessel(coalesce(nullif(wort,''), de)) from public.vokabel_eigene where user_id = u
    union select public._ws_schluessel(vok_id) from public.vokabel_status
          where user_id = u and (coalesce(gelernt,false) or coalesce(stufe,0) >= 1)
  )
  select (select count(*)::int from public.wortschatz w where w.user_id = u and w.art = 'aktiv'),
         (select count(distinct k)::int from p where k <> '');
end $$;
revoke all on function public.wortschatz_zahlen(uuid) from public, anon;
grant execute on function public.wortschatz_zahlen(uuid) to authenticated;

-- ---------- Trigger: was geschrieben oder gesagt wird, zählt automatisch ----------

create or replace function public._ws_tr_mitschrift() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- „tafel" ist die Mitschrift der Lehrkraft, „gruppe" schreiben mehrere zusammen
  if new.wer = 'du' and coalesce(new.art,'') in ('sprechen','chat','unterricht') then
    perform public._ws_eintragen(new.user_id, new.text, 'aktiv', 'amanda-' || new.art);
  end if;
  return new;
exception when others then return new;  -- Zählen darf nie das Speichern blockieren
end $$;
drop trigger if exists ws_mitschrift on public.amanda_mitschrift;
create trigger ws_mitschrift after insert on public.amanda_mitschrift
  for each row execute function public._ws_tr_mitschrift();

create or replace function public._ws_tr_korrektur() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform public._ws_eintragen(new.user_id, new.inhalt, 'aktiv', 'korrektur');
  return new;
exception when others then return new;
end $$;
drop trigger if exists ws_korrektur on public.korrekturen;
create trigger ws_korrektur after insert on public.korrekturen
  for each row execute function public._ws_tr_korrektur();

create or replace function public._ws_tr_hausaufgabe() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.text is distinct from old.text then
    perform public._ws_eintragen(new.user_id, new.text, 'aktiv', 'hausaufgabe');
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists ws_hausaufgabe on public.hausaufgaben_abgaben;
create trigger ws_hausaufgabe after insert or update of text on public.hausaufgaben_abgaben
  for each row execute function public._ws_tr_hausaufgabe();

create or replace function public._ws_tr_community() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.kind,'text') = 'text' then
    perform public._ws_eintragen(new.user_id, new.body, 'aktiv', 'community');
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists ws_community on public.community_messages;
create trigger ws_community after insert on public.community_messages
  for each row execute function public._ws_tr_community();

create or replace function public._ws_tr_dm() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.kind,'text') = 'text' then
    perform public._ws_eintragen(new.sender_id, new.body, 'aktiv', 'nachricht');
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists ws_dm on public.direct_messages;
create trigger ws_dm after insert on public.direct_messages
  for each row execute function public._ws_tr_dm();

-- ---------- Nachtragen: alles, was schon da ist ----------
select public._ws_eintragen(user_id, text, 'aktiv', 'amanda-' || art)
  from public.amanda_mitschrift where wer = 'du' and art in ('sprechen','chat','unterricht');
select public._ws_eintragen(user_id, inhalt, 'aktiv', 'korrektur') from public.korrekturen;
select public._ws_eintragen(user_id, text, 'aktiv', 'hausaufgabe') from public.hausaufgaben_abgaben;
select public._ws_eintragen(user_id, body, 'aktiv', 'community')
  from public.community_messages where coalesce(kind,'text') = 'text' and deleted_at is null;
select public._ws_eintragen(sender_id, body, 'aktiv', 'nachricht')
  from public.direct_messages where coalesce(kind,'text') = 'text' and deleted_at is null;

-- ============================================================
-- Nachtrag 14.12.2026 (Migration wortschatz_zuhoeren_live)
-- Julia: „LIVE gezählt, sobald man spricht oder passiv zuhört"
-- ============================================================
create or replace function public._ws_tr_mitschrift() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.wer = 'du' and coalesce(new.art,'') in ('sprechen','chat','unterricht') then
    perform public._ws_eintragen(new.user_id, new.text, 'aktiv', 'amanda-' || new.art);
  elsif new.wer = 'amanda' and coalesce(new.art,'') in ('sprechen','chat','unterricht') then
    perform public._ws_eintragen(new.user_id, new.text, 'passiv', 'amanda-hoeren');
  elsif coalesce(new.art,'') = 'tafel' then
    perform public._ws_eintragen(new.user_id, new.text, 'passiv', 'tafel');
  end if;
  return new;
exception when others then return new;
end $$;

-- Realtime für den Live-Zähler auf der Startseite
alter publication supabase_realtime add table public.wortschatz;

-- Nachgetragen: Amanda-Antworten und Tafel als passiv (~17.700 Zeilen)
insert into public.wortschatz(user_id, wort, art, quelle, anzahl, zuerst_am, zuletzt_am)
select m.user_id, w.wort, 'passiv',
       case when m.art='tafel' then 'tafel' else 'amanda-hoeren' end,
       count(*), min(m.erstellt), max(m.erstellt)
from public.amanda_mitschrift m
cross join lateral public._ws_woerter(m.text) as w(wort)
where m.user_id is not null
  and ((m.wer='amanda' and m.art in ('sprechen','chat','unterricht')) or m.art='tafel')
group by 1,2,4
on conflict (user_id, art, wort) do nothing;
