
-- Juego: riddles
-- Volumen: 1 | Niveles: 3, 4 y 5
-- Incluye español e inglés.
-- Dificultad progresiva.
-- DO NOTHING evita sobrescribir contenido existente.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- =====================================================
-- NIVEL 3 - Lógica y juegos de palabras
-- =====================================================

(
  'riddles',
  'en',
  1,
  3,
  $riddles_en_level_3$
  [
    {"clue":"A man shaves many times every day, but he still has a beard. Who is he?","answers":["A barber","A magician","A doctor","A teacher"],"correct":0},
    {"clue":"What belongs to you, but other people use it more than you do?","answers":["Your shoes","Your name","Your house","Your phone"],"correct":1},
    {"clue":"If you have three apples and take away two, how many apples do you have?","answers":["One","Three","Two","Five"],"correct":2},
    {"clue":"What can you catch but cannot throw?","answers":["A ball","A cold","A fish","A shadow"],"correct":1},
    {"clue":"A rooster lays an egg on top of a roof. Which way does the egg roll?","answers":["To the left","To the right","Down the roof","Roosters do not lay eggs"],"correct":3},
    {"clue":"What comes once in a minute, twice in a moment, but never in a thousand years?","answers":["The letter M","The number one","The letter T","The letter A"],"correct":0},
    {"clue":"Two fathers and two sons go fishing. They catch three fish, and each person gets one. How is that possible?","answers":["One fish is shared","There are only three people: a grandfather, a father and a son","One person does not eat fish","They catch another fish later"],"correct":1},
    {"clue":"What has many keys but cannot open a single door?","answers":["A treasure chest","A piano","A lock","A keyboard with no letters"],"correct":1}
  ]
  $riddles_en_level_3$::jsonb,
  true
),
(
  'riddles',
  'es',
  1,
  3,
  $riddles_es_level_3$
  [
    {"clue":"Un hombre afeita a muchas personas todos los días, pero él sigue teniendo barba. ¿Quién es?","answers":["Un peluquero","Un mago","Un médico","Un maestro"],"correct":0},
    {"clue":"¿Qué cosa te pertenece, pero los demás usan más que vos?","answers":["Tus zapatos","Tu nombre","Tu casa","Tu teléfono"],"correct":1},
    {"clue":"Si tenés tres manzanas y te llevás dos, ¿cuántas tenés?","answers":["Una","Tres","Dos","Cinco"],"correct":2},
    {"clue":"¿Qué podés atrapar, pero no podés lanzar?","answers":["Una pelota","Un resfrío","Un pez","Una sombra"],"correct":1},
    {"clue":"Un gallo pone un huevo en el techo de una casa. ¿Hacia qué lado cae?","answers":["Hacia la izquierda","Hacia la derecha","Hacia abajo","Los gallos no ponen huevos"],"correct":3},
    {"clue":"¿Qué aparece una vez en la palabra minuto, dos veces en momento y nunca en mil años?","answers":["La letra M","El número uno","La letra T","La letra A"],"correct":0},
    {"clue":"Dos padres y dos hijos van a pescar. Pescan tres peces y cada uno recibe uno. ¿Cómo es posible?","answers":["Comparten un pez","Son solamente tres personas: un abuelo, un padre y un hijo","Una persona no come pescado","Pescan otro pez más tarde"],"correct":1},
    {"clue":"¿Qué tiene muchas teclas, pero no puede abrir ninguna puerta?","answers":["Un cofre del tesoro","Un piano","Una cerradura","Un teclado sin letras"],"correct":1}
  ]
  $riddles_es_level_3$::jsonb,
  true
),

-- =====================================================
-- NIVEL 4 - Razonamiento y desafíos matemáticos
-- =====================================================

