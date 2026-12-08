-- Ejecutar despues de schema.sql, game-catalog.sql,
-- game-content/schema.sql y game-progress.sql.

create table if not exists public.user_subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan_id text not null check (plan_id in ('monthly', 'yearly')),
  status text not null check (status in ('active', 'inactive')),
  source text not null check (source in ('manual_test', 'payment_provider')),
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.user_subscriptions enable row level security;

drop policy if exists "Users can read their own subscription"
  on public.user_subscriptions;
create policy "Users can read their own subscription"
  on public.user_subscriptions for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.user_subscriptions from anon, authenticated;
grant select on public.user_subscriptions to authenticated;

create or replace function public.has_active_subscription()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
      from public.user_subscriptions
      where user_id = auth.uid()
        and status = 'active'
        and (expires_at is null or expires_at > now())
  );
$$;

revoke all on function public.has_active_subscription() from public;
grant execute on function public.has_active_subscription() to anon, authenticated;

alter table public.games
  add column if not exists free_demo_max_level integer not null default 0
  check (free_demo_max_level >= 0);

-- Una demo inicial por algunas categorias. Ajusta la lista o el nivel maximo
-- con UPDATE public.games antes de abrir nuevas demos.
update public.games
  set free_demo_max_level = 1,
      updated_at = now()
  where id in ('stories', 'riddles', 'math-addition', 'first-words');

drop policy if exists "Anyone can read published game content"
  on public.game_content;
drop policy if exists "Published content is visible to subscribers or as a demo"
  on public.game_content;
drop policy if exists "Subscribers or demos can read published game content"
  on public.game_content;
create policy "Published content is visible to subscribers or as a demo"
  on public.game_content for select
  to anon, authenticated
  using (
    is_published = true
    and (
      public.has_active_subscription()
      or exists (
        select 1
          from public.games
          where games.id = game_content.game_id
            and games.free_demo_max_level >= game_content.level
      )
    )
  );

drop policy if exists "Users can read their own profile" on public.profiles;
drop policy if exists "Subscribers can read their own profile" on public.profiles;
create policy "Subscribers can read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id and public.has_active_subscription());

drop policy if exists "Users can read their own point events" on public.point_events;
drop policy if exists "Subscribers can read their own point events" on public.point_events;
create policy "Subscribers can read their own point events"
  on public.point_events for select
  to authenticated
  using (auth.uid() = user_id and public.has_active_subscription());

drop policy if exists "Users can read their own game progress"
  on public.user_game_progress;
drop policy if exists "Subscribers can read their own game progress"
  on public.user_game_progress;
create policy "Subscribers can read their own game progress"
  on public.user_game_progress for select
  to authenticated
  using (auth.uid() = user_id and public.has_active_subscription());

create or replace function public.award_point(p_event_id uuid, p_game_id text)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  updated_points integer;
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  if not public.has_active_subscription() then
    raise exception 'Active subscription required';
  end if;

  if p_game_id not in (
    'songs', 'stories', 'riddles', 'tongue-twisters', 'memory',
    'shapes-colors', 'math-addition', 'number-series',
    'scrambled-words', 'science', 'world-history', 'english', 'spanish', 'puzzles',
    'art-music-quiz', 'interactive-stories', 'math-multiplication-division',
    'first-words'
  ) then
    raise exception 'Unknown game';
  end if;

  insert into public.profiles (id)
  values (current_user_id)
  on conflict (id) do nothing;

  insert into public.point_events (user_id, event_id, game_id)
  values (current_user_id, p_event_id, p_game_id)
  on conflict (user_id, event_id) do nothing;

  if found then
    insert into public.profiles as profile (id, total_points)
    values (current_user_id, 1)
    on conflict (id) do update
      set total_points = profile.total_points + 1,
          updated_at = now()
    returning total_points into updated_points;
  else
    select total_points
      into updated_points
      from public.profiles
      where id = current_user_id;
  end if;

  return updated_points;
end;
$$;

revoke all on function public.award_point(uuid, text) from public, anon;
grant execute on function public.award_point(uuid, text) to authenticated;

create or replace function public.complete_game_level(
  p_game_id text,
  p_volume integer,
  p_language text,
  p_level integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  completed_level integer;
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_game_id not in (
    'songs', 'stories', 'riddles', 'tongue-twisters', 'memory',
    'shapes-colors', 'math-addition', 'number-series',
    'scrambled-words', 'science', 'world-history', 'english', 'spanish', 'puzzles',
    'art-music-quiz', 'interactive-stories', 'math-multiplication-division',
    'first-words'
  ) then
    raise exception 'Unknown game';
  end if;

  if p_volume < 1 or p_level < 1 or p_language not in ('es', 'en') then
    raise exception 'Invalid game progress';
  end if;

  if not exists (
    select 1
      from public.game_content
      where game_id = p_game_id
        and volume = p_volume
        and language = p_language
        and level = p_level
        and is_published = true
  ) then
    raise exception 'Published game level not found';
  end if;

  if not public.has_active_subscription() then
    if not exists (
      select 1
        from public.games
        where id = p_game_id
          and free_demo_max_level >= p_level
    ) then
      raise exception 'Active subscription required';
    end if;
    return p_level;
  end if;

  insert into public.user_game_progress
    (user_id, game_id, volume)
  values
    (current_user_id, p_game_id, p_volume)
  on conflict (user_id, game_id, volume) do nothing;

  select highest_completed_level
    into completed_level
    from public.user_game_progress
    where user_id = current_user_id
      and game_id = p_game_id
      and volume = p_volume
    for update;

  if p_level <= completed_level then
    return completed_level;
  end if;

  if p_level <> completed_level + 1 then
    raise exception 'Game levels must be completed in order';
  end if;

  update public.user_game_progress
    set highest_completed_level = p_level,
        updated_at = now()
    where user_id = current_user_id
      and game_id = p_game_id
      and volume = p_volume;

  return p_level;
end;
$$;

revoke all on function public.complete_game_level(text, integer, text, integer)
  from public, anon;
grant execute on function public.complete_game_level(text, integer, text, integer)
  to authenticated;

-- Para activar una cuenta de prueba Plus por 30 dias, sustituye el correo:
-- insert into public.user_subscriptions (user_id, plan_id, status, source, expires_at)
-- select id, 'monthly', 'active', 'manual_test', now() + interval '30 days'
-- from auth.users
-- where email = 'correo-de-prueba@example.com'
-- on conflict (user_id) do update
-- set plan_id = excluded.plan_id,
--     status = excluded.status,
--     source = excluded.source,
--     expires_at = excluded.expires_at,
--     updated_at = now();
--
-- Para quitar Plus y volver a probar como cuenta gratuita:
-- delete from public.user_subscriptions
-- where user_id = (select id from auth.users
--                  where email = 'correo-de-prueba@example.com');
