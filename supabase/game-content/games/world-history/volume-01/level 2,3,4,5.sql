-- Juego: world-history
-- Volumen: 1 | Niveles: 2, 3, 4 y 5

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- NIVEL 2: civilizaciones y personajes históricos
(
  'world-history', 'en', 1, 2,
  $world_history_en$
  [
    {"clue":"Which civilization developed a writing system using hieroglyphs?","answers":["The Egyptians","The Vikings","The Romans","The Incas"],"correct":0,"emoji":"📜"},
    {"clue":"Who was the famous queen of ancient Egypt who met Julius Caesar and Mark Antony?","answers":["Joan of Arc","Cleopatra","Nefertiti","Elizabeth I"],"correct":1,"emoji":"👑"},
    {"clue":"Which civilization built the pyramids at Chichén Itzá?","answers":["The Greeks","The Maya","The Romans","The Persians"],"correct":1,"emoji":"🏛️"},
    {"clue":"Which ancient people were famous for their long voyages and ships in northern Europe?","answers":["The Aztecs","The Phoenicians","The Vikings","The Egyptians"],"correct":2,"emoji":"🚢"},
    {"clue":"Who was the first emperor of Rome?","answers":["Julius Caesar","Augustus","Nero","Constantine"],"correct":1,"emoji":"🏛️"},
    {"clue":"Which ancient civilization developed democracy in Athens?","answers":["The Greeks","The Egyptians","The Chinese","The Persians"],"correct":0,"emoji":"🗳️"},
    {"clue":"Which empire was ruled by Genghis Khan?","answers":["The Roman Empire","The Mongol Empire","The Ottoman Empire","The Inca Empire"],"correct":1,"emoji":"🐎"},
    {"clue":"What material did ancient people use to write in Mesopotamia on clay tablets?","answers":["Ink on paper","Carved wood","Cuneiform marks","Paint on glass"],"correct":2,"emoji":"🧱"}
  ]
  $world_history_en$::jsonb,
  true
),
(
  'world-history', 'es', 1, 2,
  $world_history_es$
  [
    {"clue":"¿Qué civilización desarrolló un sistema de escritura con jeroglíficos?","answers":["Los egipcios","Los vikingos","Los romanos","Los incas"],"correct":0,"emoji":"📜"},
    {"clue":"¿Quién fue la famosa reina del antiguo Egipto que se relacionó con Julio César y Marco Antonio?","answers":["Juana de Arco","Cleopatra","Nefertiti","Isabel I"],"correct":1,"emoji":"👑"},
    {"clue":"¿Qué civilización construyó las pirámides de Chichén Itzá?","answers":["Los griegos","Los mayas","Los romanos","Los persas"],"correct":1,"emoji":"🏛️"},
    {"clue":"¿Qué antiguo pueblo era famoso por sus largos viajes y barcos en el norte de Europa?","answers":["Los aztecas","Los fenicios","Los vikingos","Los egipcios"],"correct":2,"emoji":"🚢"},
    {"clue":"¿Quién fue el primer emperador de Roma?","answers":["Julio César","Augusto","Nerón","Constantino"],"correct":1,"emoji":"🏛️"},
    {"clue":"¿Qué antigua civilización desarrolló la democracia en Atenas?","answers":["Los griegos","Los egipcios","Los chinos","Los persas"],"correct":0,"emoji":"🗳️"},
    {"clue":"¿Qué imperio fue gobernado por Gengis Kan?","answers":["El Imperio romano","El Imperio mongol","El Imperio otomano","El Imperio inca"],"correct":1,"emoji":"🐎"},
    {"clue":"¿Qué sistema de escritura utilizaban los antiguos habitantes de Mesopotamia en tablillas de arcilla?","answers":["Tinta sobre papel","Grabados en madera","Escritura cuneiforme","Pintura sobre vidrio"],"correct":2,"emoji":"🧱"}
  ]
  $world_history_es$::jsonb,
  true
),

