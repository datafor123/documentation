---
source: b602946ddb
title: Semántica de negocio para la IA
description: Describa dimensiones, atributos y medidas con palabras de negocio, defina roles semánticos, unidades, fechas predeterminadas, registros excluidos por defecto y fórmulas de ratios, y vincule las medidas a la biblioteca de métricas, para que el agente de IA relacione cada pregunta con los campos correctos.
---

# Semántica de negocio para la IA

Con la semántica de negocio, quienes crean informes y el análisis con IA entienden los objetos técnicos del modelo. No cambia el tipo de los datos de origen ni el cálculo. Añada metadatos donde el nombre que da la base de datos no exprese por sí solo el significado de negocio.

Seleccione un objeto en el árbol **Modelo de análisis** o en el lienzo y edítelo en el panel **Atributos**, a la derecha. El panel tiene los grupos **Configuración principal**, **Semántica de negocio**, **Avanzado** (solo en los atributos) y **Gobierno de métricas** (solo en las medidas). Además del nombre visible, el agente de IA lee el **Rol semántico** y el **Formato de datos** de **Configuración principal**, y los grupos **Semántica de negocio** y **Gobierno de métricas**.

Los metadatos no tienen que ser perfectos, pero sí legibles y escritos con palabras de negocio. Si una forma de preguntar no funciona, corrija primero la descripción o los alias; rara vez hace falta reestructurar el modelo.

Para saber qué falta, deje que pregunte la IA: el [Cuestionario de negocio](/documentation/Model/Business-Questionnaire/) lee el modelo, pregunta por las convenciones que no se ven en los datos y, con sus respuestas, completa la mayoría de los campos que se describen a continuación.

## Configurar el modelo

Sin ningún objeto seleccionado en el árbol, en **Propiedades del modelo** se definen:

- **Nombre**: el nombre del modelo que ven los usuarios.
- **Descripción**: el área de negocio, los datos que abarca y el uso previsto.
- **Dimensión temporal predeterminada**: la dimensión de tiempo designada del modelo, que se guarda en sus metadatos.

Solo hay una dimensión temporal predeterminada por modelo. El agente la toma como indicio de la fecha de referencia de todo el modelo: si una medida no declara su propio **Campo de tiempo predeterminado**, “este año” se interpreta con un campo de fecha de esta dimensión. El campo de tiempo propio de la medida siempre tiene prioridad, y una fecha que nombre el usuario prevalece sobre ambos. Un modelo sin dimensión de tiempo sigue siendo válido.

## Escribir nombres visibles y descripciones

Los nombres visibles y las descripciones son el material principal del agente: las palabras de la pregunta tienen que coincidir con un nombre visible, un alias o una descripción.

| Objeto | Qué escribir |
| --- | --- |
| Dimensión | La entidad de negocio que representa: “Maestro de productos con marca y categoría” |
| Atributo | Su significado de negocio: “Código único de producto, igual que el número de artículo del ERP” |
| Jerarquía | La ruta de exploración: “País → Provincia → Ciudad” |
| Medida | La definición de negocio: “Ventas de tienda con impuestos, sin devoluciones” |
| Medida calculada | Qué mide y cómo: “Tasa de margen bruto = margen bruto / ventas” |

- **Use palabras de negocio en los nombres visibles**: “Ventas” en lugar de `AMT_1`.
- **Distinga los campos con el mismo nombre y significados diferentes.** Es habitual y legítimo que un modelo tenga a la vez “Ventas (brutas)” y “Ventas netas”, pero cada descripción debe decir qué incluye y qué excluye. Esta es la causa más frecuente de respuestas equivocadas.
- **No ponga SQL ni nombres de tablas en las descripciones.** El agente no los necesita y los usuarios no saben leerlos.

Una buena descripción contesta lo que el nombre de la columna no dice:

- ¿Qué registros se incluyen o se excluyen?
- ¿El valor es bruto, neto, contabilizado, pagado, estimado o reconocido?
- ¿Qué campo de tiempo define el periodo del informe?
- ¿Qué unidad y qué escala se aplican?

**Diagnóstico del modelo** enumera en la categoría **Completitud semántica** todos los objetos con el aviso *no tiene una descripción que la IA pueda leer*. Úselo como lista de comprobación; consulte [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/).

## Describir dimensiones y atributos

Dé a cada dimensión un nombre visible claro, una descripción, alias y una **Categoría de dimensión**, como **Entidad de negocio**, **Tiempo**, **Geografía** o **Categoría**.

En los atributos, configure:

