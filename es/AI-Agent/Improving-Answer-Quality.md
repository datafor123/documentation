---
source: 112c149a5c
title: Mejorar las respuestas del agente de IA
description: Qué puede hacer cada persona (usuarios de negocio, autores de modelos, responsables de métricas y administradores) para que el agente de IA responda con más precisión, y cómo comprobar el efecto de un cambio.
---

# Mejorar las respuestas del agente de IA

Esta guía es para todos los que trabajan con el agente de IA: quienes preguntan, los autores que mantienen los modelos de análisis, los responsables que gobiernan las definiciones en la biblioteca de métricas y los administradores. La calidad de las respuestas depende sobre todo de lo que recibe el agente. Cada sección enumera lo que puede hacer una de estas personas, con enlaces a las páginas que explican los ajustes al completo.

## 0. De dónde saca el agente lo que entiende

El agente no adivina la estructura de las tablas ni inventa definiciones a partir de conocimientos generales. Al responder lee tres cosas:

| Fuente | Quién la mantiene | Dónde | Qué decide |
| --- | --- | --- | --- |
| **Semántica de negocio del modelo de análisis** | Autores de modelos | Modelador → panel **Atributos** | Si las palabras del usuario corresponden a un campo; cómo se entienden el tiempo, las unidades, los porcentajes y “más alto es mejor” |
| **Biblioteca de métricas** | Responsables de métricas | Consola → **Datos › Biblioteca de métricas** | Qué significa un término de negocio, qué medida lo calcula, qué modelo responde a una pregunta que no nombra ninguno y si la cifra debe llevar una advertencia |
| **Índice de conocimiento** (índice vectorial antes de la versión 10.00) | Se construye solo al guardar un modelo; los administradores vigilan su estado | **Configuraciones › Agente de IA › Índices de conocimiento**; **Agregar al índice** en el modelo | Si se reconocen los términos de negocio y los valores (“East Region”, “Completed”) |

A eso se suma **la propia pregunta**. Las secciones de autores de modelos y de responsables de métricas terminan explicando cómo comprobar el efecto de un cambio.

---

## 1. Para quien hace las preguntas

### 1.1 Pregunte con los nombres de la biblioteca de métricas

Si su organización tiene registradas las métricas empresariales en la biblioteca de métricas (por ejemplo, **Net Sales** o **Average Order Value**), **pregunte con el nombre de la métrica o con uno de sus sinónimos**. Así el agente calcula la definición registrada, y no un campo del modelo que se llama parecido.

- “Net Sales por Region este año” se calcula con la definición certificada.
- “¿Cómo se define Net Sales?” devuelve de la biblioteca de métricas la definición de negocio, las advertencias, la unidad y la dirección, y dice qué modelo la implementa ahora. No se ejecuta ninguna consulta. Si la respuesta contiene una definición de negocio y un responsable, el término está registrado.
- Si una palabra corresponde a dos métricas (por ejemplo, **Profit Rate** como sinónimo de **Gross Margin Rate** y de **Contribution Margin Rate**), el agente muestra los candidatos y le pide que elija. Nunca elige uno sin decirlo.

Con **Modelo automático**, el nombre de la métrica decide también el modelo. La tarjeta de respuesta dice entonces *Base: un indicador que corresponde a la pregunta está vinculado a este modelo.* Consulte [Agente de IA](/documentation/AI-Agent/AI-Chat/).

### 1.2 Lea las notas de gobierno de la respuesta

Una respuesta con una métrica empresarial lleva a veces una nota breve. Cada nota tiene un significado fijo e indica quién puede resolverla:

| Nota en la respuesta | Significado | Qué hacer |
| --- | --- | --- |
| La definición no está certificada o sigue en borrador | El registro de la biblioteca de métricas es un borrador. La cifra se da como siempre, pero el negocio todavía no respalda la definición. | Pida al responsable de la métrica que la revise y haga clic en **Marcar como certificada**. |
| La cifra no se calculó con una vinculación certificada | La biblioteca define la métrica, pero ninguna medida del modelo actual está vinculada a ella, así que el agente usó un campo del modelo. | Pida al autor del modelo que vincule una medida a la métrica. |
| La definición no está certificada con esta granularidad | La dimensión por la que preguntó (por ejemplo, por ciudad) queda fuera de la **Granularidad válida** de la métrica. La cifra se calcula igualmente. | Normalmente, nada. Si esa granularidad es necesaria de verdad, pida al responsable de la métrica que amplíe la granularidad válida. |
| Posible desviación o implementación que contradice la definición | Al comparar, se encontró un conflicto entre la fórmula del modelo y la definición de negocio; la respuesta dice cuál. | Avise al responsable de la métrica y al autor del modelo: hay que cambiar la definición o la fórmula y comparar de nuevo. |
| Pendiente de comprobar de nuevo o definición modificada | La definición o la implementación del modelo cambió y no se ha vuelto a comparar. | Pida al autor del modelo que haga clic en **Comparar con la nueva definición** en la pestaña **Vinculaciones de métricas**. |

