# Canal de economía (en español)

Vídeos LARGOS (10-15 min, horizontal 1920×1080, en español) con historias REALES de dinero y economía: escenarios
3D (Three.js, acabado "3D ilustrado" con contorno de tinta) con personajes 2D dentro, cámara que nunca para y efectos
de sonido en cada cambio. El motor viene del canal del océano (repositorio `oceano-animado-`). Historias y
personajes propios: no copiar otros canales.
Habla con el usuario en español llano, frases cortas y pasos numerados. Puede trabajar solo mientras está fuera.

**Lee `docs/catalogo.md` SOLO cuando haga falta:** catálogo de escenarios, modelos 3D y reparto heredados del
océano (para reutilizar) y estructura del código. Piezas para decorados: `src/motor/atrezo.ts`.

## Estado (25 nov 2026) — rama `claude/nice-babbage-y76v31`
- HECHO: motor horizontal 1920×1080. PROTAGONISTA 2D animado por partes en `src/personaje/Muneco.tsx` (cabeza
  grande con sombreado a lápiz, pelo despeinado copiado de la hoja del usuario, camiseta negra, palos negros, manos
  blancas; lo mueve el esqueleto de `src/bent/animaciones.ts`). Del kit de los romanos (océano, rama
  determined-franklin, `dibujos/`): `src/personaje/gestos.ts` (boca con el volumen real de la voz, gestos atados a
  palabras con impulso, cabeza que asiente); `canal voz` guarda `boca` en tiempos.json. Demo: composición
  `muneco-demo`. Pruebas de estilo descartadas en `src/pruebas/` (boceto, isométrico, recortes): solo referencia.
- ESTILO ELEGIDO: como el canal Zenn (@Zenn0009, 201k subs, vídeos de 8-10 min): muñeco simple y expresivo, fondos
  PLANOS A COLOR con contorno negro limpio y colores apagados, un objeto clave por escena, miniaturas con 1-2 palabras
  amarillas con borde negro. Identidad propia: pelo despeinado y camiseta negra (no copiar a Zenn).
  Pendiente ver un vídeo de Zenn por dentro (movimiento, duración de planos, textos): el usuario manda capturas.
- 25 nov (sesión 2): el usuario cambió a ESTILO A LÁPIZ para el muñeco y su mundo. `src/personaje/lapiz.tsx`
  (DefsLapiz: trazo tembloroso `lp-trazo` para TODA la escena, PapelLapiz: grano de papel, Rayado: sombras de
  grafito); `<Muneco lapiz />`. Pelo: casquete pegado a la cabeza + trazos gruesos de punta redonda barridos a la derecha, copiado de `public/protagonista/` (los dibujos del usuario: MIRARLOS SIEMPRE como referencia). Brazos y piernas más gruesos. Demos: `muneco-lapiz` y `muneco-demo`
  (versión limpia). Esperando su visto bueno.
- 25 nov (sesión 2, después): el protagonista se hace con la librería de los romanos (`src/personaje/toon.ts`,
  copia MIT del kit). Prueba: composición `toon-demo` (`src/pruebas/ToonDemo.tsx`). PELO ELEGIDO por el usuario:
  `hat: "pelo:despeinado"` (negro). Piel blanca (humano, como sus dibujos). Descartados: lápiz, mechones de punta,
  pelo natural con raya, especie moneda (queda `coin` en toon.ts sin usar). Pendiente: ojos grandes como sus
  dibujos, manos blancas con dedos, camiseta de manga corta.
- KIT DE LA ESPECIE (25 nov): `src/personaje/especie.ts`. Todos comparten cuerpo y cara del protagonista
  (`prota: true` en toon.ts: ojos grandes con brillo, manos blancas, ropa SIN MANGAS con textura de tela: trama, motas, cuello, pliegues y dobladillo, y detalles opcionales: cinturón con hebilla, bolsillo y cuello de camisa; referencia del usuario: los personajes de @heymiloq, NO el del traje gris de Benthara) y cambian pelo
  (despeinado, corto, rizos, tupe, rapado), color de pelo, camiseta, pantalón, zapatos y piel. `REPARTO` con nombre
  (protagonista, vecina, banquero, amigo, jefa, tendero, estudiante, nino) y `persona(semilla)` para gente de
  relleno. Hoja: composición `reparto-especie`. La camiseta NEGRA es solo del protagonista.
