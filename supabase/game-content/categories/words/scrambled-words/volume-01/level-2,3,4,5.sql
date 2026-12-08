
-- Juego: scrambled-words
-- Volumen: 1 | Niveles: 2, 3, 4 y 5
-- Nivel 2 conserva emojis.
-- Desde el nivel 3 no se utilizan emojis.
-- DO NOTHING evita sobrescribir contenido existente.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- =====================================================
-- NIVEL 2 - Palabras conocidas
-- =====================================================

(
  'scrambled-words',
  'en',
  1,
  2,
  $scrambled_words_en_level_2$
  [
    {"word":"tiger","clue":"A large wild cat with orange fur and black stripes.","emoji":"🐯"},
    {"word":"train","clue":"A vehicle that travels on tracks.","emoji":"🚆"},
    {"word":"bread","clue":"A food made from flour, often eaten for breakfast.","emoji":"🍞"},
    {"word":"horse","clue":"A large animal that people can ride.","emoji":"🐴"},
    {"word":"plant","clue":"A living thing that needs water and sunlight to grow.","emoji":"🌱"},
    {"word":"beach","clue":"A place with sand next to the sea.","emoji":"🏖️"},
    {"word":"pencil","clue":"An object used for writing or drawing.","emoji":"✏️"},
    {"word":"garden","clue":"A place where flowers and vegetables grow.","emoji":"🌷"},
    {"word":"rabbit","clue":"A small animal with long ears that hops.","emoji":"🐰"},
    {"word":"window","clue":"An opening in a wall that lets in light.","emoji":"🪟"}
  ]
  $scrambled_words_en_level_2$::jsonb,
  true
),
(
  'scrambled-words',
  'es',
  1,
  2,
  $scrambled_words_es_level_2$
  [
    {"word":"tigre","clue":"Un gran felino salvaje con pelaje naranja y rayas negras.","emoji":"🐯"},
    {"word":"tren","clue":"Un vehículo que viaja sobre rieles.","emoji":"🚆"},
    {"word":"pan","clue":"Un alimento hecho con harina que solemos comer en el desayuno.","emoji":"🍞"},
    {"word":"caballo","clue":"Un animal grande que las personas pueden montar.","emoji":"🐴"},
    {"word":"planta","clue":"Un ser vivo que necesita agua y luz solar para crecer.","emoji":"🌱"},
    {"word":"playa","clue":"Un lugar con arena junto al mar.","emoji":"🏖️"},
    {"word":"lapiz","clue":"Un objeto que usamos para escribir o dibujar.","emoji":"✏️"},
    {"word":"jardin","clue":"Un lugar donde crecen flores y verduras.","emoji":"🌷"},
    {"word":"conejo","clue":"Un animal pequeño de orejas largas que da saltos.","emoji":"🐰"},
    {"word":"ventana","clue":"Una abertura en la pared por donde entra la luz.","emoji":"🪟"}
  ]
  $scrambled_words_es_level_2$::jsonb,
  true
),

-- =====================================================
-- NIVEL 3 - Dificultad intermedia
-- =====================================================

(
  'scrambled-words',
  'en',
  1,
  3,
  $scrambled_words_en_level_3$
  [
    {"word":"dolphin","clue":"A very intelligent sea animal that can jump out of the water."},
    {"word":"volcano","clue":"A mountain that can release hot lava and smoke."},
    {"word":"library","clue":"A place where people borrow and read books."},
    {"word":"rainbow","clue":"A colorful arc that sometimes appears after rain."},
    {"word":"diamond","clue":"A very hard and valuable transparent stone."},
    {"word":"kitchen","clue":"A room where people prepare meals."},
    {"word":"journey","clue":"A trip from one place to another."},
    {"word":"octopus","clue":"A sea animal with eight arms."},
    {"word":"battery","clue":"A device that stores energy to power other objects."},
    {"word":"pyramid","clue":"An ancient structure with a square base and triangular sides."}
  ]
  $scrambled_words_en_level_3$::jsonb,
  true
),
(
  'scrambled-words',
  'es',
  1,
  3,
  $scrambled_words_es_level_3$
  [
    {"word":"delfin","clue":"Un animal marino muy inteligente que puede saltar fuera del agua."},
    {"word":"volcan","clue":"Una montaña que puede expulsar lava caliente y humo."},
    {"word":"biblioteca","clue":"Un lugar donde las personas leen y piden libros prestados."},
    {"word":"arcoiris","clue":"Una franja de colores que a veces aparece después de la lluvia."},
    {"word":"diamante","clue":"Una piedra transparente muy dura y valiosa."},
    {"word":"cocina","clue":"Una habitación donde se preparan las comidas."},
    {"word":"viaje","clue":"Un recorrido de un lugar a otro."},
    {"word":"pulpo","clue":"Un animal marino que tiene ocho brazos."},
    {"word":"bateria","clue":"Un dispositivo que almacena energía para alimentar otros objetos."},
    {"word":"piramide","clue":"Una construcción antigua con base cuadrada y caras triangulares."}
  ]
  $scrambled_words_es_level_3$::jsonb,
  true
),

