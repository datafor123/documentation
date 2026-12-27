---
source: 87c71ff4a3
title: Qué es la biblioteca de métricas
description: Qué es la biblioteca de métricas, cuándo la necesita y qué relación tienen sus métricas con las medidas y medidas calculadas de un modelo de análisis.
---

# Qué es la biblioteca de métricas

La biblioteca de métricas es la lista oficial de las métricas de negocio de su organización, como Net Sales, Gross Margin Rate o Average Order Value. De cada métrica se registra qué significa la cifra, qué incluye y qué excluye, quién es su responsable y si la definición está aprobada.

La biblioteca no calcula nada. Las cifras siguen saliendo de las medidas y medidas calculadas de sus modelos de análisis.

::: tip En pocas palabras
La biblioteca de métricas define qué significa una cifra, una medida de un modelo la calcula y una vinculación une las dos.
:::

## El problema que resuelve

Si pregunta a tres equipos por las “ventas”, puede recibir tres cifras distintas. Una incluye los pedidos cancelados, otra resta las devoluciones y la tercera no lleva impuestos. Las tres pueden estar bien calculadas; lo que ocurre es que cada equipo entiende algo diferente por la misma palabra.

El modelo de ejemplo **Retail Chain Operations** lo muestra. Su medida **Sales** está vinculada a la métrica **Gross Sales**, que incluye los pedidos cancelados y sin pagar y no resta las devoluciones. **Net Sales** es otra métrica, que excluye esos pedidos y resta las devoluciones. La biblioteca mantiene separadas las dos, y así cualquiera puede ver qué definición sigue una cifra.

Una métrica contiene:

| Campo | Ejemplo: Net Sales |
| --- | --- |
| **Definición de negocio** | Importe de los pedidos completados y pagados, menos las devoluciones. No incluye los pedidos cancelados ni los que están sin pagar. |
| **Sinónimos** | Actual Sales, Valid Sales |
| **Unidad y dirección** | CNY, más alto es mejor |
| **Responsable** | Tom |
| **Estado** | Certificada (las métricas nuevas empiezan como borrador) |

## Cuándo la necesita

Vale la pena crear la biblioteca si reconoce alguna de estas situaciones:

- **Los informes no coinciden en una métrica.** Acuerde una definición, nombre un responsable y certifíquela.
- **Varios modelos calculan la misma métrica.** Defínala una vez y vincúlela en cada modelo, para comprobarlos todos con una sola definición.
- **Los usuarios preguntan al agente de IA con sus propias palabras**, como “GM%” o “AOV”. Los sinónimos llevan al agente a la métrica oficial y a la medida vinculada a ella, y no a un campo de nombre parecido. Si la métrica es un borrador o no está vinculada en ese modelo, la respuesta lo dice (con los borradores generados desde un modelo y todavía sin editar no se muestra el aviso de borrador).
- **Cambian las fórmulas o las definiciones.** La vinculación pasa a **Requiere comparación**, y **Comparar definición** pregunta a la IA si las dos siguen coincidiendo.
- **Los usuarios preguntan sin elegir modelo.** Con **Modelo automático**, el agente de IA elige el modelo al que están vinculadas las métricas que nombra la pregunta. Consulte [Preguntar sin elegir modelo](/documentation/AI-Agent/Asking-Without-Choosing-a-Model/).
- **Se pregunta una y otra vez cómo se define una cifra.** El agente de IA responde a “¿Cómo se define Net Sales?” con la biblioteca, sin ejecutar ninguna consulta.

