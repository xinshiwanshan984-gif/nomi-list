-- ============================================================
-- NOMI LIST - Supabase スキーマ
-- Supabase ダッシュボード > SQL Editor に貼って実行してください。
-- 何度実行しても壊れないよう、可能な範囲で冪等にしています。
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- テーブル ----------
create table if not exists public.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  name       text,
  email      text,
  created_at timestamptz not null default now()
);

create table if not exists public.shops (
  shop_id               uuid primary key default gen_random_uuid(),
  user_id               uuid not null references auth.users(id) on delete cascade,
  shop_name             text not null,
  image_url             text,
  budget                text,
  address               text,
  area                  text,
  genre                 text,
  recommendation_short  text,
  recommendation_detail text,
  tags                  text[] not null default '{}',
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
-- フロントエンドは id として扱うため、shop_id を id でも参照できるビューは使わず
-- 列名は指示書どおり shop_id とし、API側ではそのまま返る。
-- ※ フロント側の互換のため、下で id 列エイリアス用の生成列を追加する。
alter table public.shops add column if not exists id uuid generated always as (shop_id) stored;

create table if not exists public.shop_sources (
  source_id          uuid primary key default gen_random_uuid(),
  shop_id            uuid not null references public.shops(shop_id) on delete cascade,
  source_type        text not null check (source_type in
                       ('tabelog','google_maps','hotpepper','official','reservation','other')),
  source_url         text not null,
  is_reservation_url boolean not null default false,
  created_at         timestamptz not null default now()
);

create table if not exists public.events (
  event_id   uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  event_name text not null,
  event_date date,
  deadline   timestamptz,
  message    text,
  status     text not null default 'voting' check (status in
               ('draft','voting','closed','decided','reserved','finished')),
  share_token text not null unique,
  decided_event_shop_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.events add column if not exists id uuid generated always as (event_id) stored;

create table if not exists public.event_shops (
  event_shop_id uuid primary key default gen_random_uuid(),
  event_id      uuid not null references public.events(event_id) on delete cascade,
  shop_id       uuid references public.shops(shop_id) on delete set null,
  -- スナップショット（MY LIST編集の影響を受けない）
  shop_name_snapshot             text not null,
  image_url_snapshot             text,
  budget_snapshot                text,
  address_snapshot               text,
  area_snapshot                  text,
  genre_snapshot                 text,
  recommendation_snapshot        text,
  recommendation_detail_snapshot text,
  tags_snapshot                  text[] not null default '{}',
  sources_snapshot               jsonb not null default '[]'::jsonb,
  created_at    timestamptz not null default now()
);
alter table public.event_shops add column if not exists id uuid generated always as (event_shop_id) stored;

-- 決定店舗の外部キー（event_shops 作成後に付与）
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'events_decided_event_shop_fk'
  ) then
    alter table public.events
      add constraint events_decided_event_shop_fk
      foreign key (decided_event_shop_id)
      references public.event_shops(event_shop_id) on delete set null;
  end if;
end $$;

create table if not exists public.participants (
  participant_id    uuid primary key default gen_random_uuid(),
  event_id          uuid not null references public.events(event_id) on delete cascade,
  nickname          text not null check (char_length(nickname) between 1 and 30),
  participant_token text not null,
  created_at        timestamptz not null default now(),
  unique (event_id, participant_token)
);
alter table public.participants add column if not exists id uuid generated always as (participant_id) stored;

create table if not exists public.votes (
  vote_id        uuid primary key default gen_random_uuid(),
  event_id       uuid not null references public.events(event_id) on delete cascade,
  participant_id uuid not null references public.participants(participant_id) on delete cascade,
  event_shop_id  uuid not null references public.event_shops(event_shop_id) on delete cascade,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  -- 1イベントにつき参加者1人1票
  unique (event_id, participant_id)
);
alter table public.votes add column if not exists id uuid generated always as (vote_id) stored;

create index if not exists idx_shops_user on public.shops(user_id);
create index if not exists idx_shop_sources_shop on public.shop_sources(shop_id);
create index if not exists idx_events_user on public.events(user_id);
create index if not exists idx_events_share_token on public.events(share_token);
create index if not exists idx_event_shops_event on public.event_shops(event_id);
create index if not exists idx_participants_event on public.participants(event_id);
create index if not exists idx_votes_event on public.votes(event_id);
create index if not exists idx_votes_event_shop on public.votes(event_shop_id);

-- ---------- updated_at 自動更新 ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_shops_updated on public.shops;
create trigger trg_shops_updated before update on public.shops
  for each row execute function public.set_updated_at();

drop trigger if exists trg_events_updated on public.events;
create trigger trg_events_updated before update on public.events
  for each row execute function public.set_updated_at();

drop trigger if exists trg_votes_updated on public.votes;
create trigger trg_votes_updated before update on public.votes
  for each row execute function public.set_updated_at();

-- ---------- 新規ユーザー登録時に profiles を作成 ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.email
  )
  on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Row Level Security
