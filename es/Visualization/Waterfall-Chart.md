---
source: fef3fed5d6
title: Cascada
description: Muestre cómo unos pasos con signo forman un total acumulado. Orden del campo, barra del total, colores, líneas de conexión, leyenda, etiquetas e información emergente.
---

# Cascada

Muestra cómo una secuencia de cambios con signo forma un total acumulado. Sirve para explicar el paso de unos ingresos a otros, los movimientos de inventario o el desglose de un costo. Los pasos positivos aumentan el acumulado; los negativos lo reducen.

## Asignar cambios aditivos

1. Añada **Componentes › Gráficos › Columnas y barras › Gráfico de cascada** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga la dimensión con los pasos ordenados en **Campo** y el importe con signo en **Medida**.
3. Ordene el Campo por paso del proceso o por tiempo: sitúe el puntero sobre el campo, haga clic en **⋮** y use **Orden de clasificación**. Los valores se acumulan en el orden de los miembros.
4. Configure **Filtros** con un periodo y un alcance coherentes.

En un ejemplo ilustrativo, un saldo inicial de 100, unas ventas nuevas de +40 y unas devoluciones de −15 terminan en 125. Asigne los cambios con su signo. No dé 100, 140 y 125 como si fueran cambios independientes, porque esos valores se volverían a acumular.

![Cascada ilustrativa: pasos con signo y un total final](../images/current/waterfall-concept.svg)

Cada barra va del acumulado anterior al paso hasta el posterior, así que los pasos negativos, los que cruzan el cero y un total negativo se dibujan en su posición real. El eje de valores abarca siempre el 0 y los dos extremos de todas las barras.

Con **Mostrar ítems sin datos** en el Campo, un miembro sin valor no dibuja ninguna barra y deja igual el acumulado; un 0 sigue siendo un paso real. Consulte [Mostrar ítems sin datos](/documentation/Analysis/Show-Items-with-No-Data/).

## Mostrar el total y los movimientos

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Configuración de barras › Espaciado entre barras (%)** | Separación entre barras, como porcentaje del ancho de la categoría. | 20 |
| **Configuración de barras › Esquinas redondeadas** | Redondea las esquinas de las barras. | |
| **Configuración de barras › Líneas de conexión** | Líneas finas desde el final de cada paso hasta el inicio del siguiente. Se saltan los miembros vacíos. | Desactivado |
| **Valor acumulado › Mostrar el valor acumulado** | Añade al final una barra con el total. | Desactivado |
| **Valor acumulado › Etiqueta del total** | Nombre de la barra del total. | *Acumulado* |
| **Valor acumulado › Color del acumulado** | Color de la barra del total. | #096DD9 |
| **Colores de los datos › Color positivo**, **Color negativo** | Colores de los aumentos y las disminuciones. | Colores 1 y 2 de la paleta |
| **Leyenda › Mostrar** | Enumera *Aumento*, *Disminución* y el total (con el nombre de **Etiqueta del total**), solo los tipos que hay en el gráfico. El clic en sus elementos no oculta barras. | Desactivado |
| **Etiquetas de datos › Mostrar**, **Fuente** | Etiquetas con el valor de las barras. | Activado |
| **Etiquetas de datos › Posición** | **Arriba**, **Dentro arriba**, **Dentro** o **Dentro abajo**. Con **Arriba**, la etiqueta de una disminución va en su extremo inferior, para que no choque con la anterior. | Arriba |
| **Etiquetas de datos › Números compactos** | K, M, B o T, según el valor más alto del gráfico. Los porcentajes no se convierten; la información emergente conserva el valor completo. | Desactivado |
| **Etiquetas de datos › Contraste automático de etiquetas** | En las etiquetas de dentro de las barras, texto oscuro o claro según el contraste con la barra, con un contorno del color de la barra. | Activado en los nuevos; desactivado en informes de versiones anteriores |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima; consulte más abajo. | Activado |

La cascada no tiene **Unidades de visualización**; use **Números compactos**. Las etiquetas de las barras más altas no se cortan por arriba.

La barra del total muestra el **valor agregado del modelo** para la medida, no el acumulado. En una medida aditiva (un importe, una cantidad, un cambio) los dos coinciden; en una razón o un promedio, no. Para una cascada normal, use una medida aditiva.

![Cascada en Vista previa: Net Sales acumuladas por Category L2 con Números compactos, líneas de conexión y la barra del total, cuya información emergente se ve](../images/current/waterfall-category-total.jpg)

## Información emergente y cálculo

Sitúe el puntero sobre una barra para comprobar el cálculo:

- Un paso muestra **Antes**, el valor del paso y **Después** (el acumulado antes y después del paso).
- La barra del total muestra su valor como *‹medida› (total del modelo)*. Si el total del modelo no coincide con la suma de los pasos, añade una fila **Suma de pasos**.

Los acumulados se calculan en el navegador y llevan el mismo formato que los pasos (prefijo, sufijo, decimales, separadores de miles, porcentaje).

- La secuencia no es la correcta: ordene por paso del negocio o por tiempo, no por el tamaño del cambio.
- El total final no es el esperado: compruebe si la medida es aditiva y si se ha incluido también como cambio un total inicial o final.
- El signo es el contrario: compruebe cómo se representan las reducciones en el origen.

En la pestaña **Análisis** se añaden líneas constantes, bandas y líneas verticales en una categoría; no hay líneas estadísticas. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

::: details Abrir informes creados antes de la 10.00
- Los pasos negativos, los que cruzan el cero y los totales negativos se dibujan ahora en su posición real, y los miembros vacíos ya no reinician el acumulado en 0.
- En inglés, una barra del total cuya etiqueta nunca se guardó se llama ahora *Total* en lugar de *Accumulated value*. Si escribió usted la etiqueta, se conserva.
- Los colores positivo y negativo guardados se conservan al volver a abrir el informe.
:::

Para una serie de saldos finales, use un gráfico de [Línea](/documentation/Visualization/Line-Chart/); para aportaciones que no necesitan una secuencia acumulada, [columnas apiladas](/documentation/Visualization/Stacked-Column-Chart/).
