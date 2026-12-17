-- Juego: letter-tracing | Volumen: 1
-- Niveles 1 a 5: practica de vocales en distintos recorridos.

insert into public.game_content
  (game_id, language, volume, level, content, is_published)
values
(
  'letter-tracing', 'es', 1, 1,
  '[{"gridSize":7,"symbols":["A","E","I","O","U"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 2,
  '[{"gridSize":7,"symbols":["A","I","E","U","O"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 3,
  '[{"gridSize":7,"symbols":["E","A","O","I","U"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 4,
  '[{"gridSize":7,"symbols":["I","O","U","A","E"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 5,
  '[{"gridSize":7,"symbols":["U","E","O","A","I"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 1,
  '[{"gridSize":7,"symbols":["A","E","I","O","U"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 2,
  '[{"gridSize":7,"symbols":["A","I","E","U","O"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 3,
  '[{"gridSize":7,"symbols":["E","A","O","I","U"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 4,
  '[{"gridSize":7,"symbols":["I","O","U","A","E"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 5,
  '[{"gridSize":7,"symbols":["U","E","O","A","I"]}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do update
set content = excluded.content,
    is_published = excluded.is_published,
    updated_at = now();
