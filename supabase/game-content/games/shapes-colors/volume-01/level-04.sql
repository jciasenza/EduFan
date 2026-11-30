-- Juego: shapes-colors
-- Volumen: 1 | Nivel: 4

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'shapes-colors',
  'en',
  1,
  4,
  '[{"shapes":["circle","square","triangle","star","rectangle"],"colors":["red","blue","yellow","green","purple","orange","pink","brown"],"rounds":15}]'::jsonb,
  true
),
(
  'shapes-colors',
  'es',
  1,
  4,
  '[{"shapes":["circle","square","triangle","star","rectangle"],"colors":["red","blue","yellow","green","purple","orange","pink","brown"],"rounds":15}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level)
do update set
  content = excluded.content,
  is_published = excluded.is_published;