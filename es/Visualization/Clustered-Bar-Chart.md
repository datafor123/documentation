---
source: dfdb50d5a8
title: Barras agrupadas
description: Ordene y compare categorías de nombre largo con barras horizontales. Posición de las etiquetas, margen derecho y ancho de las etiquetas de categoría.
---

# Barras agrupadas

Barras horizontales, una junto a otra, medidas desde una base común en cero. Úselas para clasificaciones y para categorías con nombres largos o muchos miembros, por ejemplo las ventas netas por tienda. Con pocas categorías de nombre corto, o con periodos en el eje, son mejores las [columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).

## Crear una clasificación de ventas

1. En **Componentes › Gráficos › Columnas y barras**, haga clic en **Barras agrupadas** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**. Arrastre los campos a los cuadros de la pestaña **Datos**, o haga clic en **+** debajo de un cuadro y elija un campo.
3. Limite **Filtros** a un periodo definido, por ejemplo Year = 2025.
4. Ordene con el menú **⋮** del campo de Eje Y para que el valor más alto quede donde los lectores lo esperan; consulte [Ordenar los datos](/documentation/Analysis/Sorting/).

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Eje Y** | Region | Una fila de barras por miembro. |
| **Leyenda** | Product Category | Opcional. Una barra por miembro dentro de cada fila. |
| **Múltiplos pequeños** | Store Type | Opcional. Un gráfico de barras pequeño por miembro, todos con la misma escala. Consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Una o varias medidas que comparar. |
| **Tooltips** | Order Count | Valores adicionales en la información emergente; no se dibujan. |

Con varias medidas, **Leyenda** y **Color** no están disponibles; cada medida tiene su propio color. Para un importe y una tasa, use un gráfico [Combinado](/documentation/Visualization/Combo-Chart/).

![Barras agrupadas en Vista previa: Net Sales por Store, de mayor a menor, con etiquetas de datos a la derecha de las barras](../images/current/clustered-bar-store-ranking.jpg)

## Ajustes propios de las barras

En los gráficos de barras, el **Eje X** es el de valores, y el **Eje Y** lleva los nombres de las categorías.

| Grupo › opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Configuración de barras › Espaciado entre barras (%)** | Separación entre filas, como parte de la altura de la fila (5–90). | 50 |
| **Configuración de barras › Esquinas redondeadas** | **Ninguno**, 2px … 64px. | **Ninguno** |
| **Configuración de barras › Margen derecho** | Espacio en px a la derecha del área de trazado. Vacío = automático; **0** = sin margen. | Vacío (**Automático**) |
| **Etiquetas de datos › Posición** | **Automática**, **Dentro izquierda**, **Dentro**, **Dentro derecha**, **Derecha**. | **Dentro izquierda** |
| **Eje X › Escala** | Unidad de las marcas: **Automático**, **K**, **M**, **B**, **T**, **%**. | **Automático** |
| **Eje X › Valor mínimo del eje X**, **Valor máximo del eje X** | Límites fijos. Vacío = automático, desde 0. | Vacío |
| **Eje Y › Ancho de etiqueta** | Ancho de las etiquetas de categoría (de 40 a 800 px). Los nombres más largos se cortan con “...”; aumente este valor o el ancho del gráfico. | 50 px |
| **Eje Y › Mostrar nombre del eje**, **Nombre del eje** | Título del eje de categorías. Vacío = el campo de Eje Y. | Activado |

- Con **Posición** = **Derecha**, el margen derecho automático se calcula a partir de la etiqueta más ancha ya con formato, así que las etiquetas largas no se cortan en el borde. Si las etiquetas se montan sobre el borde derecho o la barra de desplazamiento, borre el valor de **Margen derecho** para que se calcule automáticamente.
- Las etiquetas que no caben dentro de su barra se ocultan. Con la posición predeterminada, **Dentro izquierda**, pueden desaparecer las de las barras cortas; elija **Derecha** si hay muchas.
- **Etiquetas de datos › Unidades de visualización** está en **Automático** en los gráficos nuevos. La fuente, los decimales y las demás opciones son las de las [columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/#style-settings).

El eje de valores incluye siempre el 0, los límites fijos no se aplican si el mínimo no es menor que el máximo, y al ocultar una serie la escala del eje se recalcula; consulte [Eje de valores](/documentation/Visualization/Clustered-Column-Chart/#value-axis). Al cambiar a columnas, los ajustes de los ejes pasan al eje correspondiente; consulte [Cambiar entre columnas y barras](/documentation/Visualization/Clustered-Column-Chart/#switch-between-column-and-bar-charts).

::: details Abrir informes creados antes de la 10.00
- **Eje X › Escala** no tenía efecto en los gráficos de barras; la unidad guardada en un informe antiguo ahora se aplica.
- **Margen derecho** = 0 ahora quita el margen, y al vaciar el cuadro se vuelve de inmediato al espacio automático.
- Los ejes de valores automáticos empiezan ahora en 0, y las etiquetas que no caben dentro de su barra se ocultan.
:::

Ver también: [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/) · [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
