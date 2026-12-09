# -*- coding: utf-8 -*-
"""Genera umbrales_efootball_2027.xlsx a partir de los datos de r/Amadeusz."""
import math
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

OUT = r"C:\Users\David\efootball\umbrales_efootball_2027.xlsx"

# ---------- Datos ----------
stats = [
    ("Velocidad", "Speed",
     "90 clave; 90-96 misma tasa; 96-99 = 1/3; >99 vuelve a subir",
     "Pasar de 96 a 99 no mejora. Sprint real (km/h): 90=31.85 · 95=32.31 · 96-99=32.40 · 100=32.49 · 105=32.97",
     "1vz0sj3 / 1w0un07"),
    ("Aceleración", "Acceleration",
     "90 y 60 (v27); el viejo 88 ya no existe",
     "Por encima de 90 rinde 2/3 de lo que rinde por debajo de 90",
     "1x84u4f"),
    ("Resistencia", "Stamina",
     "Debuff desde <=70% (antes 50%)",
     "Vel/Acel x0.900 -> x1; resto x0.800 -> x1; las 4 stats defensivas NO se afectan",
     "1x95s54"),
    ("Agresión", "Aggression",
     "Radio 2.00 m (40-60); +0.0857 m/punto (60-95); tope 5.00 m (95)",
     "2a curva: G(A)=|0.2+(99-A)/59| m; mínimo ~110.8; a 120 vuelve a 0.156 m",
     "1y9b6v8"),
    ("Conciencia defensiva", "Defensive Awareness",
     "Compuesta con Aceleración: 60/90; mezcla 75; espera de bloqueo 65; +0.05/punto (40-120)",
     "<90 = debuff de aceleración (antes <70); Man Marking +5 (tope 99); Blocker +5 (sin tope 99: 3.95 -> 4.20)",
     "1xlgv7e / 1t94ori"),
    ("Conciencia ofensiva", "Offensive Awareness",
     "Compuesta 60/90; contraataque 86/93; transición <=85 sin efecto, 85-120 lineal",
     "<90 = debuff en el arranque de carrera",
     "1xlfclg"),
    ("Contacto físico", "Physical Contact",
     "Sin umbral; lineal 40-120",
     "80=1.0x; 99=1.095x (~8.7% más rápido)",
     "1xctlfu"),
    ("Potencia de tiro", "Kicking Power",
     "90 práctico (Blitz Curler)",
     ">90 mejora suave; <90 la tasa de gol se desploma (99->64%, 90->57%, 85->36%, 75->0%)",
     "1vizr7g"),
    ("Longitud de pierna", "Leg Length",
     "14 vs 0",
     "+2.3 cm alcance; +2.7 cm barrida; +13/61 balones (+21%)",
     "1xsomt5"),
    ("Target Man (estilo)", "Target Man",
     "PC >=85 facial; altura >=185 cm; lateral <=4.5 m; longitudinal >=1.5 m",
     "Activa una jugada especial de pick-and-roll",
     "1xmxbou"),
]

gk = [
    ("Conciencia GK", "GK Awareness", "99 · 60/90",
     "99 = error 1v1 a 0; 60/90 = movimiento más rápido"),
    ("Atrapar GK", "GK Catching", "59/90 · 52/67/81/96 · 99",
     "Balones altos; 52/67/81/96 reducen retardo; 99 quita límite por velocidad del tiro"),
    ("Desviar GK", "GK Parrying", "~90 · 40-120",
     "~90 ajusta puñetazo; 40/80/120 = 0.9x/1.0x/1.1x"),
    ("Reflejos GK", "GK Reflexes", "90 · 47/69/91",
     "40-89 = +1 frame; 90 lo elimina; 47/69/91 amplían ventana"),
    ("Alcance GK", "GK Reach", "50/91 · 90-91",
     "40-49 +2 frames; 50-90 +1; 91+ 0; 90-91 amplía hitbox"),
    ("Salto", "Jumping", "85",
     "Salvada aérea en dos etapas"),
]