Quizá todavía no la necesite si tiene un solo modelo, un equipo pequeño y medidas cuyo significado nadie discute. En ese caso pueden bastar títulos, descripciones y alias claros en las medidas. Cuando empiece, registre las 5 a 15 métricas que se presentan a la dirección o que se discuten a menudo, no todas las medidas. Si sus modelos ya las definen, **Generar desde un modelo** crea las métricas y las vinculaciones en un solo paso; consulte [Generar métricas desde un modelo de análisis](/documentation/Metrics-Library/Metrics-Library/#_3-generate-metrics-from-an-analysis-model).

## Métricas, medidas y medidas calculadas

| | Medida | Medida calculada | Métrica |
| --- | --- | --- | --- |
| **Dónde está** | En un modelo de análisis | En un modelo de análisis | En la biblioteca de métricas |
| **Qué es** | Suma, cuenta o promedia una columna de datos | Una fórmula que combina otras medidas | La definición oficial de una cifra de negocio |
| **Ejemplo** | Net Sales | Gross Margin Rate = Gross Margin Amount ÷ Net Sales | Gross Margin Rate: el margen bruto como parte de las ventas netas |
| **Calcula cifras** | Sí | Sí | No |
| **Se usa en** | Un modelo | Un modelo | Todos los modelos que la vinculan |
| **La mantiene** | El autor del modelo | El autor del modelo | El responsable de la métrica |

Una métrica y la medida que la calcula suelen llamarse igual, como Gross Margin Rate en la tabla, pero cumplen funciones distintas: la medida **calcula** la cifra y la métrica registra lo que **significa** para el negocio. Los dos tipos de medida se pueden vincular a una métrica. Un total sencillo suele ser una medida; una tasa o un cociente, una medida calculada.

## Cómo las une una vinculación

<div align="left"><img src="./images/metric-measure-binding.svg" alt="Gross Margin Rate se define una sola vez en la biblioteca de métricas y se vincula en cada modelo de análisis a la medida que la calcula; los informes y las respuestas de la IA toman las cifras de los modelos" width="100%" /></div>

Una **vinculación** indica a Datafor que, *en este modelo, esta medida calcula esa métrica.* La crea un autor del modelo en el modelador: selecciona la medida o la medida calculada, despliega **Gobierno de métricas**, elige la métrica en **Métrica empresarial** y guarda el modelo. Todos los pasos están en [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

Para que las vinculaciones sean claras:

- **Una medida por métrica en cada modelo.** Si dos medidas de un modelo están vinculadas a la misma métrica, Datafor lo advierte, porque el agente de IA no sabe cuál usar.
- **Una métrica sirve para muchos modelos.** Cada modelo vincula su propia medida, y cada vinculación se revisa por separado.
- **No todas las medidas necesitan una métrica.** Las técnicas o intermedias, como Fact Count, pueden quedar sin vincular.

## Certificada, vinculada y comparada son comprobaciones distintas

Cada comprobación responde a una pregunta diferente, y ninguna implica las demás:

| Comprobación | Qué indica | Qué no indica |
| --- | --- | --- |
| **Certificada** | El responsable de la métrica aprobó la definición, y el agente de IA debe seguirla. | Que algún modelo pueda calcularla. |
| **Vinculada** (aparece como *Referencias de modelo*) | Un modelo tiene una medida que calcula esta métrica. | Que la definición esté aprobada o que la fórmula sea correcta. |
| **Coincide con la definición** | Una comparación hecha por la IA encontró la fórmula del modelo coherente con la definición. | Que los datos sean correctos. La comparación lee el modelo, no los datos, y nunca cambia el modelo. |

Considere una métrica lista para producción solo cuando cumple las tres en el modelo que usted usa. Si después cambia una definición certificada o vinculada, la métrica recibe una versión nueva y hay que comparar otra vez sus vinculaciones.

## Preguntas frecuentes

**¿Es la biblioteca de métricas una fuente de datos? ¿Se puede crear un informe con ella?**\
No. Solo guarda definiciones. Los informes y las respuestas de la IA toman las cifras de los modelos de análisis.

**¿Cambian mis informes al vincular una medida?**\
No. La vinculación no cambia la fórmula, la agregación ni los filtros de la medida, y tampoco copia en ella los textos de la biblioteca. Si la unidad, la dirección o los sinónimos no coinciden, el modelador muestra la diferencia para que usted decida.

**La biblioteca muestra un cálculo como “Gross Margin Amount ÷ Net Sales”. ¿Es la fórmula que ejecuta Datafor?**\
No tal como está escrita. Describe la relación de la métrica con otras métricas, y las cifras salen siempre de medidas del modelo. El uso de esa relación depende del **Método de cálculo**. Con **Ratio**, **Diferencia** y **Tasa de cumplimiento**, el agente de IA localiza cada métrica del cálculo por su propia vinculación en el modelo, consulta esas medidas y calcula él mismo el resultado, salvo que la fórmula del modelo ya declare las partes. La relación de una **Fórmula personalizada** se usa solo al comparar definiciones.

**Una medida se llama “Sales”, pero está vinculada a “Gross Sales”. ¿Es un error?**\
No. Lo que decide qué métrica calcula una medida es la vinculación, no el nombre.

**¿En qué se diferencian los alias de una medida y los sinónimos de una métrica?**\
Los alias ayudan a las personas y al agente de IA a encontrar una medida en un modelo. Los sinónimos llevan a la métrica oficial en todos los modelos que la vinculan. El agente compara de forma exacta los nombres y sinónimos de las métricas, así que añada las palabras que de verdad se usan. Al vincular una medida, el modelador enumera los alias que faltan en la biblioteca y puede añadirlos por usted.

**¿Está lista para usarse una métrica certificada?**\
No basta con eso. La certificación aprueba la definición; falta que un autor del modelo le vincule una medida en el modelo que usted usa. Hasta entonces, el agente de IA puede explicar la definición, pero toma las cifras de los campos del propio modelo y lo advierte en una nota.

**No encuentro la biblioteca de métricas en el menú.**\
Para abrirla hace falta permiso de administrador o de creación de métricas. Aun sin él, puede preguntar al agente de IA cómo se define una métrica, o pedir una lista exportada al responsable de una métrica.

**¿Qué es la pestaña Conceptos de dimensión?**\
Enumera las dimensiones de negocio que comparten varios modelos, como la región, con sus sinónimos. Las métricas hacen referencia a ellas para indicar dónde son válidas, y el agente de IA las usa para reconocer que palabras como “región” y “territorio” significan lo mismo.

## Temas relacionados

- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Mejorar las respuestas del agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/)