- ARMARIO (regla del usuario, 25 nov): cada personaje tiene ropa PREDETERMINADA (su ficha) y en cada vídeo se le
  AÑADE lo que pida el guion o la escena con `con(ficha, { traje, corbata, gafas, delantal })` (no se toca la
  ficha). Los de rol típico ya traen sus piezas (banquero: traje gris, corbata y gafas). Detalles MÍNIMOS y
  variados (cinturón, bolsillo, cuello): no todos los llevan, para que cada uno parezca una persona distinta y no
  un uniforme. Si un guion pide una pieza que no existe (casco, gorra, bata…), se añade al armario.
- PERSONAJES APROBADOS por el usuario (25 nov 2026).
- ESCENARIOS: hoja de MUESTRA solo para hacerse una idea (`muestra-escenarios`, `src/pruebas/MuestraEscenarios.tsx`:
  banco, calle, despacho y 10 objetos de dinero). Regla del usuario: cada escenario se DISEÑA A MEDIDA de cada vídeo
  mientras trabajamos en él (no hay un catálogo fijo).
- PRUEBA DE EXPLICACIÓN (25 nov): `prueba-100-euros` (`src/pruebas/Prueba100Euros.tsx`, 20 s): billete que encoge
  con su valor, años que corren, gráfica que se dibuja, personaje que reacciona, cámara con golpe de zoom y temblor.
  `VALOR_HOY = 60` es APROXIMADO: comprobar con Eurostat/INE (la red de la nube bloquea esas webs). Regla del
  usuario: TODO debe moverse y ser atractivo aunque sea 2D (nada estático).
- ANÁLISIS VIRAL (25 nov): `docs/analisis-viral-zenn.md` («What Did Ancient Humans Do at Night?», 8,2 M vistas):
  estructura con tiempos, fórmula, miniatura y qué aplicar. Créditos vidIQ: quedan 120 (25 nov). También `docs/analisis-viral-dalio.md` («How The Economic Machine Works», 144,5 M): metáfora central, frase mantra, números encadenados, gráficos por capas, 3 reglas al final.
- COMPETIDOR DIRECTO: Los Ecomonos (475K, España, finanzas personales con monos animados). Análisis en
  `docs/analisis-viral-ecomonos.md`: promesa numerada, capítulos con anticipo, verdades con nombre propio, cifras
  pequeñas, una acción final, final abierto. Diferenciarnos con historias REALES y su lección para tu bolsillo.
- FÓRMULA DEL CANAL apuntada en «Guion» (25 nov). ENSAYO de guion (no es el primer vídeo): `Textos/ensayo - El efecto cobra.txt` (v4, promesa y recordatorio sutiles; promesa con el DATO y no con «quédate hasta el final», anticipo al final de cada historia y recordatorio hacia el min 5; regla aprendida: tramos con cifras de empresas aburren → contarlos con PERSONAS y un giro; prometer al inicio algo ÚTIL que se da al final) + `.fuentes.md`.
- PRIMER VÍDEO (25 nov, rama `claude/loving-volta-radjoc`): «El conserje que murió con 8 millones» (Ronald Read).
  Paquete de publicación (borrador) en `Textos/1 - … .publicar.md`. SIGUIENTE: ficha (`./canal guion nuevo 1`) → escenas → prueba → voz → montar → miniatura propia + paquete.
  Guion v1.1 APROBADO (26 nov, repaso de puntuación y palabras neutras: es el texto de la voz) en `Textos/1 - El conserje que murió con 8 millones.txt` + `.fuentes.md`; el usuario saca la voz.
  El ensayo «El efecto cobra» queda solo como ensayo.
