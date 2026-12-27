---
source: 3e9abdc1a3
title: Diagrama de caja
description: Compare la dispersión de una medida entre observaciones, por grupos si lo necesita. La granularidad de la muestra, las reglas de los bigotes, los grupos pequeños, los valores atípicos, la información emergente y el formato.
---

# Diagrama de caja

Compara la dispersión de una medida entre observaciones, que se pueden separar en grupos: por ejemplo, cómo se distribuyen las ventas de las tiendas de cada región, y no solo el total regional. El diagrama de caja es una novedad de la versión 10.00.

## Elegir primero la observación

1. En **Componentes › Gráficos › Distribución y correlación**, añada **Diagrama de caja** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Product en **Muestra**, Region en **Grupo** y Net Sales en **Medida**.
3. Configure **Filtros**, por ejemplo Year = 2025. Cada producto aporta como una observación sus ventas en la región durante ese periodo.
4. Añada campos de apoyo en **Tooltips** si hacen falta. Sin **Grupo**, hay una sola caja.

| Cuadro | Admite | Observaciones |
| --- | --- | --- |
| **Muestra** | Una dimensión, obligatoria | Cada miembro es una observación. Mientras esté vacío, el gráfico queda sin configurar y no ejecuta ninguna consulta. |
| **Grupo** | Una dimensión, opcional | Una caja por miembro. No se puede profundizar. |
| **Medida** | Una medida | El valor de cada muestra. |
| **Tooltips** | Campos opcionales | Aparecen solo en la información emergente de los valores atípicos y de los puntos, no en la de la caja. |

No hay cuadro **Color**. **Muestra** define la granularidad de la observación: con Store se obtiene una distribución de valores por tienda; con un identificador de pedido, otra distinta. El gráfico no usa las filas de origen una a una, salvo que el campo de Muestra sea así de detallado. No ponga un límite de filas en Muestra: quita observaciones sin avisar y cambia la distribución.

![Las mismas filas de detalle de dos formas: el diagrama de dispersión y el de caja las agregan a un valor por miembro de Marcador o Muestra y las dividen por Leyenda o Grupo; el histograma agrupa en intervalos cada valor original y omite los vacíos. Debajo, cómo se dibuja una caja: cuartiles, mediana, bigotes de 1,5 × RIC, valores atípicos y solo puntos si hay menos de 5 muestras](./images/observation-grain-flow.svg)

El ejemplo siguiente usa **Retail Chain Operations**, con **Product** en Muestra, **Region** en Grupo, **Net Sales** en Medida y **Year = 2025**. Cada observación son las ventas de 2025 de un producto en una región, así que todas las regiones tienen observaciones suficientes para una caja. Con **Store** en Muestra, la mayoría de las regiones tienen menos de cinco tiendas y aparecen como puntos sueltos, que no son valores atípicos.

![Diagrama de caja con Product en Muestra, Region en Grupo y Net Sales en Medida: cada región forma una caja](../images/current/box-plot-product-data.jpg)

Un diagrama de caja nuevo mide 400 × 300 px y tiene **Unidades de visualización** en **Automático**.

## Leer la caja

La caja va del cuartil inferior al superior y abarca la mitad central de las observaciones; la línea interior marca la mediana. Los cuartiles se calculan con interpolación lineal (el método de QUARTILE.INC de Excel). Las muestras vacías no cuentan. Un grupo con menos de **5** muestras se dibuja solo con puntos, y su información emergente dice *Menos de 5 muestras; solo se muestran puntos*.

Abra **Estilo › Caja › Bigotes**:

| Regla | Los bigotes terminan en | Valores atípicos |
| --- | --- | --- |
| **1,5 × RIC** (predeterminado) | Las muestras más extremas situadas a no más de 1,5 veces el rango intercuartílico de los cuartiles. | Las muestras que quedan más allá. |
| **Mínimo a máximo** | Las muestras menor y mayor. | Ninguno. |
| **Percentil 5 a 95** | Los percentiles 5 y 95: el 90&nbsp;% central. | Las muestras que quedan fuera, así que casi siempre hay alguna. |
| **Percentil 10 a 90** | Los percentiles 10 y 90: el 80&nbsp;% central. | Como en la fila anterior. |