skills = [
    # (categoría, ES, EN, umbral, efecto)
    ("Stats de partido y buffs", "Supersub", "Super-sub",
     "Entra al descanso, 2a parte o prórroga", "+1 a las 25 stats de partido (incl. las 5 de GK)"),
    ("Stats de partido y buffs", "Fortaleza", "Fortress",
     "2a parte/prórroga y vas ganando", "+6 DA, Tackling, Agresión y Compromiso defensivo"),
    ("Stats de partido y buffs", "Regate con impulso", "Momentum Dribbling",
     "En posesión y >=18 m pasada la media", "+6 Regate, Posesión ajustada, Velocidad y Aceleración"),
    ("Stats de partido y buffs", "Pase que cambia el juego", "Game-changing Pass",
     "2a parte/prórroga, empatando o perdiendo", "+6 Pase raso y Pase bombeado"),
    ("Stats de partido y buffs", "Fortaleza aérea", "Aerial Fort",
     "Cerca de tu área, balón por encima de tu altura + animación de cabeza", "+4 Contacto físico y Salto"),
    ("Stats de partido y buffs", "Defensa dirigida por el portero", "GK Directing Defense",
     "GK en campo + CB/LB/RB >=18 m atrás de la media", "+2 DA y Agresión a ese defensor"),
    ("Stats de partido y buffs", "Fuerza de voluntad", "Willpower",
     "Cada tiro registrado (los cabezazos cuentan)", "+1 Finishing y Kicking Power por tiro, máx +8 cada uno"),
    ("Stats de partido y buffs", "Rugido de espíritu del portero", "GK Spirit Roar",
     "GK en campo, ganando en 2a parte/prórroga, beneficia a CB/LB/RB", "+2 Contacto físico, Salto y Aceleración"),
    ("Stats de partido y buffs", "Pies magnéticos", "Magnetic Feet",
     "Rivales estrictamente <5 m", "+2 Regate, Posesión ajustada, Contacto físico y Balance por rival; máx 4 (+8)"),
    ("Stats de partido y buffs", "Activador de ataque", "Attack Trigger",
     "En posesión", "+3 Conciencia ofensiva a todos los demás compañeros"),
    ("Stats de partido y buffs", "Caza en la sombra", "Shadow Hunt",
     "CB/LB/RB/DMF volviendo, balón suelto a la espalda", "+3 Velocidad y Aceleración"),
    ("Stats de partido y buffs", "Oleada ofensiva", "Attacking Surge",
     "Cruzaste la media y un compañero tiene el balón", "+3 Velocidad y Aceleración"),
    ("Stats de partido y buffs", "Pase decisivo", "Decisive Pass",
     "Compañero objetivo >=18 m pasada la media", "+6 Pase raso y Curl al pasador"),

    ("Pase y balón parado", "Pase al hueco", "Through Passing",
     "Pase al hueco", "+5 al pase correspondiente (raso = Low Pass; bombeado = Lofted Pass)"),
    ("Pase y balón parado", "Pase visionario", "Visionary Pass",
     "Pase corto/al hueco/largo con el pie", "+6 a la stat del receptor en su primer toque"),
    ("Pase y balón parado", "Pase fenomenal", "Phenomenal Pass",
     "Postura/dirección no convencional", "+6 Pase raso/bombeado + reducción de error"),
    ("Pase y balón parado", "Pase de primer toque", "One-touch Pass",
     "Pase de primer toque", "+2.5 al margen de pase; penalización por velocidad del balón reducida"),
    ("Pase y balón parado", "Pase medido", "Weighted Pass",
     "Pase bombeado/al hueco con receptor y distancia válidos", "Backspin y mejor elección de pases altos de la IA"),
    ("Pase y balón parado", "Centro preciso", "Pinpoint Crossing",
     "Centro desde banda con plan estándar", "+5 Pase bombeado y +5 Curl (tope 120)"),
    ("Pase y balón parado", "Efecto con el exterior", "Outside Curler",
     "Pase/tiro con exterior del pie", "Animación de exterior; si es tiro colocado, suma Long-Range Curler"),
    ("Pase y balón parado", "Pase bombeado bajo", "Low Lofted Pass",
     "Distancia de entrada: <=30 -> 0; 40 -> -0.4; >=50 -> -0.8", "Baja la trayectoria del pase largo"),
    ("Pase y balón parado", "Pase sin mirar", "No Look Pass",
     "Pase corto corriendo con distancia <13 y espacio libre", "Animación sin mirar; SIN bonus confirmado de Low Pass"),
    ("Pase y balón parado", "Saque largo", "Long Throw",
     "Saque de banda con >60% de potencia", "Distancia planificada 25 -> 32 a máxima potencia"),
    ("Pase y balón parado", "Saque bajo del portero", "GK Low Punt",
     "GK con balón en mano, plan de distribución baja", "Desbloquea saque bajo y raso"),
    ("Pase y balón parado", "Saque largo del portero", "GK Long Throw",
     "GK inicia ataque con la mano", "Umbrales de planificación 45 -> 50 y 30 -> 40"),
    ("Pase y balón parado", "Saque alto del portero", "GK High Punt",
     "GK prepara saque alto de larga distancia", "Distancia objetivo 50 -> 60"),

    ("Tiro y cabeza", "Remate de cabeza", "Heading",
     "Cabeceo a puerta válido", "+5 Heading; +10 de prioridad en córners cortos"),
    ("Tiro y cabeza", "Rosca desde lejos", "Long-Range Curler",
     "Tiro colocado (finesse) con animación soportada", "+5 Finishing"),
    ("Tiro y cabeza", "Tiro desde lejos", "Long-Range Shooting",
     "Tiro entre las líneas anchas del área", "+5 Finishing"),
    ("Tiro y cabeza", "Tiro de nudillo", "Knuckle Shot",
     "Se selecciona animación de knuckle", "+5 Finishing + física de knuckleball"),
    ("Tiro y cabeza", "Tiro con caída", "Dipping Shot",
     "Animación de tiro con caída", "+5 Finishing + trayectoria descendente"),
    ("Tiro y cabeza", "Tiro ascendente", "Rising Shot",
     "Animación de tiro ascendente", "+5 Finishing + trayectoria ascendente"),
    ("Tiro y cabeza", "Control de tiro picado", "Chip Shot Control",
     "Tiro picado o Panenka", "+5 Finishing; error de Panenka 0.4 -> 0.2"),
    ("Tiro y cabeza", "Definición acrobática", "Acrobatic Finishing",
     "Una de las 2 animaciones acrobáticas", "+5 Finishing; reduce penalización en posturas raras"),
    ("Tiro y cabeza", "Golpeo con tacón", "Heel Trick",
     "Golpeo con tacón (tiro o pase)", "+5 Finishing / Low Pass / Lofted Pass según el caso"),
    ("Tiro y cabeza", "Tiro de primer toque", "First-time Shot",
     "Tiro de primer toque a un balón que llega", "Velocidad del balón x0.9 en el cálculo de penalización"),
    ("Tiro y cabeza", "Definición fenomenal", "Phenomenal Finishing",
     "Postura/dirección no convencional", "+7 Finishing efectivo + menos penalización de postura"),
    ("Tiro y cabeza", "Centro con filo", "Edged Crossing",
     "Balón <30 km/h; distancia 12-32 m", "Animación de centro con caída pronunciada"),
    ("Tiro y cabeza", "Rosca relámpago (Blitz Curler)", "Blitz Curler",
     ">=50% potencia; <=35 m; desvío lateral >=1 m", "Animación de rosca; recalcula spin, potencia y ángulo"),
    ("Tiro y cabeza", "Cabezazo bala", "Bullet Header",
     "Cabeceo a puerta girado o disputado", "Tope inicial de velocidad +4 km/h; dureza del duelo a la mitad"),
    ("Tiro y cabeza", "Grito bajo", "Low Screamer",
     "Stunning Shot con potencia <50%", "Velocidad como si fuera 60% de potencia (~+83 Kicking Power)"),
    ("Tiro y cabeza", "Golpe rápido", "Snap Strike",
     "Stunning Shot en animación de armado", "Con 80 Finishing: 9 -> 6 ticks; sin skill, 120 Finishing = 8 ticks"),
    ("Tiro y cabeza", "Especialista en penales", "Penalty Specialist",
     "Penalti", "Error base 0.5 -> 0.4"),

    ("Defensa y penales", "Marcaje al hombre", "Man Marking",
     "Defensor IA actualizando su marca", "+5 DA (tope 99)"),
    ("Defensa y penales", "Repliegue", "Track Back",
     "IA eligiendo quién persigue", "Amplía el radio de persecución y +5 DA (tope 99)"),
    ("Defensa y penales", "Intercepción", "Interception",
     "Defensor sin balón evaluando línea de pase", "+5 Compromiso defensivo"),
    ("Defensa y penales", "Bloqueador", "Blocker",
     "Evaluación de bloqueo", "+5 DA; con base 80 el parámetro de bloqueo pasa de 2 -> 2.25"),
    ("Defensa y penales", "Superioridad aérea", "Aerial Superiority",
     "Duelo aéreo", "Resta el PC rival al tuyo y da +5 de ventaja; +10 prioridad en córners"),
    ("Defensa y penales", "Entrada deslizante", "Sliding Tackle",
     "Entrada deslizante", "+5 Tackling; satura en 120 efectivo"),
    ("Defensa y penales", "Entrada de largo alcance", "Long Reach Tackle",
     "Solo ángulos diagonales/laterales", "Activación 106.1 -> 205.6 cm; postura 90.2 -> 143.8 cm; contacto 125.4 -> 148.4 cm; +30.9 cm; +5.625° pivote"),
    ("Defensa y penales", "Entrada de potencia", "Power Tackle",
     "Entrada de pie con contacto", "Facilita empujar con el hombro y desequilibrar al rival"),
    ("Defensa y penales", "Despeje acrobático", "Acrobatic Clearance",
     "Despeje con dirección/balón adecuados", "2 variantes por escenario; con Heel Trick permite despeje de tacón"),
    ("Defensa y penales", "Atajador de penales", "GK Penalty Saver",
     "Atajada en penalti", "+5 a la stat GK correspondiente (clamp 40-120)"),

    ("Regate y movimiento", "Amago de tijera", "Scissors Feint",
     "Amago de cuerpo", "Cambia el amago por un stepover de exterior"),
    ("Regate y movimiento", "Elastico (Flip Flap)", "Flip Flap",
     "Cambio rápido de dirección", "Habilita Elastico / Reverse Elastico"),
    ("Regate y movimiento", "Ruleta marsellesa", "Marseille Turn",
     "Giro en el balón o primer toque direccional", "Distintas animaciones de ruleta"),
    ("Regate y movimiento", "Sombrero", "Sombrero",
     "Ocasión de picar el balón sobre un rival", "Habilita sombrero; con Flip Flap + Marseille Turn, sombrero de tacón"),
    ("Regate y movimiento", "Corte y giro", "Cut Behind & Turn",
     "Giro de arrastre en dirección concreta", "Convierte en giro en L; con Rabona + Gamesmanship, control de gala"),
    ("Regate y movimiento", "Giro de tacón", "Chop Turn",
     "Arrastre + giro", "Sustituye el giro estándar por variante de tacón"),
    ("Regate y movimiento", "Rabona", "Rabona",
     "Balón/dirección aptos para golpe cruzado", "Habilita animaciones de rabona"),
    ("Regate y movimiento", "Picardía", "Gamesmanship",
     "Contacto físico regateando", "Tolerancia de detección 0.07 -> 0.11; +30 de prioridad en planes de regate IA"),
    ("Regate y movimiento", "Capitanía", "Captaincy",
     "Capitán con la cinta", "Retrasa el cambio de marcha por fatiga de 60% -> 70% (hasta 85% con Fighting Spirit)"),
    ("Regate y movimiento", "Espíritu de lucha", "Fighting Spirit",
     "Presión, fatiga o balones bajos", "Penalización por presión x0.8; fatiga 60% -> 75% (hasta 85% con Captaincy)"),
    ("Regate y movimiento", "Control con la suela", "Sole Control",
     "Variante de Double Touch / control designado", "Permite arrastrar el balón con la suela"),
    ("Regate y movimiento", "Doble toque", "Double Touch",
     "Doble toque para superar a un rival", "Variantes estándar, rápida o con suela"),
    ("Regate y movimiento", "Acelerón", "Acceleration Burst",
     "Ángulo >15.5° y <=120°; velocidad interna <20", "Toques rápidos; +0.1 Posesión ajustada y x1.025 multiplicador de movimiento"),
    ("Regate y movimiento", "Toque de talón", "Tap Trick",
     "Arrastre con opción de corte", "Cambia el arrastre por toque de talón"),
    ("Regate y movimiento", "Corte brusco", "Sharp Cut",
     "Double Touch en dirección concreta", "Prioriza animación de giro brusco"),
    ("Regate y movimiento", "Conducción bestial", "Beast Drive",
     "Balón >=8 km/h; rival 45°-90° y <=1.1 m; balón 0.8-1 m delante", "Aparta al rival; ignora la comparación de Contacto físico"),
]

