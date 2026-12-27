---
source: a6e7508a5c
title: Agente de IA
description: Pregunte por sus datos al agente de IA, con un modelo de análisis elegido o sin él, y aprenda a leer los desgloses de un cambio, las respuestas parciales y los mensajes.
---

# Agente de IA

La página **Agente AI** es el análisis conversacional de Datafor a pantalla completa (antes de la versión 10.02, *AI Assistant* en la interfaz en inglés). Pregunte con sus palabras: la respuesta sale de una consulta gobernada sobre un modelo de análisis, con sus propios permisos de datos.

## 1. Abrir el agente de IA

Haga clic en **Agente AI** en la navegación izquierda, justo debajo de **Inicio**. La tarjeta del agente en **Inicio** abre la misma página.

**Agente AI** solo aparece con el servicio de IA activado por un administrador. Quien no tiene acceso a la IA y hace clic ahí ve *Póngase en contacto con el administrador para habilitar la IA para este usuario* y sigue en la misma página.

<div align="left"><img src="./images/ai-welcome-toolbar.png" alt="Pantalla de bienvenida del agente de IA, con los botones Nuevo chat, Historial, Preguntas frecuentes, Operaciones y LLM en la barra de herramientas" width="100%" /></div>

| Botón de la barra de herramientas | Para qué sirve |
| --- | --- |
| **Nuevo chat** | Empezar una conversación aparte. |
| **Historial** | Volver a abrir una conversación anterior. |
| **Preguntas frecuentes**, **Operaciones**, **LLM** | Solo para administradores; consulte la sección 9. |

Cuando el agente se muestra como panel lateral, estas funciones son botones con icono, por ejemplo **Borrar chat**.

Para consultar Datafor desde un cliente de IA como Claude Desktop, Claude Code o Codex, cree un token personal en **Mi cuenta › Tokens personales**; consulte [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/).

## 2. Elegir el modelo de análisis o dejar que lo elija el agente

El selector de modelo está en la parte superior del cuadro de preguntas. La opción predeterminada es la primera, **Modelo automático**, y el cuadro muestra entonces el texto *Pregunte directamente; el modelo de análisis se elige según la pregunta*.

<div align="left"><img src="./images/ai-composer-auto-select.png" alt="Cuadro de preguntas con Modelo automático en el selector y el texto Pregunte directamente; el modelo de análisis se elige según la pregunta" width="690px" /></div>

Para fijar el modelo, haga clic en su tarjeta en la pantalla de bienvenida o elíjalo en el selector. El selector tiene un cuadro de búsqueda: escriba parte del nombre y presione **Enter** para quedarse con la primera coincidencia. El cuadro pasa a decir *Pregunte algo relacionado con el modelo X*, y Datafor muestra un resumen del modelo, el número de métricas y de dimensiones de análisis, las preguntas sugeridas en **Puedes preguntar** y un enlace a la lista de métricas. Las dimensiones se cuentan por nombre: *Store*, con tres niveles, cuenta como una. El enlace dice **Las *N* métricas** cuando la lista las contiene todas, lo que ocurre hasta 64; en un modelo mayor dice ***N* métricas** y la lista contiene las 64 primeras.

Hay sitio para cuatro preguntas. Primero van las preguntas frecuentes que haya configurado un administrador; el resto las genera el agente. **Regenerar** cambia las generadas por otras. Estas se comparten durante siete días entre quienes usan el mismo modelo en el mismo idioma de la interfaz, así que los demás también verán la nueva tanda. Si las preguntas configuradas ocupan los cuatro lugares, el botón no aparece.

También se puede partir de una métrica en lugar de una pregunta: elíjala en la pantalla de bienvenida y use una de las **Acciones rápidas** con el periodo que quiera: **Diagnóstico de métrica**, **Generar informe complejo**, **Ver tendencias**, **Análisis de desglose** o **Comparar y clasificar**.

