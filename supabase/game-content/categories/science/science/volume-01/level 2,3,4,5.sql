-- Juego: science
-- Volumen: 1 | Niveles: 2, 3, 4 y 5

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- NIVEL 2: ciencias naturales y cuerpo humano
(
  'science', 'en', 1, 2,
  $science_en$
  [
    {"clue":"Which part of a plant absorbs water from the soil?","answers":["The flower","The roots","The leaves","The fruit"],"correct":1,"emoji":"🌿"},
    {"clue":"Which planet is known as the Red Planet?","answers":["Venus","Saturn","Mars","Neptune"],"correct":2,"emoji":"🔴"},
    {"clue":"What do bees collect from flowers?","answers":["Nectar","Sand","Leaves","Rain"],"correct":0,"emoji":"🐝"},
    {"clue":"Which part of the body helps us breathe?","answers":["The stomach","The lungs","The bones","The muscles"],"correct":1,"emoji":"🫁"},
    {"clue":"What is the largest animal on Earth?","answers":["The elephant","The giraffe","The blue whale","The shark"],"correct":2,"emoji":"🐋"},
    {"clue":"What force keeps us on the ground?","answers":["Magnetism","Gravity","Electricity","Wind"],"correct":1,"emoji":"🌍"},
    {"clue":"Which material comes from trees?","answers":["Plastic","Glass","Paper","Metal"],"correct":2,"emoji":"📄"},
    {"clue":"What do we call animals that eat only plants?","answers":["Carnivores","Herbivores","Omnivores","Predators"],"correct":1,"emoji":"🐰"}
  ]
  $science_en$::jsonb,
  true
),
(
  'science', 'es', 1, 2,
  $science_es$
  [
    {"clue":"¿Qué parte de una planta absorbe el agua del suelo?","answers":["La flor","Las raíces","Las hojas","El fruto"],"correct":1,"emoji":"🌿"},
    {"clue":"¿Qué planeta es conocido como el planeta rojo?","answers":["Venus","Saturno","Marte","Neptuno"],"correct":2,"emoji":"🔴"},
    {"clue":"¿Qué recolectan las abejas de las flores?","answers":["Néctar","Arena","Hojas","Lluvia"],"correct":0,"emoji":"🐝"},
    {"clue":"¿Qué parte del cuerpo nos ayuda a respirar?","answers":["El estómago","Los pulmones","Los huesos","Los músculos"],"correct":1,"emoji":"🫁"},
    {"clue":"¿Cuál es el animal más grande de la Tierra?","answers":["El elefante","La jirafa","La ballena azul","El tiburón"],"correct":2,"emoji":"🐋"},
    {"clue":"¿Qué fuerza nos mantiene sobre el suelo?","answers":["El magnetismo","La gravedad","La electricidad","El viento"],"correct":1,"emoji":"🌍"},
    {"clue":"¿Qué material se obtiene de los árboles?","answers":["Plástico","Vidrio","Papel","Metal"],"correct":2,"emoji":"📄"},
    {"clue":"¿Cómo llamamos a los animales que comen solamente plantas?","answers":["Carnívoros","Herbívoros","Omnívoros","Depredadores"],"correct":1,"emoji":"🐰"}
  ]
  $science_es$::jsonb,
  true
),