-- 幹事（ログイン済み）は自分のデータだけ。
-- 参加者（未ログイン）はテーブルに直接アクセスできず、
-- 下の RPC 関数（share_token 経由）だけを使える。
-- ============================================================
alter table public.profiles     enable row level security;
alter table public.shops        enable row level security;
alter table public.shop_sources enable row level security;
alter table public.events       enable row level security;
alter table public.event_shops  enable row level security;
alter table public.participants enable row level security;
alter table public.votes        enable row level security;

-- profiles: 本人のみ
drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- shops: 本人のみ CRUD
drop policy if exists shops_owner on public.shops;
create policy shops_owner on public.shops
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- shop_sources: 自分の店舗のものだけ
drop policy if exists shop_sources_owner on public.shop_sources;
create policy shop_sources_owner on public.shop_sources
  for all to authenticated
  using (exists (select 1 from public.shops s
                 where s.shop_id = shop_sources.shop_id and s.user_id = auth.uid()))
  with check (exists (select 1 from public.shops s
                 where s.shop_id = shop_sources.shop_id and s.user_id = auth.uid()));

-- events: 本人のみ CRUD
drop policy if exists events_owner on public.events;
create policy events_owner on public.events
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- event_shops: 自分の飲み会のものだけ
drop policy if exists event_shops_owner on public.event_shops;
create policy event_shops_owner on public.event_shops
  for all to authenticated
  using (exists (select 1 from public.events e
                 where e.event_id = event_shops.event_id and e.user_id = auth.uid()))
  with check (exists (select 1 from public.events e
                 where e.event_id = event_shops.event_id and e.user_id = auth.uid()));

-- participants / votes: 幹事は自分の飲み会分を閲覧のみ（書き込みは RPC 経由）
drop policy if exists participants_owner_select on public.participants;
create policy participants_owner_select on public.participants
  for select to authenticated
  using (exists (select 1 from public.events e
                 where e.event_id = participants.event_id and e.user_id = auth.uid()));

drop policy if exists votes_owner_select on public.votes;
create policy votes_owner_select on public.votes
  for select to authenticated
  using (exists (select 1 from public.events e
                 where e.event_id = votes.event_id and e.user_id = auth.uid()));

-- テーブル権限：anon（未ログイン）には一切与えない
revoke all on public.profiles, public.shops, public.shop_sources,
              public.events, public.event_shops, public.participants, public.votes
  from anon;
grant select, insert, update, delete
  on public.profiles, public.shops, public.shop_sources, public.events, public.event_shops
  to authenticated;
grant select on public.participants, public.votes to authenticated;

-- ============================================================
-- 公開イベント用 RPC（security definer / share_token 経由のみ）
-- ============================================================

