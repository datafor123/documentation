---
source: d8f0f513e9
title: Matriz de calor
description: Cruce dos dimensiones y compare una medida por el color de las celdas. Esquemas de color, rango y punto medio, normalización, tramos, celdas, etiquetas, orden de los ejes y leyenda de color.
---

# Matriz de calor

Cruza dos dimensiones y compara una medida por el color de las celdas. Ayuda a encontrar patrones entre regiones y productos, días y horas, o equipos y tipos de métrica. Es una novedad de la 10.00.

## Crear las ventas por región y categoría

1. En **Componentes › Gráficos › Distribución y correlación**, añada **Matriz de calor** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Region en **Eje X**, Category L1 en **Eje Y** y Net Sales en **Medida**, o los campos equivalentes de su modelo.
3. En **Filtros**, limite los datos a Year = 2025. Cada celda contiene ahora las ventas de una región y una categoría.
4. Añada en **Tooltips** los campos opcionales que necesite. Compruebe los valores antes de elegir la escala de color.

![Matriz de calor con Region, Category L1 y Net Sales](../images/current/heat-matrix-data.jpg)

Cada cuadro admite un campo. No hay cuadro **Color**: el color sale siempre de la medida y de la escala de color. En el eje X se puede [profundizar por niveles](/documentation/Analysis/Drill-down/); en el eje Y, no. Si necesita un límite de filas, póngalo en X: en Y conserva los primeros elementos dentro de cada miembro de X y deja la matriz irregular.

La matriz nueva mide 400 × 300 px, muestra el nombre del eje X y tiene las **Unidades de visualización** de las etiquetas de datos en **Automático**.

## Elegir qué comparan los colores

Abra **Estilo › Escala de color › Normalizar**.

| Modo | Qué significa la celda más oscura |
| --- | --- |
| **General** (predeterminado) | Un valor alto respecto a todas las celdas. Para comparaciones absolutas. |
| **Por fila** | Un valor alto dentro de su fila. En este ejemplo, la región más fuerte en cada categoría. |
| **Por columna** | Un valor alto dentro de su columna. En este ejemplo, la categoría más fuerte en cada región. |

La normalización cambia solo los colores. Con **Por fila** o **Por columna**, dos celdas igual de oscuras pueden tener valores distintos, la leyenda de color va de **Bajo** a **Alto** y la información emergente sigue mostrando el valor original. Si una celda oscura contiene un valor más pequeño de lo esperado, mire el modo de normalización antes de pensar en un error de cálculo, y cámbielo solo si quiere comparar otra cosa.

![Opciones de normalización de la matriz de calor](../images/current/heat-matrix-normalize.jpg)

Con **Por fila**, los mismos datos muestran East China como la celda más oscura en todas las filas, aunque las ventas de Home Care son mucho menores que las de Personal Care & Beauty:

![Matriz de calor normalizada por fila: cada fila de categoría va de su región más baja a la más alta](../images/current/heat-matrix-by-row.jpg)

## Ajustes de la escala de color

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Esquema de color** | **Azul secuencial**, **Verde secuencial**, **Naranja secuencial**, **Morado secuencial**, **Divergente (azul–blanco–rojo)**, **Divergente (rojo–amarillo–verde)** o **Personalizado**. | Azul secuencial |
| **Color mínimo**, **Color medio**, **Color máximo** | Aparecen con **Personalizado**. Con un color medio transparente, el degradado es de dos colores. | Azul claro, transparente, azul oscuro |
| **Rango** | **Automático**: del mínimo al máximo de los datos. **Fijo**: los valores que indique en **Mínimo** y **Máximo** (si están al revés, se intercambian). Aparece solo con **Normalizar › General**. | Automático |
| **Punto medio** | Valor que recibe el color medio. Aparece en los esquemas divergentes (o en Personalizado con un color medio) con **Normalizar › General**, y se usa también con un rango fijo. Vacío = a mitad de camino entre el mínimo y el máximo de los datos. | Vacío |
| **Tramos** | **Continuo**, o de 3 a 9 tramos de color. Los límites automáticos de los tramos se redondean a números fáciles de leer (1; 1,5; 2; 2,5; 3; 4; 5; 6 u 8 por una potencia de diez). | Continuo |
| **Color de celda vacía** | Fondo de las celdas sin valor, dibujadas con rayas diagonales claras. | Blanco |

Con **Fijo**, los colores se pueden comparar entre gráficos o entre distintos filtros. Reserve los esquemas divergentes para valores repartidos alrededor de un punto medio con significado, como una desviación de cero. No confíe solo en el rojo y el verde para comunicar un estado.

## Hacer legibles las celdas

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Celdas › Separación** | Espacio entre celdas, de 0 a 8 px. | 1 px |
| **Celdas › Radio de esquina** | De 0 a 8 px. | 0 px |
| **Etiquetas de datos › Mostrar** | Valores dentro de las celdas. Las etiquetas que no caben en su celda no se dibujan. | Desactivado |
| **Etiquetas de datos › Tamaño de fuente** | De 8 a 20 px. | 11 px |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los gráficos nuevos |
| **Etiquetas de datos › Contraste automático** | Texto blanco en las celdas oscuras y oscuro en las claras, según los colores de los tramos. | Activado |
| **Orden del eje X**, **Orden del eje Y** | **Orden de consulta**, **Nombre ascendente**, **Nombre descendente**, **Total ascendente**, **Total descendente**. El total es la suma de la fila o de la columna y se usa solo para ordenar. | Orden de consulta |
| **Leyenda de color › Mostrar leyenda de color** | Muestra qué color corresponde a cada valor. | Activado |
| **Leyenda de color › Posición** | **Derecha** o **Abajo**. | Derecha |
| **Información emergente › Mostrar información emergente** | Activa o desactiva la información emergente. | Activado |

El eje Y se lee de arriba abajo. En el eje X se ocultan las etiquetas que se superponen; si los nombres son largos, use **Eje X › Rotar etiquetas**.

## Cómo se comporta

- La información emergente enumera el miembro de X, el de Y, el valor de la medida y los campos de **Tooltips**.
- Las celdas sin valor muestran *(En blanco)* en la información emergente y no responden al clic. No son lo mismo que un cero medido.
- Los ejes nunca se desplazan: con muchos miembros, las celdas se hacen más pequeñas. El límite de puntos de datos cuenta las celdas.
- No hay pestaña **Análisis** y, por tanto, tampoco líneas de referencia.

Ver también: [Gráfico de calendario](/documentation/Visualization/Calendar-Chart/) · [Límite de filas: los N primeros o últimos](/documentation/Analysis/Top-Bottom-N/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/)