| Propiedad | Indicaciones |
| --- | --- |
| **Subtítulo** (Caption) | El término que esperan los usuarios de los informes. |
| **Rol semántico** | Si el campo es un identificador, un nombre, una categoría, un estado, un indicador, un dato de tiempo o de geografía, un valor numérico o un campo de ordenación. |
| **Descripción** | Qué representa un valor, con el alcance o las exclusiones que importen. |
| **Alias** | Otros términos de negocio que se usen de verdad, no variantes ortográficas que no aportan nada al usuario. |
| **Valores de ejemplo** | Algunos valores representativos, cuando ayuden a reconocer el significado del campo. |

<div align="left"><img src="./images/analysis-model-attribute-semantics.png" alt="Propiedades de un atributo con Subtítulo, Rol semántico, Descripción, Alias, Valores de ejemplo y los ajustes de Avanzado" width="100%" /></div>

### Alias y valores de ejemplo

Los **Alias** (dimensiones, atributos y medidas) se separan con comas. Registre las palabras que usan de verdad los usuarios: términos coloquiales, abreviaturas, nombres de columna en inglés y los nombres que cada departamento da a lo mismo. Aquí va también cualquier expresión que los usuarios hayan probado y que no se haya relacionado con ningún campo.

- Dimensión: `goods, items, SKUs`
- Atributo: `product code, SKU, item number`
- Medida: `revenue, sales, turnover`

Los **Valores de ejemplo** (solo en los atributos, debajo de **Alias**) resuelven otro caso: el usuario nombra un valor, no un campo. En “ventas de East Region del mes pasado” no aparece la palabra “región” como campo, así que el agente tiene que saber a cuál pertenece “East Region”. Un campo de región puede llevar `East, North, South`; uno de estado, `Completed, Cancelled`.

- Bastan de tres a cinco valores representativos. En los campos con unas decenas de miembros, el agente los lee todos por sí mismo; los valores de ejemplo importan sobre todo en los que tienen muchos: ciudades, tiendas, productos, clientes.
- Escriba los valores tal como están en los datos. El agente los usa solo para elegir el campo; el filtro se sigue comparando con los miembros reales, así que un valor de ejemplo nunca se convierte por sí solo en un filtro.
- Surten efecto unos minutos después de guardar el modelo; no hace falta reconstruir el índice.

### Roles semánticos

El **Rol semántico** de un atributo, en **Configuración principal**, cambia la forma en que el agente entiende el campo:

- **Tiempo: año**, **Tiempo: trimestre**, **Tiempo: mes**, **Tiempo: semana** y **Tiempo: fecha** definen la granularidad de tiempo del campo, para que “tendencia por mes”, “mismo periodo del año pasado” y “respecto al mes anterior” tengan en qué apoyarse. Cree la jerarquía de fechas completa (Año → Trimestre → Mes y, si quiere, → Día) y dé a cada nivel su rol. Consulte [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).
- **Geografía: país**, **Geografía: estado / provincia**, **Geografía: ciudad**, **Identificador / Código**, **Nombre / Nombre para mostrar**, **Categoría**, **Tipo**, **Segmento / Rango**, **Estado**, **Indicador**, **Atributo numérico** y **Campo de ordenación** ayudan al agente a juzgar cómo se usa un campo: un código no es una buena etiqueta para agrupar, y un estado suele ser un filtro.

Los ajustes de **Avanzado** de un atributo pueden incluir **Campo de título**, **Formato de columna fuente**, **Campo de ordenación** y **Formateador de miembros**. Compruebe que el formato de la columna corresponde al valor guardado.

**Formateador de miembros** ofrece **Sin formateador de miembros** y **Diccionario**. **JavaScript** solo aparece si el administrador habilitó los scripts en los modelos al arrancar el servidor; los scripts se ejecutan en el servidor, así que déjelos en manos de autores de confianza. En un servidor sin scripts:

- Un modelo que ya usa un formateador de miembros JavaScript muestra **Sin formateador de miembros**.
- Un modelo que contiene algún script no se puede guardar ni publicar; el guardado falla con `SCHEMA_SCRIPT_FORBIDDEN: model scripting is disabled on this server`.

Las clases de formateador personalizadas no se aceptan nunca (`SCHEMA_SCRIPT_FORBIDDEN: custom formatter classes are not allowed`); la excepción es el formateador integrado **Diccionario**.

## Describir las medidas

En cada medida o medida calculada que vean los usuarios, ponga un nombre visible y una descripción precisos, los alias habituales en el negocio y estos campos:

