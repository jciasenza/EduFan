-- MEMORY - NIVEL 5
insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'memory', 'en', 1, 5,
  '[
    {"key":"crocodile","label":"crocodile","emoji":"🐊"},
    {"key":"flamingo","label":"flamingo","emoji":"🦩"},
    {"key":"octopus","label":"octopus","emoji":"🐙"},
    {"key":"hedgehog","label":"hedgehog","emoji":"🦔"},
    {"key":"peacock","label":"peacock","emoji":"🦚"},
    {"key":"raccoon","label":"raccoon","emoji":"🦝"},
    {"key":"koala","label":"koala","emoji":"🐨"},
    {"key":"lobster","label":"lobster","emoji":"🦞"},
    {"key":"bat","label":"bat","emoji":"🦇"},
    {"key":"eagle","label":"eagle","emoji":"🦅"}
  ]'::jsonb,
  true
),
(
  'memory', 'es', 1, 5,
  '[
    {"key":"crocodile","label":"cocodrilo","emoji":"🐊"},
    {"key":"flamingo","label":"flamenco","emoji":"🦩"},
    {"key":"octopus","label":"pulpo","emoji":"🐙"},
    {"key":"hedgehog","label":"erizo","emoji":"🦔"},
    {"key":"peacock","label":"pavo real","emoji":"🦚"},
    {"key":"raccoon","label":"mapache","emoji":"🦝"},
    {"key":"koala","label":"koala","emoji":"🐨"},
    {"key":"lobster","label":"langosta","emoji":"🦞"},
    {"key":"bat","label":"murciélago","emoji":"🦇"},
    {"key":"eagle","label":"águila","emoji":"🦅"}
  ]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do nothing;