<div align="left"><img src="./images/ai-assistant-retail-model-selected.png" alt="Agente de IA con Retail Chain Operations seleccionado: el resumen del modelo, cuatro preguntas sugeridas en Puedes preguntar con Regenerar, y Las 36 métricas" width="700px" /></div>

### Cómo elige Modelo automático

El agente solo tiene en cuenta los modelos de análisis visibles para quien pregunta, y se guía por lo siguiente, en este orden:

1. **Las vinculaciones de la biblioteca de métricas**: los modelos a los que están vinculadas las métricas que nombra la pregunta.
2. **El contenido de los modelos**: los campos, los valores y las descripciones que encuentra en el índice de conocimiento de cada modelo, además de los nombres y las descripciones de los propios modelos.
3. **Su uso reciente**: los modelos que más consultó en los últimos siete días.

En dos casos no hace falta esta búsqueda: si solo hay un modelo de análisis visible, se usa ese, y una pregunta de seguimiento se queda en el modelo de la conversación.

Si la elección no está clara, el agente le pide que elija entre los modelos candidatos. Con muchos modelos y pocos indicios, le pide que lo elija en el selector.

Una métrica vinculada en varios modelos se responde con uno de ellos si las dimensiones de la pregunta o su uso reciente apuntan a él; la tarjeta de respuesta enumera los demás. Si nada los distingue, el agente pregunta. Como el uso reciente abarca solo los últimos siete días, la misma pregunta puede tener respuesta directa una semana y pedir una elección a la siguiente.

Elegir el modelo añade unos segundos a la primera respuesta de una conversación. Si ya sabe cuál es, selecciónelo.

Todos los pasos de la decisión, y cómo preparar la biblioteca de métricas para que se elija el modelo correcto, están en [Preguntar sin elegir modelo](/documentation/AI-Agent/Asking-Without-Choosing-a-Model/).

### La tarjeta de respuesta

Cuando el modelo se elige de forma automática, una tarjeta encima de la respuesta dice cuál es, y el selector pasa a mostrar **Auto · *modelo***.

<div align="left"><img src="./images/ai-auto-model-governed-metric.png" alt="Tarjeta de respuesta: respondido desde el modelo de análisis Retail Chain Operations; base: la métrica gobernada Gross Margin Rate está vinculada a este modelo. El selector muestra Auto · Retail Chain Operations" width="700px" /></div>

El título de la tarjeta es *Respondido desde el modelo de análisis «X»* (en las capturas, `Answered from the analysis model "X"`). Le sigue la base de la elección:

| Línea de la base | Significado |
| --- | --- |
| *Base: un indicador que corresponde a la pregunta está vinculado a este modelo.* | Una métrica de la pregunta está vinculada a este modelo en la biblioteca de métricas. |
| *Base: los campos y las descripciones de los modelos y su uso reciente.* | Decidieron el contenido del modelo y su uso reciente. |
| *Base: el único modelo de análisis que puede ver.* | Solo tiene acceso a un modelo. |
| *Base: su elección.* | Eligió el modelo cuando el agente se lo preguntó. |
| *Base: el modelo del análisis que esto continúa.* | La pregunta continúa un análisis anterior. |
| *Base: indicó este modelo en su pregunta.* | La pregunta nombra el modelo. |
| *Base: «X» no contiene lo que necesita esta pregunta, así que se respondió aquí.* | Una pregunta de seguimiento necesitaba algo que el modelo X de la conversación no tiene, y el agente pasó a este modelo (vea más abajo). |

La línea siguiente enumera las alternativas: *También disponible en: Y* (`Also bound in: Y`) si la métrica está vinculada también en otros modelos, u *Otros modelos posibles: Y* (`Other models you can use: Y`). Cada alternativa tiene un botón, **Responder con «Y» en su lugar** (`Answer with "Y" instead`), que selecciona Y y repite la pregunta en la misma conversación como una pregunta nueva sobre ese modelo. Los botones no aparecen al volver a abrir una conversación desde el **Historial**.

### Preguntas de seguimiento y cambio de modelo

