---
source: 3bdf37070a
title: Sunburst
description: Muestre en anillos concéntricos las proporciones de varios niveles de una jerarquía. Campos, área de trazado, color según el nivel superior y etiquetas.
---

# Sunburst

Muestra una jerarquía en anillos concéntricos. Los segmentos interiores son los grupos más amplios; los exteriores, sus descendientes. El tamaño de un segmento representa la medida, y el recorrido desde el centro hacia fuera indica su lugar en la jerarquía.

## Crear una vista de la jerarquía

1. Añada **Componentes › Gráficos › Proporción › Sunburst** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Añada en **Eje** las dimensiones de la jerarquía, del nivel superior al inferior. Por ejemplo, Product Category, Product Subcategory y Product.
3. Ponga Net Sales en **Medida** y defina un periodo en **Filtros**.
4. Empiece con dos niveles. Añada otro solo si en el anillo exterior sigue habiendo sitio para etiquetas útiles.

Elija campos que formen en su modelo una jerarquía con sentido. Dos dimensiones sin relación pueden dar combinaciones, pero no por ello forman una jerarquía de negocio. Para leer el gráfico como partes de un total, use valores aditivos y no negativos: el valor de un segmento superior es la suma de sus hojas.

## Dar formato a los anillos y las etiquetas

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Posición › Horizontal**, **Vertical** | Posición del centro en el componente, en porcentaje. | 50&nbsp;%, 50&nbsp;% |
| **Área de trazado › Diámetro** | Tamaño del gráfico, del 50 al 100&nbsp;%. Deje sitio alrededor para las etiquetas. | 95&nbsp;% |
| **Área de trazado › Ancho del anillo** | Diámetro del hueco central, del 0 al 30&nbsp;%. Con 0 no hay hueco. | 0&nbsp;% |
| **Etiquetas de datos › Mostrar etiquetas** | Etiquetas de los segmentos. | Activado |
| **Etiquetas de datos › Fuente** | Fuente de las etiquetas. | |
| **Etiquetas de datos › Color según el nivel superior** | Los segmentos inferiores usan tonos del color de su nivel superior, de más oscuro a más claro, y así cada rama se lee como un grupo. Desactivado: cada segmento toma el color siguiente de la paleta. | Activado en los nuevos; desactivado en informes de versiones anteriores |
| **Etiquetas de datos › Etiquetas exteriores** | Coloca fuera del gráfico las etiquetas del anillo más externo; deje espacio suficiente. | Desactivado |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

![Sunburst en Vista previa: Category L1 en el anillo interior y Category L2 en el exterior, con Color según el nivel superior activado](../images/current/sunburst-category.jpg)

**Color según el nivel superior** sigue funcionando después de cambiar el esquema de colores; consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).

Mantenga activada la información emergente si hay segmentos demasiado estrechos para llevar etiqueta. No reduzca el texto de todo el gráfico hasta hacerlo ilegible solo para que aparezca el nombre de cada hoja. La información emergente de un segmento superior muestra su total con el mismo formato que las hojas, por ejemplo *2,508,880.81*.

Al cambiar el tamaño del componente, el gráfico se vuelve a centrar y se ajusta sin repetir la consulta, y se conserva el nivel de exploración actual.

## Leer una rama

Siga un segmento interior hacia fuera para ver cómo se reparte su aportación. Compare entre sí los segmentos del mismo nivel que salen de un mismo segmento superior. La proporción de un segmento sobre su nivel superior y su proporción sobre todo el gráfico responden a preguntas distintas: antes de citar un porcentaje, compruebe en la información emergente a cuál se refiere.

Si una rama parece demasiado grande, revise el orden de los campos y si la medida es aditiva. Si faltan hojas o no se leen, reduzca los niveles, filtre los datos o agrande el componente.

Para comparar la composición de varios grupos en paralelo, use [Donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/); para una jerarquía compacta en rectángulos, [Mapa de árbol](/documentation/Visualization/Treemap/).
