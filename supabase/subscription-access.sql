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

alter table public.game_categories
  add column if not exists unlock_achievement text;
alter table public.games
  add column if not exists unlock_achievement text;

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

create or replace function public.user_has_achievement(p_achievement_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case p_achievement_id
    when 'first_level' then exists (
      select 1
        from public.user_game_progress as progress
       where progress.user_id = auth.uid()
         and progress.highest_completed_level > 0
    )
    when 'three_categories' then (
      select count(distinct game.category_id) >= 3
        from public.user_game_progress as progress
        join public.games as game on game.id = progress.game_id
       where progress.user_id = auth.uid()
         and progress.highest_completed_level > 0
    )
    when '25_points' then coalesce((
      select profile.total_points >= 25
        from public.profiles as profile
       where profile.id = auth.uid()
    ), false)
    when 'five_games' then (
      select count(distinct progress.game_id) >= 5
        from public.user_game_progress as progress
       where progress.user_id = auth.uid()
         and progress.highest_completed_level > 0
    )
    when 'ten_levels' then coalesce((
      select sum(progress.highest_completed_level) >= 10
        from public.user_game_progress as progress
       where progress.user_id = auth.uid()
    ), false)
    when '100_points' then coalesce((
      select profile.total_points >= 100
        from public.profiles as profile
       where profile.id = auth.uid()
    ), false)
    else false
  end;
$$;

create or replace function public.get_current_user_achievements()
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    array_agg(achievement.id order by achievement.ordinal),
    array[]::text[]
  )
    from unnest(array[
      'first_level',
      'three_categories',
      '25_points',
      'five_games',
      'ten_levels',
      '100_points'
    ]::text[]) with ordinality as achievement(id, ordinal)
   where public.user_has_achievement(achievement.id);
$$;

create or replace function public.has_game_access(p_game_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
      from public.games as game
      join public.game_categories as category
        on category.id = game.category_id
      left join public.profiles as profile
        on profile.id = auth.uid()
      where game.id = p_game_id
        and game.is_published = true
        and category.is_published = true
        and public.has_active_subscription()
        and (
          coalesce(profile.total_points, 0) >= category.unlock_points
          or public.user_has_achievement(category.unlock_achievement)
        )
        and (
          coalesce(profile.total_points, 0) >= game.unlock_points
          or public.user_has_achievement(game.unlock_achievement)
        )
  );
$$;

revoke all on function public.has_game_access(text) from public;
grant execute on function public.has_game_access(text) to anon, authenticated;

alter table public.games
  add column if not exists free_demo_max_level integer not null default 0
  check (free_demo_max_level >= 0);

-- La demo inicial incluye una actividad de letras y otra de matematicas.
update public.games
  set free_demo_max_level = case
        when id in ('math-addition', 'first-words') then 1
        else 0
      end,
      updated_at = now()
  where free_demo_max_level <> case
        when id in ('math-addition', 'first-words') then 1
        else 0
      end;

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
      (
        public.has_active_subscription()
        and public.has_game_access(game_id)
      )
      or exists (
        select 1
          from public.games
          where games.id = game_content.game_id
            and not public.has_active_subscription()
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
    'first-words', 'number-tracing', 'letter-tracing'
  ) then
    raise exception 'Unknown game';
  end if;

  if not public.has_game_access(p_game_id) then
    raise exception 'Game is locked until the required points are reached';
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
    'first-words', 'number-tracing', 'letter-tracing'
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

  if not public.has_game_access(p_game_id) then
    raise exception 'Game is locked until the required points are reached';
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

alter table public.profiles
  add column if not exists role text not null default 'user';
alter table public.profiles
  drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check check (role in ('user', 'admin'));

create or replace function public.get_current_user_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select profile.role
       from public.profiles as profile
      where profile.id = auth.uid()),
    'user'
  );
$$;