-- 公開イベント取得：候補・投票数・自分の投票を返す
create or replace function public.get_public_event(
  p_share_token text,
  p_participant_token text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  ev public.events%rowtype;
  result jsonb;
begin
  select * into ev from public.events where share_token = p_share_token;
  if not found then
    return null;
  end if;

  select jsonb_build_object(
    'id', ev.event_id,
    'event_name', ev.event_name,
    'event_date', ev.event_date,
    'deadline', ev.deadline,
    'message', coalesce(ev.message, ''),
    'status', case
                when ev.status = 'voting' and ev.deadline is not null and ev.deadline < now()
                then 'closed' else ev.status end,
    'share_token', ev.share_token,
    'decided_event_shop_id', ev.decided_event_shop_id,
    'created_at', ev.created_at,
    'participants_count', (select count(*) from public.participants p where p.event_id = ev.event_id),
    'vote_count', (select count(*) from public.votes v where v.event_id = ev.event_id),
    'candidates', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', es.event_shop_id,
        'event_id', es.event_id,
        'shop_id', es.shop_id,
        'shop_name', es.shop_name_snapshot,
        'image_url', coalesce(es.image_url_snapshot, ''),
        'budget', coalesce(es.budget_snapshot, ''),
        'address', coalesce(es.address_snapshot, ''),
        'area', coalesce(es.area_snapshot, ''),
        'genre', coalesce(es.genre_snapshot, ''),
        'recommendation_short', coalesce(es.recommendation_snapshot, ''),
        'recommendation_detail', coalesce(es.recommendation_detail_snapshot, ''),
        'tags', coalesce(to_jsonb(es.tags_snapshot), '[]'::jsonb),
        'sources', coalesce(es.sources_snapshot, '[]'::jsonb),
        'vote_count', (select count(*) from public.votes v where v.event_shop_id = es.event_shop_id),
        'voters', coalesce((
          select jsonb_agg(p.nickname order by v.created_at)
          from public.votes v
          join public.participants p on p.participant_id = v.participant_id
          where v.event_shop_id = es.event_shop_id
        ), '[]'::jsonb)
      ) order by es.created_at)
      from public.event_shops es where es.event_id = ev.event_id
    ), '[]'::jsonb),
    'my_nickname', coalesce((
      select p.nickname from public.participants p
      where p.event_id = ev.event_id and p.participant_token = p_participant_token
    ), ''),
    'my_vote_event_shop_id', (
      select v.event_shop_id from public.votes v
      join public.participants p on p.participant_id = v.participant_id
      where v.event_id = ev.event_id and p.participant_token = p_participant_token
    )
  ) into result;

  return result;
end $$;

-- 投票（1人1票・変更可）。締切後・投票終了後はエラー。
create or replace function public.cast_vote(
  p_share_token text,
  p_nickname text,
  p_participant_token text,
  p_event_shop_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  ev public.events%rowtype;
  pid uuid;
  nick text := btrim(coalesce(p_nickname, ''));
begin
  if nick = '' or char_length(nick) > 30 then
    raise exception 'ニックネームを入力してください（30文字以内）';
  end if;
  if p_participant_token is null or char_length(p_participant_token) < 16 then
    raise exception '参加者トークンが不正です';
  end if;

  select * into ev from public.events where share_token = p_share_token;
  if not found then
    raise exception '飲み会が見つかりません';
  end if;
  if ev.status <> 'voting' or (ev.deadline is not null and ev.deadline < now()) then
    raise exception '投票は終了しています';
  end if;
  if not exists (
    select 1 from public.event_shops es
    where es.event_shop_id = p_event_shop_id and es.event_id = ev.event_id
  ) then
    raise exception '候補店舗が見つかりません';
  end if;

  insert into public.participants (event_id, nickname, participant_token)
  values (ev.event_id, nick, p_participant_token)
  on conflict (event_id, participant_token)
  do update set nickname = excluded.nickname
  returning participant_id into pid;

  insert into public.votes (event_id, participant_id, event_shop_id)
  values (ev.event_id, pid, p_event_shop_id)
  on conflict (event_id, participant_id)
  do update set event_shop_id = excluded.event_shop_id, updated_at = now();

  return public.get_public_event(p_share_token, p_participant_token);
end $$;

-- RPC は未ログイン（anon）でも実行可能にする
revoke all on function public.get_public_event(text, text) from public;
revoke all on function public.cast_vote(text, text, text, uuid) from public;
grant execute on function public.get_public_event(text, text) to anon, authenticated;
grant execute on function public.cast_vote(text, text, text, uuid) to anon, authenticated;
