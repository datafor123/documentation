---
source: a98cd7bdbc
title: Filtros vinculados y en cascada
description: Elija a qué componentes afecta un filtro, haga que unos filtros acoten las opciones de otros, entienda el límite de 1000 miembros y los valores en rojo, y averigüe por qué un resultado no es el esperado.
---

# Filtros vinculados y en cascada

Un filtro afecta solo a los componentes marcados en **Acciones › Interacciones › Componentes vinculados**. También pueden seguirlo otros filtros de la página, cuyas listas muestran entonces solo los valores que siguen disponibles (en cascada).

![Interacciones de un Desplegable: Filtrar en cascada otros filtros y Componentes vinculados](./images/dropdown-actions.png)

## Vincular un filtro a los componentes

1. Seleccione el filtro y abra **Acciones › Interacciones**.
2. Abra **Componentes vinculados** y marque los destinos. El distintivo indica cuántos hay, por ejemplo **2 vinculados**.
3. En la vista previa del informe, cambie el filtro y compruebe cada destino.

Los componentes que se añaden después a la página se vinculan solos a todos los filtros, también a los que tienen la lista modificada o filtran en cascada; desmárquelos donde un filtro no deba aplicarse. (Antes de la 10.01, un componente añadido después de modificar **Componentes vinculados** o **Filtrar en cascada otros filtros** quedaba fuera, así que revise los informes antiguos.)

Un componente de otro modelo de análisis se puede vincular si ese modelo tiene un nivel con el mismo nombre visible, por ejemplo **City** en ambos; los miembros seleccionados se comparan por su nombre visible. Consulte [Análisis con varios modelos](/documentation/Analysis/Cross-Model/). Deje sin vincular el KPI principal si debe mostrar siempre el total sin filtrar.

El componente Fecha usa de forma predeterminada **Filtrar todos los componentes** en lugar de una lista manual; consulte [Fecha](/documentation/Visualization/Datepicker/).

## Filtros en cascada

Active **Filtrar en cascada otros filtros** en las Interacciones de un filtro para añadir de una vez a sus Componentes vinculados todos los demás filtros del mismo modelo de análisis. Se omiten los que ya filtran a este, porque formarían un bucle, y los vinculados a un parámetro. Al desactivar el interruptor, esos filtros se quitan. El interruptor aparece activado mientras haya al menos otro filtro vinculado.

Está disponible en Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla, Paginación y Buscar.

Cuando un lector cambia un filtro, los que dependen de él vuelven a cargar primero sus miembros con la condición nueva:

- Las selecciones que siguen existiendo se conservan; las que ya no existen se quitan.
- Un filtro dependiente que se queda sin selección filtra como Todos o, si es una selección única obligatoria, toma su primer elemento.
- Después, los gráficos consultan los datos una sola vez, sin pasar por un estado vacío intermedio.

Las selecciones de los filtros que están en pestañas ocultas, y las de aquellos cuya consulta de miembros falla, no se comprueban: se borran.

## Ejemplo: Region acota City

1. Añada un Desplegable con **Region** y otro con **City**, ambos de **Retail Chain Operations**.
2. En el de Region, active **Filtrar en cascada otros filtros**.
3. En la vista previa, elija **East China**. La lista de City muestra ahora solo las ciudades de East China; una ciudad elegida antes sigue seleccionada si pertenece a East China.

## Listas de miembros largas

Desplegable, Cuadro de lista, Grupo de botones y Radio / Casilla cargan como máximo **1000 miembros**: los 1000 primeros o, en los campos de tiempo y con el valor predeterminado **Último**, los 1000 más recientes. La lista termina con *Se muestran los primeros 1,000 de 10,181 elementos. Escriba para buscar en todos*. En un Desplegable o un Cuadro de lista, al escribir se busca en todos los miembros en el servidor (respetando los demás filtros) y se muestran hasta 1000 coincidencias. En una lista cortada, la búsqueda sigue disponible aunque el cuadro de búsqueda esté desactivado. El límite no se puede cambiar.

El Filtro de tabla jerárquica carga 1000 miembros por nivel y añade **Mostrar más** al final de cada nivel.

## Valores que ya no están en los datos

Si una selección guardada o un valor predeterminado ya no existe en los datos, el filtro lo conserva, lo sigue aplicando y lo muestra en rojo y tachado. La información emergente dice *Ya no está entre los valores disponibles, pero se sigue aplicando como filtro*. Desmárquelo para quitarlo.

Un periodo relativo sin ningún miembro en los datos, como el mes pasado antes de que se cargue, se muestra y se aplica del mismo modo, así que los gráficos aparecen sin datos. Su información emergente dice *No hay ningún miembro para este período en los datos actuales; el período se sigue aplicando como filtro*.

![Un valor predeterminado relativo sin miembro que le corresponda, en rojo y tachado](./images/relative-no-member.png)

## Diagnosticar un resultado inesperado

| Síntoma | Qué comprobar |
| --- | --- |
| Un gráfico no cambia. | El gráfico no está entre los Componentes vinculados del filtro, o su modelo no tiene ningún nivel con el mismo nombre visible. |
| Un valor falta en todas las listas de filtros. | Lo excluye un [filtro de página](/documentation/Visualization/Size-Display/#page-filters); las listas ofrecen solo los valores que cumplen los filtros de página. |
| Un gráfico muestra *No hay datos con los filtros actuales*. | Sitúe el puntero sobre el gráfico y abra **Condiciones** para ver todas las condiciones aplicadas. Puede que la combinación no tenga filas, o que un valor predeterminado relativo corresponda a un periodo todavía sin datos. |
| Una cifra de resumen cambia sin que deba. | Quítela de los Componentes vinculados del filtro. |
| Un filtro dependiente ha perdido su selección. | El valor ya no existe con la selección del filtro del que depende. |
| Un valor aparece en rojo y tachado. | No está en los datos actuales, pero se sigue aplicando. Consulte [Valores que ya no están en los datos](#values-that-are-no-longer-in-the-data). |
| No se encuentra un miembro al desplazarse por la lista. | La lista se detiene en 1000 miembros. Escriba en el cuadro de búsqueda o añada un filtro anterior que la acote. |
| Los gráficos no se actualizan al cambiar un filtro hasta que se hace clic en un botón. | La página tiene un [Botón de filtros](/documentation/Visualization/Filter-Button/) con **Acción › Aplicar**. |
| Un parámetro aparece atenuado en la lista de parámetros de un filtro. | Sitúe el puntero sobre él para ver el motivo; consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/#which-parameters-a-filter-can-use). |

![Lista Condiciones de un gráfico: Region, Channel Type y Day](./images/conditions-popover.png)

Cómo se combinan los filtros con los filtros de componente, los clics en gráficos y la exploración por niveles, incluido el caso de dos condiciones sobre un mismo campo, se explica en [Cómo se combinan filtros, clics, niveles y parámetros](/documentation/Analysis/How-Conditions-Combine/). Para filtrar entre modelos distintos, consulte [Análisis con varios modelos](/documentation/Analysis/Cross-Model/).