- MOTOR 2D DE VÍDEOS LARGOS (26 nov, rama `claude/cool-wright-21sjvd`): `src/largo/` (Largo.tsx = composición
  «largo»; lugares.ts = escenarios a medida; objetos.ts = objetos animados: árbol que crece con frutos y tormenta,
  montón de títulos, caja del banco, gráfica del interés compuesto, móvil con la app del banco, cesta de huevos,
  calendario, cartel, facturas, billetes…; reparto.ts; tipos.ts). Escena = UN PLANO que empieza en una palabra;
  cámara de `cam` a `a` (nunca quieta), golpes de zoom, iris de tinta al cambiar de escenario, rótulos y cifras que
  crecen, sonidos solos. Cada `desde` se busca DESPUÉS del inicio de la escena anterior. Subtítulos solo en las
  pruebas sin voz. Armario nuevo: abrigo, imperdibles, arrugas, manchas de grasa, pelo blanco; objetos en la mano
  (fregona, teléfono, carta, maleta, papeles, billete, hacha). `canal montar` hace los largos POR TRAMOS de 90 s
  (se reanuda si se corta) + sonido aparte + `.srt`; `canal revisar` da hojas de 16 fotos. Ficha larga:
  `canal guion nuevo` / `canal guion N` (no toca el .txt). Miniaturas con el motor: `miniatura-1`, `miniatura-1b`.
  Red: el modelo de la voz baja de `us.aws.cdn.hf.co` (permitido en el entorno el 26 nov); usar `HF_HUB_DISABLE_XET=1`.
- VÍDEO 1 MONTADO (26 nov): `Vídeos listos/1 - El conserje que murió con 8 millones (2363).mp4` (8 min 15 s, 143
  planos, sin subtítulos) + `.srt`. Montaje en la nube: 15 min. SIGUIENTE: el usuario saca miniaturas en Nano Banana
  (16:9) con los prompts del `.publicar.md` → compararlas con las del motor (`Vídeos listos/1 - miniatura A/B.png`).
- MINIATURAS vídeo 1 (26 nov): las de Nano Banana (`Vídeos listos/1 - miniatura Nano Banana A/B.jpg`) GANAN a las
  del motor: cara MUY grande (1/3 de la miniatura), más detalle (abrigo roto, imperdibles grandes), brillo fuerte en
  el objeto. Lección para las del motor: encuadre más cerrado y cara grande. ESTILO DE MINIATURA DEL CANAL (A, B y C)
  guardado en `docs/publicacion.md`: usarlo en TODOS los vídeos.
- VÍDEO 1 PROGRAMADO por el usuario para el jueves 26 nov 2026 a las 18:30 (España), con miniaturas A, B y C de
  Nano Banana en «Probar y comparar». SIGUIENTE: ver sus datos (vidIQ, con créditos desde el 9 dic) y vídeo 2.
- SHORTS/TIKTOK vídeo 1 (26 nov): 6 clips «Parte 1-6» con `python3 programa/clips.py 1` (vídeo horizontal en un
  1080×1920 con gancho arriba y «PARTE N» abajo; lista en `Textos/1 - ….clips.json`; textos en el `.publicar.md`).
  Uno al día a las 18:30, con «Vídeo relacionado» = vídeo largo. Descripciones cortas y etiquetas de búsquedas reales
  (reglas en `docs/publicacion.md`). vidIQ: 120 créditos (se renuevan el 25 dic 2026).
- ANÁLISIS VÍDEO 1 (30 nov, rama `claude/relaxed-archimedes-ci4cnc`): 12 vistas en 4 días, duración media 0:39
  (8 %). 8 de 12 se van antes del segundo 8 (el arranque no enseñaba lo de la miniatura); quien pasa del 19 se
  queda hasta el 1:06. `docs/analisis-video-1.md` + `docs/mapa-tiempos-video-1.md`. Faltan capturas de Alcance,
  «Probar y comparar» y TikTok. SHORTS: 1.200-1.400 vistas cada uno (≈7.500 en total) contra 12 del largo: los Shorts
  dan el alcance pero casi nadie salta al largo → cada Short acaba en un cabo suelto que se resuelve en el largo, y el
  largo empieza con la misma imagen y cifra que Shorts y miniatura. El título publicado es «Limpiaba suelos y murió con 8 millones…».
- PÚBLICO REAL (YouTube Studio, 30 nov 2026; sobre todo de los Shorts): Colombia 39,3 %, México 9,1 %, Argentina
  4,2 %; hombres 63,3 %; 25-34 años 42,4 %. → REGLA DEL USUARIO (30 nov): tener en cuenta estos datos pero hablarle a
  TODO el público hispano (no centrarse en un país): cifras sin moneda, palabras neutras, ejemplos que valgan en
  cualquier país (fecha de corte, «¿a cuántas cuotas?») y, cuando algo cambia por país, nombrar varios (México,
  Colombia, Argentina, Chile, Perú, España). Protagonista de miniatura: hombre de 25-34. Hora: horario de América
  (ver `docs/publicacion.md`).