Una vez decidido el modelo, las preguntas siguientes de la conversación se entienden como seguimiento sobre ese modelo. Si una necesita un campo o una medida que el modelo no tiene, el agente busca en los demás modelos visibles:

| Situación | Qué ocurre |
| --- | --- |
| El modelo de la conversación lo eligió el agente, y solo otro modelo tiene lo que la pregunta necesita | Repite la pregunta con ese otro modelo y lo indica: *«Retail Sales» no contiene lo que necesita esta pregunta; se responde con «Retail Returns».* |
| El modelo se eligió a mano, o hay varios que sirven | Ofrece el modelo como botón, *«Retail Returns» contiene lo que necesita esta pregunta.*, o hasta tres con *Estos modelos contienen lo que necesita esta pregunta:*. Haga clic en uno para repetir la pregunta con él. |

El agente cambia de modelo una vez por pregunta como máximo, y el modelo nuevo empieza sin el análisis anterior: un seguimiento como `solo East China` se refiere entonces a la respuesta dada con el modelo nuevo. Para volver al anterior, elíjalo en el selector.

**Nuevo chat** mantiene el modelo elegido a mano en el selector, pero no el que eligió el agente en la conversación anterior: en ese caso, la conversación nueva empieza con **Modelo automático**.

### Cuando no se puede elegir un modelo

Estos mensajes aparecen en inglés:

| Mensaje | Qué hacer |
| --- | --- |
| *You have no analysis model to ask this against. Ask an administrator for access to a model.* | No tiene ningún modelo de análisis con el que preguntar. Pida a un administrador permiso de lectura sobre uno. |
| *No analysis model could be chosen for this question. Pick one from the model selector and ask again.* | No se pudo elegir un modelo para la pregunta. Selecciónelo en el selector. |
| *Which model to use is still unclear. Pick one from the model selector and ask again.* | Sigue sin estar claro qué modelo usar. Selecciónelo en el selector. |
| *The chosen analysis model could not be opened. Pick a model from the selector and ask again.* | No se pudo abrir el modelo elegido. Seleccione otro o pida a un administrador que lo revise. |
| *Your list of analysis models could not be read. Please try again.* | No se pudo leer la lista de modelos. Pregunte de nuevo y, si se repite, avise a un administrador. |

## 3. Hacer una pregunta de análisis

Escriba la pregunta en el cuadro y envíela. Será más fácil de resolver si incluye:

- la métrica;
- el periodo;
- la dimensión por la que agrupar;
- la comparación, la clasificación, la participación o la tendencia que necesita.

Ejemplos, con los nombres en inglés del modelo de muestra:

- `Muestra las ventas por mes del año pasado.`
- `Ordena los Product Departments por Margin, de mayor a menor.`
- `Compara Units Ordered y Units Shipped por Warehouse Class.`

La respuesta depende del modelo de análisis indicado en la tarjeta o en el selector y de sus propios permisos de datos. Una pregunta sobre una definición, como `¿Cómo se calcula Net Sales?`, se contesta con la definición declarada en el modelo (o la de la biblioteca de métricas), sin ejecutar ninguna consulta.

### Expresiones de tiempo

Las expresiones imprecisas también sirven: “recientemente” se interpreta como los últimos 30 días, y “estos últimos días”, como los últimos 7. La respuesta indica las fechas que usó, y basta una frase para corregirlas. Si la expresión no da ningún periodo utilizable, como “hace un tiempo”, el agente pregunta.

Agrupar por semana exige que el modelo tenga un nivel de semana o una columna con el inicio de la semana. Si la jerarquía de fechas solo tiene años, trimestres, meses y días, el agente dice que no puede agrupar por semana, en lugar de devolver filas diarias; pregunte por día o por mes, o pida al autor del modelo una columna de semana.

### Umbrales

Las condiciones sobre una medida, como `tiendas con ventas >= 150` o `productos con Return Rate superior al 5%`, filtran el resultado por su valor. No hace falta que ese número exista en los datos.

### Progreso e interrupción

