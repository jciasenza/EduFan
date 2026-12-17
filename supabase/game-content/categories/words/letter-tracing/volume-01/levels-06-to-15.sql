-- Juego: letter-tracing | Volumen: 1
-- Niveles 6 a 10: consonantes. Niveles 11 a 15: vocales y consonantes mezcladas.

insert into public.game_content
  (game_id, language, volume, level, content, is_published)
values
(
  'letter-tracing', 'es', 1, 6,
  '[{"gridSize":7,"symbols":["B","C","D","F","G"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 7,
  '[{"gridSize":7,"symbols":["H","J","K","L","M"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 8,
  '[{"gridSize":7,"symbols":["N","Ñ","P","Q"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 9,
  '[{"gridSize":7,"symbols":["R","S","T","V"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 10,
  '[{"gridSize":7,"symbols":["W","X","Y","Z"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 11,
  '[{"gridSize":7,"symbols":["A","B","E","C","I"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 12,
  '[{"gridSize":7,"symbols":["O","D","U","F","A"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 13,
  '[{"gridSize":7,"symbols":["G","E","H","I","J"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 14,
  '[{"gridSize":7,"symbols":["K","O","L","U","M"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'es', 1, 15,
  '[{"gridSize":7,"symbols":["N","A","Ñ","E","P"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 6,
  '[{"gridSize":7,"symbols":["B","C","D","F","G"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 7,
  '[{"gridSize":7,"symbols":["H","J","K","L"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 8,
  '[{"gridSize":7,"symbols":["M","N","P","Q"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 9,
  '[{"gridSize":7,"symbols":["R","S","T","V"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 10,
  '[{"gridSize":7,"symbols":["W","X","Y","Z"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 11,
  '[{"gridSize":7,"symbols":["A","B","E","C","I"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 12,
  '[{"gridSize":7,"symbols":["O","D","U","F","A"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 13,
  '[{"gridSize":7,"symbols":["G","E","H","I","J"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 14,
  '[{"gridSize":7,"symbols":["K","O","L","U","M"]}]'::jsonb,
  true
),
(
  'letter-tracing', 'en', 1, 15,
  '[{"gridSize":7,"symbols":["N","A","P","E","Q"]}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do update
set content = excluded.content,
    is_published = excluded.is_published,
    updated_at = now();
