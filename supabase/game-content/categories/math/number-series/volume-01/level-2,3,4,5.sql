-- Juego: number-series
-- Volumen: 1 | Niveles: 2, 3, 4 y 5

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
-- NIVEL 2
(
  'number-series', 'en', 1, 2,
  '[{"startMin":5,"startMax":20,"stepMin":2,"stepMax":6,"sequenceLength":6,"rounds":10}]'::jsonb,
  true
),
(
  'number-series', 'es', 1, 2,
  '[{"startMin":5,"startMax":20,"stepMin":2,"stepMax":6,"sequenceLength":6,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 3
(
  'number-series', 'en', 1, 3,
  '[{"startMin":10,"startMax":50,"stepMin":3,"stepMax":9,"sequenceLength":6,"rounds":10}]'::jsonb,
  true
),
(
  'number-series', 'es', 1, 3,
  '[{"startMin":10,"startMax":50,"stepMin":3,"stepMax":9,"sequenceLength":6,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 4
(
  'number-series', 'en', 1, 4,
  '[{"startMin":20,"startMax":100,"stepMin":5,"stepMax":15,"sequenceLength":7,"rounds":10}]'::jsonb,
  true
),
(
  'number-series', 'es', 1, 4,
  '[{"startMin":20,"startMax":100,"stepMin":5,"stepMax":15,"sequenceLength":7,"rounds":10}]'::jsonb,
  true
),

-- NIVEL 5
(
  'number-series', 'en', 1, 5,
  '[{"startMin":50,"startMax":200,"stepMin":10,"stepMax":25,"sequenceLength":8,"rounds":10}]'::jsonb,
  true
),
(
  'number-series', 'es', 1, 5,
  '[{"startMin":50,"startMax":200,"stepMin":10,"stepMax":25,"sequenceLength":8,"rounds":10}]'::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;