- VÍDEO 2 (30 nov): guion v2.5 «El secreto de los 50 días gratis» APROBADO (`Textos/2 - El secreto de los 50 días
  gratis.txt` + `.fuentes.md`, 7.896 caracteres, v2.6 con puntuación para la voz). Voz recibida (8 min 32 s) →
  escenas en `src/ideas/2.ts` (143 planos, inicios por NÚMERO de palabra) con escenarios nuevos (electro, calle con
  parada y cajero, centro con escalera mecánica, tribunal, partido) y objetos nuevos (lavadora, mes = calendario con
  marcas y días que se rellenan, autobus con `sale`, escalera que baja, app = teléfono con pantallas, datafono,
  tarjeta, barra, estrado). Ficha `.json`, `.publicar.md` (A/B/C, títulos, etiquetas) y `.clips.json` (6 partes que
  acaban en pregunta abierta). Montaje: `canal montar 2` + `python3 programa/clips.py 2`.
- VÍDEO 2 MONTADO (30 nov): `Vídeos listos/2 - El secreto de los 50 días gratis (6959).mp4` (8 min 33 s, 143 planos,
  sin subtítulos, sonidos con mesura) + `.srt` + `Vídeos listos/2 - clips/Parte 1-6.mp4`. SIGUIENTE: el usuario saca
  las miniaturas A/B/C en Nano Banana (HECHAS 1 dic: `Vídeos listos/2 - miniatura A/B/C.jpg`; la primera C, con mucho
  texto y promesas que el vídeo no cumple, se descartó) y publica (propuesto: jueves 3 dic, 18:00 Colombia); luego ver datos del vídeo 2 (retención de los primeros 30 s y si
  los Shorts llevan gente al largo).
- VÍDEO 2 PUBLICADO (3 dic): 4 vistas (dato del usuario; falta «Alcance»). PLAN DE MEJORA en `docs/plan-mejora.md`:
  diagnóstico por impresiones/CTR/retención, Shorts VERTICALES nativos (no el horizontal con franjas), títulos que
  la gente busca, serie fija, 1 largo/semana + 1 Short/día. SIGUIENTE: capturas del vídeo 2 → vídeo 3.
- ANÁLISIS VÍDEO 2 (5 dic, `docs/analisis-video-2.md`): 5 vistas, 117 impresiones, **CTR 1,7 %**, búsqueda 0,
  duración media 1:50 (21 %; vídeo 1: 0:39, 8 %) → abrir con la miniatura FUNCIONA; lo que falla es el CLIC: YouTube
  lo probó con ~110 personas, casi nadie entró y dejó de enseñarlo. REGLAS NUEVAS: CTR objetivo ≥ 4 % (miniatura con
  UNA idea que se entiende en 1 s y habla del problema del espectador) y TÍTULO = lo que se escribe en el buscador +
  curiosidad (comprobar con el autocompletado de YouTube antes del guion). Los Shorts del vídeo 2 NO se publicaron →
  publicar SIEMPRE los Shorts junto al largo. «Probar y comparar»: sin datos todavía.
  Shorts verticales nativos: `./canal vertical N` (prueba con la Parte 4 del vídeo 2, pendiente del visto bueno).
- VÍDEO 3 (4 dic, rama `claude/pensive-planck-beibu7`): «Cómo salir de deudas sin ganar más dinero» (título = búsqueda
  real, `docs/busquedas.md`). Guion v1.2 (7.778 car.) + `.fuentes.md` + `Textos/3 - deudas.py` (simulación). Escenas
  `src/ideas/3.ts` (148 planos; metáfora: bola de nieve; mantra «O la bola te aplasta… o la empujas tú»). Nuevo:
  lugares `ladera` y `universidad`, objetos `bola` (deudas o pagos), `deudas` (4 tarjetas con tachas y cuotas) y
  `lista` (notas del teléfono), profes `profe1/2`, claves `baja`/`mueve` (un objeto se ve desde el inicio y se mueve en
  su palabra). `canal revisar` saca los centros de escena con `programa/escenas.ts`. MONTADO: `Vídeos listos/3 - …
  (8800).mp4` (8 min 28 s) + `.srt` + `3 - ligero.mp4`; paquete `.publicar.md` y 6 Shorts VERTICALES
  (`./canal vertical 3`, `Vídeos listos/3 - verticales/`). SIGUIENTE: miniaturas A/B/C en Nano Banana → publicar el
  largo y la Parte 1 el mismo día → datos.