![Ajustes de Caja y reglas de los bigotes](../images/current/box-plot-whiskers.jpg)

Use la misma regla en todos los grupos que compare. Un punto marcado como atípico no es necesariamente un error en los datos.

## Ajustes importantes

Todos están en la pestaña **Estilo**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Caja › Orientación** | Cajas en **Vertical** o en **Horizontal**. En horizontal, **Valor mínimo del eje Y** y **Valor máximo del eje Y** se aplican al eje de valores, que es el horizontal. | Vertical |
| **Caja › Color de la caja**, **Color del borde** | El relleno, y el color del contorno, la línea de la mediana y los bigotes. Son colores fijos, ajenos a la paleta de la página. | Azul claro, azul |
| **Caja › Grosor del borde** | De 1 a 4 px. | 1,5 px |
| **Caja › Ancho de la caja** | Parte del espacio de cada grupo, del 10 al 90&nbsp;%. | 50&nbsp;% |
| **Caja › Mostrar media** | Marca la media con un rombo. | Desactivado |
| **Valores atípicos › Mostrar valores atípicos** | Dibuja como puntos las muestras situadas fuera de los bigotes. Ocultarlas no cambia las estadísticas. | Activado |
| **Valores atípicos › Tamaño de atípicos**, **Color de atípicos** | De 3 a 14 px; color de los puntos. | 6 px, rojo |
| **Valores atípicos › Unidades de visualización**, **Decimales** | Formato de todos los números de la información emergente: estadísticas de la caja, valores atípicos y puntos de los grupos pequeños. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los gráficos nuevos |

En la pestaña **Análisis** se pueden añadir líneas de valor fijo y bandas, pero no líneas estadísticas. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

## Información emergente

| Con el puntero sobre | Se ve |
| --- | --- |
| Una caja | El grupo, **Muestras**, **Máximo**, **Cuartil superior**, **Mediana**, **Cuartil inferior**, **Mínimo**, **Media** (si se muestra) y **Valores atípicos** (cuántos hay). |
| Un valor atípico o un punto | El grupo, la muestra, **Valor** y los campos de **Tooltips**. |

**Máximo** y **Mínimo** son las muestras mayor y menor, no los extremos de los bigotes, que no figuran en la lista. Al hacer clic en una caja quedan resaltados los valores atípicos y la media de ese grupo.

## Resultado del ejemplo

En el ejemplo, la información emergente de la caja de East China muestra **54 muestras**, una mediana de **15.62K**, cuartiles inferior y superior de **8.05K / 25.79K**, un máximo de **45.33K** y **0 valores atípicos**; South China y Southwest China tienen valores atípicos por encima de los bigotes. Son los valores redondeados que muestra el gráfico.

![Diagrama de caja en Vista previa con Product en Muestra: la información emergente de la caja de East China indica Muestras, Máximo, los cuartiles, Mediana, Mínimo y Valores atípicos](../images/current/box-plot-product-preview.jpg)

- Los grupos pequeños aparecen como puntos y no como caja: mire cuántas muestras tienen antes de comparar su dispersión.
- Todas las cajas se reducen a una línea: compruebe si las observaciones son de verdad idénticas o si el campo de Muestra es demasiado general.
- Hay demasiados grupos en el eje: no hay barra de desplazamiento, y el límite de puntos de datos cuenta las cajas y los puntos. Filtre para dejar menos grupos.

Ver también: [Histograma](/documentation/Visualization/Histogram-Chart/), para la forma de una sola distribución · [Diagrama de dispersión](/documentation/Visualization/Scatter-Plot/), para comparar dos medidas observación por observación · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)
