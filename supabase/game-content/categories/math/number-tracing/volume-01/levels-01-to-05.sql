-- Juego: number-tracing | Volumen: 1
-- Los cinco niveles practican la secuencia del 0 al 9 con recorridos distintos.

insert into public.game_content
  (game_id, language, volume, level, content, is_published)
select
  'number-tracing',
  languages.language,
  1,
  levels.level,
  jsonb_build_array(jsonb_build_object(
    'gridSize', 7,
    'symbols', array['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  )),
  true
from (values ('es'), ('en')) as languages(language)
cross join generate_series(1, 5) as levels(level)
on conflict (game_id, language, volume, level) do update
set content = excluded.content,
    is_published = excluded.is_published,
    updated_at = now();
