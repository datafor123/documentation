---
source: 5de8528233
title: Filtrar un componente
description: Limite un solo gráfico o una sola tabla con sus propios filtros. Los tipos de filtro Lista, Numérico, Relativo y Avanzado, y el filtro por el valor de una medida.
---

# Filtrar un componente

Un filtro de componente limita un gráfico o una tabla sin añadir un control a la página. Los lectores no pueden cambiarlo.

## Aplicar una condición

1. Seleccione el componente y abra **Datos**.
2. En el área **Filtros**, en la parte inferior, haga clic en **+** y busque y seleccione la dimensión o la medida por la que quiere filtrar. También puede arrastrar el campo desde el panel **Modelo de análisis** hasta el área **Filtros**.
3. Elija el **Tipo de filtro** y configure la condición.
4. Haga clic en **Aplicar** y después en **Atrás**. El campo aparece en **Filtros**.

![Filtro de inclusión con Year 2025 seleccionado](../Visualization/images/current/year-filter.jpg)

## Tipos de filtro

La lista **Tipo de filtro** depende del campo:

| Campo | Tipos de filtro |
| --- | --- |
| Dimensión de texto | **Lista**, **Avanzado** |
| Dimensión numérica | **Lista**, **Avanzado**, **Numérico** |
| Nivel de fecha u hora | **Lista**, **Relativo**, **Avanzado** |
| Medida | Una condición sobre el valor (sin lista de tipos) |

**Lista** muestra los miembros del campo. **Inclusión** conserva los seleccionados y **Exclusión** los quita. La búsqueda acota la lista de miembros; **Seleccionar todo** y **Deseleccionar todo** ayudan cuando la selección es grande.

**Avanzado**, en una dimensión de texto o numérica, compara el nombre visible de los miembros con una regla: **es igual a**, **en**, **contiene**, **no contiene**, **comienza con** o **termina con**; por ejemplo, *Product contiene “Organic”*. Se puede añadir una segunda condición, unida con *o*. Úselo cuando los miembros que deben pasar cambian con el tiempo y una lista fija se quedaría atrás.

**en** admite varios valores en un solo cuadro, separados por comas, puntos y comas o saltos de línea, por ejemplo `Boston, Chicago; Denver`. No se tienen en cuenta los espacios que rodean cada valor. Antes de la versión 11.00, una lista de dos o más valores no encontraba nada; abra esos filtros y vuelva a hacer clic en **Aplicar**.

![Tipo de filtro Avanzado en City con la condición contiene zhou](./images/advanced-filter-contains.png)

**Numérico** filtra una dimensión numérica por su valor: **es menor que**, **es menor o igual a**, **es**, **no es**, **es mayor o igual a**, **es mayor que**, un rango como **es mayor o igual a & menor que**, **está vacío** o **no está vacío**.

**Relativo** conserva un periodo relativo al día de hoy o a un componente Fecha; consulte más abajo [Fechas relativas](#relative-dates).

**Avanzado**, en un nivel de fecha u hora, compara las fechas con **antes**, **antes o igual a**, **igual a**, **después** o **después o igual a**, y puede combinar condiciones con *y* u *o*; por ejemplo, después de 2025-01-01 y antes de 2025-07-01. Las fechas se guardan como días del calendario: si alguien abre y aplica el filtro desde otra zona horaria, siguen siendo las mismas.

En la lista de miembros, uno cuyo nombre está vacío aparece como **(En blanco)**.

## Fechas relativas

**Relativo** conserva un periodo, como este año o los últimos 3 meses, que se recalcula cada vez que se abre o se actualiza el informe. Se cuenta desde hoy o desde el periodo elegido en un componente **Fecha** de la página; en este caso, los lectores lo mueven al cambiar esa Fecha. Solo se ofrece si el formato de fecha del campo empieza por el año (por ejemplo, `yyyy-MM`); un nivel como el nombre del mes sin el año ofrece solo **Lista** y **Avanzado**.

1. Seleccione el gráfico y abra **Datos › Filtros › +**.
2. Seleccione un campo de fecha o un nivel de tiempo.
3. Elija **Tipo de filtro › Relativo**.
4. Elija el **Tiempo de referencia**: **(Hora actual)**, un componente Fecha o, si es una Fecha de rango, **Todo el rango de**, **Inicio de** o **Fin de** ese componente.
5. Elija la **Condición de tiempo relativo**, el número de periodos y la unidad, y decida si marca **Incluir tiempo de referencia** (o **Incluir el período actual**, si la unidad es de calendario).
6. Haga clic en **Aplicar**.

![Tiempo de referencia ofrece la hora actual, todo el rango de un componente Fecha o solo su inicio o su fin](./images/relative-filter-reference-time.png)

Cómo se cuenta cada condición, con ejemplos, se explica en [Filtros relativos de componente](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).

## Filtrar por el valor de una medida

Al seleccionar una medida en **Filtros** se abre una condición sobre su valor, con los mismos operadores que **Numérico**. Conserva las categorías en las que la medida cumple la condición, por ejemplo solo las regiones con Net Sales mayor que 1.000.000. Se comprueba el valor que muestra el componente para esa categoría, con los demás filtros aplicados.

## Cambiar o quitar un filtro

Para modificar un filtro, haga clic en su campo en **Filtros**. Para quitarlo, sitúe el puntero sobre el campo y use el control de eliminación.

El botón **Condiciones** de la barra del componente muestra los filtros propios con la marca **Propio**, junto a los componentes de filtro, los clics en otros gráficos y los valores de la URL. Si un resultado sale vacío sin motivo aparente, abra primero **Condiciones**: el componente vacío muestra *No hay datos con los filtros actuales*, y su barra sigue apareciendo al situar el puntero sobre él.

Para una condición que los lectores puedan cambiar en el lienzo, añada un [componente de filtro](/documentation/Visualization/Filters/) y configure los componentes vinculados. Para una condición fija que valga para todos los componentes de la página, use un [filtro de página](/documentation/Visualization/Size-Display/#page-filters) en lugar de repetir el mismo filtro en cada uno.