playstyles = [
    ("Defensor todoterreno", "All-Action Defender", "Volver marcando con un mediocampista", "Marcha 2 -> 5"),
    ("Rol de cobertura", "Covering Role", "Tareas de cobertura", "Marcha 3 -> 4"),
    ("Presión atrás", "Press Back", "Delantero que baja a marcar", "Marcha 3 -> 4"),
    ("Presión en primera línea", "Front-Line Pressure", "Delantero detrás del que lleva el balón", "Marcha 4 -> 5"),
    ("Cazagoles de primera línea", "Front-Line Poacher", "Distancia/dirección de posicionamiento defensivo", "Marcha 3 -> 4"),
    ("Interruptor de pases", "Pass Disruptor", "Reduce el umbral de distancia para mejoras de posicionamiento", "Marcha 3 -> 4"),
    ("Salida de ataque", "Attack Outlet", "Defensor a <35 m de la línea defensiva", "Marcha 4 -> ¿1?"),
    ("Maestro de línea alta", "High-Line Master", "Defensor en tu propio medio, más profundo que sus compañeros", "Marcha 3 -> 2"),
    ("Defensor profundo", "Deep Defender", "Mantener línea más profunda sin penalización", "Marcha 3 -> 5"),
]

formulas = [
    ("Agresión (2a curva)", "G(A) = |0.2 + (99 - A) / 59| metros",
     "A=40->1.200 m; 60->0.861; 80->0.522; 95->0.268; 99->0.200; 105->0.098; 110->0.0136; ~110.8->0; 120->0.1559"),
    ("Long Reach Tackle", "Filtro de activación 205.6 cm (con) vs 106.1 cm (sin)",
     "Ajuste de postura 143.8 vs 90.2 cm; toque real más lejano 148.4 vs 125.4 cm; bono +30.9 cm"),
    ("Bloqueo GK", "1 + (Alcance GK - 40) / 400",
     "Antes era /200. Equivalencias: 99 ~ antiguo 72; 95 -> 70; 90 -> 67"),
    ("Rango de bloqueo GK", "~ 1.9094 + 0.01109 x (Altura - 190)",
     "Animación de brazos abiertos (sprawling)"),
    ("Stamina oculta", "Capacidad 1920 (100%) -> 384 (20%/0%)",
     "Recuperación total ~7 s; <30% normal + <16% oculta = animación de agotado"),
]