Durante el análisis se ve cada paso: entender la pregunta, relacionarla con el modelo, consultar y concluir. Para cancelarlo, haga clic en **Detener** en el cuadro de preguntas. La pregunta cancelada se queda en la conversación con esa marca, también cuando se vuelve a abrir desde el **Historial**.

### Cuando el agente pide un dato

Si falta algo esencial (qué métrica, qué fecha, qué definición), el agente pregunta antes de consultar. Elija una de las opciones que ofrece, o escriba lo que falta con sus palabras en el cuadro de respuesta y haga clic en **Enviar**. El análisis sigue desde ahí; no hay que repetir la pregunta.

### Idioma de las respuestas

Las respuestas, las sugerencias de seguimiento, las aclaraciones y las etiquetas de progreso se escriben en el **idioma de la interfaz**, no en el de la pregunta. Si quiere otro, dígalo en la propia pregunta, por ejemplo `Responde en inglés`. Los clientes de IA conectados por MCP pueden enviar el idioma junto con la pregunta.

## 4. Preguntar por qué cambió una cifra

Preguntas como `¿Por qué bajó Net Sales en el tercer trimestre respecto al segundo?`, `¿De dónde viene el aumento de Gross Margin?` o `¿Qué tiendas provocaron la caída?` se responden con un desglose del cambio:

- El agente compara los dos periodos y reparte la diferencia en **un máximo de tres dimensiones**: las que nombre la pregunta o, si no nombra ninguna, algunas de las dimensiones recomendadas de la medida, de las que tiene la métrica en la biblioteca de métricas y de las jerarquías del modelo.
- Para cada miembro muestra la **contribución** (cuánto cambió) y la **participación en el cambio total**, por periodo.
- La respuesta dice primero dónde se concentra el cambio. Después, cuánto explican los tres miembros que más contribuyen, si las contribuciones positivas y negativas se compensan en parte y si hay cambios locales mayores que el cambio neto. Al final indica qué dimensiones comprobó y cuáles no.
- En un **ratio** con numerador y denominador declarados (en la fórmula del modelo o en el método de cálculo de la biblioteca de métricas), la contribución de cada miembro se separa en dos partes: la debida al cambio de su peso en el denominador y la debida al cambio de su propio ratio. La respuesta dice cuál predomina en conjunto. Si el ratio no tiene declarados sus componentes, solo se dan valores y cambios, y la respuesta se marca como parcial.
- En las preguntas del tipo **“¿es por A o por B?”** sobre una métrica declarada como cociente o diferencia de otras, por ejemplo `¿Net Sales creció por tener más pedidos pagados o por un Average Order Value más alto?`, cada factor recibe una contribución en la unidad de la métrica y una participación; juntas suman el cambio total.

Una sola dimensión se resuelve con una consulta. Varias dimensiones se resuelven con un análisis de varios pasos, que suele tardar de uno a tres minutos. Si el agente quisiera bajar a un nivel más, lo ofrece como primera sugerencia de seguimiento y se ejecuta con un clic. Los niveles nombrados en la pregunta se desglosan directamente.

Las contribuciones muestran en qué parte de los datos está el cambio, no por qué ocurrió. Si la pregunta se refiere a causas ajenas a los datos, o a un cambio que el modelo no puede medir, la respuesta señala ese límite.

## 5. Análisis de varios pasos, límite de tiempo y respuestas parciales

Una pregunta que no cabe en una sola consulta, como `¿Qué tiendas tienen a la vez ventas altas y un Return Rate alto?`, se resuelve con un análisis de varios pasos. Antes de empezar, el agente fija un plan de unos pocos pasos; ejecuta en paralelo los que no dependen de otros, muestra el resultado y las evidencias de cada uno y los reúne en una conclusión. No explora sin un final definido.

En el agente de IA y en las aplicaciones que lo incrustan, los pasos de consulta de un análisis disponen de 180 segundos. La redacción posterior de la respuesta no se corta por este límite. Al alcanzarlo:

