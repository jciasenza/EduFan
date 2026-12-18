create table if not exists public.game_categories (
  id text primary key,
  title_es text not null,
  title_en text not null,
  description_es text not null default '',
  description_en text not null default '',
  icon text not null default 'SportsEsports',
  color text not null default 'purple',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  unlock_points integer not null default 0 check (unlock_points >= 0),
  unlock_achievement text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.games (
  id text primary key,
  category_id text not null references public.game_categories (id) on delete cascade,
  title_es text not null,
  title_en text not null,
  description_es text not null default '',
  description_en text not null default '',
  icon text not null default 'SportsEsports',
  color text not null default 'purple',
  route text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  unlock_achievement text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.games
  add column if not exists free_demo_max_level integer not null default 0
  check (free_demo_max_level >= 0);

alter table public.game_categories
  add column if not exists unlock_points integer not null default 0
  check (unlock_points >= 0);

alter table public.games
  add column if not exists unlock_points integer not null default 0
  check (unlock_points >= 0);

alter table public.game_categories
  add column if not exists unlock_achievement text;

alter table public.games
  add column if not exists unlock_achievement text;

alter table public.game_categories enable row level security;
alter table public.games enable row level security;

drop policy if exists "Anyone can read published game categories"
  on public.game_categories;
create policy "Anyone can read published game categories"
  on public.game_categories for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Anyone can read published games"
  on public.games;
create policy "Anyone can read published games"
  on public.games for select
  to anon, authenticated
  using (
    is_published = true
    and exists (
      select 1
        from public.game_categories
        where game_categories.id = games.category_id
          and game_categories.is_published = true
    )
  );

revoke all on public.game_categories from anon, authenticated;
revoke all on public.games from anon, authenticated;
grant select on public.game_categories, public.games to anon, authenticated;

insert into public.game_categories
  (id, title_es, title_en, description_es, description_en, icon, color, sort_order)
values
  ('art-music', 'Arte y música', 'Art and music', 'Explora el arte y la música jugando.', 'Explore art and music through play.', 'Palette', 'coral', 1),
  ('stories', 'Cuentos', 'Stories', 'Lee cuentos y descubre qué pasa en cada historia.', 'Read stories and discover what happens next.', 'MenuBook', 'orange', 2),
  ('riddles', 'Adivinanzas', 'Riddles', 'Resuelve pistas y pon a prueba tu ingenio.', 'Solve clues and put your clever thinking to work.', 'QuestionAnswer', 'purple', 3),
  ('tongue-twisters', 'Trabalenguas', 'Tongue twisters', 'Juega con sonidos y mejora tu pronunciación.', 'Play with sounds and practice pronunciation.', 'TextFields', 'blue', 4),
  ('memory', 'Memoria', 'Memory', 'Encuentra parejas y ejercita la memoria.', 'Find matching pairs and exercise your memory.', 'SportsEsports', 'pink', 5),
  ('shapes-colors', 'Figuras y colores', 'Shapes and colors', 'Reconoce colores y formas en cada reto.', 'Recognize shapes and colors in every challenge.', 'Palette', 'orange', 6),
  ('resources', 'Rompecabezas', 'Puzzles', 'Arma rompecabezas pieza por pieza.', 'Put fun puzzles together one piece at a time.', 'Extension', 'teal', 7),
  ('english', 'Idiomas', 'Languages', 'Aprende inglés y español con palabras cotidianas.', 'Learn everyday words in English and Spanish.', 'Translate', 'purple', 8),
  ('science', 'Ciencia', 'Science', 'Explora la ciencia y descubre cómo funciona el mundo.', 'Explore science and discover how the world works.', 'Science', 'green', 9),
  ('world-history', 'Historia mundial', 'World history', 'Viaja por las civilizaciones y los grandes momentos del pasado.', 'Travel through civilizations and great moments from the past.', 'HistoryEdu', 'purple', 10),
  ('math', 'Matemáticas', 'Math', 'Resuelve cuentas y descubre patrones numéricos.', 'Solve sums and discover number patterns.', 'Calculate', 'blue', 11),
  ('words', 'Palabras', 'Words', 'Juega con letras, palabras y vocabulario.', 'Play with letters, words, and vocabulary.', 'TextFields', 'pink', 12)
on conflict (id) do update
set title_es = excluded.title_es,
    title_en = excluded.title_en,
    description_es = excluded.description_es,
    description_en = excluded.description_en,
    icon = excluded.icon,
    color = excluded.color,
    sort_order = excluded.sort_order,
    is_published = true,
    updated_at = now();

update public.game_categories
  set unlock_points = case id
    when 'math' then 0
    when 'words' then 0
    when 'stories' then 10
    when 'riddles' then 20
    when 'tongue-twisters' then 30
    when 'memory' then 40
    when 'shapes-colors' then 50
    when 'resources' then 60
    when 'english' then 70
    when 'science' then 80
    when 'world-history' then 90
    when 'art-music' then 100
    else unlock_points
  end,
  updated_at = now();

update public.game_categories
  set unlock_achievement = case id
    when 'stories' then 'first_level'
    when 'riddles' then 'three_categories'
    when 'english' then 'five_games'
    when 'science' then '25_points'
    when 'world-history' then 'ten_levels'
    when 'art-music' then '100_points'
    else null
  end,
  updated_at = now();

update public.games
  set category_id = 'art-music',
      updated_at = now()
  where category_id = 'songs';

delete from public.game_categories
  where id = 'songs';

insert into public.games
  (id, category_id, title_es, title_en, description_es, description_en, icon, color, route, sort_order)
values
  ('songs', 'art-music', 'Eco musical', 'Musical echo', 'Escucha melodías originales y encuentra la secuencia de notas.', 'Listen to original melodies and find the note sequence.', 'MusicNote', 'orange', '/juegos/canciones', 1),
  ('art-music-quiz', 'art-music', 'Desafío de arte y música', 'Art and music challenge', 'Responde preguntas sobre instrumentos, sonidos y arte.', 'Answer questions about instruments, sounds, and art.', 'Palette', 'pink', '/juegos/arte-musica', 2),
  ('stories', 'stories', 'Cuentos mágicos', 'Magical stories', 'Lee cuentos cortitos y responde preguntas sobre ellos.', 'Read short stories and answer questions about them.', 'AutoStories', 'pink', '/juegos/cuentos', 3),
  ('interactive-stories', 'stories', 'Aventuras interactivas', 'Interactive adventures', 'Elige qué hacer y descubre distintos caminos en cada cuento.', 'Choose what to do and discover different paths in every story.', 'AutoStories', 'purple', '/juegos/aventuras-interactivas', 4),
  ('riddles', 'riddles', 'Adivina, adivinador', 'Riddle me this', 'Resuelve pistas y encuentra la respuesta.', 'Solve the clues and find the answer.', 'QuestionAnswer', 'purple', '/juegos/adivinanzas', 5),
  ('tongue-twisters', 'tongue-twisters', 'Reto de trabalenguas', 'Tongue twister challenge', '¡Di cada frase sin equivocarte!', 'Say each phrase without making a mistake!', 'TextFields', 'blue', '/juegos/trabalenguas', 6),
  ('memory', 'memory', 'Memotest de animales', 'Animal memory match', 'Encuentra las parejas de animales.', 'Find matching pairs of animals.', 'SportsEsports', 'teal', '/juegos/memoria', 7),
  ('shapes-colors', 'shapes-colors', 'Figuras y colores', 'Shapes and colors', 'Aprende a reconocer formas y colores jugando.', 'Learn to recognize shapes and colors as you play.', 'Palette', 'coral', '/juegos/figuras-colores', 8),
  ('puzzles', 'resources', 'Rompecabezas de animales', 'Animal puzzle', 'Arma la imagen pieza por pieza.', 'Put the picture together piece by piece.', 'Extension', 'purple', '/juegos/rompecabezas', 9),
  ('english', 'english', 'Aprende inglés', 'Learn English', 'Practica palabras en inglés de forma divertida.', 'Practice English words in a fun way.', 'Translate', 'coral', '/juegos/ingles', 10),
  ('spanish', 'english', 'Aprende español', 'Learn Spanish', 'Practica palabras en español de forma divertida.', 'Practice Spanish words in a fun way.', 'Translate', 'coral', '/juegos/espanol', 11),
  ('science', 'science', 'Pequeños exploradores', 'Little explorers', 'Descubre curiosidades del mundo que te rodea.', 'Discover fun facts about the world around you.', 'Science', 'yellow', '/juegos/ciencia', 12),
  ('world-history', 'world-history', 'Viajeros del tiempo', 'Time travelers', 'Viaja por las civilizaciones y los grandes momentos del pasado.', 'Travel through civilizations and great moments from the past.', 'HistoryEdu', 'purple', '/juegos/historia-mundial', 13),
  ('math-addition', 'math', 'Sumas y restas', 'Add and subtract', 'Resuelve cuentas fáciles y elige el resultado correcto.', 'Solve easy sums and choose the correct answer.', 'Calculate', 'green', '/juegos/matematicas', 14),
  ('number-tracing', 'math', 'Recorrido de números', 'Number trail', 'Conecta los números del 0 al 9 siguiendo el recorrido.', 'Trace the path by connecting the numbers from 0 to 9.', 'Calculate', 'green', '/juegos/recorrido-numeros', 15),
  ('number-series', 'math', 'Series numéricas', 'Number sequences', 'Descubre el patrón y encuentra el número que falta.', 'Find the pattern and discover the missing number.', 'AutoStories', 'green', '/juegos/series-numericas', 16),
  ('math-multiplication-division', 'math', 'Multiplicaciones y divisiones', 'Multiplication and division', 'Resuelve multiplicaciones y divisiones jugando.', 'Practice multiplication and division through play.', 'Calculate', 'coral', '/juegos/multiplicacion-division', 17),
  ('word-counter', 'words', 'Contador de palabras y letras', 'Word and letter counter', 'Escribe un texto y cuenta sus palabras y letras.', 'Write some text and count its words and letters.', 'Abc', 'blue', '/juegos/contador-palabras', 18),
  ('scrambled-words', 'words', 'Palabras revueltas', 'Scrambled words', 'Ordena las letras y descubre qué palabra se esconde.', 'Put the letters in order and reveal the hidden word.', 'TextFields', 'blue', '/juegos/palabras-revueltas', 19),
  ('first-words', 'words', 'Misión: primeras palabras', 'First words mission', 'Aprende las vocales y consonantes y forma tus primeras palabras.', 'Learn vowels and consonants and build your first words.', 'Abc', 'teal', '/juegos/primeras-palabras', 20),
  ('letter-tracing', 'words', 'Recorrido de letras', 'Letter trail', 'Traza primero las vocales y luego las consonantes.', 'Trace the vowels first, then practice the consonants.', 'Abc', 'teal', '/juegos/recorrido-letras', 21),
  ('jigsaw-puzzles', 'resources', 'Rompecabezas de paisajes', 'Landscape jigsaw puzzles', 'Arma paisajes pieza por pieza.', 'Put landscape pictures together piece by piece.', 'Extension', 'orange', '/juegos/puzzle-encastre', 22),
  ('picture-puzzles', 'resources', 'Completa la imagen', 'Complete the picture', 'Descubre qué piezas faltan para completar cada imagen.', 'Find the missing pieces to complete each picture.', 'Image', 'pink', '/juegos/completar-imagen', 23),
  ('shadow-puzzles', 'resources', 'Encuentra la figura espacial', 'Space silhouettes', 'Relaciona cada figura con su silueta.', 'Match each shape to its shadow.', 'Lightbulb', 'purple', '/juegos/siluetas', 24),
  ('rhythm-challenge', 'art-music', 'Ritmo musical', 'Musical rhythm', 'Próximamente: sigue el ritmo y completa las secuencias.', 'Coming soon: follow the beat and complete each sequence.', 'MusicNote', 'orange', null, 25),
  ('instrument-sounds', 'art-music', '¿Qué instrumento suena?', 'Which instrument is playing?', 'Próximamente: reconoce instrumentos por su sonido.', 'Coming soon: recognize instruments by their sound.', 'MusicNote', 'pink', null, 26),
  ('draw-to-music', 'art-music', 'Dibuja con música', 'Draw to the music', 'Próximamente: crea dibujos inspirados en melodías.', 'Coming soon: create drawings inspired by melodies.', 'Palette', 'coral', null, 27),
  ('story-sequence', 'stories', 'Ordena el cuento', 'Put the story in order', 'Próximamente: ordena las escenas para reconstruir una historia.', 'Coming soon: arrange the scenes to rebuild a story.', 'AutoStories', 'orange', null, 28),
  ('create-a-story', 'stories', 'Crea tu aventura', 'Create your adventure', 'Próximamente: elige personajes y crea tu propio cuento.', 'Coming soon: choose characters and create your own story.', 'AutoStories', 'pink', null, 29),
  ('story-characters', 'stories', 'Personajes y escenarios', 'Characters and settings', 'Próximamente: combina personajes y lugares para inventar historias.', 'Coming soon: combine characters and places to invent stories.', 'MenuBook', 'purple', null, 30),
  ('sound-riddles', 'riddles', 'Adivinanzas de sonidos', 'Sound riddles', 'Próximamente: escucha con atención y descubre qué suena.', 'Coming soon: listen closely and guess what you hear.', 'QuestionAnswer', 'purple', null, 31),
  ('picture-riddles', 'riddles', 'Adivinanzas con imágenes', 'Picture riddles', 'Próximamente: resuelve pistas usando imágenes.', 'Coming soon: solve clues using pictures.', 'QuestionAnswer', 'coral', null, 32),
  ('who-am-i', 'riddles', '¿Quién soy?', 'Who am I?', 'Próximamente: descubre personajes y animales con pistas.', 'Coming soon: discover characters and animals from clues.', 'QuestionAnswer', 'orange', null, 33),
  ('logic-riddles', 'riddles', 'Desafíos de ingenio', 'Brain teasers', 'Próximamente: resuelve pequeños retos de lógica.', 'Coming soon: solve short logic challenges.', 'AutoAwesome', 'blue', null, 34),
  ('fast-tongue-twisters', 'tongue-twisters', 'Trabalenguas veloces', 'Fast tongue twisters', 'Próximamente: practica frases cada vez más rápidas.', 'Coming soon: practice phrases that get faster and faster.', 'TextFields', 'blue', null, 35),
  ('rhyming-words', 'tongue-twisters', 'Palabras que riman', 'Rhyming words', 'Próximamente: encuentra palabras con sonidos parecidos.', 'Coming soon: find words with similar sounds.', 'TextFields', 'purple', null, 36),
  ('finish-the-phrase', 'tongue-twisters', 'Completa la frase', 'Finish the phrase', 'Próximamente: completa frases y juega con sus sonidos.', 'Coming soon: complete phrases and play with their sounds.', 'TextFields', 'teal', null, 37),
  ('sound-challenge', 'tongue-twisters', 'Desafío de sonidos', 'Sound challenge', 'Próximamente: repite secuencias de sonidos y palabras.', 'Coming soon: repeat sequences of sounds and words.', 'MusicNote', 'coral', null, 38),
  ('color-memory', 'memory', 'Memoria de colores', 'Color memory', 'Próximamente: encuentra parejas de colores.', 'Coming soon: find matching color pairs.', 'SportsEsports', 'pink', null, 39),
  ('sequence-memory', 'memory', 'Secuencias de memoria', 'Memory sequences', 'Próximamente: recuerda y repite cada secuencia.', 'Coming soon: remember and repeat each sequence.', 'SportsEsports', 'purple', null, 40),
  ('sound-memory', 'memory', 'Memoria de sonidos', 'Sound memory', 'Próximamente: encuentra los sonidos que hacen pareja.', 'Coming soon: find sounds that go together.', 'SportsEsports', 'blue', null, 41),
  ('vehicle-memory', 'memory', 'Memoria de vehículos', 'Vehicle memory', 'Próximamente: encuentra parejas de vehículos.', 'Coming soon: find matching vehicle pairs.', 'SportsEsports', 'orange', null, 42),
  ('shape-match', 'shapes-colors', 'Parejas de figuras', 'Shape pairs', 'Próximamente: une las figuras que tienen la misma forma.', 'Coming soon: match shapes that look alike.', 'Palette', 'coral', null, 43),
  ('color-mix', 'shapes-colors', 'Mezcla de colores', 'Color mixing', 'Próximamente: descubre qué colores aparecen al mezclarlos.', 'Coming soon: discover what happens when colors mix.', 'Palette', 'pink', null, 44),
  ('pattern-builder', 'shapes-colors', 'Crea patrones', 'Build a pattern', 'Próximamente: completa secuencias de formas y colores.', 'Coming soon: complete sequences of shapes and colors.', 'AutoAwesome', 'orange', null, 45),
  ('shape-hunt', 'shapes-colors', 'Busca las formas', 'Shape hunt', 'Próximamente: encuentra figuras escondidas en cada escena.', 'Coming soon: find hidden shapes in each scene.', 'Palette', 'purple', null, 46),
  ('letter-puzzle', 'resources', 'Rompecabezas de letras', 'Letter puzzle', 'Próximamente: arma imágenes mientras practicas letras.', 'Coming soon: build pictures while practicing letters.', 'Extension', 'teal', null, 47),
  ('english-listening', 'english', 'Escucha en inglés', 'English listening', 'Próximamente: escucha palabras y elige su significado.', 'Coming soon: listen to words and choose their meaning.', 'Translate', 'coral', null, 48),
  ('language-memory', 'english', 'Memoria de idiomas', 'Language memory', 'Próximamente: une palabras con su traducción.', 'Coming soon: match words with their translation.', 'Translate', 'purple', null, 49),
  ('everyday-phrases', 'english', 'Frases cotidianas', 'Everyday phrases', 'Próximamente: practica expresiones de todos los días.', 'Coming soon: practice useful everyday expressions.', 'Translate', 'blue', null, 50),
  ('space-explorer', 'science', 'Exploradores del espacio', 'Space explorers', 'Próximamente: descubre planetas y misterios del espacio.', 'Coming soon: discover planets and the mysteries of space.', 'Science', 'purple', null, 51),
  ('animal-science', 'science', 'El mundo de los animales', 'The world of animals', 'Próximamente: aprende sobre animales y sus hábitats.', 'Coming soon: learn about animals and their habitats.', 'Science', 'green', null, 52),
  ('human-body', 'science', 'El cuerpo humano', 'The human body', 'Próximamente: explora el cuerpo y sus sentidos.', 'Coming soon: explore the body and its senses.', 'Science', 'coral', null, 53),
  ('simple-experiments', 'science', 'Experimentos sencillos', 'Simple experiments', 'Próximamente: observa y descubre cómo pasan las cosas.', 'Coming soon: observe and discover how things happen.', 'Science', 'yellow', null, 54),
  ('ancient-civilizations', 'world-history', 'Civilizaciones antiguas', 'Ancient civilizations', 'Próximamente: conoce pueblos y culturas del pasado.', 'Coming soon: learn about people and cultures from the past.', 'HistoryEdu', 'purple', null, 55),
  ('history-timeline', 'world-history', 'Línea del tiempo', 'History timeline', 'Próximamente: ordena hechos importantes de la historia.', 'Coming soon: put important historical events in order.', 'HistoryEdu', 'orange', null, 56),
  ('world-explorers', 'world-history', 'Grandes exploradores', 'World explorers', 'Próximamente: sigue viajes y descubrimientos por el mundo.', 'Coming soon: follow journeys and discoveries around the world.', 'HistoryEdu', 'teal', null, 57),
  ('historic-inventions', 'world-history', 'Inventos que cambiaron el mundo', 'World-changing inventions', 'Próximamente: descubre inventos de distintas épocas.', 'Coming soon: discover inventions from different eras.', 'HistoryEdu', 'blue', null, 58),
  ('clock-and-time', 'math', 'Reloj y tiempo', 'Clocks and time', 'Próximamente: aprende a leer la hora y organizar el día.', 'Coming soon: learn to read the clock and organize your day.', 'Calculate', 'blue', null, 59),
  ('word-search', 'words', 'Sopa de letras', 'Word search', 'Próximamente: encuentra palabras escondidas entre letras.', 'Coming soon: find hidden words among the letters.', 'Abc', 'pink', null, 60),
  ('sound-orchestra', 'art-music', 'Orquesta de sonidos', 'Sound orchestra', 'Próximamente: combina sonidos para crear una pequeña orquesta.', 'Coming soon: combine sounds to create a little orchestra.', 'MusicNote', 'purple', null, 61),
  ('storybook-creator', 'stories', 'Crea tu libro de cuentos', 'Create your storybook', 'Próximamente: inventa y organiza las páginas de un cuento.', 'Coming soon: invent and organize the pages of a story.', 'AutoStories', 'orange', null, 62),
  ('riddle-adventure', 'riddles', 'Aventura de acertijos', 'Riddle adventure', 'Próximamente: supera pistas para avanzar en la aventura.', 'Coming soon: solve clues to move through an adventure.', 'QuestionAnswer', 'teal', null, 63),
  ('pronunciation-race', 'tongue-twisters', 'Carrera de pronunciación', 'Pronunciation race', 'Próximamente: practica palabras y frases en una carrera.', 'Coming soon: practice words and phrases in a race.', 'TextFields', 'blue', null, 64),
  ('picture-memory', 'memory', 'Memoria de imágenes', 'Picture memory', 'Próximamente: recuerda imágenes y encuentra sus parejas.', 'Coming soon: remember pictures and find their pairs.', 'SportsEsports', 'pink', null, 65),
  ('color-by-number', 'shapes-colors', 'Colorea por número', 'Color by number', 'Próximamente: completa dibujos siguiendo números y colores.', 'Coming soon: complete pictures using numbers and colors.', 'Palette', 'yellow', null, 66),
  ('puzzle-adventure', 'resources', 'Aventura de rompecabezas', 'Puzzle adventure', 'Próximamente: resuelve rompecabezas para descubrir una aventura.', 'Coming soon: solve puzzles to uncover an adventure.', 'Extension', 'purple', null, 67),
  ('english-word-builder', 'english', 'Arma palabras en inglés', 'Build English words', 'Próximamente: combina letras para formar palabras en inglés.', 'Coming soon: combine letters to make English words.', 'Translate', 'teal', null, 68),
  ('weather-lab', 'science', 'Laboratorio del clima', 'Weather lab', 'Próximamente: descubre cómo cambian el clima y las estaciones.', 'Coming soon: discover how weather and seasons change.', 'Science', 'blue', null, 69),
  ('dinosaur-era', 'world-history', 'La era de los dinosaurios', 'The age of dinosaurs', 'Próximamente: explora el mundo prehistórico.', 'Coming soon: explore the prehistoric world.', 'HistoryEdu', 'green', null, 70),
  ('math-puzzle', 'math', 'Rompecabezas matemático', 'Math puzzle', 'Próximamente: resuelve cuentas para completar cada desafío.', 'Coming soon: solve sums to complete each challenge.', 'Calculate', 'coral', null, 71),
  ('syllable-game', 'words', 'Juego de sílabas', 'Syllable game', 'Próximamente: combina sílabas para formar palabras.', 'Coming soon: combine syllables to make words.', 'Abc', 'orange', null, 72)
on conflict (id) do update
set category_id = excluded.category_id,
    title_es = excluded.title_es,
    title_en = excluded.title_en,
    description_es = excluded.description_es,
    description_en = excluded.description_en,
    icon = excluded.icon,
    color = excluded.color,
    route = excluded.route,
    sort_order = excluded.sort_order,
    is_published = true,
    updated_at = now();

update public.games
  set unlock_points = case id
    when 'math-addition' then 0
    when 'number-tracing' then 20
    when 'number-series' then 10
    when 'math-multiplication-division' then 30
    when 'first-words' then 0
    when 'letter-tracing' then 30
    when 'scrambled-words' then 20
    when 'word-counter' then 40
    when 'stories' then 10
    when 'interactive-stories' then 30
    when 'riddles' then 20
    when 'tongue-twisters' then 30
    when 'memory' then 40
    when 'shapes-colors' then 50
    when 'puzzles' then 60
    when 'jigsaw-puzzles' then 70
    when 'picture-puzzles' then 80
    when 'shadow-puzzles' then 90
    when 'english' then 70
    when 'spanish' then 80
    when 'science' then 80
    when 'world-history' then 90
    when 'songs' then 100
    when 'art-music-quiz' then 110
    when 'rhythm-challenge' then 120
    when 'instrument-sounds' then 130
    when 'draw-to-music' then 140
    when 'sound-orchestra' then 150
    when 'story-sequence' then 20
    when 'create-a-story' then 40
    when 'story-characters' then 50
    when 'storybook-creator' then 60
    when 'sound-riddles' then 30
    when 'picture-riddles' then 40
    when 'who-am-i' then 50
    when 'logic-riddles' then 60
    when 'riddle-adventure' then 70
    when 'fast-tongue-twisters' then 40
    when 'rhyming-words' then 50
    when 'finish-the-phrase' then 60
    when 'sound-challenge' then 70
    when 'pronunciation-race' then 80
    when 'color-memory' then 50
    when 'sequence-memory' then 60
    when 'sound-memory' then 70
    when 'vehicle-memory' then 80
    when 'picture-memory' then 90
    when 'shape-match' then 60
    when 'color-mix' then 70
    when 'pattern-builder' then 80
    when 'shape-hunt' then 90
    when 'color-by-number' then 100
    when 'letter-puzzle' then 100
    when 'puzzle-adventure' then 110
    when 'english-listening' then 90
    when 'language-memory' then 100
    when 'everyday-phrases' then 110
    when 'english-word-builder' then 120
    when 'space-explorer' then 90
    when 'animal-science' then 100
    when 'human-body' then 110
    when 'simple-experiments' then 120
    when 'weather-lab' then 130
    when 'ancient-civilizations' then 100
    when 'history-timeline' then 110
    when 'world-explorers' then 120
    when 'historic-inventions' then 130
    when 'dinosaur-era' then 140
    when 'clock-and-time' then 40
    when 'math-puzzle' then 50
    when 'word-search' then 50
    when 'syllable-game' then 60
    else unlock_points
  end,
  updated_at = now();

update public.games
  set unlock_achievement = case id
    when 'stories' then 'first_level'
    when 'riddles' then 'three_categories'
    when 'english' then 'five_games'
    when 'science' then '25_points'
    when 'world-history' then 'ten_levels'
    when 'songs' then '100_points'
    when 'number-tracing' then 'five_games'
    when 'scrambled-words' then 'five_games'
    when 'letter-tracing' then 'five_games'
    when 'rhythm-challenge' then 'five_games'
    when 'instrument-sounds' then 'ten_levels'
    when 'draw-to-music' then '25_points'
    when 'sound-orchestra' then '100_points'
    when 'story-sequence' then 'five_games'
    when 'create-a-story' then 'ten_levels'
    when 'story-characters' then '25_points'
    when 'storybook-creator' then '100_points'
    when 'sound-riddles' then 'five_games'
    when 'picture-riddles' then 'ten_levels'
    when 'who-am-i' then '25_points'
    when 'logic-riddles' then '100_points'
    when 'riddle-adventure' then 'five_games'
    when 'fast-tongue-twisters' then 'five_games'
    when 'rhyming-words' then 'ten_levels'
    when 'finish-the-phrase' then '25_points'
    when 'sound-challenge' then '100_points'
    when 'pronunciation-race' then 'three_categories'
    when 'color-memory' then 'five_games'
    when 'sequence-memory' then 'ten_levels'
    when 'sound-memory' then '25_points'
    when 'vehicle-memory' then '100_points'
    when 'picture-memory' then 'three_categories'
    when 'shape-match' then 'five_games'
    when 'color-mix' then 'ten_levels'
    when 'pattern-builder' then '25_points'
    when 'shape-hunt' then '100_points'
    when 'color-by-number' then 'three_categories'
    when 'letter-puzzle' then 'five_games'
    when 'puzzle-adventure' then 'ten_levels'
    when 'english-listening' then 'ten_levels'
    when 'language-memory' then '25_points'
    when 'everyday-phrases' then '100_points'
    when 'english-word-builder' then 'three_categories'
    when 'space-explorer' then 'ten_levels'
    when 'animal-science' then 'five_games'
    when 'human-body' then '100_points'
    when 'simple-experiments' then '25_points'
    when 'weather-lab' then 'three_categories'
    when 'ancient-civilizations' then '100_points'
    when 'history-timeline' then 'five_games'
    when 'world-explorers' then '25_points'
    when 'historic-inventions' then 'three_categories'
    when 'dinosaur-era' then 'ten_levels'
    when 'clock-and-time' then 'first_level'
    when 'math-puzzle' then '25_points'
    when 'word-search' then 'five_games'
    when 'syllable-game' then 'ten_levels'
    else null
  end,
  updated_at = now();