(
  'riddles',
  'en',
  1,
  4,
  $riddles_en_level_4$
  [
    {"clue":"A farmer has 17 sheep. All but 9 run away. How many sheep are left?","answers":["8","9","17","0"],"correct":1},
    {"clue":"You enter a dark room with a candle, a fireplace and a lamp. You have only one match. What do you light first?","answers":["The candle","The fireplace","The lamp","The match"],"correct":3},
    {"clue":"A family has five daughters, and each daughter has one brother. How many children are there?","answers":["10","6","5","11"],"correct":1},
    {"clue":"What number becomes smaller when you turn it upside down?","answers":["8","6","9","0"],"correct":2},
    {"clue":"You have 10 fish in a tank. Two drown, three swim away and one hides. How many fish are left?","answers":["4","5","7","10"],"correct":3},
    {"clue":"A plane crashes exactly on the border between two countries. Where do they bury the survivors?","answers":["In the first country","In the second country","In both countries","Survivors are not buried"],"correct":3},
    {"clue":"What can fill an entire room without taking up any space?","answers":["Furniture","Light","Water","Smoke"],"correct":1},
    {"clue":"A clock takes 5 seconds to strike 6 times. How long does it take to strike 12 times, at the same speed?","answers":["10 seconds","11 seconds","12 seconds","15 seconds"],"correct":1}
  ]
  $riddles_en_level_4$::jsonb,
  true
),
(
  'riddles',
  'es',
  1,
  4,
  $riddles_es_level_4$
  [
    {"clue":"Un granjero tiene 17 ovejas. Todas menos 9 se escapan. ¿Cuántas quedan?","answers":["8","9","17","0"],"correct":1},
    {"clue":"Entrás a una habitación oscura con una vela, una chimenea y una lámpara. Tenés un solo fósforo. ¿Qué encendés primero?","answers":["La vela","La chimenea","La lámpara","El fósforo"],"correct":3},
    {"clue":"Una familia tiene cinco hijas y cada hija tiene un hermano. ¿Cuántos hijos hay en total?","answers":["10","6","5","11"],"correct":1},
    {"clue":"¿Qué número se vuelve más pequeño cuando lo das vuelta?","answers":["8","6","9","0"],"correct":2},
    {"clue":"Tenés 10 peces en una pecera. Dos se ahogan, tres se escapan nadando y uno se esconde. ¿Cuántos peces quedan?","answers":["4","5","7","10"],"correct":3},
    {"clue":"Un avión cae justo en la frontera entre dos países. ¿En cuál de los dos países entierran a los sobrevivientes?","answers":["En el primer país","En el segundo país","En ambos países","A los sobrevivientes no se los entierra"],"correct":3},
    {"clue":"¿Qué puede llenar una habitación entera sin ocupar espacio?","answers":["Los muebles","La luz","El agua","El humo"],"correct":1},
    {"clue":"Un reloj tarda 5 segundos en dar 6 campanadas. ¿Cuánto tarda en dar 12 campanadas al mismo ritmo?","answers":["10 segundos","11 segundos","12 segundos","15 segundos"],"correct":1}
  ]
  $riddles_es_level_4$::jsonb,
  true
),

-- =====================================================
-- NIVEL 5 - Desafíos avanzados de lógica
-- =====================================================

