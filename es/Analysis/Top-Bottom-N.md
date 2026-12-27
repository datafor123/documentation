---
source: 4308203d07
title: "Límite de filas: los N primeros o últimos"
description: Conserve los N miembros con los valores más altos o más bajos de una medida y agrupe los demás en un solo elemento “Otros”.
---

# Límite de filas: los N primeros o últimos

Con un límite de filas, **Top/Bottom N** en el menú del campo, quedan solo los miembros con los valores más altos o más bajos de una medida, por ejemplo las 5 primeras provincias por Net Sales. En una dimensión se puede añadir además un elemento **Otros** con todo lo demás, para que los totales y los porcentajes sigan completos.

## Definir un límite de filas

1. Seleccione el componente y abra **Datos**.
2. Sitúe el puntero sobre la dimensión (por ejemplo, *Province*) y elija **⋮ › Top/Bottom N**. También se puede definir en una medida, que en ese caso es la predeterminada en **Ordenar medida**.
3. Active el interruptor **Top/Bottom N**.
4. Elija el **Tipo** (**Primeros N** o **Últimos N**), la medida en **Ordenar medida** y el número en **Top/Bottom N**, por ejemplo 5.
5. Para conservar el resto, active **Agrupar el resto como «Otros»** y, si quiere, cambie el **Nombre de «Otros»** (hasta 50 caracteres).
6. Haga clic en **Aceptar**.

![Top/Bottom N en Province: los 5 primeros por Net Sales y el resto agrupado como Otros](./images/row-limit-others-dialog.png)

Un campo con límite de filas tiene en su menú una marca junto a **Top/Bottom N** y un icono de controles deslizantes en su etiqueta.

## Cómo se comporta “Otros”

- Es un elemento más, siempre el último y en gris, sea cual sea el orden.
- Su valor se vuelve a agregar con la agregación propia de la medida: un promedio o una razón son correctos para el grupo, no una suma de promedios.
- Los totales y los porcentajes de participación lo incluyen, así que los porcentajes suman 100&nbsp;%.
- Con varios campos en el eje, el campo limitado tiene que ser el último, y cada grupo exterior recibe su propio Otros. Si no es el último, no se añade ningún elemento Otros.
- No puede filtrar otros gráficos, ni se puede profundizar en él o abrir otro informe; el clic derecho solo ofrece **Copiar valor**. Las estadísticas de las líneas de referencia no lo tienen en cuenta.
- No está disponible en Embudo, Sankey, los mapas, el Gráfico de calendario y los componentes de filtro, ni en el límite de filas de una medida.

“Otros” necesita en el servidor el motor de consultas de la versión 10.00. Con un servidor anterior, la opción no tiene efecto y solo aparecen los N primeros.

## Clasificación y filtros

La clasificación depende de los filtros, los vínculos y el nivel de exploración actuales, así que puede cambiar cuando los lectores filtran. Si una tabla debe mostrar la lista completa y solo destacar los primeros, use [formato condicional](/documentation/Visualization/Conditional-Colors/).

Ver también: [Grupos de miembros](/documentation/Analysis/Member-Groups/) · [Ordenar los datos](/documentation/Analysis/Sorting/) · [Medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/)
