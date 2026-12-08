
-- Juego: spanish
-- Volumen: 1 | Niveles: 3, 4 y 5
-- Incluye español e inglés.
-- Sin emojis a partir del nivel 3.
-- DO NOTHING evita sobrescribir contenido existente.

insert into public.game_content (game_id, language, volume, level, content, is_published)
values

-- =====================================================
-- NIVEL 3 - Vocabulario intermedio
-- =====================================================

(
  'spanish',
  'en',
  1,
  3,
  $spanish_en_level_3$
  [
    {"es":"ventana","en":"window"},
    {"es":"montaña","en":"mountain"},
    {"es":"cocina","en":"kitchen"},
    {"es":"caballo","en":"horse"},
    {"es":"jardín","en":"garden"},
    {"es":"zapato","en":"shoe"},
    {"es":"hermano","en":"brother"},
    {"es":"desayuno","en":"breakfast"},
    {"es":"mariposa","en":"butterfly"},
    {"es":"cuaderno","en":"notebook"},
    {"es":"lluvia","en":"rain"},
    {"es":"ciudad","en":"city"}
  ]
  $spanish_en_level_3$::jsonb,
  true
),
(
  'spanish',
  'es',
  1,
  3,
  $spanish_es_level_3$
  [
    {"es":"ventana","en":"window"},
    {"es":"montaña","en":"mountain"},
    {"es":"cocina","en":"kitchen"},
    {"es":"caballo","en":"horse"},
    {"es":"jardín","en":"garden"},
    {"es":"zapato","en":"shoe"},
    {"es":"hermano","en":"brother"},
    {"es":"desayuno","en":"breakfast"},
    {"es":"mariposa","en":"butterfly"},
    {"es":"cuaderno","en":"notebook"},
    {"es":"lluvia","en":"rain"},
    {"es":"ciudad","en":"city"}
  ]
  $spanish_es_level_3$::jsonb,
  true
),

-- =====================================================
-- NIVEL 4 - Vocabulario avanzado
-- =====================================================

(
  'spanish',
  'en',
  1,
  4,
  $spanish_en_level_4$
  [
    {"es":"valiente","en":"brave"},
    {"es":"susurrar","en":"to whisper"},
    {"es":"amistad","en":"friendship"},
    {"es":"tormenta","en":"storm"},
    {"es":"descubrir","en":"to discover"},
    {"es":"herramienta","en":"tool"},
    {"es":"recuerdo","en":"memory"},
    {"es":"equilibrio","en":"balance"},
    {"es":"esfuerzo","en":"effort"},
    {"es":"semilla","en":"seed"},
    {"es":"refugio","en":"shelter"},
    {"es":"curiosidad","en":"curiosity"}
  ]
  $spanish_en_level_4$::jsonb,
  true
),
(
  'spanish',
  'es',
  1,
  4,
  $spanish_es_level_4$
  [
    {"es":"valiente","en":"brave"},
    {"es":"susurrar","en":"to whisper"},
    {"es":"amistad","en":"friendship"},
    {"es":"tormenta","en":"storm"},
    {"es":"descubrir","en":"to discover"},
    {"es":"herramienta","en":"tool"},
    {"es":"recuerdo","en":"memory"},
    {"es":"equilibrio","en":"balance"},
    {"es":"esfuerzo","en":"effort"},
    {"es":"semilla","en":"seed"},
    {"es":"refugio","en":"shelter"},
    {"es":"curiosidad","en":"curiosity"}
  ]
  $spanish_es_level_4$::jsonb,
  true
),

-- =====================================================
-- NIVEL 5 - Vocabulario desafiante
-- =====================================================

(
  'spanish',
  'en',
  1,
  5,
  $spanish_en_level_5$
  [
    {"es":"asombroso","en":"amazing"},
    {"es":"generosidad","en":"generosity"},
    {"es":"investigar","en":"to investigate"},
    {"es":"naturaleza","en":"nature"},
    {"es":"imaginación","en":"imagination"},
    {"es":"responsabilidad","en":"responsibility"},
    {"es":"conocimiento","en":"knowledge"},
    {"es":"desperdiciar","en":"to waste"},
    {"es":"perseverancia","en":"perseverance"},
    {"es":"extraordinario","en":"extraordinary"},
    {"es":"contaminación","en":"pollution"},
    {"es":"colaboración","en":"collaboration"}
  ]
  $spanish_en_level_5$::jsonb,
  true
),
(
  'spanish',
  'es',
  1,
  5,
  $spanish_es_level_5$
  [
    {"es":"asombroso","en":"amazing"},
    {"es":"generosidad","en":"generosity"},
    {"es":"investigar","en":"to investigate"},
    {"es":"naturaleza","en":"nature"},
    {"es":"imaginación","en":"imagination"},
    {"es":"responsabilidad","en":"responsibility"},
    {"es":"conocimiento","en":"knowledge"},
    {"es":"desperdiciar","en":"to waste"},
    {"es":"perseverancia","en":"perseverance"},
    {"es":"extraordinario","en":"extraordinary"},
    {"es":"contaminación","en":"pollution"},
    {"es":"colaboración","en":"collaboration"}
  ]
  $spanish_es_level_5$::jsonb,
  true
)

on conflict (game_id, language, volume, level) do nothing;
