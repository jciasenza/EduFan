
-- Juego: art-music-quiz
-- Volumen: 1 | Niveles: 3, 4 y 5
-- Dificultad progresiva.
-- DO NOTHING evita sobrescribir contenido existente.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- =====================================================
-- NIVEL 3 - Dificultad intermedia
-- =====================================================

(
  'art-music-quiz',
  'en',
  1,
  3,
  $art_music_quiz_en_level_3$
  [
    {
      "clue": "Which element of music describes how fast or slow a piece is played?",
      "answers": ["Melody", "Tempo", "Harmony", "Timbre"],
      "correct": 1
    },
    {
      "clue": "What is a landscape painting?",
      "answers": ["A painting of a musical instrument", "A painting of a person", "A painting of natural scenery", "A painting of geometric shapes"],
      "correct": 2
    },
    {
      "clue": "Which instrument belongs to the brass family?",
      "answers": ["Flute", "Trumpet", "Violin", "Drum"],
      "correct": 1
    },
    {
      "clue": "What is a sculpture?",
      "answers": ["A three-dimensional work of art", "A type of song", "A musical rhythm", "A drawing made with pencils"],
      "correct": 0
    },
    {
      "clue": "What does a musical composer do?",
      "answers": ["Repairs instruments", "Conducts an audience", "Creates music", "Builds concert halls"],
      "correct": 2
    },
    {
      "clue": "Which colors are considered primary colors in traditional painting?",
      "answers": ["Green, orange and purple", "Red, yellow and blue", "Black, white and gray", "Pink, brown and green"],
      "correct": 1
    }
  ]
  $art_music_quiz_en_level_3$::jsonb,
  true
),
(
  'art-music-quiz',
  'es',
  1,
  3,
  $art_music_quiz_es_level_3$
  [
    {
      "clue": "¿Qué elemento de la música indica qué tan rápido o lento se interpreta una pieza?",
      "answers": ["La melodía", "El tempo", "La armonía", "El timbre"],
      "correct": 1
    },
    {
      "clue": "¿Qué es una pintura de paisaje?",
      "answers": ["Una pintura de un instrumento musical", "Una pintura de una persona", "Una pintura de un entorno natural", "Una pintura de figuras geométricas"],
      "correct": 2
    },
    {
      "clue": "¿Qué instrumento pertenece a la familia de los metales?",
      "answers": ["La flauta", "La trompeta", "El violín", "El tambor"],
      "correct": 1
    },
    {
      "clue": "¿Qué es una escultura?",
      "answers": ["Una obra de arte tridimensional", "Un tipo de canción", "Un ritmo musical", "Un dibujo hecho con lápices"],
      "correct": 0
    },
    {
      "clue": "¿A qué se dedica un compositor musical?",
      "answers": ["A reparar instrumentos", "A dirigir al público", "A crear música", "A construir salas de conciertos"],
      "correct": 2
    },
    {
      "clue": "¿Cuáles son los colores primarios en la pintura tradicional?",
      "answers": ["Verde, naranja y violeta", "Rojo, amarillo y azul", "Negro, blanco y gris", "Rosa, marrón y verde"],
      "correct": 1
    }
  ]
  $art_music_quiz_es_level_3$::jsonb,
  true
),

-- =====================================================
-- NIVEL 4 - Dificultad intermedia/avanzada
-- =====================================================

(
  'art-music-quiz',
  'en',
  1,
  4,
  $art_music_quiz_en_level_4$
  [
    {
      "clue": "What is the difference between melody and harmony?",
      "answers": ["Melody is a sequence of notes; harmony combines notes played together", "They mean exactly the same thing", "Harmony is always faster than melody", "Melody is only used in classical music"],
      "correct": 0
    },
    {
      "clue": "Which painting technique uses small dots of color to create an image?",
      "answers": ["Watercolor", "Pointillism", "Collage", "Engraving"],
      "correct": 1
    },
    {
      "clue": "What is the purpose of a musical time signature?",
      "answers": ["To identify the composer", "To show how beats are grouped in each measure", "To determine the instrument's size", "To indicate the song's title"],
      "correct": 1
    },
    {
      "clue": "Which artist is famous for painting the Mona Lisa?",
      "answers": ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
      "correct": 2
    },
    {
      "clue": "What is a percussion instrument?",
      "answers": ["An instrument played by striking, shaking or scraping", "An instrument played only with a bow", "An instrument that uses keys exclusively", "An instrument played by blowing air"],
      "correct": 0
    },
    {
      "clue": "What does contrast mean in visual art?",
      "answers": ["Repeating the same shape", "Using differences such as light and dark to create visual interest", "Painting everything with one color", "Removing all details from an image"],
      "correct": 1
    }
  ]
  $art_music_quiz_en_level_4$::jsonb,
  true
),
(
  'art-music-quiz',
  'es',
  1,
  4,
  $art_music_quiz_es_level_4$
  [
    {
      "clue": "¿Cuál es la diferencia entre melodía y armonía?",
      "answers": ["La melodía es una sucesión de notas; la armonía combina notas que suenan juntas", "Significan exactamente lo mismo", "La armonía siempre es más rápida que la melodía", "La melodía solo se utiliza en la música clásica"],
      "correct": 0
    },
    {
      "clue": "¿Qué técnica de pintura utiliza pequeños puntos de color para crear una imagen?",
      "answers": ["Acuarela", "Puntillismo", "Collage", "Grabado"],
      "correct": 1
    },
    {
      "clue": "¿Para qué sirve la indicación de compás en una partitura?",
      "answers": ["Para identificar al compositor", "Para indicar cómo se agrupan los pulsos en cada compás", "Para determinar el tamaño del instrumento", "Para indicar el título de la canción"],
      "correct": 1
    },
    {
      "clue": "¿Qué artista es famoso por pintar La Mona Lisa?",
      "answers": ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
      "correct": 2
    },
    {
      "clue": "¿Qué es un instrumento de percusión?",
      "answers": ["Un instrumento que se toca golpeándolo, agitándolo o raspándolo", "Un instrumento que se toca únicamente con arco", "Un instrumento que utiliza exclusivamente teclas", "Un instrumento que se toca soplando aire"],
      "correct": 0
    },
    {
      "clue": "¿Qué significa el contraste en las artes visuales?",
      "answers": ["Repetir siempre la misma forma", "Utilizar diferencias, como luces y sombras, para generar interés visual", "Pintar todo con un solo color", "Eliminar todos los detalles de una imagen"],
      "correct": 1
    }
  ]
  $art_music_quiz_es_level_4$::jsonb,
  true
),

