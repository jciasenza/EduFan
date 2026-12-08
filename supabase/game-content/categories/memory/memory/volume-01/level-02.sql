-- MEMORY - NIVEL 2
insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'memory', 'en', 1, 2,
  '[
    {"key":"horse","label":"horse","emoji":"🐴"},
    {"key":"cow","label":"cow","emoji":"🐮"},
    {"key":"pig","label":"pig","emoji":"🐷"},
    {"key":"sheep","label":"sheep","emoji":"🐑"},
    {"key":"chicken","label":"chicken","emoji":"🐔"}
  ]'::jsonb,
  true
),
(
  'memory', 'es', 1, 2,
  '[
    {"key":"horse","label":"caballo","emoji":"🐴"},
    {"key":"cow","label":"vaca","emoji":"🐮"},
    {"key":"pig","label":"cerdo","emoji":"🐷"},
    {"key":"sheep","label":"oveja","emoji":"🐑"},
    {"key":"chicken","label":"gallina","emoji":"🐔"}
  ]'::jsonb,
  true
)
on conflict (game_id, language, volume, level)
do update set
  content = excluded.content,
  is_published = excluded.is_published;