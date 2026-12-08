-- Interactive adventures: five original branching stories in English and Spanish.
-- Run after supabase/game-content/schema.sql and supabase/game-progress.sql.
-- Existing published content is preserved on re-run.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values
(
  'interactive-stories',
  'en',
  1,
  1,
  $interactive_story_content$
[
  {
    "title": "The Whispering Forest",
    "emoji": "🌳",
    "intro": "Nara, a curious little fox, finds a shining map beneath an old oak. A tiny light moves between the trees as if it needs help.",
    "startNode": "crossroads",
    "nodes": [
      {
        "id": "crossroads",
        "emoji": "✨",
        "text": "The map shows two paths: one covered in silver leaves and another following the sound of a stream.",
        "choices": [
          {
            "text": "Follow the shining leaves",
            "next": "silver-leaves"
          },
          {
            "text": "Walk beside the stream",
            "next": "brook"
          }
        ]
      },
      {
        "id": "silver-leaves",
        "emoji": "🍄",
        "text": "The leaves lead to a clearing. A little frog is watching a glowing seed trapped beneath some roots.",
        "choices": [
          {
            "text": "Ask the frog for help",
            "next": "ask-toad"
          },
          {
            "text": "Lift the roots with a branch",
            "next": "use-branch"
          }
        ]
      },
      {
        "id": "brook",
        "emoji": "🐸",
        "text": "Beside the stream, a firefly explains that the seed fell on the far bank, where the water is rushing fast.",
        "choices": [
          {
            "text": "Build a bridge with twigs",
            "next": "build-bridge"
          },
          {
            "text": "Ask the fireflies to light the way",
            "next": "follow-lights"
          }
        ]
      },
      {
        "id": "ask-toad",
        "emoji": "🌱",
        "ending": true,
        "endingTitle": "A friendship in bloom",
        "text": "The frog knows a gentle spell and frees the seed. Nara plants it in the clearing, and a bright flower lights up the forest."
      },
      {
        "id": "use-branch",
        "emoji": "🌼",
        "ending": true,
        "endingTitle": "The forest flower",
        "text": "Nara carefully moves the roots with a sturdy branch. The seed is free, and everyone cheers for her clever idea."
      },
      {
        "id": "build-bridge",
        "emoji": "🌉",
        "ending": true,
        "endingTitle": "A path for everyone",
        "text": "Nara and the firefly build a little bridge. The seed reaches safe ground, and golden reflections dance across the stream."
      },
      {
        "id": "follow-lights",
        "emoji": "🌟",
        "ending": true,
        "endingTitle": "The shining trail",
        "text": "The fireflies make a glowing path over the stones. Nara crosses without getting wet and returns the seed to its home."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'en',
  1,
  2,
  $interactive_story_content$
[
  {
    "title": "The Castle Mystery",
    "emoji": "🏰",
    "intro": "In a castle on a hill, a tiny bell rings every night even though nobody touches it. Vera and her friend Milo decide to solve the mystery.",
    "startNode": "hall",
    "nodes": [
      {
        "id": "hall",
        "emoji": "🔔",
        "text": "The bell rings behind a closed door. One staircase leads up to the tower, and another leads down to the library.",
        "choices": [
          {
            "text": "Climb to the tower",
            "next": "tower"
          },
          {
            "text": "Look for clues in the library",
            "next": "library"
          }
        ]
      },
      {
        "id": "tower",
        "emoji": "🕊️",
        "text": "In the tower, they find a pigeon beside an open window. A golden thread is tied to one of its feet.",
        "choices": [
          {
            "text": "Carefully follow the thread",
            "next": "golden-thread"
          },
          {
            "text": "Give the pigeon some water",
            "next": "help-bird"
          }
        ]
      },
      {
        "id": "library",
        "emoji": "📚",
        "text": "An old book has a folded page. It shows the little bell and mentions a window that bumps in the wind.",
        "choices": [
          {
            "text": "Check the hallway window",
            "next": "windy-window"
          },
          {
            "text": "Look for a key on the desk",
            "next": "old-key"
          }
        ]
      },
      {
        "id": "golden-thread",
        "emoji": "🧵",
        "ending": true,
        "endingTitle": "The secret message",
        "text": "The thread leads to a box of old letters. The bell was a signal that the wind had opened the hidden message box."
      },
      {
        "id": "help-bird",
        "emoji": "💧",
        "ending": true,
        "endingTitle": "A grateful visitor",
        "text": "The pigeon drinks and settles on the windowsill. Its wings brush the bell: that was the mysterious sound!"
      },
      {
        "id": "windy-window",
        "emoji": "🍃",
        "ending": true,
        "endingTitle": "The wind's secret",
        "text": "Vera secures the window so it no longer bumps the bell. The castle grows quiet, and Milo discovers a lovely view."
      },
      {
        "id": "old-key",
        "emoji": "🗝️",
        "ending": true,
        "endingTitle": "The hidden door",
        "text": "The key opens a tiny door behind the books. Inside is a music box that rang whenever the wind moved the window."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'en',
  1,
  3,
  $interactive_story_content$
[
  {
    "title": "The Pirate Treasure",
    "emoji": "🏴‍☠️",
    "intro": "Captain Sol finds a map inside a bottle. The crew sails to an island where a red X marks the beginning of a treasure hunt.",
    "startNode": "island",
    "nodes": [
      {
        "id": "island",
        "emoji": "🗺️",
        "text": "The X lies between a cave and a leaning palm tree. The map also shows a star above the beach.",
        "choices": [
          {
            "text": "Explore the cave",
            "next": "cave"
          },
          {
            "text": "Look beneath the palm tree",
            "next": "palm"
          }
        ]
      },
      {
        "id": "cave",
        "emoji": "🦀",
        "text": "A crab guards the entrance. It says the tunnel fills with water when the tide comes in.",
        "choices": [
          {
            "text": "Wait for the tide to go out",
            "next": "low-tide"
          },
          {
            "text": "Ask the crab to guide the way",
            "next": "crab-guide"
          }
        ]
      },
      {
        "id": "palm",
        "emoji": "🥥",
        "text": "There are coconuts and a note beneath the palm. It says, “Look where the star touches the sand.”",
        "choices": [
          {
            "text": "Follow the palm tree's shadow",
            "next": "shadow"
          },
          {
            "text": "Walk toward the star on the map",
            "next": "star-sand"
          }
        ]
      },
      {
        "id": "low-tide",
        "emoji": "💎",
        "ending": true,
        "endingTitle": "The shining cave",
        "text": "When the water goes down, the crew finds a box of colorful stones. The real treasure is a collection of crystals that lights the cave."
      },
      {
        "id": "crab-guide",
        "emoji": "🦀",
        "ending": true,
        "endingTitle": "The living map",
        "text": "The crab knows a dry tunnel and leads the crew to a chest of instruments for making island music."
      },
      {
        "id": "shadow",
        "emoji": "🌴",
        "ending": true,
        "endingTitle": "The shadow points the way",
        "text": "The shadow ends at a mound of sand. Inside is a box of rare shells to share with everyone."
      },
      {
        "id": "star-sand",
        "emoji": "⭐",
        "ending": true,
        "endingTitle": "A treasure to share",
        "text": "Beneath the star, they find seeds and a letter. The captain plants them, and months later the island is covered in flowers."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'en',
  1,
  4,
  $interactive_story_content$
[
  {
    "title": "The Lost Dragon",
    "emoji": "🐉",
    "intro": "On a snowy mountain, Teo finds a baby dragon who cannot remember the way back to its valley. Together they search for clues among the clouds.",
    "startNode": "mountain",
    "nodes": [
      {
        "id": "mountain",
        "emoji": "⛰️",
        "text": "From the peak, they see two routes: one passes through a warm cave, and another follows a river down the mountain.",
        "choices": [
          {
            "text": "Enter the cave",
            "next": "cave"
          },
          {
            "text": "Follow the river",
            "next": "river"
          }
        ]
      },
      {
        "id": "cave",
        "emoji": "🪨",
        "text": "Inside the cave, paintings show dragons flying around a blue moon.",
        "choices": [
          {
            "text": "Copy the flight in the paintings",
            "next": "paintings"
          },
          {
            "text": "Look for a high exit",
            "next": "high-exit"
          }
        ]
      },
      {
        "id": "river",
        "emoji": "🐟",
        "text": "A silver fish leaps from the water and tells them it saw blue lights on the other side of the forest.",
        "choices": [
          {
            "text": "Follow the fish along the river",
            "next": "silver-fish"
          },
          {
            "text": "Follow the blue lights",
            "next": "blue-lights"
          }
        ]
      },
      {
        "id": "paintings",
        "emoji": "🌙",
        "ending": true,
        "endingTitle": "The moonlit flight",
        "text": "The dragon remembers the way when it sees the blue moon. It gives a little jump, and its wings carry it back to its family."
      },
      {
        "id": "high-exit",
        "emoji": "🌤️",
        "ending": true,
        "endingTitle": "A new horizon",
        "text": "The high exit leads to a lookout. From there, the dragon recognizes its valley and guides Teo home."
      },
      {
        "id": "silver-fish",
        "emoji": "💙",
        "ending": true,
        "endingTitle": "The friendly river",
        "text": "The fish guides them to a blue lake. The dragon's family is waiting there and celebrates the return with a dance of lights."
      },
      {
        "id": "blue-lights",
        "emoji": "✨",
        "ending": true,
        "endingTitle": "Lights in the valley",
        "text": "The lights belong to the valley fireflies. When the dragon sees them, it remembers home and flies back with Teo."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'en',
  1,
  5,
  $interactive_story_content$
[
  {
    "title": "Dinosaur Island",
    "emoji": "🦕",
    "intro": "Mia and her explorer robot land on an island where dinosaurs still live. A little triceratops is looking for its family in the mist.",
    "startNode": "beach",
    "nodes": [
      {
        "id": "beach",
        "emoji": "🌴",
        "text": "There are large and small footprints in the sand. In the distance, they see a fern forest and a hill covered in red flowers.",
        "choices": [
          {
            "text": "Follow the large footprints",
            "next": "footprints"
          },
          {
            "text": "Climb the flower-covered hill",
            "next": "hill"
          }
        ]
      },
      {
        "id": "footprints",
        "emoji": "🦖",
        "text": "The footprints lead to a group of plant-eating dinosaurs calmly munching on leaves.",
        "choices": [
          {
            "text": "Offer leaves to the triceratops",
            "next": "share-leaves"
          },
          {
            "text": "Ask the robot to make a signal",
            "next": "robot-signal"
          }
        ]
      },
      {
        "id": "hill",
        "emoji": "🌺",
        "text": "From the hill, they hear a soft call behind a waterfall and another sound in the forest.",
        "choices": [
          {
            "text": "Go closer to the waterfall",
            "next": "waterfall"
          },
          {
            "text": "Answer from the forest",
            "next": "forest-call"
          }
        ]
      },
      {
        "id": "share-leaves",
        "emoji": "🥬",
        "ending": true,
        "endingTitle": "A family picnic",
        "text": "The triceratops recognizes the smell of its family's favorite leaves. They all meet up for a happy picnic."
      },
      {
        "id": "robot-signal",
        "emoji": "🤖",
        "ending": true,
        "endingTitle": "A friendly signal",
        "text": "The robot makes a cheerful sound that the family recognizes. The dinosaurs come running and greet Mia."
      },
      {
        "id": "waterfall",
        "emoji": "💦",
        "ending": true,
        "endingTitle": "The hidden valley",
        "text": "Behind the waterfall is a green valley. The little dinosaur's family is there, playing beside the water."
      },
      {
        "id": "forest-call",
        "emoji": "🌿",
        "ending": true,
        "endingTitle": "A call answered",
        "text": "The echo travels through the forest, and the family answers. The little triceratops runs happily to meet them."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'es',
  1,
  1,
  $interactive_story_content$
[
  {
    "title": "El bosque de los susurros",
    "emoji": "🌳",
    "intro": "Nara, una zorrita curiosa, encuentra un mapa brillante bajo un roble. Una lucecita se mueve entre los árboles y parece pedir ayuda.",
    "startNode": "crossroads",
    "nodes": [
      {
        "id": "crossroads",
        "emoji": "✨",
        "text": "El mapa muestra dos caminos: uno cubierto de hojas plateadas y otro que sigue el sonido de un arroyo.",
        "choices": [
          {
            "text": "Seguir las hojas brillantes",
            "next": "silver-leaves"
          },
          {
            "text": "Caminar junto al arroyo",
            "next": "brook"
          }
        ]
      },
      {
        "id": "silver-leaves",
        "emoji": "🍄",
        "text": "Las hojas llevan a un claro. Un sapito cuida una semilla luminosa que se ha quedado atrapada entre unas raíces.",
        "choices": [
          {
            "text": "Pedir ayuda al sapito",
            "next": "ask-toad"
          },
          {
            "text": "Levantar las raíces con una rama",
            "next": "use-branch"
          }
        ]
      },
      {
        "id": "brook",
        "emoji": "🐸",
        "text": "Junto al arroyo, una luciérnaga cuenta que la semilla cayó al otro lado, donde el agua corre muy rápido.",
        "choices": [
          {
            "text": "Construir un puente de ramitas",
            "next": "build-bridge"
          },
          {
            "text": "Pedir a las luciérnagas que iluminen el paso",
            "next": "follow-lights"
          }
        ]
      },
      {
        "id": "ask-toad",
        "emoji": "🌱",
        "ending": true,
        "endingTitle": "Una amistad que florece",
        "text": "El sapito conoce un hechizo suave y libera la semilla. Nara la planta en el claro; al instante, brota una flor que ilumina el bosque."
      },
      {
        "id": "use-branch",
        "emoji": "🌼",
        "ending": true,
        "endingTitle": "La flor del bosque",
        "text": "Nara usa una rama resistente para mover las raíces con cuidado. La semilla queda libre y todos celebran su ingenio."
      },
      {
        "id": "build-bridge",
        "emoji": "🌉",
        "ending": true,
        "endingTitle": "Un camino para todos",
        "text": "Nara y la luciérnaga arman un puente pequeño. La semilla llega a tierra firme y el arroyo se llena de reflejos dorados."
      },
      {
        "id": "follow-lights",
        "emoji": "🌟",
        "ending": true,
        "endingTitle": "La ruta luminosa",
        "text": "Las luciérnagas forman un sendero sobre las piedras. Nara cruza sin mojarse y devuelve la semilla a su hogar."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'es',
  1,
  2,
  $interactive_story_content$
[
  {
    "title": "El misterio del castillo",
    "emoji": "🏰",
    "intro": "En un castillo sobre una colina, cada noche suena una campanita aunque nadie la toque. Vera y su amigo Milo deciden descubrir el secreto.",
    "startNode": "hall",
    "nodes": [
      {
        "id": "hall",
        "emoji": "🔔",
        "text": "La campanita suena detrás de una puerta cerrada. En el pasillo hay una escalera que sube a la torre y otra que baja a la biblioteca.",
        "choices": [
          {
            "text": "Subir a la torre",
            "next": "tower"
          },
          {
            "text": "Buscar pistas en la biblioteca",
            "next": "library"
          }
        ]
      },
      {
        "id": "tower",
        "emoji": "🕊️",
        "text": "En la torre encuentran una paloma junto a una ventana abierta. Lleva un hilo dorado atado a una pata.",
        "choices": [
          {
            "text": "Seguir el hilo con cuidado",
            "next": "golden-thread"
          },
          {
            "text": "Dar agua a la paloma",
            "next": "help-bird"
          }
        ]
      },
      {
        "id": "library",
        "emoji": "📚",
        "text": "Un libro antiguo tiene una página doblada. Allí hay un dibujo de la campanita y una nota sobre una ventana que golpea con el viento.",
        "choices": [
          {
            "text": "Revisar la ventana del pasillo",
            "next": "windy-window"
          },
          {
            "text": "Buscar una llave en el escritorio",
            "next": "old-key"
          }
        ]
      },
      {
        "id": "golden-thread",
        "emoji": "🧵",
        "ending": true,
        "endingTitle": "El mensaje secreto",
        "text": "El hilo llega hasta una caja con cartas antiguas. La campanita avisaba que el viento había abierto el escondite de los mensajes."
      },
      {
        "id": "help-bird",
        "emoji": "💧",
        "ending": true,
        "endingTitle": "Una visita agradecida",
        "text": "La paloma bebe y se posa en el alféizar. Al mover las alas, roza la campanita: ¡ese era el sonido misterioso!"
      },
      {
        "id": "windy-window",
        "emoji": "🍃",
        "ending": true,
        "endingTitle": "El secreto del viento",
        "text": "Vera ajusta la ventana para que no golpee la campanita. El castillo queda en silencio y Milo descubre una vista preciosa."
      },
      {
        "id": "old-key",
        "emoji": "🗝️",
        "ending": true,
        "endingTitle": "La puerta escondida",
        "text": "La llave abre una puertita detrás de los libros. Dentro hay una caja musical que sonaba cada vez que el viento movía la ventana."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'es',
  1,
  3,
  $interactive_story_content$
[
  {
    "title": "El tesoro de los piratas",
    "emoji": "🏴‍☠️",
    "intro": "La capitana Sol encuentra un mapa dentro de una botella. Su tripulación navega hasta una isla, donde una X roja señala el comienzo de la búsqueda.",
    "startNode": "island",
    "nodes": [
      {
        "id": "island",
        "emoji": "🗺️",
        "text": "La X está entre una cueva y una palmera inclinada. El mapa también dibuja una estrella sobre la playa.",
        "choices": [
          {
            "text": "Explorar la cueva",
            "next": "cave"
          },
          {
            "text": "Mirar debajo de la palmera",
            "next": "palm"
          }
        ]
      },
      {
        "id": "cave",
        "emoji": "🦀",
        "text": "Un cangrejo guarda la entrada. Dice que el túnel se llena de agua cuando sube la marea.",
        "choices": [
          {
            "text": "Esperar a que baje la marea",
            "next": "low-tide"
          },
          {
            "text": "Pedir al cangrejo que guíe el camino",
            "next": "crab-guide"
          }
        ]
      },
      {
        "id": "palm",
        "emoji": "🥥",
        "text": "Bajo la palmera hay cocos y una nota. La nota dice: “Busca donde la estrella toca la arena”.",
        "choices": [
          {
            "text": "Seguir la sombra de la palmera",
            "next": "shadow"
          },
          {
            "text": "Caminar hacia la estrella dibujada",
            "next": "star-sand"
          }
        ]
      },
      {
        "id": "low-tide",
        "emoji": "💎",
        "ending": true,
        "endingTitle": "La cueva brillante",
        "text": "Cuando el agua baja, la tripulación encuentra una caja de piedras de colores. El verdadero tesoro es una colección de cristales que ilumina la cueva."
      },
      {
        "id": "crab-guide",
        "emoji": "🦀",
        "ending": true,
        "endingTitle": "El mapa viviente",
        "text": "El cangrejo conoce un túnel seco. Guía a la tripulación hasta un cofre con instrumentos para tocar música en la isla."
      },
      {
        "id": "shadow",
        "emoji": "🌴",
        "ending": true,
        "endingTitle": "La sombra señala",
        "text": "La sombra termina justo en un montículo de arena. Allí aparece una caja llena de conchas raras para compartir con todos."
      },
      {
        "id": "star-sand",
        "emoji": "⭐",
        "ending": true,
        "endingTitle": "Un tesoro para compartir",
        "text": "Bajo la estrella dibujada encuentran semillas y una carta. La capitana las planta y, meses después, la isla se llena de flores."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'es',
  1,
  4,
  $interactive_story_content$
[
  {
    "title": "El dragón perdido",
    "emoji": "🐉",
    "intro": "En una montaña nevada, Teo encuentra un dragón bebé que no recuerda cómo volver a su valle. Juntos buscan señales entre las nubes.",
    "startNode": "mountain",
    "nodes": [
      {
        "id": "mountain",
        "emoji": "⛰️",
        "text": "Desde la cima se ven dos rutas: una pasa por una cueva tibia y otra sigue un río que baja de la montaña.",
        "choices": [
          {
            "text": "Entrar en la cueva",
            "next": "cave"
          },
          {
            "text": "Seguir el río",
            "next": "river"
          }
        ]
      },
      {
        "id": "cave",
        "emoji": "🪨",
        "text": "Dentro de la cueva, unas pinturas muestran dragones volando alrededor de una luna azul.",
        "choices": [
          {
            "text": "Imitar el vuelo de las pinturas",
            "next": "paintings"
          },
          {
            "text": "Buscar una salida en lo alto",
            "next": "high-exit"
          }
        ]
      },
      {
        "id": "river",
        "emoji": "🐟",
        "text": "Un pez plateado salta del agua y cuenta que vio luces azules al otro lado del bosque.",
        "choices": [
          {
            "text": "Acompañar al pez por el río",
            "next": "silver-fish"
          },
          {
            "text": "Seguir las luces azules",
            "next": "blue-lights"
          }
        ]
      },
      {
        "id": "paintings",
        "emoji": "🌙",
        "ending": true,
        "endingTitle": "El vuelo de la luna",
        "text": "El dragón recuerda el camino al ver la luna azul. Da un pequeño salto y sus alas lo llevan hasta su familia."
      },
      {
        "id": "high-exit",
        "emoji": "🌤️",
        "ending": true,
        "endingTitle": "Un nuevo horizonte",
        "text": "La salida alta conduce a un mirador. Desde allí, el dragón reconoce su valle y guía a Teo hasta su hogar."
      },
      {
        "id": "silver-fish",
        "emoji": "💙",
        "ending": true,
        "endingTitle": "El río amigo",
        "text": "El pez los conduce hasta un lago azul. La familia del dragón los esperaba allí y celebra el regreso con una danza de luces."
      },
      {
        "id": "blue-lights",
        "emoji": "✨",
        "ending": true,
        "endingTitle": "Luces en el valle",
        "text": "Las luces son las luciérnagas del valle. Al verlas, el dragón recuerda su hogar y vuela de regreso junto a Teo."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
),
(
  'interactive-stories',
  'es',
  1,
  5,
  $interactive_story_content$
[
  {
    "title": "La isla de los dinosaurios",
    "emoji": "🦕",
    "intro": "Mía y su robot explorador aterrizan en una isla donde todavía viven dinosaurios. Un pequeño triceratops busca a su familia entre la niebla.",
    "startNode": "beach",
    "nodes": [
      {
        "id": "beach",
        "emoji": "🌴",
        "text": "En la arena hay huellas grandes y pequeñas. A lo lejos se ve un bosque de helechos y una colina con flores rojas.",
        "choices": [
          {
            "text": "Seguir las huellas grandes",
            "next": "footprints"
          },
          {
            "text": "Subir a la colina florida",
            "next": "hill"
          }
        ]
      },
      {
        "id": "footprints",
        "emoji": "🦖",
        "text": "Las huellas llegan a un grupo de dinosaurios herbívoros que mastican hojas tranquilamente.",
        "choices": [
          {
            "text": "Ofrecer hojas al triceratops",
            "next": "share-leaves"
          },
          {
            "text": "Pedir al robot que haga una señal",
            "next": "robot-signal"
          }
        ]
      },
      {
        "id": "hill",
        "emoji": "🌺",
        "text": "Desde la colina se escucha un llamado suave detrás de una cascada y otro sonido en el bosque.",
        "choices": [
          {
            "text": "Acercarse a la cascada",
            "next": "waterfall"
          },
          {
            "text": "Responder desde el bosque",
            "next": "forest-call"
          }
        ]
      },
      {
        "id": "share-leaves",
        "emoji": "🥬",
        "ending": true,
        "endingTitle": "Una merienda en familia",
        "text": "El triceratops reconoce el olor de las hojas favoritas de su familia. Todos se reúnen para compartir una merienda."
      },
      {
        "id": "robot-signal",
        "emoji": "🤖",
        "ending": true,
        "endingTitle": "La señal amistosa",
        "text": "El robot emite un sonido alegre que la familia reconoce. Los dinosaurios llegan corriendo y saludan a Mía."
      },
      {
        "id": "waterfall",
        "emoji": "💦",
        "ending": true,
        "endingTitle": "El valle escondido",
        "text": "Detrás de la cascada hay un valle verde. La familia del pequeño dinosaurio estaba allí, jugando junto al agua."
      },
      {
        "id": "forest-call",
        "emoji": "🌿",
        "ending": true,
        "endingTitle": "Un llamado respondido",
        "text": "El eco viaja por el bosque y la familia responde. El pequeño triceratops corre feliz hacia ellos."
      }
    ]
  }
]
$interactive_story_content$::jsonb,
  true
)
on conflict (game_id, language, volume, level) do nothing;