sources = [
    ("Guía completa de habilidades", "https://www.reddit.com/r/Amadeusz/comments/1xwcxy0/complete_player_skills_guide_breakdown/"),
    ("Velocidad", "https://www.reddit.com/r/Amadeusz/comments/1vz0sj3/they_changed_the_speed_thresholdits_the_most/"),
    ("Tabla de Velocidad", "https://www.reddit.com/r/Amadeusz/comments/1w0un07/the_speed_stat_benefit_table_complete_edition/"),
    ("Aceleración", "https://www.reddit.com/r/Amadeusz/comments/1x84u4f/unlocking_the_acceleration_threshold/"),
    ("Stamina", "https://www.reddit.com/r/Amadeusz/comments/1x95s54/stamina_changes_these_cards_are_now_highly_sought/"),
    ("Stamina oculta", "https://www.reddit.com/r/Amadeusz/comments/1xsrdih/major_discovery_hidden_stamina_bar/"),
    ("Agresión", "https://www.reddit.com/r/Amadeusz/comments/1y9b6v8/what_is_the_threshold_for_aggression/"),
    ("Conciencia defensiva", "https://www.reddit.com/r/Amadeusz/comments/1xlgv7e/an_analysis_of_the_defensive_awareness_mechanic/"),
    ("Conciencia ofensiva", "https://www.reddit.com/r/Amadeusz/comments/1xlfclg/detailed_analysis_of_the_offensive_awareness/"),
    ("Umbral DA 90", "https://www.reddit.com/r/Amadeusz/comments/1t94ori/ive_just_found_an_important_threshold/"),
    ("Contacto físico", "https://www.reddit.com/r/Amadeusz/comments/1xctlfu/an_analysis_of_the_physical_contact_mechanic/"),
    ("Kicking Power / Blitz Curler", "https://www.reddit.com/r/Amadeusz/comments/1vizr7g/kicking_power_threshold_test/"),
    ("GK (5 stats)", "https://www.reddit.com/r/Amadeusz/comments/1xkkei2/analysis_thresholds_for_the_5_gk_stats/"),
    ("GK nerf alcance", "https://www.reddit.com/r/Amadeusz/comments/1ycjhop/gk_reach_has_been_nerfed_dropped_from_99_to_72/"),
    ("Long Reach Tackle", "https://www.reddit.com/r/Amadeusz/comments/1y8vw97/a_deep_dive_into_long_reach_tackle_why_is_it/"),
    ("Longitud de pierna", "https://www.reddit.com/r/Amadeusz/comments/1xsomt5/leg_length_14_is_actually_useless/"),
    ("Target Man PC>=85", "https://www.reddit.com/r/Amadeusz/comments/1xmxbou/physical_contact_85_triggers_special_runs/"),
    ("No Look Pass", "https://www.reddit.com/r/Amadeusz/comments/1xrutv3/nolook_pass_is_actually_useful_hidden_buff/"),
    ("Estilos 2027", "https://www.reddit.com/r/Amadeusz/comments/1xr3cm8/i_cant_believe_they_gave_the_new_playstyles/"),
]

