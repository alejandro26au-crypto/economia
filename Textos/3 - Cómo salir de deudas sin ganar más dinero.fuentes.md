# Fuentes — vídeo 3 «Cómo salir de deudas sin ganar más dinero»

## Comprobado
- **Gal y McShane (2012)**, Kellogg School of Management (Northwestern, EE. UU.), *Journal of Marketing Research*,
  «Can Small Victories Help Win the War? Evidence from Consumer Debt Management»: datos de casi 6.000 clientes de una
  empresa de negociación de deudas; quien cerraba antes cuentas pequeñas tenía más probabilidades de eliminar toda su
  deuda. Más de 1.500 abandonaron antes de que se negociara una sola deuda.
  https://insight.kellogg.northwestern.edu/article/to_beat_debt_consider_starting_small
- **Kettle, Trudel y otros (2016)**, *Journal of Consumer Research* / resumen en Harvard Business Review: ~6.000
  deudores durante 36 meses; concentrarse en una cuenta cada vez reduce más la deuda que repartir; condición: cuando
  los intereses son parecidos. https://www.moneytalksnews.com/science-finally-reveals-the-best-method-for-destroying-debt/
  · https://www.businessinsider.in/harvard-researchers-say-the-snowball-method-is-the-best-way-to-pay-off-debt-heres-a-simple-spreadsheet-that-can-make-it-work-for-you/articleshow/57214623.cms

## Calculado (script `deudas.py`, intereses mensuales compuestos)
Deudas de Marcos (inventadas, espejo del espectador): tienda 300 al 3 %/mes, cuota 30; teléfono 600 al 2 %, 40;
tarjeta 1.500 al 2,5 %, 60; moto 2.500 al 1,5 %, 90. Total 4.900, 220/mes.
- Pagando mínimos y gastando la cuota liberada: tienda acaba en el mes 13, teléfono en el 19, todo en 40 meses;
  intereses 1.824.
- Bola de nieve (220 fijos, la cuota pasa a la siguiente): 30 meses, intereses 1.538 (286 menos).
  Cascada 30 → 70 → 130 → 220.
- Avalancha (interés más alto primero): 30 meses, intereses 1.536 (2 menos que la bola).
- Bola + 30 extra: 25 meses, intereses 1.256 (568 menos que al principio); al acabar quedan 250/mes libres.
- Trampa del mínimo: 1.500 al 2,5 %/mes pagando el 4 % del saldo (mín. 25): 94 meses (casi 8 años), total pagado
  3.234 (más del doble).
El 2-3 % al mes es un interés de tarjeta habitual en la región (orientativo: varía por país y banco).

## Dramatización
Marcos, sus deudas, la aplicación del banco, las cenas, «me lo merezco», el cupo que sube.