- EDICIÓN PROFESIONAL (4 dic, después del vídeo 3; `docs/edicion.md`, LEER ANTES DE HACER LAS ESCENAS): el usuario
  no quiere escenarios repetidos entre vídeos, gestos repetidos ni el iris con el mismo sonido. Hecho en el motor:
  15 GESTOS de brazos (`gesto`, hoja `gestos-demo`), TRANSICIONES variadas (corte, barrido, empuje, zoom, fundido;
  `trans` por escena), cámara automática variada, y controles en `canal revisar`/`montar` (escenarios repetidos y
  gestos repetidos). El vídeo 3 ya montado se queda como está.
- (hecho) SIGUIENTE (30 nov): nuevo chat → analizar estadísticas del vídeo 1 (capturas de YouTube Studio del usuario) →
  apuntar lecciones en `docs/analisis-video-1.md` → vídeo 2.
- PENDIENTE (en orden): 1) personaje y especie (APROBADOS); 2) escenarios (muestra hecha; se hacen por vídeo); 3) montaje por tramos para vídeos largos; 4) control de calidad con ffmpeg (congelados,
  negros, borrosos, sin sonido); 5) borrador automático de escenas desde el guion; 6) piloto (candidato: «El efecto
  Cobra»).
- vidIQ: gastar el mínimo de créditos (0 hasta el 9 dic 2026). Público: España y Latinoamérica.

## Lo que dicen los datos (vidIQ, 18 nov 2026)
- En español destacan los vídeos que tocan TU dinero y una verdad escondida: «Cómo los ricos usan la deuda» (17x,
  90.000 vistas), «La verdad oculta de los bancos» (36x), «Aprende la economía y jamás serás manipulado» (316.000
  vistas, 33 min). Las historias de economía bien contadas están poco explotadas en español.
- En inglés funcionan las historias largas de dinero (John Law, Lehman, «por qué EE. UU. es tan rico», 35-47 min).
- Fórmula del canal: historia real de dinero + qué significa para el bolsillo del espectador hoy.
- **BANCO DE TEMAS GUARDADOS (usar en este orden o según convenga): `docs/temas-primer-video.md`** (6 temas con
  historia, identificación, dato útil y fuentes). Tema 1 (el conserje Ronald Read) = PRIMER VÍDEO, en guion.
- Ideas: John Law y la burbuja del Mississippi, Lehman Brothers, los hermanos Hunt y la plata, LTCM (los Nobel que
  perdieron 4.600 millones), Michael Burry (se rieron de él y tenía razón), Alemania 1923, el corralito argentino,
  la crisis española de 2008, Pablo Escobar y su dinero, el Banco de Inglaterra contra Soros.

## Guion (vídeo largo)
- **VOZ DEL CANAL (usuario, 26 nov 2026): «Fernando Martínez» en ElevenLabs.** Ajustes del vídeo 1 (según el nombre
  del MP3): estabilidad 50, similitud 75, modelo v4. Usar siempre la misma voz para que el canal suene igual.
- **LÍMITE DE ELEVENLABS (usuario, 25 nov 2026): máximo 10.000 créditos al mes → vídeos de ~8 MINUTOS con unos
  7.500-8.000 CARACTERES (1 crédito ≈ 1 carácter con espacios; ≈ 1.250-1.350 palabras).** Contar los caracteres
  antes de enseñar el guion (`python3 -c "print(len(open(F).read()))"`). (Sustituye a la línea siguiente.)
- (antes) 1.500-2.200 palabras (10-15 min). Español neutro (que se entienda en España y Latinoamérica). Cifras en dólares y,
  si ayuda, en euros.
