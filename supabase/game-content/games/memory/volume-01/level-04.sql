-- MEMORY - NIVEL 4
insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'memory', 'en', 1, 4,
  '[
    {"key":"elephant","label":"elephant","emoji":"🐘"},
    {"key":"giraffe","label":"giraffe","emoji":"🦒"},
    {"key":"turtle","label":"turtle","emoji":"🐢"},
    {"key":"penguin","label":"penguin","emoji":"🐧"},
    {"key":"dolphin","label":"dolphin","emoji":"🐬"},
    {"key":"owl","label":"owl","emoji":"🦉"},
    {"key":"snake","label":"snake","emoji":"🐍"},
    {"key":"kangaroo","label":"kangaroo","emoji":"🦘"}
  ]'::jsonb,
  true
),
(
  'memory', 'es', 1, 4,
  '[
    {"key":"elephant","label":"elefante","emoji":"🐘"},
    {"key":"giraffe","label":"jirafa","emoji":"🦒"},
    {"key":"turtle","label":"tortuga","emoji":"🐢"},
    {"key":"penguin","label":"pingüino","emoji":"🐧"},
    {"key":"dolphin","label":"delfín","emoji":"🐬"},
    {"key":"owl","label":"búho","emoji":"🦉"},
    {"key":"snake","label":"serpiente","emoji":"🐍"},
    {"key":"kangaroo","label":"canguro","emoji":"🦘"}
  ]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do nothing;