| Campo | Grupo | Efecto en el agente |
| --- | --- | --- |
| **Formato de datos** | Configuración principal | Con un formato de porcentaje como `0.00%`, el agente presenta un ratio como 41&nbsp;% en lugar de 0,41. Obligatorio en los ratios. |
| **Escala de visualización** | Configuración principal | El agente y los informes presentan la cifra con esta magnitud (mil, M, mil M). Úsela en importes y recuentos que se leen como tendencia; deje sin escala los valores de detalle. |
| **Unidad** | Semántica de negocio | El agente nombra la unidad en el idioma del lector (dólares, días, pedidos). Elija una unidad estándar o escriba la suya; las que ya usa el modelo aparecen primero. Consulte [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/). |
| **Dirección** | Semántica de negocio | **Más alto es mejor**, **Más bajo es mejor** o **Neutral**: si un cambio se describe como bueno o malo. Elija **Más bajo es mejor** en los costos y las tasas de devolución. |
| **Campo de tiempo predeterminado** | Semántica de negocio | La fecha con la que se interpreta “este año” en esta medida; se explica más abajo. |
| **Dimensiones recomendadas** | Semántica de negocio | De una a tres dimensiones por las que se suele desglosar la medida. Si una pregunta pide un desglose sin decir por qué, el agente agrupa primero por ellas; también las usa para descomponer un cambio (“¿por qué bajaron las ventas?”) y en las preguntas sugeridas de la página de inicio del modelo. Una dimensión que nombre el usuario siempre prevalece, y no se añade ninguna agrupación a una pregunta que no la pide. |
| **Excluido por defecto** | Semántica de negocio | Registros que el agente deja fuera de esta medida salvo que la pregunta trate de ellos, como *Store Sales / Status es Cancelled, Test*. Solo se define con el [Cuestionario de negocio](/documentation/Model/Business-Questionnaire/); la × junto a una entrada la quita. Las medidas calculadas no tienen este campo. |

<div align="left"><img src="./images/analysis-model-net-sales-business-semantics.png" alt="Semántica de negocio de una medida con descripción, alias, unidad, dirección, campo de tiempo predeterminado, dimensiones recomendadas y el grupo Gobierno de métricas contraído" width="250px" /></div>

Con varias medidas seleccionadas, campos como **Unidad** y **Dirección** se pueden definir a la vez. El nombre visible, la descripción, los alias y la vinculación con una métrica empresarial identifican una sola medida y se definen uno a uno.

### Campo de tiempo predeterminado

Una tabla de hechos de pedidos suele tener una fecha de pedido, una de envío y una de entrega. Cuando un usuario dice “este año”, el agente tiene que decidir cuál vale; si nadie lo ha declarado, pregunta o lo deduce de las descripciones, y ninguna de las dos cosas es estable.