-- NIVEL 3: ecosistemas, energía y materia
(
  'science', 'en', 1, 3,
  $science_en$
  [
    {"clue":"What is the process called when a liquid changes into a gas?","answers":["Freezing","Melting","Evaporation","Condensation"],"correct":2,"emoji":"💧"},
    {"clue":"Which part of a cell contains most of its genetic information?","answers":["The nucleus","The cell wall","The membrane","The cytoplasm"],"correct":0,"emoji":"🔬"},
    {"clue":"What is the main source of energy for Earth's climate?","answers":["The Moon","The Sun","The ocean","Volcanoes"],"correct":1,"emoji":"☀️"},
    {"clue":"What do we call a place where an animal naturally lives?","answers":["A habitat","A laboratory","A machine","A mineral"],"correct":0,"emoji":"🌳"},
    {"clue":"Which gas do plants absorb from the air during photosynthesis?","answers":["Oxygen","Nitrogen","Carbon dioxide","Helium"],"correct":2,"emoji":"🍃"},
    {"clue":"Which of these is a renewable energy source?","answers":["Coal","Oil","Natural gas","Wind"],"correct":3,"emoji":"🌬️"},
    {"clue":"What is the hardest natural substance?","answers":["Gold","Diamond","Iron","Quartz"],"correct":1,"emoji":"💎"},
    {"clue":"What happens to most materials when they are heated?","answers":["They disappear","They become colder","They expand","They stop moving"],"correct":2,"emoji":"🔥"}
  ]
  $science_en$::jsonb,
  true
),
(
  'science', 'es', 1, 3,
  $science_es$
  [
    {"clue":"¿Cómo se llama el proceso por el que un líquido se convierte en gas?","answers":["Congelación","Fusión","Evaporación","Condensación"],"correct":2,"emoji":"💧"},
    {"clue":"¿Qué parte de una célula contiene la mayor parte de su información genética?","answers":["El núcleo","La pared celular","La membrana","El citoplasma"],"correct":0,"emoji":"🔬"},
    {"clue":"¿Cuál es la principal fuente de energía del clima terrestre?","answers":["La Luna","El Sol","El océano","Los volcanes"],"correct":1,"emoji":"☀️"},
    {"clue":"¿Cómo llamamos al lugar donde vive naturalmente un animal?","answers":["Hábitat","Laboratorio","Máquina","Mineral"],"correct":0,"emoji":"🌳"},
    {"clue":"¿Qué gas absorben las plantas del aire durante la fotosíntesis?","answers":["Oxígeno","Nitrógeno","Dióxido de carbono","Helio"],"correct":2,"emoji":"🍃"},
    {"clue":"¿Cuál de estas es una fuente de energía renovable?","answers":["Carbón","Petróleo","Gas natural","Viento"],"correct":3,"emoji":"🌬️"},
    {"clue":"¿Cuál es la sustancia natural más dura?","answers":["Oro","Diamante","Hierro","Cuarzo"],"correct":1,"emoji":"💎"},
    {"clue":"¿Qué ocurre con la mayoría de los materiales cuando se calientan?","answers":["Desaparecen","Se enfrían","Se expanden","Dejan de moverse"],"correct":2,"emoji":"🔥"}
  ]
  $science_es$::jsonb,
  true
),

-- NIVEL 4: física, astronomía y biología
(
  'science', 'en', 1, 4,
  $science_en$
  [
    {"clue":"Why do we see different phases of the Moon?","answers":["Because Earth's shadow always covers it","Because we see different portions of its sunlit side","Because the Moon changes shape","Because clouds cover parts of it"],"correct":1,"emoji":"🌙"},
    {"clue":"Which organ filters waste from the blood and produces urine?","answers":["The heart","The lungs","The kidneys","The stomach"],"correct":2,"emoji":"🧬"},
    {"clue":"What type of energy does a moving bicycle have?","answers":["Kinetic energy","Chemical energy","Sound energy","Nuclear energy"],"correct":0,"emoji":"🚲"},
    {"clue":"What is the name of the galaxy that contains our Solar System?","answers":["Andromeda","The Milky Way","Whirlpool","Sombrero"],"correct":1,"emoji":"🌌"},
    {"clue":"What is the main function of red blood cells?","answers":["Fight all infections","Digest food","Carry oxygen","Produce hormones"],"correct":2,"emoji":"🩸"},
    {"clue":"Which layer of Earth is made mostly of solid rock and forms the continents?","answers":["The inner core","The outer core","The crust","The atmosphere"],"correct":2,"emoji":"🌎"},
    {"clue":"What happens when light passes from air into water and changes direction?","answers":["Reflection","Refraction","Evaporation","Combustion"],"correct":1,"emoji":"🌈"},
    {"clue":"Which organisms break down dead plants and animals?","answers":["Producers","Decomposers","Herbivores","Pollinators"],"correct":1,"emoji":"🍄"}
  ]
  $science_en$::jsonb,
  true
),
(
  'science', 'es', 1, 4,
  $science_es$
  [
    {"clue":"¿Por qué vemos diferentes fases de la Luna?","answers":["Porque la sombra de la Tierra siempre la cubre","Porque vemos distintas partes de su lado iluminado por el Sol","Porque la Luna cambia de forma","Porque las nubes la tapan parcialmente"],"correct":1,"emoji":"🌙"},
    {"clue":"¿Qué órganos filtran los desechos de la sangre y producen orina?","answers":["El corazón","Los pulmones","Los riñones","El estómago"],"correct":2,"emoji":"🧬"},
    {"clue":"¿Qué tipo de energía tiene una bicicleta en movimiento?","answers":["Energía cinética","Energía química","Energía sonora","Energía nuclear"],"correct":0,"emoji":"🚲"},
    {"clue":"¿Cómo se llama la galaxia que contiene nuestro sistema solar?","answers":["Andrómeda","La Vía Láctea","Remolino","Sombrero"],"correct":1,"emoji":"🌌"},
    {"clue":"¿Cuál es la función principal de los glóbulos rojos?","answers":["Combatir todas las infecciones","Digerir alimentos","Transportar oxígeno","Producir hormonas"],"correct":2,"emoji":"🩸"},
    {"clue":"¿Qué capa de la Tierra está formada principalmente por roca sólida y forma los continentes?","answers":["El núcleo interno","El núcleo externo","La corteza","La atmósfera"],"correct":2,"emoji":"🌎"},
    {"clue":"¿Qué ocurre cuando la luz pasa del aire al agua y cambia de dirección?","answers":["Reflexión","Refracción","Evaporación","Combustión"],"correct":1,"emoji":"🌈"},
    {"clue":"¿Qué organismos descomponen plantas y animales muertos?","answers":["Productores","Descomponedores","Herbívoros","Polinizadores"],"correct":1,"emoji":"🍄"}
  ]
  $science_es$::jsonb,
  true
),

