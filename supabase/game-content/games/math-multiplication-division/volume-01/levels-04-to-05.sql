-- Juego: math-multiplication-division
-- Volumen: 1 | Niveles: 4 y 5
-- Ejecutar después de levels-01-to-03.sql.
-- DO NOTHING evita sobrescribir contenido existente al agregar niveles.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'math-multiplication-division',
  'en',
  1,
  4,
  '[{"minNumber":8,"maxNumber":15,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'es',
  1,
  4,
  '[{"minNumber":8,"maxNumber":15,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'en',
  1,
  5,
  '[{"minNumber":10,"maxNumber":20,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'es',
  1,
  5,
  '[{"minNumber":10,"maxNumber":20,"rounds":10}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do nothing;