(
  'riddles',
  'en',
  1,
  5,
  $riddles_en_level_5$
  [
    {"clue":"You are in a race and overtake the person in second place. What position are you in now?","answers":["First place","Second place","Third place","Last place"],"correct":1},
    {"clue":"A basket contains 6 eggs. Six people each take one egg, but one egg remains in the basket. How is that possible?","answers":["One person takes the basket with the egg inside","One egg is broken","Two people share an egg","There were seven eggs"],"correct":0},
    {"clue":"A snail climbs a 10-meter wall. Each day it climbs 3 meters, but each night it slides down 2 meters. How many days does it take to reach the top?","answers":["8 days","10 days","7 days","9 days"],"correct":2},
    {"clue":"Three boxes are labeled APPLES, ORANGES and MIXED. Every label is wrong. You can take one fruit from only one box. Which box should you choose to correctly label all three?","answers":["The box labeled APPLES","The box labeled ORANGES","The box labeled MIXED","Any box"],"correct":2},
    {"clue":"A person looks at a photograph and says: I have no brothers or sisters, but that person's father is my father's son. Who is in the photograph?","answers":["Their father","Their son","Their grandfather","Their uncle"],"correct":1},
    {"clue":"You have two ropes. Each takes exactly one hour to burn, but they do not burn at a constant speed. How can you measure exactly 45 minutes?","answers":["Light one rope at both ends and the other at one end; when the first finishes, light the other end of the second","Light both ropes at one end and wait","Cut one rope in half","Light one rope and wait 45 minutes"],"correct":0},
    {"clue":"A number has two digits. Its digits add up to 9. If you reverse the digits, the new number is 27 greater than the original. What is the number?","answers":["36","45","54","63"],"correct":1},
    {"clue":"A man lives on the 20th floor. Every morning he takes the elevator down to the ground floor. When he returns, he takes the elevator to the 10th floor and walks the rest of the way, except on rainy days when he goes directly to the 20th floor. Why?","answers":["The elevator is broken above the 10th floor","He likes exercise","He is too short to reach the 20th-floor button, but uses an umbrella on rainy days","He visits a friend on the 10th floor"],"correct":2}
  ]
  $riddles_en_level_5$::jsonb,
  true
),
(
  'riddles',
  'es',
  1,
  5,
  $riddles_es_level_5$
  [
    {"clue":"Estás en una carrera y adelantás a la persona que va segunda. ¿En qué posición quedás?","answers":["Primero","Segundo","Tercero","Último"],"correct":1},
    {"clue":"Una canasta tiene 6 huevos. Seis personas toman un huevo cada una, pero queda un huevo dentro de la canasta. ¿Cómo es posible?","answers":["La última persona se lleva la canasta con el huevo adentro","Un huevo se rompe","Dos personas comparten un huevo","Había siete huevos"],"correct":0},
    {"clue":"Un caracol quiere subir una pared de 10 metros. Cada día sube 3 metros, pero cada noche baja 2 metros. ¿Cuántos días tarda en llegar arriba?","answers":["8 días","10 días","7 días","9 días"],"correct":2},
    {"clue":"Hay tres cajas etiquetadas MANZANAS, NARANJAS y MEZCLA. Todas las etiquetas están equivocadas. Podés sacar una sola fruta de una sola caja. ¿De cuál conviene sacar para poder identificar correctamente las tres cajas?","answers":["De la caja que dice MANZANAS","De la caja que dice NARANJAS","De la caja que dice MEZCLA","De cualquiera"],"correct":2},
    {"clue":"Una persona mira una fotografía y dice: No tengo hermanos ni hermanas, pero el padre de esa persona es el hijo de mi padre. ¿Quién aparece en la fotografía?","answers":["Su padre","Su hijo","Su abuelo","Su tío"],"correct":1},
    {"clue":"Tenés dos sogas. Cada una tarda exactamente una hora en quemarse, pero no lo hacen a velocidad constante. ¿Cómo medís exactamente 45 minutos?","answers":["Encendés una soga por ambos extremos y la otra por uno; cuando termina la primera, encendés el otro extremo de la segunda","Encendés las dos sogas por un extremo y esperás","Cortás una soga por la mitad","Encendés una soga y esperás 45 minutos"],"correct":0},
    {"clue":"Un número tiene dos cifras. Sus cifras suman 9. Si invertís las cifras, el nuevo número es 27 unidades mayor que el original. ¿Cuál es el número?","answers":["36","45","54","63"],"correct":1},
    {"clue":"Un hombre vive en el piso 20. Cada mañana baja en ascensor hasta la planta baja. Al volver, sube hasta el piso 10 y después sigue por escalera, excepto cuando llueve, que sube directamente al piso 20. ¿Por qué?","answers":["El ascensor no funciona por encima del piso 10","Le gusta hacer ejercicio","Es demasiado bajo para alcanzar el botón del piso 20, pero cuando llueve usa su paraguas para presionarlo","Visita a un amigo en el piso 10"],"correct":2}
  ]
  $riddles_es_level_5$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;
