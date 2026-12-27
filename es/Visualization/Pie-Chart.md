---
source: 2d4e42b500
title: Pastel
description: Muestre cómo unas pocas categorías forman un total. Disposición de los datos, ordenación, agrupación de los sectores pequeños, contenido y ajuste de las etiquetas, y cálculo de las proporciones de la información emergente.
---

# Pastel

Muestra cuánto aportan a un total unas pocas categorías. Use valores aditivos y no negativos, como ventas o unidades. Si hay muchas categorías o sus valores son parecidos, se lee mejor un gráfico de barras.

## Crear la proporción de ventas por región

1. En **Componentes › Gráficos › Proporción**, añada **Pastel** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Region en **Leyenda** y Net Sales en **Medidas**. Cada región pasa a ser un sector.
3. Configure **Filtros**, por ejemplo Year = 2025. Añada valores de apoyo en **Tooltips** si hacen falta.
4. Compruebe los nombres y los valores de los sectores antes de ocuparse del estilo.

![Campos del gráfico de pastel y proporción de ventas de cada región](../images/current/pie-data.jpg)

Los datos se pueden disponer de dos maneras:

| Disposición | Qué forma un sector |
| --- | --- |
| Un campo en **Leyenda** y una medida | Cada miembro del campo de Leyenda. |
| Ningún campo en Leyenda y varias medidas | Cada medida. Use solo medidas que sean partes distintas de un mismo conjunto. |

Con un campo en Leyenda, el gráfico admite una sola medida. No ponga los ingresos y el beneficio como sectores de un mismo total: se solapan. Para dar color a los sectores mediante **Color**, ponga ahí el mismo campo de categoría.

El gráfico de pastel nuevo mide 400 × 300 px y tiene **Contenido de la etiqueta** en *Nombre y porcentaje*, **Ordenar por valor** y **Agrupar sectores pequeños** activados, y las **Unidades de visualización** de las etiquetas de datos en **Automático**. Los de informes de versiones anteriores conservan *Nombre*, sin ordenar, sin agrupar y con **Según el formato de la medida**.

## Ajustes importantes

![Ajustes de tipo, orden y sectores pequeños del gráfico de pastel](../images/current/pie-type.jpg)

Todos están en la pestaña **Estilo**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Área de trazado › Diámetro** | Tamaño del pastel, como porcentaje del lado más corto del componente (10–100&nbsp;%). | 75&nbsp;% |
| **Área de trazado › Ancho del anillo** | Ancho del anillo, como porcentaje del radio (5–100&nbsp;%). Con valores menores, la dona es más fina; con 100&nbsp;%, el pastel es macizo. | 100&nbsp;% |
| **Tipo › Tipo de pastel** | **Convencional/Dona**, **Rosa de radio** o **Rosa de área**. En las rosas varía también el radio, así que no se leen como los sectores de radio igual. | Convencional/Dona |
| **Tipo › Ordenar por valor** | El sector mayor va primero. Prevalece el orden o el límite de filas definido en el panel Datos, y el sector agrupado va siempre al final. Desactivado = orden de la consulta. | Activado en los nuevos |
| **Tipo › Agrupar sectores pequeños** | Reúne en un solo sector, al final, los que quedan por debajo del umbral. | Activado en los nuevos |
| **Tipo › Agrupar por debajo de** | Proporción que sirve de umbral, del 1 al 20&nbsp;%. | 3&nbsp;% |
| **Tipo › Nombre del sector agrupado** | Nombre del sector agrupado. Vacío = *Otros*. | Otros |
| **Tipo › Color del sector agrupado** | Color del sector agrupado. | Gris neutro |
| **Etiquetas de datos › Mostrar**, **Fuente** | Etiquetas sobre los sectores o junto a ellos. | Activado |
| **Etiquetas de datos › Posición** | **Exterior** o **Interior**. Las interiores son blancas, salvo que defina un color de fuente. | Exterior |
| **Etiquetas de datos › Contenido de la etiqueta** | **Nombre**, **Valor**, **Porcentaje**, **Nombre y valor**, **Nombre y porcentaje**, **Valor y porcentaje**, **Nombre, valor y porcentaje**. | Nombre y porcentaje en los nuevos; si no, Nombre |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Formato del valor. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los nuevos |
| **Etiquetas de datos › Decimales del porcentaje** | **Automático** (2), o de 0 a 4. Vale para las etiquetas y la información emergente. | Automático |
| **Etiquetas de datos › Proporción mínima** | Los sectores por debajo de esta proporción (0–30&nbsp;%) no llevan etiqueta. El sector sigue en el gráfico. | 1&nbsp;% |