create or replace function public.activate_test_subscription(p_plan_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_plan_id is null or p_plan_id not in ('monthly', 'yearly') then
    raise exception 'Invalid subscription plan';
  end if;

  insert into public.user_subscriptions
    (user_id, plan_id, status, source, expires_at, updated_at)
  values
    (
      current_user_id,
      p_plan_id,
      'active',
      'manual_test',
      case p_plan_id
        when 'monthly' then now() + interval '30 days'
        else now() + interval '365 days'
      end,
      now()
    )
  on conflict (user_id) do update
    set plan_id = excluded.plan_id,
        status = excluded.status,
        source = excluded.source,
        expires_at = excluded.expires_at,
        updated_at = excluded.updated_at;
end;
$$;

create or replace function public.admin_list_users()
returns table (
  user_id uuid,
  email text,
  display_name text,
  role text,
  total_points integer,
  plan_id text,
  subscription_status text,
  expires_at timestamptz,
  progress jsonb
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
      from public.profiles as profile
      where profile.id = auth.uid()
        and profile.role = 'admin'
  ) then
    raise exception 'Administrator access required';
  end if;

  return query
    select account.id,
           account.email::text,
           coalesce(profile.display_name, ''),
           coalesce(profile.role, 'user'),
           coalesce(profile.total_points, 0),
           subscription.plan_id,
           case
             when subscription.status = 'active'
                 and (subscription.expires_at is null or subscription.expires_at > now())
               then 'active'
             else 'inactive'
           end,
           subscription.expires_at,
           coalesce(
             (
               select jsonb_agg(
                 jsonb_build_object(
                   'game_id', game_progress.game_id,
                   'volume', game_progress.volume,
                   'highest_completed_level', game_progress.highest_completed_level
                 )
                 order by game_progress.updated_at desc
               )
                 from public.user_game_progress as game_progress
                where game_progress.user_id = account.id
             ),
             '[]'::jsonb
           )
      from auth.users as account
      left join public.profiles as profile on profile.id = account.id
      left join public.user_subscriptions as subscription
        on subscription.user_id = account.id
     order by account.created_at desc;
end;
$$;

create or replace function public.admin_update_user(
  p_user_id uuid,
  p_display_name text,
  p_plan_id text,
  p_active boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
      from public.profiles as profile
      where profile.id = auth.uid()
        and profile.role = 'admin'
  ) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null
      or p_display_name is null
      or length(btrim(p_display_name)) < 1
      or length(btrim(p_display_name)) > 120 then
    raise exception 'Invalid user profile';
  end if;

  if not exists (select 1 from auth.users where id = p_user_id) then
    raise exception 'User not found';
  end if;

  if p_plan_id is not null and p_plan_id not in ('monthly', 'yearly') then
    raise exception 'Invalid subscription plan';
  end if;

  update public.profiles
     set display_name = btrim(p_display_name),
         updated_at = now()
   where id = p_user_id;

  update auth.users
     set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb)
           || jsonb_build_object('display_name', btrim(p_display_name)),
         updated_at = now()
   where id = p_user_id;

  if p_plan_id is null then
    delete from public.user_subscriptions where user_id = p_user_id;
  else
    insert into public.user_subscriptions
      (user_id, plan_id, status, source, expires_at, updated_at)
    values
      (
        p_user_id,
        p_plan_id,
        case when coalesce(p_active, false) then 'active' else 'inactive' end,
        'manual_test',
        case
          when coalesce(p_active, false) and p_plan_id = 'monthly'
            then now() + interval '30 days'
          when coalesce(p_active, false)
            then now() + interval '365 days'
          else null
        end,
        now()
      )
    on conflict (user_id) do update
      set plan_id = excluded.plan_id,
          status = excluded.status,
          source = excluded.source,
          expires_at = excluded.expires_at,
          updated_at = excluded.updated_at;
  end if;
end;
$$;

create or replace function public.admin_reset_user_progress(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
      from public.profiles as profile
      where profile.id = auth.uid()
        and profile.role = 'admin'
  ) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null
      or not exists (select 1 from auth.users where id = p_user_id) then
    raise exception 'User not found';
  end if;

  delete from public.user_game_progress
   where user_id = p_user_id;

  delete from public.point_events
   where user_id = p_user_id;

  update public.profiles
     set total_points = 0,
         updated_at = now()
   where id = p_user_id;

  if not found then
    raise exception 'User profile not found';
  end if;
end;
$$;

revoke all on function public.get_current_user_role() from public, anon;
revoke all on function public.user_has_achievement(text) from public, anon;
revoke all on function public.get_current_user_achievements() from public, anon;
revoke all on function public.activate_test_subscription(text) from public, anon;
revoke all on function public.admin_list_users() from public, anon;
revoke all on function public.admin_update_user(uuid, text, text, boolean)
  from public, anon;
revoke all on function public.admin_reset_user_progress(uuid)
  from public, anon;
grant execute on function public.get_current_user_role() to authenticated;
grant execute on function public.user_has_achievement(text) to authenticated;
grant execute on function public.get_current_user_achievements() to authenticated;
grant execute on function public.activate_test_subscription(text) to authenticated;
grant execute on function public.admin_list_users() to authenticated;
grant execute on function public.admin_update_user(uuid, text, text, boolean)
  to authenticated;
grant execute on function public.admin_reset_user_progress(uuid)
  to authenticated;
