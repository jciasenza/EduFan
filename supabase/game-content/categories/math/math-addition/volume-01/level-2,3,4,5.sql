-- Juego: math-addition
-- Volumen: 1 | Niveles: 2, 3, 4 y 5

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
-- NIVEL 2: sumas hasta 20
(
  'math-addition', 'en', 1, 2,
  '[{"minNumber":1,"maxNumber":20,"rounds":10}]'::jsonb,
  true
),
(
  'math-addition', 'es', 1, 2,
  '[{"minNumber":1,"maxNumber":20,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 3: sumas hasta 50
(
  'math-addition', 'en', 1, 3,
  '[{"minNumber":5,"maxNumber":50,"rounds":10}]'::jsonb,
  true
),
(
  'math-addition', 'es', 1, 3,
  '[{"minNumber":5,"maxNumber":50,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 4: sumas hasta 100
(
  'math-addition', 'en', 1, 4,
  '[{"minNumber":10,"maxNumber":100,"rounds":10}]'::jsonb,
  true
),
(
  'math-addition', 'es', 1, 4,
  '[{"minNumber":10,"maxNumber":100,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 5: sumas hasta 200
(
  'math-addition', 'en', 1, 5,
  '[{"minNumber":20,"maxNumber":200,"rounds":10}]'::jsonb,
  true
),
(
  'math-addition', 'es', 1, 5,
  '[{"minNumber":20,"maxNumber":200,"rounds":10}]'::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;