- **HABLAR DIRECTO AL ESPECTADOR PARA QUE SE SIENTA IDENTIFICADO** (lo que al usuario, como espectador, le engancha;
  25 nov 2026): frases en «tú» que describen lo que siente o vive, sin juzgarle. Ejemplos: «Intentas salir de deudas,
  pero sientes que no eres capaz», «Cobras, pagas el alquiler… y a día 15 ya no queda nada», «Ahorras, y siempre
  llega un imprevisto que te deja a cero». Usarlas en el GANCHO (las primeras palabras), al volver de cada giro y en
  el cierre, y quitar la culpa SOLO cuando el tema lo pida («no es que seas malo con el dinero: el sistema está hecho así»). La historia real
  del vídeo se conecta siempre con eso que siente el espectador.
- **LOS 3 PRIMEROS SEGUNDOS = LA MINIATURA (datos del vídeo 1, 30 nov 2026: 8 de 12 espectadores se fueron antes
  del segundo 8 porque el vídeo abría con un salón y una frase general, y el conserje de la miniatura no salía hasta
  el segundo 11).** La primera imagen y la primera frase enseñan lo que promete la miniatura (personaje, objeto,
  cifra). La identificación en «tú» va DESPUÉS, en UNA frase, hacia el segundo 5-10. Nada de planos genéricos al
  inicio. Cada salto atrás en el tiempo («vamos al principio») lleva una pregunta abierta. Regla de los 8 s: si en
  8 s no se ha visto la promesa de la miniatura, el gancho se rehace. Detalle en `docs/analisis-video-1.md`.
- **EL ESPECTADOR SE VE DENTRO DEL VÍDEO (usuario, 30 nov 2026):** narrar muy cercano, como si la historia le pasara
  a él: escenas en «tú» de su vida diaria (abres la app del banco en enero, llega el día 15 sin dinero, te salta el
  mensaje de «¿quieres aplazarlo?»), preguntas «¿te suena?», y personajes con sueldo normal «como el tuyo». Los
  personajes inventados se presentan como espejo del espectador («seguro que te reconoces en alguno de los dos»).
- **MONEDA PARA ESPAÑA Y LATINOAMÉRICA (usuario, 30 nov 2026):** en los guiones prácticos, la voz dice la cifra SIN
  moneda («mil», «treinta al mes») después de UNA frase que lo aclara («mil euros, mil dólares… da igual tu moneda:
  la cuenta es la misma»); lo universal se cuenta en días y porcentajes. Los rótulos en pantalla llevan las dos
  monedas («1.000 € / $1.000»). Lo que solo pasa en España se dice «en España» y se añade su equivalente en
  Latinoamérica (p. ej. reclamar ante la Condusef en México). Palabras neutras: teléfono (no móvil), «no te alcanza»
  (no «vas justo» ni «te pilla»), viaje (no billete). En historias reales, la moneda original de la historia.
- **Tono EFUSIVO** como el de los shorts: frases cortas, exclamaciones, preguntas al espectador y comparaciones con su
  vida (su sueldo, su alquiler, su banco, su hipoteca).
