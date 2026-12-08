-- Juego: shapes-colors
-- Volumen: 1 | Nivel: 5

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'shapes-colors',
  'en',
  1,
  5,
  '[{"shapes":["circle","square","triangle","star","rectangle","diamond"],"colors":["red","blue","yellow","green","purple","orange","pink","brown","black","white"],"rounds":18}]'::jsonb,
  true
),
(
  'shapes-colors',
  'es',
  1,
  5,
  '[{"shapes":["circle","square","triangle","star","rectangle","diamond"],"colors":["red","blue","yellow","green","purple","orange","pink","brown","black","white"],"rounds":18}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level)
do update set
  content = excluded.content,
  is_published = excluded.is_published;