window.UMBRALES_DATA = {
 "meta": {
  "title": "Umbrales y valores de referencia",
  "kicker": "Referencia comunitaria · eFootball 2027",
  "source": "u/Amadeusz (Reddit)",
  "period": "nov–dic 2026",
  "disclaimer": [
   "Esta página es una <strong>recopilación informativa</strong> elaborada por D.A.V.A.D.E.R. a partir de publicaciones y análisis compartidos por <strong>u/Amadeusz</strong> en Reddit (<strong>r/eFootball</strong>), entre noviembre y diciembre de 2026, sobre el comportamiento del motor de eFootball 2027.",
   "Los valores, umbrales y fórmulas provienen de <strong>datamining y pruebas comunitarias</strong>. <strong>No constituyen documentación oficial de Konami</strong> y pueden variar por parches o revisiones posteriores del autor. D.A.V.A.D.E.R. no reclama autoría sobre estos hallazgos: su aporte es organizar, traducir y presentar la información de forma clara."
  ],
  "counts": {
   "stats": 10,
   "gk": 6,
   "skills": 69,
   "styles": 9,
   "sources": 19,
   "sections": 11
  }
 },
 "sections": [
  {
   "id": "stats",
   "groupId": "stats",
   "group": "Stats del motor",
   "num": "1",
   "title": "Umbrales por stat del motor",
   "kind": "table",
   "headers": [
    "Stat",
    "Umbrales / valores",
    "Qué cambia realmente"
   ],
   "rows": [
    [
     "**Velocidad**",
     "**90** = umbral clave. 90–96 misma tasa; **96–99 = 1/3** de esa tasa; **>99** (zona Booster) vuelve a subir",
     "Pasar de 96 a 99 **no da ninguna mejora**. Sprint real (km/h): 90=31.85 · 95=32.31 · 96–99=32.40 · 100=32.49 · 105=32.97"
    ],
    [
     "**Aceleración**",
     "**90 y 60** (v27). El viejo umbral **88 ya no existe**",
     "Por encima de 90 el rendimiento por punto es **2/3** de lo que rinde por debajo de 90"
    ],
    [
     "**Stamina**",
     "Debuff desde **≤70%** de stamina (antes era 50%)",
     "Vel/Acel ×0.900 → ×1; resto de stats ×0.800 → ×1. Las 4 stats defensivas **no** se ven afectadas"
    ],
    [
     "**Agresión**",
     "Radio: **2.00 m** (40–60) · **+0.0857 m/punto** (60–95) · tope **5.00 m** (95)",
     "2ª curva: `G(A) = |0.2 + (99 − A) / 59| m`; mínimo teórico ≈ **110.8**; a 120 vuelve a 0.156 m"
    ],
    [
     "**Conciencia defensiva (DA)**",
     "Compuesta con Aceleración: **60 y 90** · mezcla de posición **75** · espera de bloqueo **65** · ajuste +0.05/punto (40–120)",
     "**<90** = debuff de aceleración (antes <70). Man Marking +5 (tope 99); Blocker +5 (sin tope 99: 99→3.95, 99+Blocker→4.20)"
    ],
    [
     "**Conciencia ofensiva (OA)**",
     "Compuesta con Aceleración: **60 y 90** · contraataque: **86 y 93** · transición de posición: ≤85 sin efecto, 85–120 lineal",
     "**<90** = debuff en el arranque de carrera"
    ],
    [
     "**Contacto físico**",
     "**Sin umbral**: lineal de 40 a 120",
     "80 = 1.0x; 99 = 1.095x (~**8.7%** más rápido al cubrir/girar)"
    ],
    [
     "**Kicking Power**",
     "**90** = umbral práctico (Blitz Curler)",
     ">90 mejora suave; <90 la tasa de gol se desploma (99→64%, 90→57%, 85→36%, 75→0%)"
    ],
    [
     "**Longitud de pierna**",
     "14 vs 0",
     "+2.3 cm de alcance; +2.7 cm en barrida; +13 de 61 balones ganados (**+21%**)"
    ],
    [
     "**Target Man (estilo)**",
     "**PC ≥85** (valor facial), altura **≥185 cm**, lateral **≤4.5 m** + longitudinal **≥1.5 m**",
     "Activa una jugada especial de *pick-and-roll*"
    ]
   ],
   "items": []
  },
  {
   "id": "gk",
   "groupId": "stats",
   "group": "Stats del motor",
   "num": "1.1",
   "title": "Portero (GK) — puntos de quiebre",
   "kind": "table",
   "headers": [
    "Stat GK",
    "Puntos de quiebre",
    "Efecto"
   ],
   "rows": [
    [
     "**Conciencia GK**",
     "**99** · **60 / 90**",
     "99 = error de posicionamiento 1v1 a 0; 60/90 = puntos de inflexión del movimiento"
    ],
    [
     "**Atrapar GK**",
     "**59 / 90** · **52 / 67 / 81 / 96** · **99**",
     "Ventana de balones altos; 52/67/81/96 reducen el retardo de animación; 99 quita el límite por velocidad del tiro"
    ],
    [
     "**Desviar GK**",
     "**~90** · **40–120**",
     "~90 ajusta dinámicamente la animación de puñetazo; 40/80/120 = velocidad 0.9x/1.0x/1.1x"
    ],
    [
     "**Reflejos GK**",
     "**90** · **47 / 69 / 91**",
     "40–89 = +1 frame en atajadas parciales; 90 lo elimina; 47/69/91 amplían la ventana de atajadas consecutivas"
    ],
    [
     "**Alcance GK**",
     "**50 / 91** · **90–91**",
     "40–49 = +2 frames; 50–90 = +1 frame; 91+ = 0 frames al salvar raso; 90–91 amplía el hitbox"
    ],
    [
     "**Salto**",
     "**85**",
     "Desbloquea la animación especial de salvada aérea en dos etapas"
    ]
   ],
   "items": [],
   "note": {
    "title": "Cambio del multiplicador de bloqueo (parche reciente)",
    "lines": [
     "Antes: `1 + (Alcance GK − 40) / 200`",
     "Ahora: `1 + (Alcance GK − 40) / 400`",
     "Equivalencias: **99 ≈ antiguo 72**, 95 → 70, 90 → 67."
    ]
   }
  },
  {
   "id": "skills",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2",
   "title": "Habilidades — umbral / condición y efecto",
   "kind": "table",
   "headers": [],
   "rows": [],
   "items": []
  },
  {
   "id": "skills-match",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2.1",
   "title": "Stats de partido y buffs a compañeros",
   "kind": "table",
   "headers": [
    "Habilidad",
    "Umbral / condición numérica",
    "Efecto breve"
   ],
   "rows": [
    [
     "**Super-sub**",
     "Entra al descanso, 2ª parte o prórroga",
     "**+1 a las 25 stats** de partido (incl. las 5 de GK)"
    ],
    [
     "**Fortress**",
     "2ª parte/prórroga **y** vas ganando",
     "**+6** DA, Tackling, Agresión y Compromiso defensivo"
    ],
    [
     "**Momentum Dribbling**",
     "En posesión y **≥18 m** pasada la media",
     "**+6** Regate, Posesión ajustada, Velocidad y Aceleración"
    ],
    [
     "**Game-changing Pass**",
     "2ª parte/prórroga, empatando o perdiendo",
     "**+6** Pase raso y Pase bombeado"
    ],
    [
     "**Aerial Fort**",
     "Cerca de tu área, balón por encima de tu altura + animación de cabeza",
     "**+4** Contacto físico y Salto"
    ],
    [
     "**GK Directing Defense**",
     "GK en campo y defensor CB/LB/RB **≥18 m** atrás de la media",
     "**+2** DA y Agresión a ese defensor"
    ],
    [
     "**Willpower**",
     "Cada tiro registrado como estadística (los cabezazos cuentan)",
     "**+1** Finishing y Kicking Power por tiro, **máx +8** cada uno"
    ],
    [
     "**GK Spirit Roar**",
     "GK en campo, ganando en 2ª parte/prórroga, beneficia a CB/LB/RB",
     "**+2** Contacto físico, Salto y Aceleración"
    ],
    [
     "**Magnetic Feet**",
     "Rivales **estrictamente <5 m**",
     "**+2** Regate, Posesión ajustada, Contacto físico y Balance por rival, **máx 4** (+8)"
    ],
    [
     "**Attack Trigger**",
     "En posesión",
     "**+3** Conciencia ofensiva a todos los demás compañeros"
    ],
    [
     "**Shadow Hunt**",
     "CB/LB/RB/DMF volviendo, balón suelto a la espalda",
     "**+3** Velocidad y Aceleración"
    ],
    [
     "**Attacking Surge**",
     "Cruzaste la media y un compañero tiene el balón",
     "**+3** Velocidad y Aceleración"
    ],
    [
     "**Decisive Pass**",
     "Compañero objetivo **≥18 m** pasada la media",
     "**+6** Pase raso y Curl al pasador"
    ]
   ],
   "items": []
  },
  {
   "id": "skills-pass",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2.2",
   "title": "Pase, recepción y balón parado",
   "kind": "table",
   "headers": [
    "Habilidad",
    "Umbral / condición numérica",
    "Efecto breve"
   ],
   "rows": [
    [
     "**Through Passing**",
     "Pase al hueco",
     "**+5** al pase correspondiente (raso = Low Pass; bombeado = Lofted Pass)"
    ],
    [
     "**Visionary Pass**",
     "Pase corto/al hueco/largo con el pie",
     "**+6** a la stat del receptor en su primer toque (Control, pase, tiro o cabeza)"
    ],
    [
     "**Phenomenal Pass**",
     "Postura/dirección no convencional",
     "**+6** Pase raso/bombeado + reducción de error en pases ciegos/de espaldas"
    ],
    [
     "**One-touch Pass**",
     "Pase de primer toque",
     "**+2.5** al margen de pase; penalización por velocidad del balón reducida (no sube Low Pass)"
    ],
    [
     "**Weighted Pass**",
     "Pase bombeado/al hueco con receptor y distancia válidos",
     "Habilita efecto backspin y mejora la elección de pases altos de la IA"
    ],
    [
     "**Pinpoint Crossing**",
     "Centro desde banda con plan estándar",
     "**+5** Pase bombeado y **+5** Curl (tope 120)"
    ],
    [
     "**Outside Curler**",
     "Pase/tiro con exterior del pie",
     "Habilita animación de exterior; si es tiro colocado, suma el boost de Long-Range Curler"
    ],
    [
     "**Low Lofted Pass**",
     "Pase largo con distancia de entrada: **≤30 → 0**; **40 → −0.4**; **≥50 → −0.8**",
     "Baja la trayectoria del pase largo"
    ],
    [
     "**No Look Pass**",
     "Pase corto corriendo con distancia **<13**, espacio libre",
     "Habilita animación sin mirar; **sin bonus confirmado** de Low Pass"
    ],
    [
     "**Long Throw**",
     "Saque de banda con **>60%** de potencia",
     "A máxima potencia la distancia planificada sube de **25 a 32**"
    ],
    [
     "**GK Low Punt**",
     "GK con balón en mano, plan de distribución baja",
     "Desbloquea saque bajo y raso"
    ],
    [
     "**GK Long Throw**",
     "GK inicia ataque con la mano",
     "Umbrales de planificación **45→50** y **30→40**"
    ],
    [
     "**GK High Punt**",
     "GK prepara saque alto de larga distancia",
     "Distancia objetivo **50→60**"
    ]
   ],
   "items": []
  },
  {
   "id": "skills-shoot",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2.3",
   "title": "Tiro y cabeza",
   "kind": "table",
   "headers": [
    "Habilidad",
    "Umbral / condición numérica",
    "Efecto breve"
   ],
   "rows": [
    [
     "**Heading**",
     "Tiro de cabeza válido",
     "**+5** Heading; **+10** de prioridad en córners cortos"
    ],
    [
     "**Long-Range Curler**",
     "Tiro colocado (finesse) con animación soportada",
     "**+5** Finishing"
    ],
    [
     "**Long-Range Shooting**",
     "Tiro entre las líneas anchas del área",
     "**+5** Finishing"
    ],
    [
     "**Knuckle Shot**",
     "Se selecciona animación de knuckle",
     "**+5** Finishing + física de knuckleball"
    ],
    [
     "**Dipping Shot**",
     "Animación de tiro con caída",
     "**+5** Finishing + trayectoria descendente"
    ],
    [
     "**Rising Shot**",
     "Animación de tiro ascendente",
     "**+5** Finishing + trayectoria ascendente"
    ],
    [
     "**Chip Shot Control**",
     "Tiro picado o Panenka",
     "**+5** Finishing; error de Panenka **0.4 → 0.2**"
    ],
    [
     "**Acrobatic Finishing**",
     "Una de las 2 animaciones acrobáticas",
     "**+5** Finishing; reduce penalización en posturas raras"
    ],
    [
     "**Heel Trick**",
     "Golpeo con tacón (tiro o pase)",
     "**+5** Finishing / Low Pass / Lofted Pass según el caso"
    ],
    [
     "**First-time Shot**",
     "Tiro de primer toque a un balón que llega",
     "Velocidad del balón **×0.9** en el cálculo de penalización"
    ],
    [
     "**Phenomenal Finishing**",
     "Postura/dirección no convencional",
     "**+7** Finishing efectivo + menos penalización de postura"
    ],
    [
     "**Edged Crossing**",
     "Centro con balón **<30 km/h**, distancia **12–32 m**",
     "Animación de centro con caída pronunciada"
    ],
    [
     "**Blitz Curler**",
     "Tiro controlado con **≥50%** de potencia, distancia **≤35 m**, desvío lateral **≥1 m**",
     "Animación de rosca; recalcula spin, potencia y ángulo"
    ],
    [
     "**Bullet Header**",
     "Cabeceo a puerta girado o disputado",
     "Reduce penalización; tope inicial de velocidad **+4 km/h**; dureza del duelo a la mitad"
    ],
    [
     "**Low Screamer**",
     "Stunning Shot con potencia **<50%**",
     "Velocidad como si fuera **60%** de potencia ≈ **+83 Kicking Power**"
    ],
    [
     "**Snap Strike**",
     "Stunning Shot en animación de armado",
     "Con 80 Finishing: **9 → 6 ticks**; sin la skill, incluso 120 Finishing tarda 8 ticks"
    ],
    [
     "**Penalty Specialist**",
     "Penalti",
     "Error base **0.5 → 0.4**"
    ]
   ],
   "items": []
  },
  {
   "id": "skills-defense",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2.4",
   "title": "Defensa, duelos físicos y penales",
   "kind": "table",
   "headers": [
    "Habilidad",
    "Umbral / condición numérica",
    "Efecto breve"
   ],
   "rows": [
    [
     "**Man Marking**",
     "Defensor IA actualizando su marca",
     "**+5** DA (tope 99)"
    ],
    [
     "**Track Back**",
     "IA eligiendo quién persigue",
     "Amplía el radio de persecución y **+5** DA (tope 99)"
    ],
    [
     "**Interception**",
     "Defensor sin balón evaluando línea de pase",
     "**+5** Compromiso defensivo"
    ],
    [
     "**Blocker**",
     "Evaluación de bloqueo",
     "**+5** DA; con base 80 el parámetro de bloqueo pasa de **2 → 2.25**"
    ],
    [
     "**Aerial Superiority**",
     "Duelo aéreo",
     "Resta el PC rival al tuyo y da **+5** de ventaja; **+10** de prioridad en córners"
    ],
    [
     "**Sliding Tackle**",
     "Entrada deslizante",
     "**+5** Tackling; satura en **120** efectivo"
    ],
    [
     "**Long Reach Tackle**",
     "Solo ángulos diagonales/laterales",
     "Rango de activación **106.1 → 205.6 cm**; postura **90.2 → 143.8 cm**; contacto real **125.4 → 148.4 cm**; **+30.9 cm** por animación; **+5.625°** de pivote (+11.25° lateral)"
    ],
    [
     "**Power Tackle**",
     "Entrada de pie con contacto",
     "Facilita empujar con el hombro y desequilibrar al rival"
    ],
    [
     "**Acrobatic Clearance**",
     "Despeje con dirección/balón adecuados",
     "2 variantes por escenario; con Heel Trick permite despeje de tacón"
    ],
    [
     "**GK Penalty Saver**",
     "Atajada en penalti",
     "**+5** a la stat GK correspondiente (clamp **40–120**)"
    ]
   ],
   "items": []
  },
  {
   "id": "skills-dribble",
   "groupId": "skills",
   "group": "Habilidades",
   "num": "2.5",
   "title": "Regate, filigranas y movimiento",
   "kind": "table",
   "headers": [
    "Habilidad",
    "Umbral / condición numérica",
    "Efecto breve"
   ],
   "rows": [
    [
     "**Scissors Feint**",
     "Amago de cuerpo",
     "Cambia el amago por un stepover de exterior"
    ],
    [
     "**Flip Flap**",
     "Cambio rápido de dirección",
     "Habilita Elastico / Reverse Elastico"
    ],
    [
     "**Marseille Turn**",
     "Giro en el balón o primer toque direccional",
     "Distintas animaciones de ruleta"
    ],
    [
     "**Sombrero**",
     "Ocasión de picar el balón sobre un rival",
     "Habilita sombrero; con Flip Flap + Marseille Turn, sombrero de tacón"
    ],
    [
     "**Cut Behind & Turn**",
     "Giro de arrastre en dirección concreta",
     "Convierte en giro en L; con Rabona + Gamesmanship, control de gala"
    ],
    [
     "**Chop Turn**",
     "Arrastre + giro",
     "Sustituye el giro estándar por variante de tacón"
    ],
    [
     "**Rabona**",
     "Balón/dirección aptos para golpe cruzado",
     "Habilita animaciones de rabona"
    ],
    [
     "**Gamesmanship**",
     "Contacto físico regateando",
     "Tolerancia de detección **0.07 → 0.11**; **+30** de prioridad en planes de regate IA"
    ],
    [
     "**Captaincy**",
     "Capitán con la cinta",
     "Retrasa el cambio de marcha por fatiga de **60% → 70%** (hasta **85%** con Fighting Spirit)"
    ],
    [
     "**Fighting Spirit**",
     "Presión, fatiga o balones bajos",
     "Penalización por presión **×0.8**; fatiga **60% → 75%** (hasta **85%** con Captaincy)"
    ],
    [
     "**Sole Control**",
     "Variante de Double Touch / control designado",
     "Permite arrastrar el balón con la suela"
    ],
    [
     "**Double Touch**",
     "Doble toque para superar a un rival",
     "Variantes estándar, rápida o con suela"
    ],
    [
     "**Acceleration Burst**",
     "Giro/gancho con ángulo **>15.5° y ≤120°**; velocidad interna **<20**",
     "Habilita toques rápidos; **+0.1** al coeficiente de Posesión ajustada y **×1.025** al multiplicador de movimiento"
    ],
    [
     "**Tap Trick**",
     "Arrastre con opción de corte",
     "Cambia el arrastre por toque de talón"
    ],
    [
     "**Sharp Cut**",
     "Double Touch en dirección concreta",
     "Prioriza animación de giro brusco"
    ],
    [
     "**Beast Drive**",
     "Balón **≥8 km/h**, rival a **45°–90°**, **≤1.1 m**, ritmo ≤ al tuyo, balón **0.8–1 m** delante",
     "Animación de duelo que aparta al rival; **ignora** la comparación de Contacto físico"
    ]
   ],
   "items": []
  },
  {
   "id": "styles",
   "groupId": "styles",
   "group": "Estilos",
   "num": "3",
   "title": "Estilos de juego 2027 — cambio de “marcha” de velocidad",
   "kind": "table",
   "headers": [
    "Estilo",
    "Condición",
    "Cambio de marcha"
   ],
   "rows": [
    [
     "**All-Action Defender**",
     "Volver marcando con un mediocampista",
     "Marcha 2 → **5**"
    ],
    [
     "**Covering Role**",
     "Tareas de cobertura",
     "Marcha 3 → **4**"
    ],
    [
     "**Press Back**",
     "Delantero que baja a marcar",
     "Marcha 3 → **4**"
    ],
    [
     "**Front-Line Pressure**",
     "Delantero detrás del que lleva el balón",
     "Marcha 4 → **5**"
    ],
    [
     "**Front-Line Poacher**",
     "Distancia/dirección de posicionamiento defensivo",
     "Marcha 3 → **4**"
    ],
    [
     "**Pass Disruptor**",
     "Reduce el umbral de distancia para mejoras de posicionamiento",
     "Marcha 3 → **4**"
    ],
    [
     "**Attack Outlet**",
     "Defensor a **<35 m** de la línea defensiva",
     "Marcha 4 → **¿1?**"
    ],
    [
     "**High-Line Master**",
     "Defensor en tu propio medio, más profundo que sus compañeros",
     "Marcha 3 → **2**"
    ],
    [
     "**Deep Defender**",
     "Mantener línea más profunda sin penalización",
     "Marcha 3 → **5**"
    ]
   ],
   "items": []
  },
  {
   "id": "formulas",
   "groupId": "formulas",
   "group": "Fórmulas",
   "num": "4",
   "title": "Fórmulas y rangos clave",
   "kind": "list",
   "headers": [],
   "rows": [],
   "items": [
    {
     "text": "**Agresión (2ª curva):** `G(A) = |0.2 + (99 − A) / 59|` metros",
     "sub": [
      "A=40 → 1.200 m · A=60 → 0.861 m · A=80 → 0.522 m · A=95 → 0.268 m · A=99 → 0.200 m · A=105 → 0.098 m · A=110 → 0.0136 m · A≈110.8 → 0 m · A=120 → 0.1559 m"
     ]
    },
    {
     "text": "**Long Reach Tackle:** filtro de activación 205.6 cm (con) vs 106.1 cm (sin); ajuste de postura 143.8 vs 90.2 cm; toque real más lejano 148.4 vs 125.4 cm."
    },
    {
     "text": "**Bloqueo GK:** `1 + (Alcance GK − 40) / 400` (antes `/200`)."
    },
    {
     "text": "**Rango de bloqueo GK:** `≈ 1.9094 + 0.01109 × (Altura − 190)`."
    },
    {
     "text": "**Stamina oculta:** capacidad 1920 (100%) → 384 (20%/0%); recuperación total ~7 s; **<30% normal + <16% oculta** = animación de agotado."
    }
   ]
  },
  {
   "id": "sources",
   "groupId": "sources",
   "group": "Fuentes",
   "num": "5",
   "title": "Fuentes principales (r/Amadeusz)",
   "kind": "list",
   "headers": [],
   "rows": [],
   "items": [
    {
     "label": "Guía completa de habilidades",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xwcxy0/complete_player_skills_guide_breakdown/"
    },
    {
     "label": "Velocidad",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1vz0sj3/they_changed_the_speed_thresholdits_the_most/"
    },
    {
     "label": "Tabla de Velocidad",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1w0un07/the_speed_stat_benefit_table_complete_edition/"
    },
    {
     "label": "Aceleración",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1x84u4f/unlocking_the_acceleration_threshold/"
    },
    {
     "label": "Stamina",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1x95s54/stamina_changes_these_cards_are_now_highly_sought/"
    },
    {
     "label": "Stamina oculta",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xsrdih/major_discovery_hidden_stamina_bar/"
    },
    {
     "label": "Agresión",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1y9b6v8/what_is_the_threshold_for_aggression/"
    },
    {
     "label": "Conciencia defensiva",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xlgv7e/an_analysis_of_the_defensive_awareness_mechanic/"
    },
    {
     "label": "Conciencia ofensiva",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xlfclg/detailed_analysis_of_the_offensive_awareness/"
    },
    {
     "label": "Umbral DA 90",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1t94ori/ive_just_found_an_important_threshold/"
    },
    {
     "label": "Contacto físico",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xctlfu/an_analysis_of_the_physical_contact_mechanic/"
    },
    {
     "label": "Kicking Power / Blitz Curler",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1vizr7g/kicking_power_threshold_test/"
    },
    {
     "label": "GK (5 stats)",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xkkei2/analysis_thresholds_for_the_5_gk_stats/"
    },
    {
     "label": "GK nerf alcance",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1ycjhop/gk_reach_has_been_nerfed_dropped_from_99_to_72/"
    },
    {
     "label": "Long Reach Tackle",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1y8vw97/a_deep_dive_into_long_reach_tackle_why_is_it/"
    },
    {
     "label": "Longitud de pierna",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xsomt5/leg_length_14_is_actually_useless/"
    },
    {
     "label": "Target Man PC≥85",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xmxbou/physical_contact_85_triggers_special_runs/"
    },
    {
     "label": "No Look Pass",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xrutv3/nolook_pass_is_actually_useful_hidden_buff/"
    },
    {
     "label": "Estilos 2027",
     "url": "https://www.reddit.com/r/Amadeusz/comments/1xr3cm8/i_cant_believe_they_gave_the_new_playstyles/"
    }
   ]
  }
 ],
 "skills": [
  {
   "name": "Super-sub",
   "condition": "Entra al descanso, 2ª parte o prórroga",
   "effect": "**+1 a las 25 stats** de partido (incl. las 5 de GK)",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Fortress",
   "condition": "2ª parte/prórroga **y** vas ganando",
   "effect": "**+6** DA, Tackling, Agresión y Compromiso defensivo",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Momentum Dribbling",
   "condition": "En posesión y **≥18 m** pasada la media",
   "effect": "**+6** Regate, Posesión ajustada, Velocidad y Aceleración",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Game-changing Pass",
   "condition": "2ª parte/prórroga, empatando o perdiendo",
   "effect": "**+6** Pase raso y Pase bombeado",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Aerial Fort",
   "condition": "Cerca de tu área, balón por encima de tu altura + animación de cabeza",
   "effect": "**+4** Contacto físico y Salto",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "GK Directing Defense",
   "condition": "GK en campo y defensor CB/LB/RB **≥18 m** atrás de la media",
   "effect": "**+2** DA y Agresión a ese defensor",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Willpower",
   "condition": "Cada tiro registrado como estadística (los cabezazos cuentan)",
   "effect": "**+1** Finishing y Kicking Power por tiro, **máx +8** cada uno",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "GK Spirit Roar",
   "condition": "GK en campo, ganando en 2ª parte/prórroga, beneficia a CB/LB/RB",
   "effect": "**+2** Contacto físico, Salto y Aceleración",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Magnetic Feet",
   "condition": "Rivales **estrictamente <5 m**",
   "effect": "**+2** Regate, Posesión ajustada, Contacto físico y Balance por rival, **máx 4** (+8)",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Attack Trigger",
   "condition": "En posesión",
   "effect": "**+3** Conciencia ofensiva a todos los demás compañeros",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Shadow Hunt",
   "condition": "CB/LB/RB/DMF volviendo, balón suelto a la espalda",
   "effect": "**+3** Velocidad y Aceleración",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Attacking Surge",
   "condition": "Cruzaste la media y un compañero tiene el balón",
   "effect": "**+3** Velocidad y Aceleración",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Decisive Pass",
   "condition": "Compañero objetivo **≥18 m** pasada la media",
   "effect": "**+6** Pase raso y Curl al pasador",
   "section": "skills-match",
   "sectionTitle": "Stats de partido y buffs a compañeros"
  },
  {
   "name": "Through Passing",
   "condition": "Pase al hueco",
   "effect": "**+5** al pase correspondiente (raso = Low Pass; bombeado = Lofted Pass)",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Visionary Pass",
   "condition": "Pase corto/al hueco/largo con el pie",
   "effect": "**+6** a la stat del receptor en su primer toque (Control, pase, tiro o cabeza)",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Phenomenal Pass",
   "condition": "Postura/dirección no convencional",
   "effect": "**+6** Pase raso/bombeado + reducción de error en pases ciegos/de espaldas",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "One-touch Pass",
   "condition": "Pase de primer toque",
   "effect": "**+2.5** al margen de pase; penalización por velocidad del balón reducida (no sube Low Pass)",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Weighted Pass",
   "condition": "Pase bombeado/al hueco con receptor y distancia válidos",
   "effect": "Habilita efecto backspin y mejora la elección de pases altos de la IA",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Pinpoint Crossing",
   "condition": "Centro desde banda con plan estándar",
   "effect": "**+5** Pase bombeado y **+5** Curl (tope 120)",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Outside Curler",
   "condition": "Pase/tiro con exterior del pie",
   "effect": "Habilita animación de exterior; si es tiro colocado, suma el boost de Long-Range Curler",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Low Lofted Pass",
   "condition": "Pase largo con distancia de entrada: **≤30 → 0**; **40 → −0.4**; **≥50 → −0.8**",
   "effect": "Baja la trayectoria del pase largo",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "No Look Pass",
   "condition": "Pase corto corriendo con distancia **<13**, espacio libre",
   "effect": "Habilita animación sin mirar; **sin bonus confirmado** de Low Pass",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Long Throw",
   "condition": "Saque de banda con **>60%** de potencia",
   "effect": "A máxima potencia la distancia planificada sube de **25 a 32**",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "GK Low Punt",
   "condition": "GK con balón en mano, plan de distribución baja",
   "effect": "Desbloquea saque bajo y raso",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "GK Long Throw",
   "condition": "GK inicia ataque con la mano",
   "effect": "Umbrales de planificación **45→50** y **30→40**",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "GK High Punt",
   "condition": "GK prepara saque alto de larga distancia",
   "effect": "Distancia objetivo **50→60**",
   "section": "skills-pass",
   "sectionTitle": "Pase, recepción y balón parado"
  },
  {
   "name": "Heading",
   "condition": "Tiro de cabeza válido",
   "effect": "**+5** Heading; **+10** de prioridad en córners cortos",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Long-Range Curler",
   "condition": "Tiro colocado (finesse) con animación soportada",
   "effect": "**+5** Finishing",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Long-Range Shooting",
   "condition": "Tiro entre las líneas anchas del área",
   "effect": "**+5** Finishing",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Knuckle Shot",
   "condition": "Se selecciona animación de knuckle",
   "effect": "**+5** Finishing + física de knuckleball",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Dipping Shot",
   "condition": "Animación de tiro con caída",
   "effect": "**+5** Finishing + trayectoria descendente",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Rising Shot",
   "condition": "Animación de tiro ascendente",
   "effect": "**+5** Finishing + trayectoria ascendente",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Chip Shot Control",
   "condition": "Tiro picado o Panenka",
   "effect": "**+5** Finishing; error de Panenka **0.4 → 0.2**",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Acrobatic Finishing",
   "condition": "Una de las 2 animaciones acrobáticas",
   "effect": "**+5** Finishing; reduce penalización en posturas raras",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Heel Trick",
   "condition": "Golpeo con tacón (tiro o pase)",
   "effect": "**+5** Finishing / Low Pass / Lofted Pass según el caso",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "First-time Shot",
   "condition": "Tiro de primer toque a un balón que llega",
   "effect": "Velocidad del balón **×0.9** en el cálculo de penalización",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Phenomenal Finishing",
   "condition": "Postura/dirección no convencional",
   "effect": "**+7** Finishing efectivo + menos penalización de postura",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Edged Crossing",
   "condition": "Centro con balón **<30 km/h**, distancia **12–32 m**",
   "effect": "Animación de centro con caída pronunciada",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Blitz Curler",
   "condition": "Tiro controlado con **≥50%** de potencia, distancia **≤35 m**, desvío lateral **≥1 m**",
   "effect": "Animación de rosca; recalcula spin, potencia y ángulo",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Bullet Header",
   "condition": "Cabeceo a puerta girado o disputado",
   "effect": "Reduce penalización; tope inicial de velocidad **+4 km/h**; dureza del duelo a la mitad",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Low Screamer",
   "condition": "Stunning Shot con potencia **<50%**",
   "effect": "Velocidad como si fuera **60%** de potencia ≈ **+83 Kicking Power**",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Snap Strike",
   "condition": "Stunning Shot en animación de armado",
   "effect": "Con 80 Finishing: **9 → 6 ticks**; sin la skill, incluso 120 Finishing tarda 8 ticks",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Penalty Specialist",
   "condition": "Penalti",
   "effect": "Error base **0.5 → 0.4**",
   "section": "skills-shoot",
   "sectionTitle": "Tiro y cabeza"
  },
  {
   "name": "Man Marking",
   "condition": "Defensor IA actualizando su marca",
   "effect": "**+5** DA (tope 99)",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Track Back",
   "condition": "IA eligiendo quién persigue",
   "effect": "Amplía el radio de persecución y **+5** DA (tope 99)",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Interception",
   "condition": "Defensor sin balón evaluando línea de pase",
   "effect": "**+5** Compromiso defensivo",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Blocker",
   "condition": "Evaluación de bloqueo",
   "effect": "**+5** DA; con base 80 el parámetro de bloqueo pasa de **2 → 2.25**",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Aerial Superiority",
   "condition": "Duelo aéreo",
   "effect": "Resta el PC rival al tuyo y da **+5** de ventaja; **+10** de prioridad en córners",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Sliding Tackle",
   "condition": "Entrada deslizante",
   "effect": "**+5** Tackling; satura en **120** efectivo",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Long Reach Tackle",
   "condition": "Solo ángulos diagonales/laterales",
   "effect": "Rango de activación **106.1 → 205.6 cm**; postura **90.2 → 143.8 cm**; contacto real **125.4 → 148.4 cm**; **+30.9 cm** por animación; **+5.625°** de pivote (+11.25° lateral)",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Power Tackle",
   "condition": "Entrada de pie con contacto",
   "effect": "Facilita empujar con el hombro y desequilibrar al rival",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Acrobatic Clearance",
   "condition": "Despeje con dirección/balón adecuados",
   "effect": "2 variantes por escenario; con Heel Trick permite despeje de tacón",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "GK Penalty Saver",
   "condition": "Atajada en penalti",
   "effect": "**+5** a la stat GK correspondiente (clamp **40–120**)",
   "section": "skills-defense",
   "sectionTitle": "Defensa, duelos físicos y penales"
  },
  {
   "name": "Scissors Feint",
   "condition": "Amago de cuerpo",
   "effect": "Cambia el amago por un stepover de exterior",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Flip Flap",
   "condition": "Cambio rápido de dirección",
   "effect": "Habilita Elastico / Reverse Elastico",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Marseille Turn",
   "condition": "Giro en el balón o primer toque direccional",
   "effect": "Distintas animaciones de ruleta",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Sombrero",
   "condition": "Ocasión de picar el balón sobre un rival",
   "effect": "Habilita sombrero; con Flip Flap + Marseille Turn, sombrero de tacón",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Cut Behind & Turn",
   "condition": "Giro de arrastre en dirección concreta",
   "effect": "Convierte en giro en L; con Rabona + Gamesmanship, control de gala",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Chop Turn",
   "condition": "Arrastre + giro",
   "effect": "Sustituye el giro estándar por variante de tacón",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Rabona",
   "condition": "Balón/dirección aptos para golpe cruzado",
   "effect": "Habilita animaciones de rabona",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Gamesmanship",
   "condition": "Contacto físico regateando",
   "effect": "Tolerancia de detección **0.07 → 0.11**; **+30** de prioridad en planes de regate IA",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Captaincy",
   "condition": "Capitán con la cinta",
   "effect": "Retrasa el cambio de marcha por fatiga de **60% → 70%** (hasta **85%** con Fighting Spirit)",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Fighting Spirit",
   "condition": "Presión, fatiga o balones bajos",
   "effect": "Penalización por presión **×0.8**; fatiga **60% → 75%** (hasta **85%** con Captaincy)",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Sole Control",
   "condition": "Variante de Double Touch / control designado",
   "effect": "Permite arrastrar el balón con la suela",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Double Touch",
   "condition": "Doble toque para superar a un rival",
   "effect": "Variantes estándar, rápida o con suela",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Acceleration Burst",
   "condition": "Giro/gancho con ángulo **>15.5° y ≤120°**; velocidad interna **<20**",
   "effect": "Habilita toques rápidos; **+0.1** al coeficiente de Posesión ajustada y **×1.025** al multiplicador de movimiento",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Tap Trick",
   "condition": "Arrastre con opción de corte",
   "effect": "Cambia el arrastre por toque de talón",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Sharp Cut",
   "condition": "Double Touch en dirección concreta",
   "effect": "Prioriza animación de giro brusco",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  },
  {
   "name": "Beast Drive",
   "condition": "Balón **≥8 km/h**, rival a **45°–90°**, **≤1.1 m**, ritmo ≤ al tuyo, balón **0.8–1 m** delante",
   "effect": "Animación de duelo que aparta al rival; **ignora** la comparación de Contacto físico",
   "section": "skills-dribble",
   "sectionTitle": "Regate, filigranas y movimiento"
  }
 ],
 "visuals": [
  {
   "group": "stats",
   "label": "Velocidad",
   "min": 40,
   "max": 105,
   "marks": [
    90,
    96,
    99
   ],
   "key": "90 · 96 · 99",
   "note": "90–96 misma tasa; **96–99 rinde 1/3**. Pasar de 96 a 99 no da mejora. Sprint real: 96–99 = 32.40 km/h.",
   "tone": "#38bdf8"
  },
  {
   "group": "stats",
   "label": "Aceleración",
   "min": 40,
   "max": 120,
   "marks": [
    60,
    90
   ],
   "key": "60 · 90",
   "note": "Sobre 90 cada punto rinde **2/3**. El viejo umbral **88 ya no existe**.",
   "tone": "#a78bfa"
  },
  {
   "group": "stats",
   "label": "Stamina",
   "min": 0,
   "max": 100,
   "marks": [
    30,
    70
   ],
   "key": "≤ 70%",
   "note": "Debuff desde el **70 %** (antes 50 %). Vel/Acel ×0.900; resto ×0.800; las 4 stats defensivas no se afectan.",
   "tone": "#34d399"
  },
  {
   "group": "stats",
   "label": "Agresión",
   "min": 40,
   "max": 120,
   "marks": [
    60,
    95
   ],
   "key": "60 · 95",
   "note": "Radio **2.00 m** (40–60) → **+0.0857 m/punto** → tope **5.00 m**; después entra la 2.ª curva.",
   "tone": "#fbbf24"
  },
  {
   "group": "stats",
   "label": "Conciencia defensiva",
   "min": 40,
   "max": 120,
   "marks": [
    60,
    90
   ],
   "key": "60 · 90",
   "note": "Por debajo de **90** hay debuff de aceleración (antes <70). Man Marking y Blocker suman **+5** (tope 99).",
   "tone": "#818cf8"
  },
  {
   "group": "stats",
   "label": "Conciencia ofensiva",
   "min": 40,
   "max": 120,
   "marks": [
    60,
    90,
    93
   ],
   "key": "60 · 90",
   "note": "Por debajo de **90**, debuff en el arranque. Contraataque: **86 y 93**. Transición de posición: 85–120 lineal.",
   "tone": "#60a5fa"
  },
  {
   "group": "stats",
   "label": "Contacto físico",
   "min": 40,
   "max": 120,
   "marks": [
    80,
    99
   ],
   "key": "sin umbral",
   "note": "**Lineal** de 40 a 120. 80 = 1.0x; 99 = 1.095x (**~8.7 %** más rápido al cubrir/girar).",
   "tone": "#f472b6"
  },
  {
   "group": "stats",
   "label": "Kicking Power",
   "min": 40,
   "max": 120,
   "marks": [
    75,
    85,
    90,
    99
   ],
   "key": "90",
   "note": "Bajo **90** la tasa de gol se desploma: 99→64 %, 90→57 %, 85→36 %, 75→0 %.",
   "tone": "#fb7185"
  },
  {
   "group": "stats",
   "label": "Longitud de pierna",
   "min": 0,
   "max": 14,
   "marks": [
    0,
    14
   ],
   "key": "14 vs 0",
   "note": "Con 14: **+2.3 cm** de alcance, **+2.7 cm** en barrida y **+13 de 61** balones ganados (+21 %).",
   "tone": "#94a3b8"
  },
  {
   "group": "stats",
   "label": "Target Man",
   "min": 40,
   "max": 120,
   "marks": [
    85
   ],
   "key": "PC ≥ 85",
   "note": "Activa el **pick-and-roll**. Requiere altura **≥185 cm**, lateral ≤4.5 m y longitudinal ≥1.5 m.",
   "tone": "#f59e0b"
  },
  {
   "group": "gk",
   "label": "Conciencia GK",
   "min": 40,
   "max": 120,
   "marks": [
    60,
    90,
    99
   ],
   "key": "60 · 90 · 99",
   "note": "**99** = error de posicionamiento 1v1 a 0; 60/90 = puntos de inflexión del movimiento.",
   "tone": "#2dd4bf"
  },
  {
   "group": "gk",
   "label": "Atrapar GK",
   "min": 40,
   "max": 120,
   "marks": [
    52,
    59,
    67,
    81,
    90,
    96,
    99
   ],
   "key": "59 · 90 · 99",
   "note": "52/67/81/96 reducen el retardo de animación; **99** quita el límite por velocidad del tiro.",
   "tone": "#38bdf8"
  },
  {
   "group": "gk",
   "label": "Desviar GK",
   "min": 40,
   "max": 120,
   "marks": [
    40,
    80,
    90,
    120
   ],
   "key": "~90",
   "note": "**~90** ajusta la animación de puñetazo; 40/80/120 = velocidad 0.9x / 1.0x / 1.1x.",
   "tone": "#a78bfa"
  },
  {
   "group": "gk",
   "label": "Reflejos GK",
   "min": 40,
   "max": 120,
   "marks": [
    47,
    69,
    90,
    91
   ],
   "key": "90",
   "note": "40–89: +1 frame en atajadas parciales; **90** lo elimina; 47/69/91 amplían la ventana consecutiva.",
   "tone": "#22d3ee"
  },
  {
   "group": "gk",
   "label": "Alcance GK",
   "min": 40,
   "max": 120,
   "marks": [
    50,
    90,
    91
   ],
   "key": "50 · 91",
   "note": "40–49: +2 frames; 50–90: +1 frame; **91+**: 0 frames al salvar raso. 90–91 amplía el hitbox.",
   "tone": "#2dd4bf"
  },
  {
   "group": "gk",
   "label": "Salto",
   "min": 40,
   "max": 120,
   "marks": [
    85
   ],
   "key": "85",
   "note": "Desbloquea la animación especial de **salvada aérea en dos etapas**.",
   "tone": "#34d399"
  }
 ]
};