## Agrupar los sectores pequeños

- Los sectores se comparan por su proporción del total en valor absoluto. El sector agrupado toma el color definido para él; los demás conservan el suyo.
- Su información emergente muestra *Otros (N elementos)*, el total, la proporción y *Los 5 mayores*, con el nombre y el valor de hasta cinco miembros.
- El sector agrupado no aplica filtros cruzados ni se puede profundizar en él.
- No se agrupa nada si solo hay un sector por debajo del umbral, si no hay campo en Leyenda (los sectores son medidas), si todos los valores son 0 o si la medida no se puede sumar (una agregación distinta de la suma o el recuento, como promedio, recuento distinto, máximo o mínimo). En este último caso, el interruptor sigue apareciendo activado.
- La agrupación afecta solo al dibujo; la vista previa de los datos y el filtro cruzado usan los miembros originales.

Esta agrupación reúne sectores que ya están en el resultado. Un límite de filas con **Agrupar el resto como «Otros»**, en cambio, reúne en la propia consulta los miembros que superan el límite. Consulte [Límite de filas: los N primeros o últimos](/documentation/Analysis/Top-Bottom-N/).

## Etiquetas y leyenda

- Las etiquetas exteriores nunca parten un número ni tapan la leyenda. Si no caben, el pastel se reduce (hasta el 40&nbsp;% de su radio) y después las etiquetas largas se cortan con “…” (el texto completo está en la información emergente). Si no caben ni tres caracteres, no se dibuja ninguna; agrande el componente para recuperarlas.
- Los nombres largos de la leyenda se acortan para que quepan (alrededor del 30&nbsp;% del ancho del componente), y el nombre completo se ve en la información emergente. Aunque la **Paginación** de la leyenda esté desactivada, la leyenda se pagina si en varias líneas ocupara más de la mitad del gráfico. Consulte [Leyendas](/documentation/Visualization/Legends/).
- Los nombres de miembros que contienen “~”, como *18~25*, se muestran completos.

## Entender el denominador

La proporción de la información emergente se calcula sobre los sectores del resultado. Si eso no equivale a una proporción normal, el texto lo dice:

| Texto de la información emergente | Cuándo |
| --- | --- |
| *-50 (25% del total en valor absoluto)* | Hay valores negativos. Los sectores se dibujan por su valor absoluto; las etiquetas de datos no llevan esta aclaración. |
| *4.93% de los segmentos mostrados* | Hay elementos de la leyenda ocultos, o un límite de filas sin **Agrupar el resto como «Otros»**. |

Sin un campo en Leyenda, la información emergente de cada medida muestra también su proporción, por ejemplo *3,007,229.54 (34.64%)*.

Si todos los valores son 0, el pastel es un anillo gris claro con *Todos los valores son 0* en el centro. Si todos están vacíos, aparece el mensaje de falta de datos; una mezcla de vacíos y ceros cuenta como todo ceros. Consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/).

En el ejemplo, a East China le corresponde el 30,63&nbsp;% de las ventas de 2025 que se muestran. Sitúe el puntero sobre un sector para ver sobre qué base se calcula el porcentaje. Los filtros quitan partes del total, así que indique con claridad qué abarca el gráfico. Si hay valores negativos, no presente una proporción del total en valor absoluto como una participación normal en los ingresos; use un gráfico de barras o de cascada.

::: details Abrir informes creados antes de la 10.00
- **Proporción mínima** es ahora exacta: los sectores de entre el 1,00&nbsp;% y el 1,11&nbsp;% que perdían la etiqueta con el ajuste del 1&nbsp;% vuelven a mostrarla.
- Un gráfico de pastel cuyos valores son todos 0 muestra ahora el anillo gris, en lugar de una zona en blanco.
:::

Ver también: [Donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/), para comparar la composición de varios grupos · [Mapa de árbol](/documentation/Visualization/Treemap/) y [Sunburst](/documentation/Visualization/Sunburst/), para categorías anidadas · [Colores y esquemas de colores](/documentation/Visualization/Colors/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)
