---
source: 9190338d53
title: Tarjeta de medida
description: Muestre una cifra clave con hasta dos comparaciones, el color favorable o desfavorable según la dirección de la medida, un formato numérico para cada valor y un texto para los valores vacíos.
---

# Tarjeta de medida

Muestra en grande un resultado agregado, con hasta dos comparaciones. Sirve para un total, una tasa o un promedio cuyo alcance esté claro, por ejemplo las ventas netas del año seleccionado. Si los lectores necesitan además la tendencia, use una [Tarjeta de tendencia KPI](/documentation/Visualization/KPI-Trend-Card/).

## Crear una tarjeta de resultado frente a objetivo

1. Añada **Componentes › Gráficos › Tarjetas y KPI › Tarjeta de medida** (la nueva mide 260 × 160 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Net Sales en **Medida**.
3. Si quiere, ponga Sales Target en **Comparación #1** y una medida de ventas del año anterior en **Comparación #2**.
4. Limite **Filtros** al periodo y a la población previstos.
5. Compruebe cada medida por separado antes de dar formato a la comparación.

| Cuadro | Contenido |
| --- | --- |
| **Medida** | El valor principal. El título automático nombra solo esta medida. |
| **Comparación #1**, **Comparación #2** | Medidas de referencia. Cada una se compara con el valor principal. |
| **Eje de tiempo** | Campo de fecha opcional. A través de él, un filtro **Fecha** de la página configurado para filtrar por **Eje temporal** filtra la tarjeta; consulte [Fecha](/documentation/Visualization/Datepicker/). No crea ninguna comparación. |
| **Filtros** | Filtros del componente. |

Las comparaciones salen solo de las medidas que haya en sus cuadros. Una medida en Comparación #2 es “el año anterior” solo si la medida del modelo calcula el año anterior. El resultado y la referencia deben tener unidades y alcance compatibles.

![Pestaña Datos de la tarjeta de medida: Net Sales en Medida y una medida calculada Previous Month en Comparación #1](../images/current/measure-card-data.png)

## Elegir qué muestra cada comparación

Abra **Estilo › Comparación #1** o **Comparación #2**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Mostrar nombre** | Muestra después del valor el nombre de la medida de comparación. | Activado |
| **Tipo de valor** | **Valor**: el de referencia. **Cambio**: valor principal − referencia. **Crecimiento %**: (valor principal − referencia) ÷ \|referencia\|. | **Crecimiento %** |
| **Fuente**, **Alinear** | Estilo del texto y alineación horizontal. | – |

**Crecimiento %** divide por el valor absoluto de la referencia, de modo que el signo conserva su sentido con una referencia negativa: −50 frente a −100 es +50&nbsp;%. Si la referencia es 0, no se muestra ninguna tasa de crecimiento.

![Tarjeta de medida en Vista previa: Net Sales de Nov 2025 con un Crecimiento % de +28.27% en verde frente a la comparación Previous Month](../images/current/measure-card-growth.jpg)

## Dar formato a los números

La unidad, los decimales, el prefijo y el sufijo se definen en el cuadro de diálogo del formato de datos, no en la pestaña Estilo. En **Datos**, haga clic en ⋮ en la medida de **Medida** y elija **Formato**. Una tarjeta nueva empieza con la unidad **Automático** y 2 decimales, así que 11.086.000 se muestra como *$11.09M* si el formato del modelo lleva el prefijo $.

![Cuadro de diálogo Formato de Net Sales: Número, unidad Automático, 1 decimal, prefijo $ y la vista previa $11.1M](../images/data-format-dialog.png)

Cada comparación tiene su propio **Formato**, en su campo de **Comparación #1** o **Comparación #2**. Si no se define, la comparación se escribe como el valor principal, de modo que a un valor principal de 5.09M no le sigue un −1,193,942.21. **Cambio** usa el formato de la comparación cuando lo tiene. **Crecimiento %** usa siempre un formato de porcentaje. El valor completo se ve en la información emergente. Consulte [Formato de datos](/documentation/Visualization/Display-Units/#data-format).

**Estilo › Medida** define solo la **Fuente** (28 px de forma predeterminada) y la alineación, **Alinear** (izquierda), del valor principal.

Una tarjeta de una versión anterior conserva las unidades de visualización y los decimales que tenía en la pestaña Estilo, y el cuadro de diálogo **Formato** se abre con ellos.

## Definir la dirección favorable

En **Estilo › Color de comparación**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Dirección de comparación** | **Más alto es mejor** (ventas), **Más bajo es mejor** (costo, tiempo de respuesta, tasa de defectos), **Según la medida**, **Neutral** (sin valoración). | **Según la medida** en las tarjetas nuevas, **Más alto es mejor** en informes anteriores |
| **Color de cambio favorable** | Color de un cambio favorable. | Verde |
| **Color de cambio desfavorable** | Color de un cambio desfavorable. | Rojo |

- La flecha indica si el número sube o baja; el color, si ese cambio es favorable. En una métrica que es mejor cuanto más baja, la flecha hacia abajo es verde.
- **Según la medida** usa la **Dirección** que tiene la medida en el modelo (consulte [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)). Una medida sin dirección se trata como **Más alto es mejor**.
- Los valores iguales van en gris y sin flecha. **Neutral** va en gris y con flecha.
- Si el color del estado parece erróneo, revise **Dirección de comparación** y la **Dirección** de la medida en el modelo antes de intercambiar los colores.

## Diseño, reglas de color y valores vacíos

| Ajuste | Efecto |
| --- | --- |
| **Diseño › Diseño** | **Predeterminado**, **Derecha** (comparaciones junto al valor principal) o **Inferior** (comparaciones una al lado de otra, debajo). En **Derecha** e **Inferior**, el nombre de una comparación que no cabe pasa a la línea siguiente; los números se quedan en una sola línea. |
| **Colores de los datos › Valor principal** | Reglas de color para el valor principal, también cuando es 0. No tienen el selector de valor o porcentaje, porque la tarjeta tiene un único valor. Consulte [Formato condicional](/documentation/Visualization/Conditional-Colors/). |
| **Datos vacíos › Valor vacío como** | Texto que aparece cuando el valor principal está vacío, por ejemplo — o 0, también si la consulta no devuelve filas. La tarjeta se dibuja entonces con ese texto y las comparaciones en blanco, en lugar del mensaje de falta de datos. Déjelo vacío para que aparezca el mensaje. Es el mismo ajuste que **Valores vacíos como**, en el menú del campo de la medida. |

Las demás opciones de **Datos vacíos** se describen en [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/).

::: details Abrir informes creados antes de la 10.00
- **Crecimiento %** muestra ahora el signo correcto con una referencia negativa, y los valores iguales van en gris en lugar de en el color favorable.
- Un título automático que nunca se modificó nombra ahora solo la medida principal.
:::