# ---------- Estilos ----------
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(color="FFFFFF", bold=True, size=11)
TITLE_FONT = Font(bold=True, size=18, color="1F3864")
SUB_FONT = Font(italic=True, size=10, color="404040")
ALT_FILL = PatternFill("solid", fgColor="F2F5FA")
THIN = Side(style="thin", color="D9D9D9")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


def style_header(ws, ncols, row=1):
    for c in range(1, ncols + 1):
        cell = ws.cell(row=row, column=c)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
        cell.alignment = CENTER
        cell.border = BORDER
    ws.row_dimensions[row].height = 30


def write_table(ws, headers, rows, widths, start_row=1):
    for c, h in enumerate(headers, 1):
        ws.cell(row=start_row, column=c, value=h)
    style_header(ws, len(headers), start_row)
    for i, row in enumerate(rows, start_row + 1):
        for c, val in enumerate(row, 1):
            cell = ws.cell(row=i, column=c, value=val)
            cell.alignment = WRAP
            cell.border = BORDER
            if (i - start_row) % 2 == 0:
                cell.fill = ALT_FILL
        # altura estimada
        lines = 1
        for c, val in enumerate(row, 1):
            if val is None:
                continue
            txt = str(val)
            w = widths[c - 1]
            est = sum(max(1, math.ceil(len(part) / max(8, w * 1.05))) for part in txt.split("\n"))
            lines = max(lines, est)
        ws.row_dimensions[i].height = max(16, min(150, 15 * lines))
    for c, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.auto_filter.ref = f"A{start_row}:{get_column_letter(len(headers))}{start_row + len(rows)}"
    ws.freeze_panes = f"A{start_row + 1}"


