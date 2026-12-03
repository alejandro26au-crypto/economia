# Plan de mejora del canal (3 dic 2026)

## Lo que sabemos
- Vídeo 1 (conserje): 12 vistas en 4 días, duración media 0:39 (8 %); 8 de 12 se fueron antes del segundo 8.
- Shorts del vídeo 1: 1.200-1.400 vistas cada uno (≈7.500 en total), pero casi nadie salta al vídeo largo.
- Vídeo 2 (50 días gratis): 4 vistas (dato del usuario, 3 dic; falta saber cuántas horas lleva publicado).
- Público (sobre todo de los Shorts): Colombia 39 %, México 9 %, Argentina 4 %; 63 % hombres; 42 % de 25-34 años.

## Diagnóstico: dónde se pierde la gente (se decide con «Alcance» de YouTube Studio)
1. **Impresiones muy bajas (menos de ~200 en 3 días)** → YouTube casi no enseña el vídeo. Es lo normal en un
   canal nuevo con 2 vídeos largos: todavía no sabe a quién mostrarlo. No es culpa del vídeo.
2. **Impresiones normales pero CTR bajo (menos de 3 %)** → falla la miniatura o el título.
3. **CTR bueno pero se van pronto** → falla el arranque (como en el vídeo 1).
Sin la captura de «Alcance» no se puede saber cuál de las tres es. Pedirla siempre.

## Cambios propuestos (en orden de impacto)
1. **Los Shorts son el motor del canal: hacerlos de verdad, en VERTICAL a pantalla completa.** Hoy son el vídeo
   horizontal metido en un 1080×1920 con franjas negras: en el móvil la imagen ocupa un tercio de la pantalla. Un
   Short nativo (dibujo a pantalla completa, letras grandes, gancho en el segundo 1) retiene mucho más. El motor ya
   sabe hacer vertical (viene del canal del océano): adaptar `src/largo/` para sacar las escenas también en vertical.
2. **Títulos que la gente BUSCA.** Un canal nuevo crece primero por la búsqueda (YouTube y Google), no por las
   recomendaciones. Título = la frase que se escribe en el buscador + la curiosidad. Ej.: «Fecha de corte de la
   tarjeta de crédito: el truco de los 50 días». Comprobar las búsquedas antes de grabar (vidIQ `keyword_research`,
   preguntando antes su coste, o el autocompletado del buscador de YouTube, gratis).
3. **Un formato fijo y reconocible.** Los Shorts que funcionaron son HISTORIAS reales y sorprendentes (el conserje).
   Mantener una serie: «Historias de dinero que nadie te contó» (historia real en Short + versión larga), alternando
   con temas prácticos que se buscan (tarjeta, deudas, ahorro).
4. **Ritmo fijo:** 1 vídeo largo por semana, mismo día y hora, y 1 Short al día. Con 2 vídeos YouTube aún no tiene
   datos para recomendar el canal; hacen falta 8-10 vídeos antes de juzgar.
5. **Puente Short → largo:** «Vídeo relacionado» en cada Short, comentario fijado con el enlace, y el largo empieza
   con la misma imagen y frase que el Short.
6. **Lo básico del canal:** banner, foto, descripción, tráiler, listas de reproducción («Tarjetas y deudas»,
   «Historias de dinero») y pantalla final con el vídeo anterior.
7. **Duración:** los vídeos de 8 minutos van bien; no alargar. Si la retención a los 30 s pasa del 60 %, el vídeo es
   bueno y solo falta alcance.