-- NIVEL 3: exploraciones, inventos y cambios históricos
(
  'world-history', 'en', 1, 3,
  $world_history_en$
  [
    {"clue":"Who reached the Americas in 1492 on a voyage sponsored by Spain?","answers":["Ferdinand Magellan","Christopher Columbus","James Cook","Marco Polo"],"correct":1,"emoji":"⛵"},
    {"clue":"Which invention made it possible to print books in large numbers in Europe?","answers":["The telephone","The printing press","The airplane","The camera"],"correct":1,"emoji":"📖"},
    {"clue":"Which explorer led the first expedition to sail around the world, although he died before it finished?","answers":["Vasco da Gama","Christopher Columbus","Ferdinand Magellan","Amerigo Vespucci"],"correct":2,"emoji":"🌍"},
    {"clue":"In which country did the Renaissance begin?","answers":["France","Italy","England","Germany"],"correct":1,"emoji":"🎨"},
    {"clue":"What was the main purpose of the ancient Olympic Games in Greece?","answers":["To celebrate religious festivals and athletic competitions","To elect kings","To trade spices","To train sailors"],"correct":0,"emoji":"🏅"},
    {"clue":"Which civilization built the city of Tenochtitlan?","answers":["The Maya","The Aztecs","The Incas","The Olmecs"],"correct":1,"emoji":"🏙️"},
    {"clue":"What was the main purpose of the Great Wall of China?","answers":["To connect islands","To protect territories from invasions","To transport water","To mark farming areas"],"correct":1,"emoji":"🐉"},
    {"clue":"Which period began in Britain with the widespread use of machines in factories?","answers":["The Middle Ages","The Renaissance","The Industrial Revolution","The Stone Age"],"correct":2,"emoji":"⚙️"}
  ]
  $world_history_en$::jsonb,
  true
),
(
  'world-history', 'es', 1, 3,
  $world_history_es$
  [
    {"clue":"¿Quién llegó a América en 1492 en un viaje patrocinado por España?","answers":["Fernando de Magallanes","Cristóbal Colón","James Cook","Marco Polo"],"correct":1,"emoji":"⛵"},
    {"clue":"¿Qué invento permitió imprimir libros en grandes cantidades en Europa?","answers":["El teléfono","La imprenta","El avión","La cámara fotográfica"],"correct":1,"emoji":"📖"},
    {"clue":"¿Qué explorador dirigió la primera expedición que dio la vuelta al mundo, aunque murió antes de que terminara?","answers":["Vasco da Gama","Cristóbal Colón","Fernando de Magallanes","Américo Vespucio"],"correct":2,"emoji":"🌍"},
    {"clue":"¿En qué país comenzó el Renacimiento?","answers":["Francia","Italia","Inglaterra","Alemania"],"correct":1,"emoji":"🎨"},
    {"clue":"¿Cuál era el propósito principal de los antiguos Juegos Olímpicos de Grecia?","answers":["Celebrar festividades religiosas y competencias deportivas","Elegir reyes","Comerciar especias","Entrenar marineros"],"correct":0,"emoji":"🏅"},
    {"clue":"¿Qué civilización construyó la ciudad de Tenochtitlán?","answers":["Los mayas","Los aztecas","Los incas","Los olmecas"],"correct":1,"emoji":"🏙️"},
    {"clue":"¿Cuál era el objetivo principal de la Gran Muralla China?","answers":["Conectar islas","Proteger territorios de invasiones","Transportar agua","Marcar zonas agrícolas"],"correct":1,"emoji":"🐉"},
    {"clue":"¿Qué período comenzó en Gran Bretaña con el uso generalizado de máquinas en las fábricas?","answers":["La Edad Media","El Renacimiento","La Revolución Industrial","La Edad de Piedra"],"correct":2,"emoji":"⚙️"}
  ]
  $world_history_es$::jsonb,
  true
),

