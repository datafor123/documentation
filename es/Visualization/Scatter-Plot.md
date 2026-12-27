---
source: 07c6409be4
title: Diagrama de dispersión
description: Represente una medida frente a otra para encontrar grupos, valores atípicos y relaciones. La granularidad de Marcador, el tamaño de las burbujas, las etiquetas de datos y la línea de referencia diagonal.
---

# Diagrama de dispersión

Compara dos medidas numéricas para encontrar grupos, observaciones inusuales y posibles relaciones. Cada punto representa un miembro del campo de **Marcador**.

## Crear una comparación de ventas y margen

1. En **Componentes › Gráficos › Distribución y correlación**, añada **Diagrama de dispersión** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Asigne los campos siguientes y limite después **Filtros** a un mismo periodo.

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Marcador** | Store | Define qué representa cada punto. |
| **Eje X** | Net Sales | Posición horizontal. |
| **Eje Y** | Gross Margin Rate | Posición vertical. |
| **Tamaño** | Número de pedidos, opcional | Tamaño de la burbuja, como tercera medida. |
| **Leyenda** | Region, opcional | Separa por color grupos de puntos. No se puede profundizar. |
| **Color** | Un campo, opcional | Colorea los puntos según este campo; el color de cada valor se define en el menú del campo. |
| **Tooltips** | Contexto, opcional | Valores adicionales que se ven al situar el puntero sobre un punto. |
| **Eje temporal** | Un campo de fecha, opcional | A través de este campo, un filtro **Fecha** de la página que filtre por el eje temporal filtra el gráfico; consulte [Fecha](/documentation/Visualization/Datepicker/). |

Use un identificador de tienda que distinga las que se llaman igual. Sin la granularidad prevista en Marcador, el gráfico muestra unos pocos puntos agregados en lugar de cada tienda. Las medidas se pueden arrastrar entre **Eje X**, **Eje Y** y **Tamaño**.

![Las mismas filas de detalle de dos formas: el diagrama de dispersión y el de caja las agregan a un valor por miembro de Marcador o Muestra y las dividen por Leyenda o Grupo; el histograma agrupa en intervalos cada valor original y omite los vacíos. Debajo, cómo se dibuja una caja: cuartiles, mediana, bigotes de 1,5 × RIC, valores atípicos y solo puntos si hay menos de 5 muestras](./images/observation-grain-flow.svg)

![Pestaña Datos del diagrama de dispersión: Store en Marcador, Region en Leyenda, Net Sales en Eje X, Gross Margin Rate en Eje Y y Order Count en Tamaño](../images/current/scatter-data.png)

![Diagrama de dispersión en Vista previa: una burbuja por tienda, Net Sales frente a Gross Margin Rate, con el tamaño según Order Count y el color según Region](../images/current/scatter-store-margin.jpg)

El título predeterminado enumera las medidas de X e Y, pero no la de Tamaño, por ejemplo *Net Sales, Gross Margin Rate por Store, Region*. El gráfico nuevo mide 400 × 300 px.

## Ajustes importantes

Todos están en la pestaña **Estilo**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Etiquetas de datos › Mostrar**, **Fuente** | Muestra el nombre de Marcador de cada punto. Las etiquetas se colocan donde no tapan otras burbujas y no salen del área de trazado. | Desactivado |
| **Burbuja › Tipo de tamaño** | Cómo se convierte la medida de Tamaño en el tamaño de la burbuja: **Lineal**, **Cuadrado** o **Logarítmica**. | Lineal |
| **Burbuja › Escala** | Escala general de las burbujas, del 2 al 90&nbsp;%. | 10&nbsp;% |
| **Burbuja › Leyenda de tamaño de burbuja** | Nota en la esquina superior derecha con el nombre de la medida de Tamaño, por ejemplo *Tamaño de burbuja: Orders*. | Activado |
| **Eje X**, **Eje Y** | Etiquetas, nombres y límites de los dos ejes de valores. El rango automático sigue los datos y no tiene que incluir el 0. | – |
| **Líneas de cuadrícula** | Líneas de cuadrícula de X e Y, y su estilo. | Activado |
| **Deslizador de zoom › Zoom** | Amplía una zona densa. | Desactivado |
| **Información emergente › Mostrar información emergente** | Activa o desactiva la información emergente. | Activado |

Los puntos se colorean con las mismas reglas que los demás gráficos: el campo de **Color** y sus colores, los colores de miembros coherentes en toda la página y la paleta definida en el propio gráfico, que prevalece sobre la de la página; consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/). En este gráfico, el menú de una medida no ofrece color de serie, porque X, Y y Tamaño son ejes y no series. Los informes anteriores a la 10.02 dibujaban los puntos solo con la paleta de la página, en el orden de la leyenda, así que sus colores pueden cambiar al abrirlos ahora.

El diagrama de dispersión no tiene Unidades de visualización: el formato de los ejes se define en **Formato**, en la medida. En la pestaña **Análisis** se pueden añadir líneas (de valor fijo o de una estadística; una estadística de la medida X da una línea vertical), bandas y una **Diagonal** (y = x). Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

## Cómo se colocan las etiquetas

Cada etiqueta prueba a la izquierda, a la derecha, encima y debajo de su punto, y después en las cuatro diagonales. Se queda en la primera posición que no se superpone a otra burbuja o etiqueta y no sale del área de trazado; si no hay ninguna libre, en la menos ocupada. Con más de 400 puntos, solo se evita que las etiquetas salgan del área de trazado. Las que aun así se superponen a otras etiquetas se ocultan. En un gráfico denso, use pocas etiquetas y deje la identidad y los valores en la información emergente.

## Leer el gráfico

Empiece por la dispersión general y examine después los valores atípicos uno a uno. Una tienda puede tener ventas altas y una tasa de margen baja; no es lo mismo que un importe de margen alto. Si usa Tamaño, explique qué representa en el título o en un texto de apoyo, y no lea el diámetro de la burbuja como un valor preciso.

Si los puntos se superponen, reduzca **Escala**, limite más los filtros o agrande el componente. Si muchos puntos comparten una coordenada, revise la agregación de la medida y los valores ausentes antes de concluir que la relación es real.

::: details Abrir informes creados antes de la 10.00
- Una línea de razón añadida con el antiguo menú Análisis aparece en la pestaña **Análisis** como **Diagonal**.
:::

Ver también: [Diagrama de caja](/documentation/Visualization/Box-Plot/) · [Histograma](/documentation/Visualization/Histogram-Chart/) · [Leyendas](/documentation/Visualization/Legends/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)
