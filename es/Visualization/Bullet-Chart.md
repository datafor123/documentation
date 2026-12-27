---
source: 7cad073c9b
title: Bullet
description: Compare en poco espacio los valores reales con un objetivo y con rangos de valoración. Medidas y porcentajes para los umbrales, comportamiento de la escala y colores.
---

# Bullet

Compara en poco espacio el resultado real con un objetivo y con rangos cualitativos. La barra de valor muestra el resultado, un marcador señala el objetivo y los rangos del fondo dan el contexto.

## Comparar el resultado con el objetivo por región

1. Añada **Componentes › Gráficos › Tarjetas y KPI › Bullet** (el nuevo mide 400 × 240 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Region en **Categoría**, Net Sales en **Valor** y Sales Target en **Valor objetivo**.
3. Si el modelo tiene los límites de los rangos, colóquelos en **Mínimo**, **Normal**, **Satisfactorio**, **Bueno**, **Excelente** y **Máximo**, según haga falta.
4. Configure **Filtros** con el mismo periodo para el resultado, el objetivo y los umbrales.

Los umbrales son límites, no otras barras de resultados. Manténgalos ordenados y en las mismas unidades que el resultado y el objetivo. Un objetivo del modelo que se repite en cada transacción puede agregarse mal: compruebe qué objetivo devuelve cada categoría.

Las filas siguen el orden de los datos, de arriba abajo; para cambiarlo, ordene el campo de **Categoría**. El título automático nombra solo la medida de **Valor**.

## Usar objetivos fijos y umbrales relativos

Si no hay una medida que sirva de objetivo, **Estilo › Valores de datos › Valor objetivo** define uno fijo. También se usa en las categorías donde la medida de Valor objetivo está vacía o es 0.

En **Porcentaje del objetivo**, escriba los porcentajes como números enteros: **80** es el 80&nbsp;% del objetivo. Cada campo (**Normal %**, **Satisfactorio %**, **Bueno %**, **Excelente %**, **Mínimo %**, **Máximo %**) se usa solo si en **Datos** no hay una medida para ese umbral, o si su valor en la fila está vacío o no es mayor que 0. Sin objetivo, los umbrales en porcentaje no tienen efecto.

Para un objetivo de 100, los límites 0, 50, 70, 90, 105 y 120 de la figura definen una serie creciente de rangos. Elija los que correspondan a su negocio: los nombres Normal, Bueno y Excelente no determinan por sí solos ningún umbral.

![Una fila de Bullet con objetivo 100: los límites Mínimo 0, Normal 50, Satisfactorio 70, Bueno 90, Excelente 105 y Máximo 120 separan cinco rangos de color detrás de la barra de valor (82) y del marcador del objetivo. Cada límite sale de su medida si es mayor que 0; si no, del objetivo × %; si tampoco, no se dibuja. La escala termina en el valor más alto si hay un Máximo; si no, un 5 % por encima, redondeado hacia arriba](./images/bullet-anatomy.svg)

![Bullet en Vista previa: Net Sales por Region frente a un Valor objetivo fijo de 600.000 con umbrales del 60, 80, 100 y 110 %; cada fila tiene su propia escala](../images/current/bullet-region-target.jpg)

## La escala

- **Cada fila tiene su propio rango** de forma predeterminada. Las longitudes de las barras no se pueden comparar entonces de una fila a otra; compare cada barra con su objetivo y sus rangos.
- **Escala › Escala compartida** (desactivado de forma predeterminada) da a todas las filas el mismo rango, del menor al mayor de todos los límites y valores, y dibuja la escala una sola vez, abajo. Actívelo cuando haya que comparar las barras entre filas, por ejemplo ventas de regiones de tamaño muy distinto frente a un único objetivo nacional.
- Sin **Máximo** (medida o porcentaje), la escala de una fila termina al menos un 5&nbsp;% por encima de su valor más alto, redondeado hacia arriba a dos cifras significativas (por ejemplo, 1.052.565 → 1.200.000), de modo que el marcador del objetivo nunca queda en el borde derecho. El último rango llega hasta el final de la escala.
- Las etiquetas de las marcas usan K, M o B según el intervalo entre marcas, con una sola unidad para todo el gráfico, elegida por la marca más alta; en las medidas con formato de porcentaje, las marcas son porcentajes. La interfaz en chino usa `万` y `亿`.
- El número de marcas depende del ancho del componente. Si están muy juntas, ensanche el componente u oculte la escala.

## Dar formato a la comparación

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Dirección** | Bullets en **Horizontal** o en **Vertical**. | Horizontal |
| **Colores › Color del valor**, **Color del valor objetivo** | Barra del resultado y marcador del objetivo. | Azul (#4285F4) |
| **Colores › Color mínimo** … **Color excelente** | Un color por rango. | Grises de oscuro a claro en los nuevos; gris, rojo, naranja, verde y verde oscuro en informes de versiones anteriores |
| **Escala › Mostrar escala** | Marcas y valores de la escala. | Activado |
| **Escala › Escala compartida** | Un solo rango para todas las filas, con la escala dibujada una vez, abajo. | Desactivado |
| **Escala › Color de la escala** | Tamaño, color y tipo de fuente del texto de la escala. | 10 px, gris |
| **Etiquetas de categoría** | **Mostrar etiquetas**, fuente y **Ancho de etiqueta** (ancho máximo del nombre de una categoría). | Activado, 12 px, 70 |
| **Etiquetas de tooltip** | Nombres de cada umbral, del objetivo y del valor en la información emergente, en términos de negocio. | |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

La barra del resultado y el marcador del objetivo deben distinguirse bien sobre los rangos. En horizontal, el margen derecho crece para que la última etiqueta de la escala, por ejemplo *100%*, no se corte, salvo que haya definido usted el espaciado derecho.

## Si los rangos o el objetivo parecen erróneos

Compruebe que en la métrica elegida un valor más alto es realmente mejor: los nombres de los rangos no deben sugerir un éxito cuando aumentan los defectos.

Si los rangos no son los esperados, revise primero el umbral que viene de los datos y después el porcentaje que lo suple. Si falta el marcador del objetivo, compruebe si el objetivo está vacío o es cero.

::: details Abrir informes creados antes de la 10.00
- Las filas se dibujan en el orden de los datos; antes, la primera quedaba abajo.
- Sin Máximo, la escala termina ahora justo por encima del valor más alto, así que las barras y el marcador del objetivo cambian de lugar.
- Las etiquetas de las marcas usan K, M o B y una sola unidad para todo el gráfico, en lugar de números largos sin abreviar.
:::