Estas notas aparecen **solo si la métrica está registrada en la biblioteca de métricas**. Si no hay ninguna, el motivo es uno de estos: el término no está en la biblioteca; la definición y la implementación ya se compararon y coinciden; o la métrica es un borrador generado desde el modelo (con la etiqueta **Del modelo**) cuya definición nadie ha editado todavía. El primer caso ya es una señal en sí mismo; vea la sección 3.2.

Si el agente pregunta “¿qué fecha?” o “¿qué definición?”, es que el modelo o la biblioteca tienen dos candidatos. Elija uno. Si la misma pregunta se repite, corríjalo en el origen: en el **Campo de tiempo predeterminado** de la medida o en los sinónimos de la métrica.

---

## 2. Para quien mantiene el modelo de análisis

### 2.1 Lista de comprobación

Todo se hace en el panel **Atributos** del modelador. Cada punto enlaza con la explicación completa en [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).

1. **Nombres visibles y descripciones en el lenguaje del negocio** en todas las dimensiones, atributos, jerarquías, medidas y medidas calculadas que ven los usuarios. Si dos campos se llaman parecido y significan cosas distintas (“Sales (gross)” y “Net Sales”), cada uno debe decir qué incluye y qué excluye; es la causa más frecuente de respuestas incorrectas. [Escribir nombres visibles y descripciones](/documentation/Model/Business-Semantics-for-AI/#write-captions-and-descriptions)
2. **Alias** con las palabras que los usuarios dicen de verdad, y **Valores de ejemplo** en los atributos con muchos miembros (ciudades, tiendas, productos), para que una pregunta que nombra solo un valor (“ventas de East Region”) llegue al campo correcto. [Alias y valores de ejemplo](/documentation/Model/Business-Semantics-for-AI/#aliases-and-sample-values)
3. **Roles semánticos**: los de tiempo en todos los niveles de una jerarquía de fechas completa, además de los de geografía, código, nombre y estado. [Roles semánticos](/documentation/Model/Business-Semantics-for-AI/#semantic-roles)
4. **Fechas predeterminadas**: la **Dimensión temporal predeterminada** del modelo, si la mayoría de las medidas siguen la misma fecha, y el **Campo de tiempo predeterminado** de cada medida que sea una excepción. [Campo de tiempo predeterminado](/documentation/Model/Business-Semantics-for-AI/#default-time-field)
5. **Propiedades de las medidas**: un **Formato de datos** de porcentaje en los ratios, la **Unidad**, la **Escala de visualización**, la **Dirección** (**Más bajo es mejor** en costos y tasas de devolución) y de una a tres **Dimensiones recomendadas**, que deciden cómo se agrupa un desglose sin eje indicado y cómo se responde a “¿por qué cambió?”. [Describir las medidas](/documentation/Model/Business-Semantics-for-AI/#describe-measures)
6. **Ratios como numerador / denominador** (`N / D`, `IIf(D = 0, NULL, N / D)`, o `N - D` si es una diferencia), sin `*100`. De otro modo, las comparaciones interanuales del ratio pueden quedar incompletas y sus cambios no se pueden desglosar. [Escribir los ratios con numerador y denominador](/documentation/Model/Business-Semantics-for-AI/#write-ratios-as-numerator-and-denominator)
7. **Vinculaciones** con las métricas empresariales, una medida por métrica en cada modelo; después, guarde el modelo. Las vinculaciones también eligen el modelo de las preguntas hechas con **Modelo automático**, así que vincule cada métrica en el modelo que debe responder por ella. [Vincular una métrica empresarial gobernada](/documentation/Model/Business-Semantics-for-AI/#bind-a-governed-enterprise-metric)

La pestaña **Diagnóstico del modelo**, en la parte inferior del lienzo, sirve de lista para encontrar las descripciones que faltan (categoría **Completitud semántica**). Consulte [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/).

La pestaña contigua, **Cuestionario de negocio**, cubre lo que solo el negocio sabe: a qué objeto se refiere una palabra corriente, la fecha predeterminada, qué registros se dejan fuera de forma predeterminada (la propiedad **Excluido por defecto** de la medida), las unidades, si más alto es mejor y los desgloses habituales. La IA lee el modelo y pregunta; cada respuesta se escribe en el modelo. Hágalo una vez en un modelo nuevo y, después de cambios grandes, repítalo con **Buscar preguntas nuevas**. Consulte [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).

### 2.2 Compare las definiciones

Después de vincular y guardar, haga clic en **Comparar definición**, en la fila **Consistencia de definición** de la medida, o en **Comparar todo**, en la pestaña **Vinculaciones de métricas**. Los estados **Posible desviación** y **Requiere comparación** sin resolver se ven tal cual en las respuestas de los usuarios (sección 1.2): es mejor una advertencia visible que una cifra quizá incorrecta con aspecto de oficial. Los estados, y qué hacer con cada uno, están en [Revisar la coherencia de la definición](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

### 2.3 Después de cambiar el modelo: el índice de conocimiento

En cuanto se guarda el modelo, el agente ve los metadatos nuevos. El **índice de conocimiento** se actualiza solo mientras **Construir automáticamente el índice de conocimiento** esté activado, como lo está de forma predeterminada (en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento**): al guardar el modelo, también con **Guardar como**, al copiarlo o al importarlo como modelo nuevo, su índice se construye o actualiza en segundo plano. Compruebe el resultado en **Configuraciones › Agente de IA › Índices de conocimiento**.

- Cambiar solo el nombre visible del modelo no actualiza el índice.
- Con el interruptor desactivado, ejecute **Agregar al índice** en el modelo después de cambiar descripciones, alias, campos o jerarquías.
- Después de cambiar el modelo de embedding, todos los índices aparecen como **No válido**; haga clic en **Reconstruir índice** en cada uno.

Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

### 2.4 Cómo comprobar el efecto

1. Repita la pregunta que fallaba, con las mismas palabras, y compruebe que ahora llega al campo correcto.
2. Haga una pregunta que nombre solo un valor, no un campo (“ventas de East Region del mes pasado”), y compruebe que “East Region” se asignó al campo correcto. Los campos con muchos miembros dependen de los valores de ejemplo; si el valor se reconoce, además, el índice está en buen estado.
3. Pregunte por “las ventas de este año” y compruebe en **Detalles técnicos** › **Cómo he interpretado la pregunta** que la fecha de base es el campo que definió como predeterminado. Con una medida que no lo tiene, compruebe que la fecha sale de la **Dimensión temporal predeterminada** del modelo.
4. Pregunte por un ratio (“Gross Margin Rate por Category”) y compruebe que se muestra como porcentaje.
5. Pida un desglose sin nombrar el eje (“¿cómo se reparten las ventas?”) y compruebe que se agrupa por una de las dimensiones recomendadas de la medida.
6. Pida la comparación de un ratio con el año pasado (“Gross Margin Rate de este año frente al anterior”) y compruebe que la respuesta da la comparación sin marcarse como parcial.

---

## 3. Para responsables de definiciones de métricas

La biblioteca de métricas es la autoridad del agente sobre **qué significa un término de negocio**; el modelo de análisis, sobre **qué existe y cómo se calcula**. La vinculación une las dos cosas. El trabajo se hace en **Datos › Biblioteca de métricas**; cada punto enlaza con [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

### 3.1 Lista de comprobación

1. **Al menos un sinónimo por métrica**, con las palabras que la gente usa de verdad (`AOV, average order value, basket size`). El agente busca coincidencias exactas de nombres y sinónimos; con una expresión sin registrar, recurre al campo del modelo sin avisar. [Sinónimos](/documentation/Metrics-Library/Metrics-Library/#synonyms)
2. **Una definición de negocio que diga qué incluye y qué excluye**, lo bastante concreta para que **Comparar definición** llegue a un veredicto, y **Advertencias / notas** para las trampas de agregación y los cortes históricos. [Definición de negocio y advertencias](/documentation/Metrics-Library/Metrics-Library/#business-definition-and-caveats)
3. **Método de cálculo**: con **Ratio**, **Diferencia** o **Tasa de cumplimiento**, el agente consulta las métricas que intervienen mediante sus propias vinculaciones y calcula él mismo el resultado, lo que exige que estén vinculadas en el mismo modelo. Una **Fórmula personalizada** solo se lee al comparar definiciones. [Preguntar al agente de IA por una métrica empresarial](/documentation/Metrics-Library/Metrics-Library/#_6-ask-ai-agent-about-an-enterprise-metric)
4. **Unidad, dirección, responsable y dimensiones aplicables**, con los conceptos de dimensión registrados en la pestaña **Conceptos de dimensión**. [Conceptos de dimensión](/documentation/Metrics-Library/Metrics-Library/#dimension-concepts)
5. **Marcar como certificada**, una vez confirmada la definición. Desde ese momento, el agente tiene que usarla. Una métrica certificada sin vinculación se explica por completo, pero sus cifras salen de campos del modelo, con una nota. [Certificar](/documentation/Metrics-Library/Metrics-Library/#certify)
6. **Cambiar una definición certificada o vinculada le da una versión nueva** y deja todas las vinculaciones en **Requiere comparación**. Las respuestas llevan la nota de que está pendiente de comprobar hasta que el autor del modelo compare de nuevo. [Cambiar una definición certificada o vinculada](/documentation/Metrics-Library/Metrics-Library/#change-a-certified-or-bound-definition)
7. **Mantenimiento en bloque**: **Exportar CSV (editable en Excel)** para completar sinónimos y definiciones, y después **Importar**. Las vinculaciones con los modelos nunca van en el archivo. [Mantenimiento en bloque y acceso](/documentation/Metrics-Library/Metrics-Library/#_8-bulk-maintenance-and-access)

### 3.2 Cómo comprobar que el gobierno surte efecto

Si una métrica está certificada y la comparación coincide, el agente **no** añade a la respuesta ninguna mención de que lo esté; está diseñado para no decir nada. Buscar palabras clave no sirve, por tanto. Haga estas dos comprobaciones:

1. **Pregunte por la definición**: “¿Cómo se define Average Order Value?”. La respuesta debe ser la definición de negocio y las advertencias de la biblioteca, y debe decir qué modelo la implementa. Si describe un campo del modelo o dice que no puede confirmar la fórmula, el término no coincidió; revise primero los sinónimos.
2. **Fíjese en la cifra.** Busque un campo del modelo con el mismo nombre y un valor claramente distinto (por ejemplo, en un modelo que tenga “Sales (gross)” y “Net Sales”), pregunte por “Net Sales de este año” y vea cuál de los dos valores obtiene.

En la lista de métricas, la columna **Referencias de modelo** y el filtro **Sin referencias de modelo** muestran de un vistazo qué métricas certificadas siguen sin vinculación.

Los cambios en la biblioteca de métricas llegan al agente en un minuto, aproximadamente, sin reconstruir ningún índice.

---

## 4. Para administradores de la plataforma: el índice de conocimiento

Sin índice, el agente sigue respondiendo, pero bastante peor: reconoce muchos menos términos de negocio, expresiones parecidas y valores, y la página del agente muestra arriba **El índice de conocimiento no está disponible temporalmente**. Los índices se construyen o actualizan solos al guardar los modelos mientras siga activado (como lo está de forma predeterminada) **Construir automáticamente el índice de conocimiento**, en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento**. La tarea del administrador es vigilar en **Configuraciones › Agente de IA › Índices de conocimiento** si alguna construcción falla, ejecutar **Agregar al índice** en los modelos que aún no tienen índice y programar la actualización donde los valores cambien a menudo. Los detalles están en [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

Un recordatorio: **después de cambiar el modelo de embedding, haga clic en Reconstruir índice en todos los índices.** El índice antiguo se construyó con el modelo anterior y no sirve con el nuevo; la lista lo marca como **No válido** y explica el motivo.

---

## 5. Consulta rápida: síntoma → quién → qué

| Qué ve el usuario | Quién | Qué hacer |
| --- | --- | --- |
| Un término de negocio nunca llega a un campo, o llega a uno equivocado | Autor del modelo | Añadir la expresión a la descripción o a los alias del campo y comprobar que el índice de conocimiento se actualizó (sección 2.1, puntos 1 y 2; sección 2.3) |
| El usuario nombra solo un valor (“East Region”, “Completed”) y el agente pregunta a qué campo pertenece o elige uno equivocado | Autor del modelo | Añadir valores de ejemplo a ese campo (sección 2.1, punto 2) |
| No se encuentra el nombre de una región o de un producto | Administrador / autor del modelo | Mirar primero si está el aviso **El índice de conocimiento no está disponible temporalmente**; si está, revisar el modelo en **Índices de conocimiento** y construir el índice; si no, revisar cómo está escrito el valor (sección 4) |
| Dos departamentos obtienen cifras distintas con el mismo término | Autor del modelo + responsable de la métrica | Mismo nombre, distinto significado: escribir con claridad las dos descripciones; registrar la definición gobernada en la biblioteca de métricas y vincularla (sección 2.1, puntos 1 y 7; sección 3.1, punto 2) |
| Se preguntó con el nombre de la biblioteca, pero se calculó un campo del modelo | Responsable de la métrica | La expresión del usuario no está entre los sinónimos; añadirla (sección 3.1, punto 1). Después, comprobar que la métrica está vinculada en el modelo actual (sección 2.1, punto 7) |
| La respuesta dice que la definición no está certificada | Responsable de la métrica | Revisarla y usar **Marcar como certificada** (sección 3.1, punto 5) |
| La respuesta dice que no se calculó con una vinculación certificada | Autor del modelo | Vincular la medida a la métrica y guardar el modelo (sección 2.1, punto 7) |
| La respuesta advierte de una posible desviación | Responsable de la métrica + autor del modelo | Leer el motivo de la comparación, cambiar la definición o la fórmula y comparar de nuevo (sección 2.2) |
| La respuesta indica que está pendiente de comprobar o que la definición cambió | Autor del modelo | **Comparar con la nueva definición** en la pestaña **Vinculaciones de métricas** (sección 2.2; sección 3.1, punto 6) |
| “Este año” provoca siempre la pregunta “¿qué fecha?”, o se usa una fecha equivocada | Autor del modelo | Definir el **Campo de tiempo predeterminado** de la medida o la **Dimensión temporal predeterminada** del modelo (sección 2.1, punto 4) |
| Fallan las tendencias por mes o por trimestre, o “el mismo periodo del año pasado” no es correcto | Autor del modelo | Completar la jerarquía de tiempo y asignar los roles semánticos de tiempo (sección 2.1, punto 3) |
| Un ratio se muestra como 0,41 y no como 41&nbsp;% | Autor del modelo | Dar a la medida un **Formato de datos** de porcentaje (sección 2.1, punto 5) |
| Los importes deberían leerse en miles o en millones | Autor del modelo | Definir la **Escala de visualización** (sección 2.1, punto 5) |
| Un desglose pedido sin nombrar el eje agrupa por algo poco útil | Autor del modelo | Definir las **Dimensiones recomendadas** de la medida (sección 2.1, punto 5) |
| La respuesta a “¿por qué cambió?” desglosa el cambio por dimensiones poco útiles | Autor del modelo | Definir las **Dimensiones recomendadas** de la medida (sección 2.1, punto 5); el usuario también puede nombrar las dimensiones en la pregunta |
| Falta la comparación interanual de un ratio, o su cambio no se puede desglosar | Autor del modelo / responsable de la métrica | Escribir el ratio como numerador / denominador (sección 2.1, punto 6), o vincularlo a una métrica de tipo Ratio cuyos componentes estén vinculados en el mismo modelo (sección 3.1, punto 3) |
| Con **Modelo automático**, el agente responde con un modelo que no es, o pregunta una y otra vez cuál usar | Autor del modelo | Vincular la métrica en el modelo que debe responder por ella y quitar la vinculación de los que no deben (sección 2.1, punto 7) |

---

## 6. Orden de trabajo para un modelo nuevo

Para que el agente sea útil desde el primer día con un modelo de análisis nuevo, haga esto en orden:

1. **Autor del modelo**: escribir en cada medida una descripción que la defina y sus alias; asignar los roles semánticos de tiempo a los atributos de fecha; escribir los ratios como numerador / denominador y darles formato de porcentaje; definir el campo de tiempo predeterminado de las medidas si el modelo tiene varias fechas; responder el **Cuestionario de negocio**; guardar el modelo.
2. **Administrador**: comprobar en **Índices de conocimiento** que al guardar se construyó el índice del modelo (si **Construir automáticamente el índice de conocimiento** está desactivado, ejecutar **Agregar al índice**).
3. **Usuarios de negocio**: hacer diez preguntas reales y anotar todas las expresiones que no se entendieron.
4. **Autor del modelo**: añadir esas expresiones como alias y guardar de nuevo el modelo.
5. **Responsable de métricas**: registrar en la biblioteca de métricas las principales métricas de los informes (de 5 a 15, normalmente), cada una con al menos un sinónimo y una definición que diga qué incluye y qué excluye.
6. **Autor del modelo**: vincular esas métricas a medidas, guardar el modelo, ejecutar **Comparar todo** y resolver las posibles desviaciones.
7. **Responsable de métricas**: con todo comprobado, **Marcar como certificada**.

El mantenimiento posterior se reduce a una tarea: seguir añadiendo como alias y sinónimos las expresiones nuevas que aparecen en las preguntas.

## Temas relacionados

- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
