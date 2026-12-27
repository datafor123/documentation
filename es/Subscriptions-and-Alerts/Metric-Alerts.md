---
source: 014da4ed9d
title: Alertas de métricas
description: Vigile una medida de forma programada y reciba un mensaje cuando cruce un umbral, cambie demasiado, deje de actualizarse o se mueva de forma inusual, con un desglose de IA del cambio si lo desea.
---

# Alertas de métricas

Una alerta de métrica comprueba una medida de forma programada y envía un mensaje solo cuando se cumple su condición: *Net Sales del mes pasado por debajo de 500.000*, *Paid Orders baja más de un 10&nbsp;% respecto al mes anterior*, *sin datos nuevos durante 3 días*. Para comprobarla basta una consulta que compara cifras: no se abre ningún panel ni interviene el servicio de renderizado.

## Dónde se crea una alerta

- **Desde un gráfico.** En un panel, pase el puntero por el gráfico, haga clic en **⋮** y elija **Crear alerta**. El editor empieza con la medida del gráfico, su campo de tiempo y los filtros de miembros guardados en él. Lo que esté seleccionado en los controles de filtro del panel no se traslada; si la alerta debe vigilar esa parte de los datos, añádala en **Más opciones › Filtros**.
- **Desde la biblioteca de métricas.** Abra una métrica y haga clic en **Crear alerta**. Si está vinculada a varios modelos, elija primero uno. El campo de tiempo lo elige usted.
- **Desde el agente de IA.** En un panel, escriba por ejemplo *Quiero un aviso si las ventas netas bajan más de un 10&nbsp;% respecto al mes anterior*. El agente responde con una tarjeta de sugerencia; **Crear** abre este editor con lo que ha entendido y resalta lo que no pudo determinar, como la medida o el umbral. La parte superior del editor repite la sugerencia, y **Periodo** lleva la marca **Revisar** hasta que lo cambie: el periodo y los filtros que menciona la frase no se completan automáticamente, así que defínalos antes de guardar.

![Menú ⋮ de la tarjeta Net Sales con Exportar, Vista previa de los datos y Crear alerta](./images/alert-chart-menu.png)