-- NIVEL 5: conceptos científicos y razonamiento
(
  'science', 'en', 1, 5,
  $science_en$
  [
    {"clue":"Why do astronauts appear to float inside the International Space Station?","answers":["There is no gravity in space","They and the station are continuously falling around Earth","The station has no mass","The air pushes them upward"],"correct":1,"emoji":"👩‍🚀"},
    {"clue":"What is the role of DNA in living organisms?","answers":["It stores genetic instructions","It produces sunlight","It pumps blood","It breaks down rocks"],"correct":0,"emoji":"🧬"},
    {"clue":"Which change is a chemical reaction?","answers":["Ice melting","Paper being cut","Iron rusting","Water freezing"],"correct":2,"emoji":"⚗️"},
    {"clue":"Why does sound travel faster through water than through air?","answers":["Water is always warmer","Particles in water are closer together","Water has no gravity","Sound becomes light"],"correct":1,"emoji":"🔊"},
    {"clue":"What is biodiversity?","answers":["The variety of living organisms in an area","The amount of rain in a year","The number of planets in a system","The movement of ocean waves"],"correct":0,"emoji":"🦋"},
    {"clue":"Which planet has the strongest known winds in our Solar System?","answers":["Earth","Mars","Neptune","Mercury"],"correct":2,"emoji":"🪐"},
    {"clue":"What is the main purpose of the ozone layer?","answers":["To create oxygen for plants","To protect Earth from much of the Sun's harmful ultraviolet radiation","To produce rain","To keep the Moon in orbit"],"correct":1,"emoji":"🌍"},
    {"clue":"In a food chain, what usually happens if the number of predators decreases greatly?","answers":["Their prey may increase","All plants disappear immediately","The Sun becomes brighter","The ecosystem stops needing water"],"correct":0,"emoji":"🦊"}
  ]
  $science_en$::jsonb,
  true
),
(
  'science', 'es', 1, 5,
  $science_es$
  [
    {"clue":"¿Por qué los astronautas parecen flotar dentro de la Estación Espacial Internacional?","answers":["Porque no existe gravedad en el espacio","Porque ellos y la estación están cayendo continuamente alrededor de la Tierra","Porque la estación no tiene masa","Porque el aire los empuja hacia arriba"],"correct":1,"emoji":"👩‍🚀"},
    {"clue":"¿Cuál es la función del ADN en los seres vivos?","answers":["Almacena instrucciones genéticas","Produce luz solar","Bombea sangre","Descompone rocas"],"correct":0,"emoji":"🧬"},
    {"clue":"¿Cuál de estos cambios es una reacción química?","answers":["El hielo al derretirse","El papel al cortarse","El hierro al oxidarse","El agua al congelarse"],"correct":2,"emoji":"⚗️"},
    {"clue":"¿Por qué el sonido viaja más rápido en el agua que en el aire?","answers":["Porque el agua siempre está más caliente","Porque las partículas del agua están más juntas","Porque el agua no tiene gravedad","Porque el sonido se convierte en luz"],"correct":1,"emoji":"🔊"},
    {"clue":"¿Qué es la biodiversidad?","answers":["La variedad de seres vivos de una zona","La cantidad de lluvia de un año","El número de planetas de un sistema","El movimiento de las olas del océano"],"correct":0,"emoji":"🦋"},
    {"clue":"¿Qué planeta tiene los vientos más fuertes conocidos del sistema solar?","answers":["La Tierra","Marte","Neptuno","Mercurio"],"correct":2,"emoji":"🪐"},
    {"clue":"¿Cuál es la función principal de la capa de ozono?","answers":["Crear oxígeno para las plantas","Proteger a la Tierra de gran parte de la radiación ultravioleta dañina del Sol","Producir lluvia","Mantener a la Luna en órbita"],"correct":1,"emoji":"🌍"},
    {"clue":"En una cadena alimentaria, ¿qué suele ocurrir si disminuye mucho la cantidad de depredadores?","answers":["Sus presas pueden aumentar","Todas las plantas desaparecen inmediatamente","El Sol brilla más","El ecosistema deja de necesitar agua"],"correct":0,"emoji":"🦊"}
  ]
  $science_es$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;