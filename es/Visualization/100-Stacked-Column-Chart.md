---
source: 07a3c281a6
title: Columnas y barras apiladas al 100 %
description: Compare la composición de varias categorías con columnas o barras horizontales normalizadas al 100 %. Etiquetas de proporción, información emergente con valores y tratamiento de los negativos y los ceros.
---

# Columnas y barras apiladas al 100&nbsp;%

Cada columna o barra representa el total de su categoría, y cada segmento, la proporción que aporta. Sirven para comparar la composición de categorías con totales distintos. Que dos columnas midan lo mismo no significa que las ventas sean iguales; si importan los totales absolutos, use [columnas o barras apiladas](/documentation/Visualization/Stacked-Column-Chart/).

## Columna o barra

Los dos gráficos están en **Componentes › Gráficos › Columnas y barras** y, salvo por la orientación, funcionan igual. Elija las barras si los nombres de las categorías son largos.

| | **Columna apilada 100%** | **Barra apilada al 100 %** |
| --- | --- | --- |
| Cuadro de la categoría | **Eje X** | **Eje Y** |
| **Posición** de las etiquetas de datos | **Dentro arriba** (predeterminado), **Dentro**, **Dentro abajo** | **Dentro izquierda** (predeterminado), **Dentro**, **Dentro derecha** |
| Eje de valores | **Eje Y**, fijo de 0 a 100&nbsp;% | **Eje X**, fijo de 0 a 100&nbsp;%; **Eje X › Mostrar nombre del eje** muestra su título (el nombre de la medida), activado en los gráficos nuevos y desactivado en informes anteriores |
| Ajustes solo de las barras | – | **Configuración de barras › Margen derecho** (vacío = automático, **0** = sin margen), **Eje Y › Ancho de etiqueta** (de 40 a 800 px; predeterminado, 50 px) |

**Configuración de barras › Espaciado entre barras (%)** (predeterminado, 20) y **Esquinas redondeadas** (predeterminado, **Ninguno**) están en los dos.

## Crear un gráfico de composición de ventas

1. En **Componentes › Gráficos › Columnas y barras**, haga clic en **Columna apilada 100%** o en **Barra apilada al 100 %** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**. Arrastre los campos a los cuadros de la pestaña **Datos**, o haga clic en **+** debajo de un cuadro y elija un campo.
3. Limite **Filtros** a un periodo definido, por ejemplo Year = 2025. Mantenga los meses en orden cronológico e incluya el año si compara varios.

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Eje X** (columna) o **Eje Y** (barra) | Month | Una columna o barra por miembro. |
| **Leyenda** | Region | Un segmento por miembro. |
| **Medidas** | Net Sales | Valor con el que se calcula cada proporción. |
| **Tooltips** | Order Count | Valores adicionales en la información emergente; no se dibujan. |

Use una sola medida dividida por un campo en **Leyenda**, o bien varias medidas que sean partes distintas de un mismo total. No apile un total junto con sus componentes. Con varias medidas, **Leyenda** y **Color** no están disponibles.

Lea cada segmento como la proporción dentro de su categoría: 30 de 100 y 300 de 1000 ocupan por igual el 30&nbsp;%. La normalización elimina a propósito las diferencias de volumen, y todas las categorías pueden parecer igual de importantes. Si el volumen cuenta, deje el valor original en la información emergente o añada otro gráfico con los totales.

## Etiquetas, información emergente y valores copiados

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Etiquetas de datos › Mostrar** | Muestra etiquetas en los segmentos. | Desactivado |
| **Etiquetas de datos › Contenido** | **Porcentaje** (proporción de la columna o barra) o **Valor** (el de la medida). | **Porcentaje** |
| **Etiquetas de datos › Posición** | Consulte [Columna o barra](#column-or-bar). | **Dentro arriba** / **Dentro izquierda** |
| **Etiquetas de datos › Fuente** | Tamaño, color, negrita, cursiva. | – |
| **Información emergente › Mostrar información emergente** | Activa o desactiva la información emergente de los datos. | Activado |

![Columnas apiladas al 100 % en Vista previa: proporción de Net Sales de cada Category L1 en cada Region, con etiquetas de porcentaje](../images/current/percent-stacked-column-labels.jpg)

- Estos gráficos no tienen **Unidades de visualización**, **Decimales**, **Mostrar total** ni **Ocultar etiquetas por debajo de (%)**. El formato de los valores originales se define en **Formato**, en la medida.
- La información emergente muestra la proporción seguida del valor, por ejemplo *34.5% (334,626.13)*.
- Clic derecho › **Copiar valor** copia lo que muestra la etiqueta: la proporción de forma predeterminada, o el valor si **Contenido** es **Valor**.
- Las etiquetas que no caben en su segmento se ocultan. En los gráficos nuevos, el texto de la etiqueta es oscuro o claro según el color del segmento. Consulte [Etiquetas de datos](/documentation/Visualization/Clustered-Column-Chart/#data-labels).

## Valores negativos y ceros

- Las proporciones se calculan sobre la suma de los valores **absolutos** de la categoría. Los segmentos negativos se dibujan al otro lado del 0 (por debajo en las columnas, a la izquierda en las barras) y el eje se amplía hasta la categoría más negativa. Sin valores negativos, el eje va de 0 a 100&nbsp;%.
- En un segmento negativo, la información emergente dice, por ejemplo, *-33.3% del total en valor absoluto (-50)*. En una categoría cuyos valores son todos 0, *Todos los valores son 0 (0)*.
- Lo mismo vale para un campo de fecha en un eje X continuo.
- Si una proporción no es la esperada, revise las series incluidas, los valores vacíos y si hay valores negativos.

## Eje y leyenda

- El eje de valores es fijo, de 0 a 100&nbsp;% (se amplía más allá del 0 si hay negativos), y no tiene cuadros de mínimo ni máximo.
- Ocultar una serie en la leyenda no recalcula las demás: los segmentos restantes conservan su proporción sobre todas las series y ya no llenan la columna o la barra. Muestre todas las series para comparar columnas completas.
- **Esquinas redondeadas** (**Estilo › Configuración de barras**) redondea solo el extremo exterior de cada pila.
- **Análisis** ofrece líneas de valor fijo (0–100) y bandas, pero no líneas estadísticas; consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).
- Al cambiar de columna a barra o al revés, los ajustes del eje y de las etiquetas pasan al eje correspondiente; consulte [Cambiar entre columnas y barras](/documentation/Visualization/Clustered-Column-Chart/#switch-between-column-and-bar-charts).

::: details Abrir informes creados antes de la 10.00
- Los segmentos negativos antes se ocultaban; ahora se dibujan al otro lado del 0 y el eje se amplía.
- Las etiquetas que no caben en su segmento ahora se ocultan.
- Barras apiladas al 100&nbsp;%: el cuadro de la categoría se llama ahora **Eje Y** (antes, *X-Axis*); el campo es el mismo.
:::

Ver también: [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/) · [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
