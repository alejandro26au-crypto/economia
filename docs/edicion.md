# Edición profesional: escenarios, gestos, transiciones y cámara (reglas del usuario, 4 dic 2026)

Lo que el usuario vio en el vídeo 3 y no quiere más:
- los MISMOS escenarios en todos los vídeos (la misma sala, el mismo banco, el mismo árbol, la misma parada de bus);
- los MISMOS gestos en escenas seguidas (contó más de 5 seguidos: brazos caídos, siempre igual);
- el MISMO cambio de toma: el círculo negro (iris) que se abre, con el mismo sonido, una y otra vez;
- una cámara poco variada.

Hay que trabajar como un CREADOR Y EDITOR PROFESIONAL, con el mejor criterio: cada decisión (escenario, gesto,
toma, transición) tiene un motivo en lo que dice la voz.

## 1. Escenarios: NUEVOS en cada vídeo
- Ningún vídeo repite un escenario de un vídeo anterior. Si el guion vuelve a hablar de un banco, se dibuja OTRO
  banco (otra fachada, otros colores, otra distribución, otra época…), con nombre nuevo: `banco4`, `salon4`,
  `parada4`… También el fondo de las cifras y los rótulos (`pizarra`): cada vídeo con el suyo (otro papel, otro
  color, otra textura).
- Dentro de un mismo vídeo sí se vuelve a un escenario (es el mismo sitio de la historia), pero con tomas distintas.
- Control automático: `./canal revisar N` avisa de escenarios repetidos y `./canal montar N` NO monta (desde el
  vídeo 4) si hay alguno; solo con `--forzar`.
- Vídeos 1-3 ya usaron: pueblo, camino, estacion, gasolinera, tienda, casa, banco, arbol, wallstreet, despacho,
  mansion, salon, pizarra, duelo, electro, calle, centro, tribunal, partido, ladera, universidad.

## 2. Gestos: ACORDES a lo que se dice y SIN repetir
Gestos de brazos del kit (`gesto` en el actor o en una acción, desde una palabra; se mezclan en 0,3 s):

| gesto | cuándo |
|---|---|
| `explica` | cuenta algo, da un dato («funciona así») |
| `cuenta` | enumera («uno… dos… tres») |
| `apunta` | señala un objeto o a otro personaje (hacia donde mira) |
| `abre` | «¿y sabes qué?», «mira», presenta algo, sorpresa abierta |
| `encoge` | «¿y qué pasa?», «da igual», no sabe |
| `pensar` | duda, se pregunta («¿quién consigue terminar?») |
| `rasca` | confusión, «no lo entiendo» |
| `cabeza` | desesperación, «y aún es peor», deudas que crecen |
| `cara` | vergüenza, error («la cuota se fue en otra cosa») |
| `cruzados` | firmeza, desconfianza, el banco que no cede |
| `jarras` | reto, «ahora me toca a mí» |
| `para` | «ojo», «cuidado», advertencia |
| `pulgar` | aprobado, «así sí» |
| `puno` | victoria pequeña, «¡una menos!» |
| `celebra` | gran victoria, final feliz |
| (`senala` en acciones) | levanta el brazo un momento |

Reglas:
- Cada escena con personaje lleva un gesto (o una acción: andar, sentarse, coger algo) que salga de su frase.
- El mismo personaje NO repite gesto en dos escenas seguidas, ni pasa 3 escenas seguidas con los brazos caídos.
- La cara (`expr`) cambia con la emoción de la frase, no siempre `neutral`.
- Control automático: `./canal revisar N` lista los gestos repetidos y los brazos caídos (salida «⚠️ GESTOS»).
- Hoja de los gestos: composición `gestos-demo` (`src/pruebas/GestosDemo.tsx`).

## 3. Transiciones: como un editor
- Al cambiar de escenario el motor elige (`transicion` en `src/largo/Largo.tsx`), sin repetir tipo seguido:
  corte seco (la mitad de las veces: es lo profesional) · `barrido` (whip pan con desenfoque de movimiento) ·
  `empuje` (la toma nueva empuja a la vieja) · `zoom` (se entra en la toma nueva) · `fundido` (paso del tiempo:
  «años», «meses», «después», «pasa»…). El `iris` de tinta ya NO sale solo: únicamente si una escena pone
  `trans: "iris"` y tiene un motivo.
- `trans` en una escena manda sobre la elección automática. Usarlo con criterio: fundido para el tiempo, zoom para
  «entrar» en algo (la app del banco, la cabeza del personaje), barrido para saltos de lugar rápidos, corte para el
  ritmo y los golpes de efecto.
- El sonido va con el tipo: barrido y zoom con un «whoosh» suave (alternando sonidos), empuje muy suave, cortes y
  fundidos en silencio.
- Dentro del mismo escenario no hay transición: la cámara viaja suave de una toma a otra (0,7 s).

## 4. Cámara: viva, fluida y variada
- Escena sin `a`: el motor hace un movimiento distinto en cada toma (acercarse, panear a un lado, subir, panear al
  otro, abrir), con curva suave (seno), en vez de acercarse siempre igual.
- Escribir `a` a mano cuando la frase lo pida: seguir a quien anda, bajar de la cara al objeto, abrir para revelar.
- Variar el tamaño de plano: general (presenta el sitio), medio (diálogo), primer plano (emoción), detalle (el
  objeto o la cifra). Nunca tres tomas seguidas con el mismo tamaño y el mismo movimiento.
- Golpes de zoom: pocos y en las palabras más fuertes.