-- =====================================================
-- NIVEL 5 - Dificultad avanzada
-- =====================================================

(
  'art-music-quiz',
  'en',
  1,
  5,
  $art_music_quiz_en_level_5$
  [
    {
      "clue": "What is an octave in music?",
      "answers": ["The distance between two notes with the same name, eight scale steps apart", "A group of eight instruments", "A rhythm played eight times", "The loudest part of a song"],
      "correct": 0
    },
    {
      "clue": "Which art movement is known for showing objects and people through geometric shapes and multiple viewpoints?",
      "answers": ["Impressionism", "Cubism", "Surrealism", "Baroque"],
      "correct": 1
    },
    {
      "clue": "What is a musical crescendo?",
      "answers": ["A gradual increase in volume", "A gradual decrease in volume", "A sudden pause in music", "A repeated musical phrase"],
      "correct": 0
    },
    {
      "clue": "What is perspective in drawing?",
      "answers": ["A technique for creating the illusion of depth and distance", "A method for mixing paints", "A way to create musical rhythms", "A technique for drawing only circles"],
      "correct": 0
    },
    {
      "clue": "Which composer wrote the famous Fifth Symphony, known for its opening four-note motif?",
      "answers": ["Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Johann Sebastian Bach", "Frédéric Chopin"],
      "correct": 1
    },
    {
      "clue": "What is surrealism in art?",
      "answers": ["An artistic movement that explores dreams and unexpected combinations", "A style focused only on realistic landscapes", "A technique based on painting with water", "An art form that uses only geometric patterns"],
      "correct": 0
    }
  ]
  $art_music_quiz_en_level_5$::jsonb,
  true
),
(
  'art-music-quiz',
  'es',
  1,
  5,
  $art_music_quiz_es_level_5$
  [
    {
      "clue": "¿Qué es una octava en música?",
      "answers": ["La distancia entre dos notas del mismo nombre, separadas por ocho grados de la escala", "Un grupo de ocho instrumentos", "Un ritmo que se toca ocho veces", "La parte más fuerte de una canción"],
      "correct": 0
    },
    {
      "clue": "¿Qué movimiento artístico se caracteriza por representar objetos y personas mediante formas geométricas y distintos puntos de vista?",
      "answers": ["Impresionismo", "Cubismo", "Surrealismo", "Barroco"],
      "correct": 1
    },
    {
      "clue": "¿Qué es un crescendo musical?",
      "answers": ["Un aumento gradual del volumen", "Una disminución gradual del volumen", "Una pausa repentina en la música", "Una frase musical repetida"],
      "correct": 0
    },
    {
      "clue": "¿Qué es la perspectiva en el dibujo?",
      "answers": ["Una técnica para crear la ilusión de profundidad y distancia", "Un método para mezclar pinturas", "Una forma de crear ritmos musicales", "Una técnica para dibujar solamente círculos"],
      "correct": 0
    },
    {
      "clue": "¿Qué compositor escribió la famosa Quinta Sinfonía, reconocida por su motivo inicial de cuatro notas?",
      "answers": ["Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Johann Sebastian Bach", "Frédéric Chopin"],
      "correct": 1
    },
    {
      "clue": "¿Qué es el surrealismo en el arte?",
      "answers": ["Un movimiento artístico que explora los sueños y las combinaciones inesperadas", "Un estilo dedicado únicamente a paisajes realistas", "Una técnica basada en pintar con agua", "Una forma de arte que utiliza solamente patrones geométricos"],
      "correct": 0
    }
  ]
  $art_music_quiz_es_level_5$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;