-- =====================================================
-- NIVEL 4 - Dificultad avanzada
-- =====================================================

(
  'scrambled-words',
  'en',
  1,
  4,
  $scrambled_words_en_level_4$
  [
    {"word":"adventure","clue":"An exciting or unusual experience, often involving exploration."},
    {"word":"telescope","clue":"An instrument used to observe distant objects in space."},
    {"word":"butterfly","clue":"An insect with colorful wings that begins life as a caterpillar."},
    {"word":"electricity","clue":"A form of energy that powers lights and many machines."},
    {"word":"astronaut","clue":"A person trained to travel and work in space."},
    {"word":"chocolate","clue":"A sweet food made from cocoa beans."},
    {"word":"continent","clue":"One of the large land areas of the Earth."},
    {"word":"waterfall","clue":"A place where water falls from a high point in a river."},
    {"word":"microscope","clue":"An instrument that makes very small things look bigger."},
    {"word":"instrument","clue":"An object used to create music, such as a violin or trumpet."}
  ]
  $scrambled_words_en_level_4$::jsonb,
  true
),
(
  'scrambled-words',
  'es',
  1,
  4,
  $scrambled_words_es_level_4$
  [
    {"word":"aventura","clue":"Una experiencia emocionante o poco común que puede incluir exploración."},
    {"word":"telescopio","clue":"Un instrumento que permite observar objetos lejanos en el espacio."},
    {"word":"mariposa","clue":"Un insecto con alas coloridas que comienza su vida como oruga."},
    {"word":"electricidad","clue":"Una forma de energía que permite funcionar a luces y máquinas."},
    {"word":"astronauta","clue":"Una persona preparada para viajar y trabajar en el espacio."},
    {"word":"chocolate","clue":"Un alimento dulce elaborado a partir de granos de cacao."},
    {"word":"continente","clue":"Una de las grandes extensiones de tierra del planeta."},
    {"word":"cascada","clue":"Un lugar donde el agua cae desde una altura."},
    {"word":"microscopio","clue":"Un instrumento que permite observar objetos muy pequeños."},
    {"word":"instrumento","clue":"Un objeto que se utiliza para crear música, como un violín o una trompeta."}
  ]
  $scrambled_words_es_level_4$::jsonb,
  true
),

-- =====================================================
-- NIVEL 5 - Desafío experto
-- =====================================================

(
  'scrambled-words',
  'en',
  1,
  5,
  $scrambled_words_en_level_5$
  [
    {"word":"constellation","clue":"A group of stars that forms a recognizable pattern in the night sky."},
    {"word":"archaeology","clue":"The study of ancient people through objects and remains they left behind."},
    {"word":"photosynthesis","clue":"The process plants use to turn sunlight into energy."},
    {"word":"hemisphere","clue":"One half of a sphere, such as half of the Earth."},
    {"word":"biodiversity","clue":"The variety of living organisms found in an environment."},
    {"word":"architecture","clue":"The art and science of designing buildings and structures."},
    {"word":"experiment","clue":"A scientific test used to discover or prove something."},
    {"word":"mysterious","clue":"Something difficult to explain or understand."},
    {"word":"environment","clue":"The natural world and the conditions in which living things exist."},
    {"word":"imagination","clue":"The ability to create ideas and pictures in your mind."}
  ]
  $scrambled_words_en_level_5$::jsonb,
  true
),
(
  'scrambled-words',
  'es',
  1,
  5,
  $scrambled_words_es_level_5$
  [
    {"word":"constelacion","clue":"Un grupo de estrellas que forma una figura reconocible en el cielo nocturno."},
    {"word":"arqueologia","clue":"La ciencia que estudia a los pueblos antiguos mediante sus objetos y restos."},
    {"word":"fotosintesis","clue":"El proceso que utilizan las plantas para transformar la luz solar en energía."},
    {"word":"hemisferio","clue":"Cada una de las dos mitades de una esfera, como la Tierra."},
    {"word":"biodiversidad","clue":"La variedad de seres vivos que existen en un ambiente."},
    {"word":"arquitectura","clue":"El arte y la técnica de diseñar edificios y construcciones."},
    {"word":"experimento","clue":"Una prueba científica que se realiza para descubrir o comprobar algo."},
    {"word":"misterioso","clue":"Algo difícil de explicar o comprender."},
    {"word":"medioambiente","clue":"El mundo natural y las condiciones en las que viven los seres vivos."},
    {"word":"imaginacion","clue":"La capacidad de crear ideas e imágenes en la mente."}
  ]
  $scrambled_words_es_level_5$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;