- los pasos sin empezar se omiten y los que están en curso se detienen;
- con los pasos terminados se compone una respuesta **parcial**, que indica qué quedó sin terminar.

Si no terminó ningún paso, la respuesta dice que la investigación superó el límite de tiempo y se detuvo, y que una pregunta más concreta, o una dimensión cada vez, sí cabe en él. Pregunte por una sola dimensión o por un periodo más corto, o avance paso a paso con las sugerencias de seguimiento.

## 6. Leer el resultado

### Sin datos coincidentes

Si la consulta no devuelve filas, la respuesta es una tarjeta **No hay datos coincidentes**, sin texto de insight. La tarjeta enumera las condiciones que se usaron de verdad (**Métricas**, los filtros, **Período** con su dimensión de fecha, **Agrupado por**) y sugiere quitar una agrupación o un filtro, o ampliar el periodo. Compárelas con lo que quería preguntar antes de volver a intentarlo.

Si el periodo queda fuera de los datos, la tarjeta lo dice y ofrece una pregunta de seguimiento:

| La tarjeta dice | Seguimiento que ofrece |
| --- | --- |
| *Los datos llegan hasta el 2025-08-31, antes de que empiece este período.* | *Ver Net Sales del período más reciente, hasta el 2025-08-31* |
| *Los datos empiezan el 2024-01-01, así que el período anterior no tiene con qué compararse.* | *Ver Net Sales de este período, sin la comparación* |

Una comparación interanual, o con otro periodo, que llega hasta hoy cuando los datos terminan antes sí se responde. La respuesta indica en qué fecha terminan los datos y advierte de que no se comparan periodos equivalentes: el actual está incompleto y, por tanto, el crecimiento sale más bajo de lo real.

### Empates en una clasificación

“Los 5 primeros”, “los 3 últimos” o “el más alto” incluyen también los miembros empatados con el último puesto, y la respuesta dice que están empatados. Si dos tiendas comparten el quinto puesto con el mismo número de pedidos, se muestran las dos. Si empatan más de 32 miembros, se usan los 32 primeros y la respuesta se marca como incompleta.

### Columnas de comparación

El nombre de cada columna calculada dice lo que contiene:

| Columna | Contenido |
| --- | --- |
| *Net Sales* (Y-1), (Q-1), (M-1), (D-1) | El valor del periodo de comparación: año, trimestre, mes o día anterior. |
| *Net Sales* (Δ vs M-1) | La diferencia con el periodo de comparación. |
| *Net Sales* (Δ% vs Y-1) | La tasa de crecimiento. |
| *Net Sales* (YTD), (QTD), (MTD) | Los acumulados del año, del trimestre y del mes. |

Los nombres son los mismos en todos los idiomas de la interfaz, en las exportaciones y cuando una pregunta de seguimiento se refiere a una columna. Solo las tasas se muestran como porcentaje.

### Gráficos

Los gráficos de una respuesta los dibujan los mismos componentes que los de los paneles, con los mismos nombres. El agente elige el que conviene a los datos: una tendencia por meses es una línea; un resultado con dos agrupaciones, un mapa de calor; una comparación interanual de un solo año, un gráfico combinado. Mientras se dibuja, la tarjeta dice *Dibujando el gráfico...*; si no es posible, *Este gráfico no se puede dibujar aquí; se muestra la tabla en su lugar.*

- El selector de vista ofrece las que convienen al resultado. **Más gráficos** contiene otros tipos, sin los que no se pueden dibujar en la conversación.
- Los miembros reciben los colores en el orden en que aparecen en el resultado. Así, los sectores de un gráfico de pastel o las series de uno de líneas no repiten color hasta que se agota la paleta.
- En un mapa, la tarjeta pide **Elegir un mapa base**. Las regiones que no están en el mapa elegido se enumeran (*3 de 31 regiones no están en este mapa: …*).
- En una aplicación que incrusta el agente de IA desde otro sitio (con el SDK), las respuestas solo muestran tablas y tarjetas de KPI.