- **FÓRMULA DEL CANAL (aprobada por el usuario, 25 nov 2026; modelo: `Textos/ensayo - El efecto cobra.txt`;
  sale de los análisis de Zenn, Dalio y Los Ecomonos en `docs/`).** Sustituye a la estructura anterior:
  0. (desde el 30 nov) GANCHO = MINIATURA en los 3 primeros segundos (ver regla de arriba); luego:
  1. IDENTIFICACIÓN (5-15 s): frase en «tú» sobre lo que vive, quiere o le preocupa al espectador. Quitarle la
     culpa («no eres tú») SOLO si el tema lo pide (deudas, no llegar a fin de mes…). En temas de ahorro, inversión
     o trucos, la identificación es su deseo o su duda («quieres que tu dinero crezca, pero no sabes por dónde
     empezar»). El canal tratará temas variados: historias, ahorro, inversión, consejos.
  2. METÁFORA que une todo el vídeo (la cobra en tu cartera) y PROMESA en forma de lista si encaja («antes de ver
     la tuya, conoce otras tres»).
  3. PROMESA ÚTIL con un DATO concreto que se da al final («verás cómo 10 € al mes te ahorran más de 1.000»).
     Nada de «quédate hasta el final»: se promete con contenido, y el premio tiene que estar a la altura.
     SUTIL, NUNCA COMO CEBO (usuario, 25 nov): que suene a dato curioso dentro de la historia, no a anuncio.
     Mal: «quédate y te enseño un truco que te ahorra 1.000 €». Bien: «y lo más curioso: la cobra que llevas tú
     se vence con diez euros al mes».
  4. HISTORIAS REALES con escalada y un GIRO cada 1-2 min («y aún es peor», «esta historia nunca pasó»). Las partes
     de empresas o cifras se cuentan con PERSONAS («imagina que trabajas allí…»), no con listas de números.
  5. ANTICIPO al final de cada historia («la siguiente lleva traje y corbata») y RECORDATORIO de la promesa hacia
     el minuto 5, metido en la historia y sutil, sin anunciarlo. Mal: «no me olvido de tus mil euros, llegan
     pronto». Bien: «guarda esta idea de la cola cortada: tu tarjeta funciona exactamente igual».
  6. LA LECCIÓN en una frase sencilla, sin tecnicismos.
  7. TU BOLSILLO: la historia aplicada al espectador con un cálculo REAL y cifras pequeñas.
  8. ACCIÓN CONCRETA que pueda hacer hoy (esta noche, en el móvil) y entrega del premio prometido.
  9. CIERRE CIRCULAR: la última frase vuelve a la primera.
  Si el vídeo es UNA sola historia larga (John Law, Lehman…), no hay lista: se mantienen los pasos 1, 3, 4, 5, 7,
  8 y 9. Cifras en euros y, si ayuda, también en dólares (público de España y Latinoamérica).
- Datos REALES comprobados, con `dato` y `fuentes` en la ficha `Textos/N - Título.json` (bancos centrales, FMI,
  Banco Mundial, hemerotecas, libros de historia económica). Lo cómico es dramatización; las cifras, nunca.
- **REVISIÓN OBLIGATORIA DE CADA GUION (usuario, 25 nov 2026):** antes de enseñarlo, comprobar punto por punto
  que cumple la FÓRMULA DEL CANAL y apuntar el resultado al enseñarlo. Lista:
  0. ¿La PRIMERA imagen y la PRIMERA frase enseñan lo que promete la miniatura (en 3 s)?
  1. ¿Hay una frase en «tú» de identificación hacia el segundo 5-10? ¿Culpa quitada solo si el tema lo pide?
  2. ¿Hay UNA metáfora que une todo el vídeo y una frase mantra repetida 4-6 veces?
  3. ¿La promesa útil tiene un DATO concreto, suena sutil (no a cebo) y se entrega al final?
  4. ¿Historias reales con un giro cada 1-2 min («y aún es peor…»), contadas con PERSONAS y no con listas de cifras?
  5. ¿Anticipo al final de cada historia y recordatorio sutil de la promesa hacia el minuto 4-5?
  6. ¿Lección en una frase sencilla? 7. ¿Tu bolsillo con un cálculo REAL y cifras pequeñas?
  8. ¿Acción concreta para hoy (en el móvil, esta noche)? 9. ¿Cierre circular (la última frase vuelve a la primera)?
  10. ¿7.500-8.000 caracteres? ¿Cada cifra está en el `.fuentes.md` como comprobada, calculada o dramatización?
  Si falla algún punto, se corrige ANTES de enseñarlo.
- Enseñar el guion en un bloque para copiar. El usuario hace la voz en ElevenLabs con el texto EXACTO.

## Escenarios
- Reutilizar todo lo posible de `docs/catalogo.md` (despachos, salas del trono, bancos, tabernas, oficinas, muelles,
  guaridas, aulas…) y crear los que pida la historia con `src/motor/plantilla-escenario.tsx` y `atrezo.ts`.
- Nivel de calidad: el del CAMAROTE (muchos objetos con textura pintada, luz cálida contra fría, centro libre).
- Puntos de interés y obstáculos en METROS (`metros: true`); actores con `...enMetros("escenario", x, z)`.

## Proceso
- **REVISIÓN RÁPIDA DE LA HOJA (lista corta, sin extenderse):** ¿el personaje está bien apoyado (pies en el suelo, sentado
  en su silla, nunca «de pie sobre la mesa» ni flotando)? ¿se le ve entero o bien encuadrado? ¿caras correctas? ¿textos
  sin cortar ni tapando caras? ¿objetos reconocibles? Corregir y solo entonces montar.
