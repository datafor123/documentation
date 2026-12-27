---
source: b935c56c3b
title: Tarjeta de tendencia KPI
description: Muestre el último valor de una métrica, su estado frente a un objetivo o al periodo anterior y la tendencia que hay detrás.
---

# Tarjeta de tendencia KPI

Reúne el valor actual, la tendencia y una comparación que indica el estado. Está pensada para métricas que se siguen periodo a periodo, como las ventas diarias o el tiempo de respuesta mensual. El valor destacado es el último valor real válido de la secuencia que devuelve la consulta, no la suma de la tendencia.

## Crear un KPI mensual

1. Añada **Componentes › Gráficos › Tarjetas y KPI › Tarjeta de tendencia KPI** (la nueva mide 320 × 220 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga un campo de mes o de fecha en **Dimensión de tendencia** y la métrica en **Valor real**.
3. Si el objetivo cambia de un periodo a otro, ponga una medida de objetivo en **Valor objetivo**. Si es siempre el mismo, escríbalo en **Objetivo fijo**.
4. Configure **Filtros** y mantenga la tendencia en orden cronológico. Incluya el año en el contexto del periodo.
5. Compruebe que el valor real y el objetivo usan la misma unidad y la misma granularidad de agregación.

| Cuadro | Contenido |
| --- | --- |
| **Dimensión de tendencia** | Los periodos (o categorías) del área de tendencia. |
| **Valor real** | La medida. El título automático nombra solo esta medida, por ejemplo *Net Sales por Month*. |
| **Valor objetivo** | Medida de objetivo opcional, que se lee en el mismo periodo que el valor real destacado. |
| **Objetivo fijo** | Número fijo opcional, que se usa si no hay una medida de objetivo. |
| **Filtros** | Filtros del componente. |

En un ejemplo de ventas, cada punto debe representar las ventas de un mes y el objetivo de ese mes. El objetivo de todo el año no se puede comparar directamente con el resultado de un solo mes.

El ejemplo de comercio minorista usa **Month**, **Net Sales**, **Objetivo fijo = 300000** y **Year = 2025**. Las ventas de diciembre son **310,129.32**, así que en la segunda línea se lee *Objetivo: 300,000.00 +3.38%*.

![Campos de un KPI mensual con un objetivo fijo](../images/current/kpi-trend-data.jpg)

## Elegir la regla del estado

Abra **Estilo › KPI**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Base de comparación** | **Automático**: el objetivo si lo hay; si no, el valor real válido anterior. **Valor objetivo**: el último valor real frente al objetivo. **Valor anterior**: el cambio respecto al valor real válido anterior. | **Automático** |
| **Dirección** | **Según la medida** (la **Dirección** que tiene la medida en el modelo), **Más alto es mejor**, **Más bajo es mejor**. | **Según la medida** en las tarjetas nuevas, **Más alto es mejor** en informes anteriores |
| **Color favorable**, **Color desfavorable**, **Color neutral** | Color del valor y del icono de estado cuando el estado es bueno, malo o neutro. El área de tendencia usa siempre **Color neutral**. | Verde, rojo, gris |
| **Opacidad del área** | Opacidad del área de tendencia, de 0 a 100&nbsp;%. | 16&nbsp;% |

El icono de estado es ✓ (correcto), ✕ (incorrecto) o • (neutro: valores iguales, sin base de comparación, o una medida cuya dirección en el modelo es Neutral). La tarjeta no tiene una opción Neutral propia, y con **Según la medida**, una medida sin dirección cuenta como **Más alto es mejor**. La **Dirección** del modelo se explica en [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

En el mismo ejemplo, **Valor anterior** compara diciembre con noviembre, y en la segunda línea se lee *Período anterior: 343,807.18 -9.80%*. El valor real destacado sigue siendo **310,129.32**: al cambiar la base cambia la comparación, no el valor real.

![Ajustes de base de comparación y dirección del KPI](../images/current/kpi-trend-status.jpg)

Un tiempo de respuesta más bajo no debe tener la misma dirección favorable que unas ventas más altas. Tampoco hay que leer como un éxito una comparación igual o no disponible solo porque se vea una tendencia.

## Dar formato al valor destacado y a la segunda línea

| Grupo | Opciones | Valores predeterminados |
| --- | --- | --- |
| **Valor de marcador** | **Fuente**, **Alineación** (vale también para la segunda línea y la fecha), **Unidad** (**Ninguna**, **Mil**, **Millón**, **Mil millones**, **Billón**; las interfaces en chino y japonés añaden `万` y `亿`), **Decimales** (0–8), **Mostrar icono de estado**, **Tamaño del icono de estado** (10–120). | 52 px, centro, Ninguna, 2, activado, 44 |
| **Etiqueta de objetivo** | **Mostrar**, **Texto de etiqueta**, **Fuente**. | Activado, *Objetivo*, 16 px |
| **Fecha** | **Mostrar fecha** (la del último periodo devuelto), **Fuente**. | Activado, 14 px |
| **Información emergente** | **Mostrar información emergente** en el área de tendencia: periodo, valor real y objetivo. | Activado |
| **Espaciado** | Espacio alrededor del área de tendencia. Si no se define, el área empieza debajo del valor, la segunda línea y la fecha, para que los picos no pasen por detrás del texto. | Automático |

La segunda línea tiene dos formas, las dos con la **Unidad** y los **Decimales** del valor destacado:

- *Objetivo: 317,333.60 -18.80%*: el objetivo y la diferencia respecto a él. **Texto de etiqueta** sustituye la palabra *Objetivo*.
- *Período anterior: 268,883.46 -4.17%*: se usa cuando la base es el valor anterior. El cambio es (último − anterior) ÷ \|anterior\|, con cuatro decimales como máximo, y no aparece si el valor anterior es 0; “-” significa que no hay valor anterior. **Texto de etiqueta** no afecta a esta línea; **Mostrar** y **Fuente**, sí.

A diferencia de las tarjetas de medida y los indicadores, esta tarjeta toma la unidad y los decimales solo de **Valor de marcador**. El cuadro de diálogo **Formato** del campo de **Valor real** no cambia lo que muestra. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/).

## Interacción

La tarjeta no responde a los clics: no aplica filtros cruzados a otros componentes, no profundiza ni abre **Ver detalle**, y no tiene menú del punto de datos. En **Acciones** solo hay **Actualización de datos** y **Eventos** (**Evento de pre-fetch** y **Evento de pre-ejecución**); no hay ajustes de **Interacciones**.

## Si faltan datos del último periodo

Cuando el último periodo devuelto tiene objetivo pero no valor real, la tarjeta puede mostrar un valor real anterior y su objetivo con la fecha del último periodo. Compruebe juntos la fecha y el valor real en **Más › Vista previa de los datos**, en el componente. Filtre para dejar solo los periodos completos, o use una tabla que muestre de forma explícita el valor que falta, y no tome el valor destacado como el resultado del último periodo. Un mes en curso con los datos a medio cargar tampoco es comparable con un mes completo, salvo que esa sea la pregunta.

::: details Abrir informes creados antes de la 10.00
- Los ajustes de estilo guardados y el **Objetivo fijo** se aplican ahora al abrir el informe. Las versiones anteriores volvían a los valores predeterminados al reabrirlo, así que esas tarjetas pueden verse distintas.
- Una tarjeta que nunca guardó su propio **Texto de etiqueta** muestra ahora *Objetivo* en lugar de *Etiqueta de objetivo*.
:::

Para un valor agregado de todo el periodo seleccionado, use una [Tarjeta de medida](/documentation/Visualization/Measure/); si los lectores necesitan un eje completo y ver la tendencia con precisión, un gráfico de [Línea](/documentation/Visualization/Line-Chart/).