### Gráficos de pastel

Si pide un gráfico de pastel y el resultado tiene una agrupación con más de seis categorías, se muestran los cinco sectores mayores y uno más, **Otros (N)**, con las N categorías restantes. Un resultado recortado o muestreado, o con dos agrupaciones, se muestra como tabla. **Añadir a la página** inserta el gráfico completo, sin el sector que agrupa las demás.

### Valores especiales

Una celda infinita o sin definir, por ejemplo por una división entre cero, se conserva y se muestra como **∞**, **−∞** o **NaN**; el resultado no falla por eso. También se conservan las filas que solo tienen valores especiales.

- La respuesta advierte de que los valores NaN no intervienen en los cálculos ni en las clasificaciones.
- En los filtros con umbral, como “más del 10&nbsp;%”, ∞ y −∞ se comparan con normalidad. Las filas con NaN se mantienen, y la respuesta avisa de que no pudo decidir si cumplen la condición.

### Vistas, exportación y Añadir a la página

- **Cambiar la vista**: el selector que hay encima del resultado ofrece las vistas que le convienen, por ejemplo **Tabla**, **Barras**, **Línea** o **KPI**. También sirve una pregunta de seguimiento como `muéstralo en un gráfico de pastel`. En ambos casos el gráfico cambia en segundos con los datos ya obtenidos, sin consultar de nuevo.
- **Tabla** muestra todas las columnas del resultado. Si no caben en la tarjeta, la tabla se desplaza hacia los lados.

  <div align="left"><img src="./images/ai-result-table-all-columns.png" alt="Tarjeta de resultado en vista Tabla con 5 filas y siete columnas: Region, Net Sales, Gross Margin Amount, Gross Margin Rate, Order Count, Sales Quantity y Average Order Value, con el selector de vista Columnas, Barras, Tabla y Más gráficos y el botón de exportación" width="700px" /></div>

- **Exportar imagen** guarda el gráfico; **Exportar Excel**, la tabla. En pantalla solo se ven las primeras filas de un resultado grande, pero la exportación toma el resultado completo. Cuando eso no es posible, contiene las filas mostradas en pantalla y lo indica. En el libro, las columnas de medidas son números que se pueden sumar y representar, y las de dimensiones son texto, de modo que un código como `011` conserva el cero inicial.
- **Añadir a la página**: con el agente abierto junto al editor de informes, inserta el resultado en la página con el tipo de gráfico elegido y el estilo del tema, en el primer hueco libre de la pestaña actual. Se puede insertar cualquier gráfico que el agente sepa dibujar. Una tarjeta de KPI con varias métricas puede convertirse en varias tarjetas, y los cálculos usados en la respuesta se añaden al informe como medidas calculadas. Los componentes ejecutan la misma consulta que la respuesta. Al terminar, la tarjeta dice *Añadido a la página.*; si el resultado no se puede reproducir, *Este resultado no se puede añadir a la página.*

### Evidencias y límites

- En el texto de **Insight** van en negrita las cifras tomadas del resultado y los nombres de sus campos. Antes de mostrar la respuesta, cada cifra se comprueba contra el resultado. Una afirmación que no supera la comprobación se quita, y la respuesta lo dice: *Parte de este análisis no se ha podido verificar y se ha omitido. Lo que se muestra aquí sí se ha verificado contra el resultado.*
- El recuadro **Limitaciones** enumera lo que limita la respuesta: por ejemplo, un periodo que no se indicó y se tomó de los datos disponibles, un resultado recortado para que fuera manejable o contexto que sus permisos no dejan ver.
- Si una respuesta reutiliza los datos de la pregunta anterior en lugar de consultar de nuevo, dice *Estas cifras reutilizan los datos obtenidos para su pregunta anterior; no se ha ejecutado ninguna consulta nueva.*

### Qué se envió a Datafor

