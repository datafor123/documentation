---
source: 7f0e8ab346
title: Barras enfrentadas
description: Compare dos valores por categoría con barras que crecen a izquierda y derecha de una línea central, como hombres y mujeres por grupo de edad o este año y el anterior. Las dos combinaciones de campos, la posición de las etiquetas de categoría y la escala compartida.
---

# Barras enfrentadas

Cada categoría tiene dos barras horizontales, una hacia la izquierda y otra hacia la derecha de una línea central, con los nombres de las categorías en medio. Se comparan los dos lados fila por fila y, a la vez, se ve la forma de cada uno. Usos típicos:

- Una pirámide de población: habitantes por grupo de edad, hombres a la izquierda y mujeres a la derecha.
- Este año frente al anterior, por categoría de producto.
- Ventas en línea frente a ventas en tienda, por región.

Para comparar más de dos series, use [barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/); si los dos valores suman un total que importa, [barras apiladas](/documentation/Visualization/Stacked-Column-Chart/).

El gráfico está en **Componentes › Gráficos › Columnas y barras**.

![Barras enfrentadas con la población de Japón en 2024 por grupos de edad de cinco años: barras Male a la izquierda y Female a la derecha, con los grupos de edad en el centro, de 100+ arriba a 0–4 abajo; la información emergente de 30–34 muestra Male 3,196,480 y Female 3,052,432](./images/back-to-back-population.png)

El ejemplo tiene Age Group en **Eje Y**, las medidas Male y Female en **Medidas** y Year = 2024 en **Filtros**. Age Group está en orden **Descendente** (en su menú) para que el grupo de más edad quede arriba, como en una pirámide de población.

## Asignar los campos

El gráfico admite dos combinaciones de campos y reconoce ambas:

| | Dos medidas | Una medida y una leyenda |
| --- | --- | --- |
| **Eje Y** | Product Category | Age Group |
| **Leyenda** | vacío | Sex |
| **Medidas** | Net Sales 2025, Net Sales 2024 | Population |
| Lado izquierdo | La primera medida | El primer miembro del campo de leyenda |
| Lado derecho | La segunda medida | El segundo miembro |

- **Medidas** admite dos medidas como máximo, y **Leyenda**, un campo. Con dos medidas, los cuadros **Leyenda** y **Color** se ocultan.
- Para intercambiar los lados, arrastre las medidas para invertir su orden u ordene el campo de leyenda: en su menú, **Orden de clasificación › Personalizado…** permite arrastrar los miembros hasta su sitio.
- Si el campo de leyenda tiene más de dos miembros, solo se dibujan los dos primeros, y el gráfico lo indica encima de las barras. Filtre el campo para dejar los dos que quiera.
- Si un lado está vacío, el gráfico escribe ahí lo que falta: otra medida o un campo de leyenda, un campo de categoría o, cuando el campo de leyenda tiene un solo miembro con los filtros actuales, que el lado está vacío por ese motivo.
- **Tooltips** añade valores a la información emergente. **Filtros** limita los datos del gráfico.

Los valores se dibujan como números positivos en los dos lados: ni el eje de valores ni las etiquetas de datos ni la información emergente llevan signo menos. En lugar de una leyenda, el nombre de cada serie aparece encima de su mitad. Cada lado tiene un color, que se cambia con **Color** en el menú de la medida o del campo de leyenda.

## Ajustes

En **Estilo › Configuración de barras**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Posición de etiquetas de categoría** | **Centro**: los nombres ocupan una columna entre las dos mitades. **Izquierda**: los nombres van en el borde izquierdo y las dos mitades se juntan en la línea central, lo que conviene a los nombres largos. | **Centro** |
| **Misma escala en ambos lados** | Activado: las dos mitades usan una sola escala, de modo que dos barras igual de largas valen lo mismo. Desactivado: cada mitad tiene su propia escala y sus propias unidades automáticas. | Activado |
| **Espaciado entre barras (%)** | Separación entre filas, como parte de la altura de la fila (5–90). | 50 |
| **Esquinas redondeadas** | Esquinas del extremo exterior de cada barra. | **Ninguno** |

Desactive **Misma escala en ambos lados** solo con dos medidas de magnitud muy distinta, como ventas y número de pedidos; una barra corta en un lado no dice entonces nada del otro. Déjela activada en una pirámide de población o en una comparación entre años, donde se trata precisamente de comparar longitudes.

Los nombres de las categorías ocupan como máximo el 30&nbsp;% del ancho del gráfico; los más largos se cortan con puntos suspensivos. Use **Izquierda**, ensanche el gráfico o acorte los nombres en el modelo.

Las **Etiquetas de datos** funcionan como en las [barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/#settings-specific-to-bars). En la mitad izquierda, **Posición** se aplica en espejo, así que cada opción significa lo mismo en los dos lados: **Derecha** coloca la etiqueta justo después del extremo exterior de la barra; **Dentro izquierda**, dentro de la barra, junto a la línea central; **Dentro derecha**, dentro de la barra, en el extremo exterior.

## Interacción

- Sitúe el puntero sobre una fila para ver los dos valores en la misma información emergente.
- Haga clic en una barra para aplicar un [filtro cruzado](/documentation/Analysis/Cross-Filtering/) a los demás componentes por su categoría (y por su miembro de la leyenda).
- **Cambio de gráfico** lo convierte en barras agrupadas y al revés; los campos se quedan donde están.

Este gráfico no tiene el cuadro **Múltiplos pequeños** ni deslizador de zoom. Sí tiene la pestaña **Análisis**, pero sus líneas se miden solo en la mitad derecha: el promedio de la medida de la izquierda se dibuja en ese valor del lado derecho.

Ver también: [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/) · [Elegir un gráfico](/documentation/Visualization/Choose-a-Chart/) · [Leyendas](/documentation/Visualization/Legends/)