wb = Workbook()

# Portada
ws = wb.active
ws.title = "Portada"
ws.sheet_view.showGridLines = False
ws["A1"] = "eFootball 2027 — Umbrales y valores de referencia"
ws["A1"].font = TITLE_FONT
ws["A2"] = "Habilidades, stats y estilos de juego · recopilado de r/Amadeusz (nov–dic 2026)"
ws["A2"].font = SUB_FONT
ws["A4"] = "⚠️ Valores de datamining y pruebas de motor, no documentación oficial de Konami. Pueden variar con cada parche."
ws["A4"].font = Font(italic=True, color="C00000")
ws["A6"] = "Contenido"
ws["A6"].font = Font(bold=True, size=12)
info = [
    ("Stats", f"{len(stats)} filas"),
    ("Portero (GK)", f"{len(gk)} filas"),
    ("Habilidades", f"{len(skills)} habilidades"),
    ("Estilos 2027", f"{len(playstyles)} estilos"),
    ("Fórmulas", f"{len(formulas)} fórmulas"),
    ("Fuentes", f"{len(sources)} enlaces"),
]
r = 7
for name, desc in info:
    ws.cell(row=r, column=1, value=name).font = Font(bold=True)
    ws.cell(row=r, column=2, value=desc)
    r += 1
