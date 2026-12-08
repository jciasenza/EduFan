-- Juego: math-multiplication-division
-- Volumen: 1 | Niveles: 1 a 3
-- Los niveles aumentan gradualmente el rango de las operaciones.
-- DO NOTHING evita sobrescribir contenido existente al agregar niveles.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'math-multiplication-division',
  'en',
  1,
  1,
  '[{"minNumber":1,"maxNumber":5,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'es',
  1,
  1,
  '[{"minNumber":1,"maxNumber":5,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'en',
  1,
  2,
  '[{"minNumber":2,"maxNumber":8,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'es',
  1,
  2,
  '[{"minNumber":2,"maxNumber":8,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'en',
  1,
  3,
  '[{"minNumber":5,"maxNumber":12,"rounds":10}]'::jsonb,
  true
),
(
  'math-multiplication-division',
  'es',
  1,
  3,
  '[{"minNumber":5,"maxNumber":12,"rounds":10}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do nothing;
