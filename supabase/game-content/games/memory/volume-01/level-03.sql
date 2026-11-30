-- MEMORY - NIVEL 3
insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'memory', 'en', 1, 3,
  '[
    {"key":"panda","label":"panda","emoji":"🐼"},
    {"key":"frog","label":"frog","emoji":"🐸"},
    {"key":"lion","label":"lion","emoji":"🦁"},
    {"key":"monkey","label":"monkey","emoji":"🐵"},
    {"key":"bear","label":"bear","emoji":"🐻"},
    {"key":"deer","label":"deer","emoji":"🦌"}
  ]'::jsonb,
  true
),
(
  'memory', 'es', 1, 3,
  '[
    {"key":"panda","label":"panda","emoji":"🐼"},
    {"key":"frog","label":"rana","emoji":"🐸"},
    {"key":"lion","label":"león","emoji":"🦁"},
    {"key":"monkey","label":"mono","emoji":"🐵"},
    {"key":"bear","label":"oso","emoji":"🐻"},
    {"key":"deer","label":"ciervo","emoji":"🦌"}
  ]'::jsonb,
  true
)
do update set
  content = excluded.content,
  is_published = excluded.is_published;