-- NIVEL 4: revoluciones, independencia y transformaciones
(
  'world-history', 'en', 1, 4,
  $world_history_en$
  [
    {"clue":"In which year did the French Revolution begin?","answers":["1492","1776","1789","1815"],"correct":2,"emoji":"🇫🇷"},
    {"clue":"Which document declared the independence of the thirteen American colonies in 1776?","answers":["The Magna Carta","The Declaration of Independence","The Constitution of France","The Treaty of Versailles"],"correct":1,"emoji":"📜"},
    {"clue":"Who was a key leader in the liberation of several South American countries from Spanish rule?","answers":["Napoleon Bonaparte","Simón Bolívar","Julius Caesar","Christopher Columbus"],"correct":1,"emoji":"🗺️"},
    {"clue":"Which ancient trade route connected China with regions of Europe and the Middle East?","answers":["The Spice Road","The Silk Road","The Royal Road","The Amber Road"],"correct":1,"emoji":"🐫"},
    {"clue":"What was the main goal of the abolitionist movement?","answers":["To end slavery","To expand empires","To increase taxes","To create new colonies"],"correct":0,"emoji":"🕊️"},
    {"clue":"Which invention by the Wright brothers changed transportation in 1903?","answers":["The steam locomotive","The airplane","The submarine","The electric car"],"correct":1,"emoji":"✈️"},
    {"clue":"Which civilization used quipus, knotted cords, to record information?","answers":["The Romans","The Incas","The Greeks","The Vikings"],"correct":1,"emoji":"🧶"},
    {"clue":"What was the main purpose of the United Nations when it was founded in 1945?","answers":["To promote international peace and cooperation","To control all countries","To create a single world currency","To replace national governments"],"correct":0,"emoji":"🌐"}
  ]
  $world_history_en$::jsonb,
  true
),
(
  'world-history', 'es', 1, 4,
  $world_history_es$
  [
    {"clue":"¿En qué año comenzó la Revolución francesa?","answers":["1492","1776","1789","1815"],"correct":2,"emoji":"🇫🇷"},
    {"clue":"¿Qué documento declaró la independencia de las trece colonias estadounidenses en 1776?","answers":["La Carta Magna","La Declaración de Independencia","La Constitución de Francia","El Tratado de Versalles"],"correct":1,"emoji":"📜"},
    {"clue":"¿Quién fue un líder clave en la liberación de varios países sudamericanos del dominio español?","answers":["Napoleón Bonaparte","Simón Bolívar","Julio César","Cristóbal Colón"],"correct":1,"emoji":"🗺️"},
    {"clue":"¿Qué antigua ruta comercial conectaba China con regiones de Europa y Medio Oriente?","answers":["La Ruta de las Especias","La Ruta de la Seda","El Camino Real","La Ruta del Ámbar"],"correct":1,"emoji":"🐫"},
    {"clue":"¿Cuál era el objetivo principal del movimiento abolicionista?","answers":["Terminar con la esclavitud","Expandir los imperios","Aumentar los impuestos","Crear nuevas colonias"],"correct":0,"emoji":"🕊️"},
    {"clue":"¿Qué invento de los hermanos Wright transformó el transporte en 1903?","answers":["La locomotora a vapor","El avión","El submarino","El automóvil eléctrico"],"correct":1,"emoji":"✈️"},
    {"clue":"¿Qué civilización utilizaba quipus, cordones con nudos, para registrar información?","answers":["Los romanos","Los incas","Los griegos","Los vikingos"],"correct":1,"emoji":"🧶"},
    {"clue":"¿Cuál fue el objetivo principal de las Naciones Unidas al fundarse en 1945?","answers":["Promover la paz y la cooperación internacional","Controlar todos los países","Crear una moneda mundial única","Reemplazar los gobiernos nacionales"],"correct":0,"emoji":"🌐"}
  ]
  $world_history_es$::jsonb,
  true
),