Debajo de los pasos de progreso, **Detalles técnicos** contiene **Cómo he interpretado la pregunta** (las métricas, las agrupaciones, el tiempo con la fecha que le sirve de base y los filtros usados) y **Modelo de consulta**: la solicitud que el agente envió a Datafor para esta respuesta, que se carga al desplegarla. Si hicieron falta varias, aparecen en orden y con su función, por ejemplo *selecciona los miembros del ranking*, *período actual* y *período de comparación*; una solicitud fallida lleva la marca *sin éxito*. Solo puede abrirlo quien hizo la pregunta. Sirve para comprobar qué medidas, filtros y fechas se consultaron en realidad.

En una tarjeta **Business brief** o **Complex report**, **Copiar** y **Exportar** copian o guardan el texto en Markdown, con los títulos en el idioma de la interfaz.

### Crear un informe a partir de la conversación

Cuando una conversación tiene dos o más resultados que pueden ir a un informe, debajo aparece una barra con el texto *2 resultados de esta conversación pueden ir a un informe.* y el botón **Informe a partir de esta conversación**. Con un clic, todos ellos se colocan en orden en un informe nuevo, que se abre en otra pestaña, en el editor de informes:

<div align="left"><img src="./images/ai-chat-report-from-conversation.png" alt="Respuesta con el gráfico de líneas mensual de Net Sales, el selector de vista Línea, Columnas, Barras, Tabla y Más gráficos y, debajo, la barra 2 de 2 resultados están en el borrador. Ajústelo en Datafor y guárdelo; no se guarda nada hasta entonces., con Abrir borrador del informe" width="700px" /></div>

<div align="left"><img src="./images/ai-report-draft-editor.png" alt="El borrador abierto en el editor de informes: el título Net sales by region in 2025 y dos componentes, Net sales by region in 2025 como gráfico de columnas y Net sales by month in 2025 como gráfico de líneas, todavía sin guardar" width="100%" /></div>

- La barra dice qué se incluyó: *4 de 5 resultados están en el borrador. Ajústelo en Datafor y guárdelo; no se guarda nada hasta entonces.* Los resultados que no pueden ser componentes de informe con consulta propia se dejan fuera y se cuentan.
- El informe es un **borrador**: existe solo en el agente de IA hasta que haga clic en **Guardar** en el editor. Su título, que se propone también como nombre de archivo, es el nombre de la conversación si la renombró; si no, la pregunta del primer resultado del borrador. Si cierra la pestaña sin guardar no queda nada; el enlace **Abrir borrador del informe** lo crea de nuevo.
- El borrador solo puede abrirlo quien lo creó. Cualquier otra persona, o quien abra un enlace a un borrador eliminado, ve *No se pudo abrir este borrador de informe de IA: no existe, fue reemplazado o no tiene acceso.*
- Una vez guardado, la barra dice *Guardado como informe en Datafor.* y el botón pasa a ser **Abrir informe**.
- Cada componente ejecuta su propia consulta al abrir el informe, así que se ven los datos actuales, no las cifras de la conversación. Los cálculos del agente, como una diferencia o una participación, se convierten en medidas calculadas con la marca *Cálculo definido por IA*.

Los borradores se conservan hasta que los elimina la configuración de retención de un administrador (de forma predeterminada, a los 30 días, si la eliminación está activada); consulte [Retención de los datos del agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention). Los clientes de IA como Claude crean informes de la misma manera, con la herramienta `compose_report`; consulte [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/).

## 7. Mensajes sobre el acceso y los índices de conocimiento

| Mensaje | Significado y qué hacer |
| --- | --- |
| *No tiene acceso a los metadatos de este modelo analítico, por lo que el análisis no pudo comenzar. Pida acceso a un administrador.* | Le falta permiso de lectura sobre el modelo de análisis o sobre su conexión de datos. Repetir la pregunta no sirve; pida acceso a un administrador. |
| Aviso **El índice de conocimiento no está disponible temporalmente** | El modelo no tiene un índice de conocimiento utilizable. Puede seguir preguntando, pero se reconocen peor los términos de negocio y los valores. |
| *Esta pregunta menciona valores concretos (como una tienda o una región), y para relacionarlos con los datos de este modelo se necesita el índice vectorial del modelo, que todavía no está listo. …* | La pregunta necesita el índice de conocimiento. Tiene que construirlo un administrador. |
| *…que se está creando ahora. Suele tardar unos minutos; después, la pregunta funcionará tal como está.* | La primera construcción está en curso. Pregunte de nuevo en unos minutos. |