- **CREADOR Y EDITOR PROFESIONAL (usuario, 4 dic 2026): `docs/edicion.md`.** 1) Escenarios NUEVOS en cada vídeo
  (si se habla de un banco, es OTRO banco: `banco4`…; también el fondo de cifras). 2) Gestos acordes a la frase y
  sin repetir en escenas seguidas. 3) Transiciones variadas con criterio (nada de iris en cada cambio). 4) Cámara
  fluida y variada (tamaños de plano y movimientos distintos).
- **MOVIMIENTO Y VARIEDAD (usuario, 25 nov 2026):** nada plano en un mismo sitio. Cambio de escena o de toma según
  cada frase o idea del guion (plano general, medio, detalle del objeto, reacción), varios escenarios por vídeo
  (los que pida la historia), personajes que se mueven (andan, se sientan, señalan, cogen cosas) y cámara viva.
- **SONIDOS CON MESURA Y CÁMARA PROFESIONAL (usuario, 30 nov 2026):** nada de efectos en cada cambio de toma ni en
  cada rótulo. Solo: «whoosh» suave en las transiciones de barrido/zoom/empuje (cortes y fundidos en silencio; desde el 4 dic), «ding» cuando una cifra termina de crecer, el golpe de
  los golpes de zoom (pocos) y los `sonidos` puestos a mano cuando la historia lo pida. Los cambios de toma dentro
  del mismo escenario se hacen con la cámara: viaja suave (0,7 s) desde donde acabó la toma anterior
  (`src/largo/Largo.tsx`). Diseñar las tomas seguidas para que ese viaje tenga sentido (de plano general a detalle…).
- **SIN SUBTÍTULOS EN EL VÍDEO (usuario, 25 nov 2026):** como Zenn, Dalio o Los Ecomonos, el vídeo final va sin
  subtítulos quemados; se genera un `.srt` con el texto exacto y los tiempos de la voz para subirlo a YouTube (CC).
  En las pruebas sin voz se pueden poner subtítulos solo para entender el ritmo.
- **REGLA (usuario, 25 nov 2026): REVISAR Y CORREGIR ANTES DE MONTAR.** Primero una hoja de fotos de los momentos
  clave; la reviso YO (personaje tapado o cortado, caras raras, textos cortados, objetos mal hechos) y CORRIJO todo
  lo que vea. Solo cuando la hoja está limpia se monta el vídeo final, una sola vez. Nunca montar sabiendo que hay
  fallos ni contarlos después.
1. Guion aprobado → `./canal guion nuevo N "Título"`, rellenar la ficha, `./canal guion N`.
2. Escenas en `src/ideas/N.ts` (apúntala en `src/ideas/lista.ts`) → `npx tsc --noEmit -p .`
3. `./canal prueba N` + `./canal revisar N --prueba`: hoja de escenas + chequeo automático de planos.
4. Llega el MP3 → «Pon aquí tu voz» → `./canal voz N` → `./canal revisar N` → fotos clave → `./canal montar N`
   (en segundo plano) → enviar el vídeo.
5. La variante (cámara) se guarda por idea en `Textos/variantes.json`.
6. **PAQUETE DE PUBLICACIÓN (usuario, 25 nov 2026), después de CADA vídeo:** enviar prompt de Nano Banana para la
   miniatura (variantes A y B), título (+2 alternativas), descripción con fuentes, etiquetas, comentario fijado,
   ajustes de YouTube y hora. Plantilla y reglas en `docs/publicacion.md`; se guarda en `Textos/N - Título.publicar.md`.
7. Guardar y subir; actualizar el «Estado» de arriba.

## Órdenes (`./canal …`)
`comprobar` · `ideas` · `guion nuevo N "Título"` · `guion N` · `voz N` · `prueba N` · `revisar N [--prueba]` ·
`foto N SEG [--prueba]` · `montar N [--prueba] [--rapido] [--nueva | --variante S]` · `todo N` (voz + montar).
En la nube, antes de `voz`: `pip install -r instalador/requirements.txt` y `npm ci`.