-- NIVEL 5: historia mundial contemporánea y pensamiento histórico
(
  'world-history', 'en', 1, 5,
  $world_history_en$
  [
    {"clue":"Which event is commonly considered the immediate trigger of World War I?","answers":["The invasion of Poland","The assassination of Archduke Franz Ferdinand","The fall of the Berlin Wall","The Russian Revolution"],"correct":1,"emoji":"🕊️"},
    {"clue":"In which year did World War II end?","answers":["1918","1939","1945","1955"],"correct":2,"emoji":"📅"},
    {"clue":"What was the Cold War mainly a rivalry between?","answers":["The Roman Empire and Greece","The United States and the Soviet Union","China and Japan","France and Spain"],"correct":1,"emoji":"🌍"},
    {"clue":"What happened when the Berlin Wall fell in 1989?","answers":["Germany became permanently divided","The division between East and West Berlin began to end","World War II started","The European Union was founded"],"correct":1,"emoji":"🧱"},
    {"clue":"Which international organization was created in 1945 to help maintain peace and security?","answers":["The United Nations","The Roman Senate","The League of Delos","The Silk Road Council"],"correct":0,"emoji":"🌐"},
    {"clue":"Why is the year 1492 often used as a historical turning point?","answers":["The first Olympic Games were held","Columbus's voyage connected Europe and the Americas in a new era of contact","The French Revolution began","The Roman Empire was founded"],"correct":1,"emoji":"⛵"},
    {"clue":"What is one important reason historians study primary sources?","answers":["They provide evidence from the time being studied","They always tell the complete truth","They replace the need for research","They predict future events"],"correct":0,"emoji":"🔎"},
    {"clue":"What was one major result of the Industrial Revolution?","answers":["A return to entirely rural societies","The growth of factories and cities","The disappearance of international trade","The end of all technological inventions"],"correct":1,"emoji":"🏭"}
  ]
  $world_history_en$::jsonb,
  true
),
(
  'world-history', 'es', 1, 5,
  $world_history_es$
  [
    {"clue":"¿Qué acontecimiento se considera generalmente el detonante inmediato de la Primera Guerra Mundial?","answers":["La invasión de Polonia","El asesinato del archiduque Francisco Fernando","La caída del Muro de Berlín","La Revolución rusa"],"correct":1,"emoji":"🕊️"},
    {"clue":"¿En qué año terminó la Segunda Guerra Mundial?","answers":["1918","1939","1945","1955"],"correct":2,"emoji":"📅"},
    {"clue":"¿Entre qué potencias existió principalmente la rivalidad conocida como Guerra Fría?","answers":["El Imperio romano y Grecia","Estados Unidos y la Unión Soviética","China y Japón","Francia y España"],"correct":1,"emoji":"🌍"},
    {"clue":"¿Qué ocurrió cuando cayó el Muro de Berlín en 1989?","answers":["Alemania quedó dividida permanentemente","Comenzó a terminar la división entre Berlín Oriental y Occidental","Comenzó la Segunda Guerra Mundial","Se fundó la Unión Europea"],"correct":1,"emoji":"🧱"},
    {"clue":"¿Qué organización internacional se creó en 1945 para ayudar a mantener la paz y la seguridad?","answers":["Las Naciones Unidas","El Senado romano","La Liga de Delos","El Consejo de la Ruta de la Seda"],"correct":0,"emoji":"🌐"},
    {"clue":"¿Por qué el año 1492 suele considerarse un punto de inflexión histórico?","answers":["Se celebraron los primeros Juegos Olímpicos","El viaje de Colón inició una nueva etapa de contacto entre Europa y América","Comenzó la Revolución francesa","Se fundó el Imperio romano"],"correct":1,"emoji":"⛵"},
    {"clue":"¿Por qué es importante que los historiadores estudien fuentes primarias?","answers":["Porque aportan evidencias de la época estudiada","Porque siempre cuentan toda la verdad","Porque reemplazan la necesidad de investigar","Porque predicen acontecimientos futuros"],"correct":0,"emoji":"🔎"},
    {"clue":"¿Cuál fue uno de los principales resultados de la Revolución Industrial?","answers":["El regreso a sociedades completamente rurales","El crecimiento de las fábricas y las ciudades","La desaparición del comercio internacional","El fin de todos los inventos tecnológicos"],"correct":1,"emoji":"🏭"}
  ]
  $world_history_es$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;