Pueden crear alertas los administradores y los usuarios de tipo Creador (20 cada uno, de forma predeterminada). Los de tipo Lector solo pueden crear [alertas restringidas](#restricted-alerts-for-readers).

## El editor

![Alerta · Net Sales: Nombre con Net Sales por debajo de 2,500,000.00, Periodo con Year · Date Hierarchy y Este año (hasta hoy), Actualmente 2026, Condición Menor que 2500000, la comprobación Ahora 2,051,342.07 (2026) · Con los datos actuales: se activaría, Gravedad Advertencia, Comprobar Diario a las 08:00 con la próxima ejecución, Enviar a administrator (yo), Enviar a canales y Más opciones](./images/alert-editor.png)

### Medida

Aparece como primera fila solo cuando el editor se abre sin medida: con **Crear alerta** en un gráfico que tiene varias, o cuando el agente de IA no supo a cuál se refería usted (*El asistente de IA no pudo determinar la medida (dijo «…»); elíjala aquí*). Si el gráfico tiene entre dos y cuatro medidas, se muestran como botones, con las demás del modelo al lado, en la lista **Otra medida**; en otro caso hay una sola lista, **Elija una medida**. No hay ninguna seleccionada de antemano, y al guardar sin medida se marca el campo. En los demás casos, la medida está en **Más opciones**.

### Nombre

Se genera a partir de la medida y la primera condición, por ejemplo *Net Sales por debajo de 2,500,000.00*, y cambia con la condición hasta que escriba uno propio.

### Periodo

Son dos elecciones: el **campo de tiempo** de referencia y **qué periodo** se evalúa.

La lista de campos de tiempo empieza por los del grupo **Usados en este gráfico** y sigue con los demás del modelo. El nivel elegido fija la granularidad: día, semana, mes, trimestre o año.

El periodo se cuenta en el calendario desde el día de la comprobación, en la zona horaria del inquilino:

| Granularidad | Opciones del calendario | Valor predeterminado |
| --- | --- | --- |
| Día | **Ayer**, **Hoy (hasta ahora)** | Ayer |
| Semana | **La semana pasada**, **Esta semana (hasta hoy)** | La semana pasada |
| Mes | **El mes pasado**, **Este mes (hasta hoy)** | El mes pasado |
| Trimestre | **El trimestre pasado**, **Este trimestre (hasta hoy)** | El trimestre pasado |
| Año | **El año pasado**, **Este año (hasta hoy)** | Este año |

Para día, semana, mes y trimestre, el valor predeterminado es el último periodo *completo*. Un periodo en curso solo contiene parte de los datos, de modo que un umbral como *menor que 500.000* sobre *Este mes* se dispararía el día 2 de cada mes.

Todas las granularidades ofrecen además **Último periodo con datos (*mes*)**, con la palabra que corresponda entre paréntesis: el más reciente que tiene datos, sea cual sea la fecha de hoy. Sirve para los modelos cuyos datos no llegan hasta hoy, como una carga mensual que llega semanas después o una muestra histórica.

Debajo del campo, *Actualmente: 2026-10* indica el periodo que la alerta evaluaría hoy. *Aún no hay datos de 2026-10* significa que el modelo no tiene nada de ese periodo; las condiciones de umbral y de cambio no se cumplen entonces. El aviso ofrece en ese caso **Usar el último periodo con datos (*mes*)**. También puede conservar el periodo del calendario y añadir la condición **Sin datos nuevos durante**, si quiere que se le avise cuando falte una carga.

Cuando los valores del campo no se reconocen como fechas (nombres de mes sin año, números de trimestre como *Q3*, claves como *2026 Q3*), el editor lo avisa con *Este campo de tiempo no se reconoce como fechas* y pasa a usar **Último periodo con datos (*mes*)** y **Periodo anterior (*mes*)**. Estos siguen los datos, no el calendario: si las cargas se detuvieron en septiembre, se sigue evaluando septiembre. Si el modelo tiene un campo de fecha, es preferible usarlo.

### Condición

| Opción | Significado | Qué indicar |
| --- | --- | --- |
| **Mayor que**, **Menor que** | El valor del periodo está por encima o por debajo de un número | El número |
| **Fuera de rango** | El valor está fuera de un intervalo | Los límites inferior y superior |
| **vs *mes* anterior** (la etiqueta depende de la granularidad) | Cambio respecto al periodo anterior | **cambia más de**, **baja más de** o **sube más de**, y un porcentaje |
| **vs mismo periodo del año anterior** | Cambio respecto al mismo periodo de un año antes | Lo mismo que en la anterior |
| **Sin datos nuevos durante** | Los datos más recientes tienen más de N días | Los días |
| **Variación inusual** | El valor se aleja mucho de la media de los 14 últimos periodos | La **sensibilidad**: baja, media o alta (3, 2,5 o 2 desviaciones estándar) |

Con **Añadir condición** se pone otra, hasta 5. Con dos o más, elija **Se cumplen todas las condiciones** o **Se cumple alguna condición**.

Una condición de cambio necesita un valor con el que comparar. Si el periodo de comparación no tiene datos o vale 0, se considera no cumplida y la ejecución lo indica con *Sin datos en el periodo de comparación*. Comparar un periodo en curso con uno completo, por ejemplo *Este año (hasta hoy)* con el año pasado, es comparar una parte del año con un año entero; para que la comparación sea justa, elija el último periodo completo.

**Sin datos nuevos durante** cuenta desde el último día del periodo más reciente con datos, según la granularidad de la alerta: el último día de esa semana, mes, trimestre o año, o el día de hoy si el periodo sigue en curso. Con datos mensuales cuyo último mes es noviembre, el 13 de diciembre los datos tienen 13 días (antes de la versión 11.00 se contaba desde el 1 de noviembre: 42 días); si el mes en curso ya tiene datos, la condición no se cumple. Como N, indique cuánto tiempo pueden faltar los datos de un periodo después de que este termine.

En cuanto la condición está completa, el editor la prueba con los datos actuales y muestra el resultado debajo: *Ahora 2,051,342.07 (2026) · Con los datos actuales: se activaría* o *no se activaría*. Esta comprobación no guarda ni envía nada.

### Gravedad

**Información**, **Advertencia** o **Crítica**. Aparece en el asunto del mensaje, por ejemplo *[Advertencia] Net Sales por debajo de 1,500,000 · Anomalía detectada*, y en las listas de alertas.

### Comprobar

Con qué frecuencia se evalúa la alerta:

- **Cada hora**, en punto, **Todo el día** o solo dentro de una **Franja horaria** (por ejemplo, de 08:00 a 20:00).
- **Diario**, **Semanal** (los días marcados) o **Mensual** (un día del mes), a la hora indicada.

**Próximo:** muestra la siguiente comprobación en la zona horaria del inquilino. Comprobar más a menudo de lo que se cargan los datos solo repite el resultado; para un modelo que se actualiza cada noche, basta **Diario** después de la carga.

### Enviar a y Enviar a canales

Funcionan como en las suscripciones: personas y roles, a los que el mensaje llega por el medio que cada uno eligió en **Mi cuenta**, y canales para un mensaje compartido. Consulte [Enviar a](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#send-to) y [Enviar a canales](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#post-to-channels).

La alerta se evalúa **con los permisos de usted** y todos los destinatarios reciben el mismo resultado; el mensaje lo indica. A quienes no pueden usar el modelo, o abrir el informe desde el que se creó la alerta, se los omite, y aparecen debajo del campo antes de guardar. Solo se puede guardar una alerta sobre un modelo que usted mismo pueda usar.

## Más opciones

![Más opciones: Modelo Retail Chain Operations, Medida Net Sales, Filtros con Añadir filtro, Comprobar por separado activado para Region · Store, Notificaciones con Avisar una vez cuando sea anómalo y Avisar al recuperarse marcado, Adjuntar análisis de IA desactivado y la tabla Resultado de la comprobación de 2026 frente a 2025](./images/alert-more-settings.png)

| Ajuste | Qué hace |
| --- | --- |
| **Modelo**, **Medida** | El modelo es fijo si la alerta viene de un gráfico o de una métrica; la medida se puede cambiar. |
| **Filtros** | Limitan la medida a algunos miembros, por ejemplo *Channel = Online*. Hasta 10 filtros. |
| **Comprobar por separado** | Elija un campo, como *Region* o *Store*, para evaluar la condición en cada uno de sus miembros. La alerta se dispara cuando la cumple **cualquiera** de ellos, y el mensaje enumera cuáles. Solo se comprueban los 200 primeros miembros. Cada uno tiene su propio estado: si una segunda región cae por debajo del límite, se avisa aunque la primera siga en alarma. |
| **Notificaciones** | **Avisar una vez cuando sea anómalo** (opción predeterminada): un mensaje cuando la condición empieza a cumplirse y ninguno más mientras se siga cumpliendo. **Recordar mientras siga anómalo**, cada N horas (hasta 168): un mensaje de *sigue anómalo* con ese intervalo. **Avisar al recuperarse** (activado de forma predeterminada) envía un mensaje cuando la condición deja de cumplirse. |
| **Adjuntar análisis de IA** | Cuando la alerta se dispara, el agente de IA desglosa el cambio por las dimensiones que elija (hasta 3; si no indica ninguna, las elige él) y añade el desglose al mensaje. Espera 3 minutos como máximo; si el análisis no ha terminado, la alerta se envía igualmente con una nota, y el resultado aparece en el historial de la alerta. El desglose muestra qué partes contribuyeron al cambio, no por qué se produjo. Necesita la extensión de IA y consume un presupuesto diario por inquilino; la opción no se muestra si el presupuesto es 0 o si el agente de IA no puede hacerse cargo de la tarea. |
| **Resultado de la comprobación** | El detalle de la prueba con los datos actuales: el periodo y el de comparación con sus valores, el cambio, qué condiciones se cumplen y, con **Comprobar por separado**, una tabla por miembro. |

Si cambia la medida, los filtros o las condiciones de una alerta ya guardada, al guardar vuelve al estado normal, y la siguiente comprobación que cumpla la condición avisa de nuevo.

## Cuándo se envía un mensaje

| Antes de la comprobación | Se cumple la condición | Resultado | Se envía |
| --- | --- | --- | --- |
| Normal | Sí | **Entró en alarma** | Sí |
| En alarma | Sí | **Sigue en alarma** | Solo con **Recordar mientras siga anómalo** y cuando ha pasado el intervalo (si no, se registra como **En enfriamiento**) |
| En alarma | No | **Recuperada** | Si está activado **Avisar al recuperarse** |
| Normal | No | **Normal** | No |

El intervalo de recordatorio se mide desde el inicio de la última ejecución que envió un mensaje. Una ejecución que se adelanta hasta una décima parte del intervalo, con un máximo de 15 minutos, también cuenta. Así, una alerta diaria con recordatorio cada 24 horas avisa todos los días aunque una ejecución empiece un minuto antes que la del día anterior, y una alerta horaria con recordatorio cada hora tiene 6 minutos de margen. Elija un intervalo que sea múltiplo de la frecuencia de comprobación: un recordatorio cada 3 horas en una comprobación diaria sigue avisando una vez al día.

Una alerta silenciada se sigue evaluando y su estado sigue cambiando; los mensajes se retienen hasta que termina el silencio, y las ejecuciones figuran como **Silenciada**.

## Qué reciben los destinatarios

El asunto predeterminado es *[Gravedad] nombre de la alerta · estado*, por ejemplo *[Crítico] Net Sales por debajo de 1,500,000 · Anomalía detectada* o *[Crítico] Net Sales por debajo de 1,500,000 · Recuperado*. El mensaje nombra la métrica e indica el valor actual y el periodo, el valor de comparación y el cambio, la condición que se cumplió, los filtros y, con **Comprobar por separado**, los miembros afectados. Después vienen el desglose de IA, si se pidió, y estos enlaces:

- **Abrir el informe**, si la alerta se creó desde un panel.
- **Preguntar en el asistente de IA**, que abre el agente de IA con una pregunta sobre el cambio, para seguir investigando.
- **Silenciar 24 h**, que abre una página de confirmación. Al confirmar, la alerta queda silenciada durante 24 horas para todos sus destinatarios, y la página indica hasta cuándo y quién la silenció. El enlace funciona sin iniciar sesión para el propietario y para las personas añadidas por su nombre en **Enviar a**, y vence a los 7 días.

El pie indica que el resultado se calculó con los permisos del propietario y, en los mensajes a personas, lleva el enlace **Gestionar lo que recibo**, desde el que se puede [dejar de recibir](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) la alerta. Los administradores pueden cambiar la redacción en la [plantilla de los mensajes de alerta](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates).

## Alertas restringidas para usuarios Lector

Un usuario Lector puede poner una alerta en un gráfico que vea, solo para sí mismo:

- Se empieza en **⋮ › Crear alerta** del gráfico, en el panel. La medida, los filtros y el campo de tiempo vienen del gráfico y no se pueden cambiar; la condición, la frecuencia de comprobación, las notificaciones y la gravedad, sí.
- La alerta se envía únicamente a ese usuario: no se pueden añadir otras personas, roles ni canales, y **Comprobar por separado** no está disponible.
- Los filtros puestos en los controles de filtro del panel no se incluyen, por lo que el valor puede ser distinto del que muestra el panel en ese momento.
- Si el informe o el gráfico cambian y dejan de corresponder a la alerta, esta se desactiva y su historial indica *El informe o el componente cambiaron*; hay que volver a crearla desde el gráfico.
- Cada usuario Lector puede tener hasta 5 alertas restringidas de forma predeterminada. Los administradores pueden bajar el límite, o ponerlo en 0 para desactivar la función.

En las listas de alertas, estas llevan la marca **Restringida**.

## Temas relacionados

- [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
