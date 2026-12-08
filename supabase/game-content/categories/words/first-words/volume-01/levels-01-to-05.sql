-- Juego: first-words | Volumen: 1
-- Cada nivel elige 5 palabras al azar de su lista "words".
-- Agrega objetos a esa lista y vuelve a ejecutar este archivo para actualizarla.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'first-words', 'es', 1, 1,
  '[{"mode":"vowels","rounds":5,"words":[
    {"word":"gato","emoji":"🐱"},
    {"word":"mesa","emoji":"🍽️"},
    {"word":"luna","emoji":"🌙"},
    {"word":"pato","emoji":"🦆"},
    {"word":"sapo","emoji":"🐸"},
    {"word":"pera","emoji":"🍐"},
    {"word":"taza","emoji":"☕"},
    {"word":"nube","emoji":"☁️"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'es', 1, 2,
  '[{"mode":"consonants","rounds":5,"words":[
    {"word":"foca","emoji":"🦭"},
    {"word":"nube","emoji":"☁️"},
    {"word":"taza","emoji":"☕"},
    {"word":"lobo","emoji":"🐺"},
    {"word":"rana","emoji":"🐸"},
    {"word":"mono","emoji":"🐒"},
    {"word":"pato","emoji":"🦆"},
    {"word":"pez","emoji":"🐟"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'es', 1, 3,
  '[{"mode":"first-letter","rounds":5,"words":[
    {"word":"casa","emoji":"🏠"},
    {"word":"gato","emoji":"🐱"},
    {"word":"luna","emoji":"🌙"},
    {"word":"pato","emoji":"🦆"},
    {"word":"rana","emoji":"🐸"},
    {"word":"sol","emoji":"☀️"},
    {"word":"flor","emoji":"🌷"},
    {"word":"pez","emoji":"🐟"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'es', 1, 4,
  '[{"mode":"syllables","rounds":5,"words":[
    {"word":"casa","emoji":"🏠","syllables":["ca","sa"]},
    {"word":"gato","emoji":"🐱","syllables":["ga","to"]},
    {"word":"pato","emoji":"🦆","syllables":["pa","to"]},
    {"word":"mesa","emoji":"🍽️","syllables":["me","sa"]},
    {"word":"luna","emoji":"🌙","syllables":["lu","na"]},
    {"word":"sapo","emoji":"🐸","syllables":["sa","po"]},
    {"word":"nube","emoji":"☁️","syllables":["nu","be"]},
    {"word":"foca","emoji":"🦭","syllables":["fo","ca"]}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'es', 1, 5,
  '[{"mode":"letters","rounds":5,"words":[
    {"word":"sol","emoji":"☀️"},
    {"word":"pan","emoji":"🍞"},
    {"word":"pez","emoji":"🐟"},
    {"word":"gato","emoji":"🐱"},
    {"word":"luna","emoji":"🌙"},
    {"word":"casa","emoji":"🏠"},
    {"word":"pato","emoji":"🦆"},
    {"word":"mesa","emoji":"🍽️"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'en', 1, 1,
  '[{"mode":"vowels","rounds":5,"words":[
    {"word":"cat","emoji":"🐱"},
    {"word":"bed","emoji":"🛏️"},
    {"word":"pig","emoji":"🐷"},
    {"word":"dog","emoji":"🐶"},
    {"word":"sun","emoji":"☀️"},
    {"word":"pen","emoji":"🖊️"},
    {"word":"cup","emoji":"🥤"},
    {"word":"hat","emoji":"🎩"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'en', 1, 2,
  '[{"mode":"consonants","rounds":5,"words":[
    {"word":"fish","emoji":"🐟"},
    {"word":"duck","emoji":"🦆"},
    {"word":"hand","emoji":"✋"},
    {"word":"nest","emoji":"🪺"},
    {"word":"milk","emoji":"🥛"},
    {"word":"lamp","emoji":"💡"},
    {"word":"frog","emoji":"🐸"},
    {"word":"crab","emoji":"🦀"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'en', 1, 3,
  '[{"mode":"first-letter","rounds":5,"words":[
    {"word":"apple","emoji":"🍎"},
    {"word":"ball","emoji":"⚽"},
    {"word":"cat","emoji":"🐱"},
    {"word":"dog","emoji":"🐶"},
    {"word":"fish","emoji":"🐟"},
    {"word":"goat","emoji":"🐐"},
    {"word":"hat","emoji":"🎩"},
    {"word":"jam","emoji":"🍓"}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'en', 1, 4,
  '[{"mode":"syllables","rounds":5,"words":[
    {"word":"rabbit","emoji":"🐰","syllables":["rab","bit"]},
    {"word":"tiger","emoji":"🐯","syllables":["ti","ger"]},
    {"word":"panda","emoji":"🐼","syllables":["pan","da"]},
    {"word":"lemon","emoji":"🍋","syllables":["lem","on"]},
    {"word":"robot","emoji":"🤖","syllables":["ro","bot"]},
    {"word":"basket","emoji":"🧺","syllables":["bas","ket"]},
    {"word":"carrot","emoji":"🥕","syllables":["car","rot"]},
    {"word":"kitten","emoji":"🐱","syllables":["kit","ten"]}
  ]}]'::jsonb,
  true
),
(
  'first-words', 'en', 1, 5,
  '[{"mode":"letters","rounds":5,"words":[
    {"word":"sun","emoji":"☀️"},
    {"word":"cat","emoji":"🐱"},
    {"word":"dog","emoji":"🐶"},
    {"word":"fish","emoji":"🐟"},
    {"word":"moon","emoji":"🌙"},
    {"word":"book","emoji":"📘"},
    {"word":"star","emoji":"⭐"},
    {"word":"duck","emoji":"🦆"}
  ]}]'::jsonb,
  true
)
on conflict (game_id, language, volume, level) do update
set content = excluded.content,
    is_published = excluded.is_published,
    updated_at = now();