Elija en el **Campo de tiempo predeterminado** de la medida un atributo de tiempo o un nivel de jerarquía. “Ventas de este año” se interpreta entonces con esa fecha, y los **Detalles técnicos** de la respuesta la muestran como fecha utilizada. Cada medida puede tener la suya: “Importe reembolsado”, la fecha de devolución; “Ventas”, la de pedido. Una medida sin este ajuste recurre a la **Dimensión temporal predeterminada** del modelo (consulte [Configurar el modelo](#configure-the-model)).

### Escribir los ratios con numerador y denominador

Si el agente ve el numerador y el denominador de un ratio, consulta ambos y lo calcula él mismo. Las comparaciones del ratio entre periodos (interanual, respecto al mes anterior) son entonces exactas, y una pregunta como “¿por qué cambió?” puede separar en la contribución de cada miembro lo que se debe a su peso en el denominador y lo que se debe a su propio ratio. Un ratio sin componentes visibles es opaco: puede faltar su comparación y la respuesta puede quedar incompleta.

El agente solo lee los componentes de la fórmula de una medida calculada si tiene una de estas formas:

| Forma | Ejemplo |
| --- | --- |
| `N / D` o `(N) / (D)` | `[Measures].[Gross Profit] / [Measures].[Net Sales]` |
| `IIf(D = 0, NULL, N / D)` | `IIf([Measures].[Paid Orders] = 0, NULL, [Measures].[Net Sales] / [Measures].[Paid Orders])` |
| `N - D` (una diferencia) | `[Measures].[Net Sales] - [Measures].[Cost]` |

- N y D deben ser cada uno una medida que los usuarios puedan ver, o una expresión entre paréntesis igual a otra medida calculada visible. Por ejemplo, `([Measures].[Net Sales] - [Measures].[Cost]) / [Measures].[Net Sales]` funciona si el modelo tiene además una medida calculada visible Gross Profit = Net Sales − Cost.
- `*100`, cualquier otra función o tres o más operandos hacen opaco el ratio. Para mostrar un porcentaje, use un **Formato de datos** de porcentaje en lugar de multiplicar por 100.
- Si la fórmula no puede tener una de estas formas, vincule la medida a una métrica de la biblioteca cuyo **Método de cálculo** sea **Ratio**, **Diferencia** o **Tasa de cumplimiento**, con las métricas que intervienen vinculadas en el mismo modelo. Los componentes declarados en la fórmula del modelo tienen prioridad.
- Las relaciones declaradas sirven también para responder preguntas del tipo “¿se debe a A o a B?”. Con Average Order Value = Net Sales / Paid Orders declarada, un cambio en las ventas netas se puede dividir en la contribución de los pedidos pagados y la del valor promedio del pedido.

## Vincular una métrica empresarial gobernada

Una definición de la biblioteca de métricas solo condiciona los cálculos del agente cuando está vinculada a una medida del modelo. Para vincular una medida o una medida calculada existente:

1. Seleccione la medida.
2. Despliegue **Gobierno de métricas**.
3. Seleccione una **Métrica empresarial**.
4. Revise las diferencias de unidad, dirección, alias y versión de la métrica. Los alias que no están en la biblioteca aparecen en **Sinónimos que faltan en la biblioteca de métricas**; **Añadir a la biblioteca de métricas** los añade.
5. Defina la **Granularidad válida** solo si la métrica deja de tener sentido con otra granularidad (las ventas por metro cuadrado, por ejemplo, solo valen por tienda y mes).
6. Guarde el modelo.

Para crear una medida calculada a partir de una métrica, elija **Referenciar desde la biblioteca de métricas** al crearla, seleccione la métrica y haga clic en **Siguiente: escribir fórmula**.

Con la **Granularidad válida** vacía, la métrica no queda limitada a dimensiones concretas. Mantenga una sola medida por métrica en cada modelo: si vincula una métrica que ya usa otra medida del modelo, se abre **Métrica ya vinculada**, con el aviso de que el agente de IA no puede saber con cuál calcular. Si la vincula de todos modos, el diagnóstico del modelo señala ambas medidas como **Error**.

Al guardar el modelo se escriben en la biblioteca de métricas la vinculación y una instantánea de la implementación de la medida (su agregación o su fórmula); solo entonces se puede comparar la definición. Si cambia el nombre o la fórmula de una medida, guarde otra vez: la instantánea se actualiza y la vinculación pasa a **Requiere comparación**. Consulte [Revisar la coherencia de la definición](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

Las vinculaciones sirven también para elegir el modelo: si un usuario pregunta sin seleccionar ninguno, el agente responde con el modelo al que está vinculada la métrica nombrada. Vincule cada métrica en el modelo que deba responder por ella.

Si cambia o borra la métrica empresarial seleccionada, se borra la asignación de dimensiones existente; si la borra, se borra también la granularidad válida. Para añadir a la biblioteca los alias que solo tiene la medida hace falta permiso de escritura en la biblioteca de métricas. **Deshacer**, en el editor del modelo, no revierte los cambios ya escritos en el registro externo.

Si una vinculación muestra **Sin registrar**, guarde el modelo y vuelva a intentarlo, o actualice el estado de la vinculación.

El proceso de gobierno completo se describe en [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## Lista mínima de comprobación

Antes de que los usuarios empiecen a preguntar al agente de IA por un modelo:

1. Describa todas las dimensiones, medidas y medidas calculadas que ven los usuarios.
2. Asigne roles semánticos a los identificadores, nombres, campos de tiempo y campos geográficos importantes.
3. Defina la unidad y la dirección de las medidas.
4. Defina la dimensión temporal predeterminada del modelo si la mayoría de las medidas siguen la misma fecha, y dé su propio campo de tiempo predeterminado a cada medida que siga otra; el agente lee primero el campo de la medida y, si no declara ninguno, la dimensión del modelo.
5. Resuelva las sugerencias de completitud semántica del diagnóstico.
6. Responda el [Cuestionario de negocio](/documentation/Model/Business-Questionnaire/), al menos las preguntas de **Convenciones de negocio**.

Al guardar el modelo se construye o se actualiza en segundo plano su índice de conocimiento, siempre que esté activado **Construir automáticamente el índice de conocimiento** (lo está de forma predeterminada; el interruptor se encuentra en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento**). Los administradores pueden también iniciar la construcción con la acción **Agregar al índice** del modelo, en la página **Modelos**, y seguir su progreso en **Configuraciones › Agente de IA › Índices de conocimiento**.

## Temas relacionados

- [Cuestionario de negocio](/documentation/Model/Business-Questionnaire/)
- [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