Para construir un índice, consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

## 8. Continuar o revisar conversaciones

- Las **sugerencias de seguimiento** que hay debajo de cada respuesta salen de los objetos y los hallazgos de ese resultado; con un clic se hace la pregunta siguiente.
- Para seguir a partir de la respuesta anterior no hace falta repetirla: `solo East China`, `desglósalo por mes`, `excluye los pedidos devueltos`. El seguimiento se queda en el modelo de la conversación, salvo que a este le falte lo que la pregunta necesita (sección 2).
- Una pregunta fallida no interrumpe la conversación. Formúlela de otra manera e inténtelo de nuevo.
- Al abrir una conversación desde el **Historial** se recupera el modelo que se usó entonces; las preguntas fallidas muestran su mensaje original.
- La conversación toma el nombre de su primera pregunta. Para cambiarlo, abra **Más acciones** en su fila del **Historial** y elija **Renombrar**; el nombre se mantiene aunque siga preguntando.

## 9. Administración relacionada

- En **Preguntas frecuentes** se mantienen preguntas reutilizables por modelo de análisis.
- **Operaciones** muestra el uso y administra las cuotas diarias de preguntas.
- En **LLM** se administran los perfiles de modelo, las asignaciones y los esquemas.
- **Connect AI** está disponible para todos los usuarios; los administradores configuran la dirección MCP y los tokens personales como se explica en [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/).

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| No se puede seleccionar ningún modelo | Que el usuario tenga acceso al menos a un modelo de análisis. |
| La tarjeta de respuesta nombra un modelo que no es | Haga clic en **Responder con «Y» en su lugar**, o elija el modelo en el selector y pregunte de nuevo. |
| Una pregunta de seguimiento se respondió con otro modelo | Al modelo de la conversación le faltaba un campo o una medida que la pregunta necesita (sección 2). Si no era eso lo que quería, elija el modelo en el selector. |
| Una respuesta vacía dice que los datos llegan solo hasta una fecha anterior | El modelo no tiene datos del periodo por el que preguntó. Use el seguimiento que se ofrece para el periodo más reciente. |
| No aparece **Informe a partir de esta conversación** | La conversación necesita al menos dos resultados que se puedan convertir en componentes de informe. |
| El agente pregunta una y otra vez qué modelo usar | Selecciónelo a mano. Pida al autor del modelo que vincule cada métrica a su modelo principal en la biblioteca de métricas. |
| No se cargan el resumen del modelo o las sugerencias | La conexión con el agente de IA, las asignaciones de LLM y el índice de conocimiento del modelo seleccionado. |
| Una consulta no devuelve datos | Lea las condiciones de la tarjeta **No hay datos coincidentes** (sección 6); después, revise los datos de origen y los permisos a nivel de fila. |
| Una respuesta de “los N primeros” tiene más de N filas | Hay miembros empatados con el último puesto (sección 6). |
| La respuesta está en otro idioma | Las respuestas siguen el idioma de la interfaz. Pida otro idioma en la pregunta. |
| El agente informa de un error en una etapa del modelo | Abra **LLM** y compruebe que las 16 asignaciones obligatorias están completas y verificadas. |
| Una respuesta de varios pasos se detiene por el límite de tiempo | Haga una pregunta más concreta o vaya dimensión por dimensión (sección 5). |
| El título de progreso se queda en **Entendiendo tu pregunta** hasta que la respuesta aparece completa de golpe | Datafor está detrás de un proxy inverso que almacena en búfer el flujo de progreso. Configúrelo como se explica en [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). |