ws["A15"] = "Nota de traducción: los nombres en español son orientativos (los del juego pueden variar); en la hoja 'Habilidades' se conserva el nombre original en inglés."
ws["A15"].font = SUB_FONT
ws["A16"] = "Los buffs de stat estándar se capean en 99; los efectos locales (Man Marking, Blocker, Through Passing, etc.) pueden calcular por encima de 99."
ws["A16"].font = SUB_FONT
ws.column_dimensions["A"].width = 34
ws.column_dimensions["B"].width = 90

# Stats
ws = wb.create_sheet("Stats")
write_table(ws,
    ["Stat (ES)", "Stat (EN)", "Umbral / valores", "Qué cambia", "Fuente (post)"],
    stats, [22, 24, 45, 70, 20])

# GK
ws = wb.create_sheet("Portero GK")
write_table(ws,
    ["Stat GK (ES)", "Stat GK (EN)", "Puntos de quiebre", "Efecto"],
    gk, [22, 24, 30, 70])
r = len(gk) + 3
ws.cell(row=r, column=1, value="Cambio de parche — Bloqueo GK").font = Font(bold=True, color="C00000")
ws.cell(row=r + 1, column=1, value="Antes")
ws.cell(row=r + 1, column=2, value="1 + (Alcance GK - 40) / 200")
ws.cell(row=r + 2, column=1, value="Ahora")
ws.cell(row=r + 2, column=2, value="1 + (Alcance GK - 40) / 400")
ws.cell(row=r + 3, column=1, value="Equivalencias")
ws.cell(row=r + 3, column=2, value="99 ~ antiguo 72; 95 -> 70; 90 -> 67")
for rr in range(r, r + 4):
    for cc in (1, 2):
        ws.cell(row=rr, column=cc).alignment = WRAP

# Habilidades
ws = wb.create_sheet("Habilidades")
write_table(ws,
    ["Categoría", "Habilidad (ES)", "Habilidad (EN)", "Umbral / condición", "Efecto"],
    skills, [24, 30, 26, 48, 75])

# Estilos
ws = wb.create_sheet("Estilos 2027")
write_table(ws,
    ["Estilo (ES)", "Estilo (EN)", "Condición", "Cambio de marcha"],
    playstyles, [28, 30, 55, 22])

# Fórmulas
ws = wb.create_sheet("Fórmulas")
write_table(ws,
    ["Concepto", "Fórmula / rango", "Valores"],
    formulas, [26, 60, 80])

# Fuentes
ws = wb.create_sheet("Fuentes")
write_table(ws,
    ["Tema", "Enlace"],
    sources, [32, 110])

wb.save(OUT)
print("OK:", OUT)
print("Hojas:", wb.sheetnames)
print("Habilidades:", len(skills), "| Stats:", len(stats), "| GK:", len(gk), "| Estilos:", len(playstyles))
