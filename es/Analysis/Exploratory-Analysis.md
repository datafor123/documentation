---
source: e31099d527
title: Análisis exploratorio
description: "Qué puede hacer un lector con un gráfico: filtrar otros gráficos, profundizar, abrir el detalle, ver las condiciones que hay detrás de una cifra y pasar a otros informes."
---

# Análisis exploratorio

Los lectores exploran un informe con los propios componentes: con clics, con el botón derecho y con la barra de cada componente.

## Clic derecho en un punto de datos

![Menú de un punto de datos](./images/data-point-menu.png)

| Opción | Cuándo aparece | Qué hace |
| --- | --- | --- |
| **Filtrar otros gráficos** | El gráfico tiene componentes vinculados | Los filtra por este punto, igual que un clic. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/). |
| **Profundizar a «{level}»** | El campo tiene un nivel inferior en la jerarquía | Pasa a ese nivel. Consulte [Profundizar por niveles](/documentation/Analysis/Drill-down/). |
| **Subir un nivel** | Se ha profundizado en el gráfico | Vuelve al nivel anterior. |
| **Ver detalle** | El autor la ha activado | Abre las filas de detalle de este punto. |
| **Saltar** (Drill through) | Hay una perforación configurada | Abre el informe o la URL de destino. Consulte [Perforación: abrir otro informe desde un dato](/documentation/Analysis/Drill-through/). |
| **Copiar valor** | Siempre | Copia el valor tal como se muestra. |

El menú está disponible en los gráficos, tanto en el informe como en el editor, pero no en los mapas GIS ni en teléfonos. El elemento *Otros* de un límite de filas solo ofrece **Copiar valor**; los [grupos de miembros](/documentation/Analysis/Member-Groups/) ofrecen lo mismo que cualquier otro miembro. Las tablas y las tablas dinámicas tienen su propio menú de celda, que se describe a continuación.

### Ver detalle

**Ver detalle** muestra una tabla con el punto elegido desglosado hasta el nivel más detallado de cada jerarquía del gráfico, con los mismos filtros y vínculos.

![Detalle de South China hasta el nivel de tienda](./images/view-details-dialog.png)

En una **tabla** o una **tabla dinámica**, haga clic con el botón derecho en una celda y elija **Ver detalle**. El detalle corresponde a los miembros de la fila y la columna de la celda: en una tabla dinámica con Category en las filas y Year en las columnas, la celda *Furniture* × *2025* muestra Furniture en 2025, desglosado hasta el nivel más detallado de ambas jerarquías. Las celdas de totales y subtotales y la fila *Otros* de un límite de filas no ofrecen esta opción.

Se activa en **Acciones › Interacciones › Ver detalle**. Desde la versión 10.03 está activada en los gráficos, tablas y tablas dinámicas nuevos. Los componentes anteriores conservan su ajuste: actívela donde los lectores la necesiten y desactívela en los componentes cuyo detalle no deban consultar. Las filas están agregadas en el nivel más detallado del modelo, no son filas sin procesar de la tabla de hechos. Se aplican los permisos de datos, y la tabla termina al llegar al **Máximo de registros de consulta** de la página.

## La barra del componente

Sitúe el puntero sobre un componente (o tóquelo, en una pantalla táctil) para ver su barra:

| Botón | Qué hace |
| --- | --- |
| **Subir un nivel**, profundizar, perforación | Botones de exploración, en los gráficos que la admiten. Solo puede estar activado uno de los dos modos, profundizar o perforación; con ambos desactivados, el clic filtra otros gráficos. |
| **Condiciones** (un embudo con un número) | Enumera todas las condiciones que hay detrás de las cifras: **Vínculo**, **Filtro**, **Recibido**, **Página**, **Propio**. Es azul si un clic en otro gráfico está filtrando este. |
| **Ampliar** | Abre el componente en grande. |
| **⋮** | **Exportar**, **Vista previa de los datos**, **Coste de ejecución**. |

![Condiciones aplicadas a un componente](../Visualization/Filters/images/conditions-popover.png)

El autor decide cuándo aparece la barra en **Estilo › Barra de herramientas › Modo de visualización**: **Mostrar al pasar el cursor** (predeterminado), **Siempre visible** u **Oculto**.

## Elegir la herramienta adecuada

| Qué se quiere | Use |
| --- | --- |
| Limitar un gráfico de forma permanente | [Filtros de componente](/documentation/Analysis/Component-Level-Filtering/) |
| Dejar que los lectores elijan valores | [Componentes de filtro](/documentation/Visualization/Filters/) |
| Centrar otros gráficos en el miembro del clic | [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) |
| Ver el siguiente nivel de detalle | [Profundizar por niveles](/documentation/Analysis/Drill-down/) |
| Abrir otro informe para el miembro del clic | [Perforación](/documentation/Analysis/Drill-through/) |
| Quedarse con los N primeros o últimos | [Límite de filas](/documentation/Analysis/Top-Bottom-N/) |
| Mostrar varios miembros como un solo elemento | [Grupos de miembros](/documentation/Analysis/Member-Groups/) |
| Comparar con un objetivo | [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/) |
| Probar un supuesto | [Análisis de hipótesis](/documentation/Analysis/What-if-Analysis/) |

Antes de interpretar una cifra inesperada, abra **Condiciones**: los filtros guardados, los componentes de filtro, los clics y los valores de la URL acotan los datos. En [Cómo se combinan filtros, clics, niveles y parámetros](/documentation/Analysis/How-Conditions-Combine/) se explica cómo actúan juntos y qué deshacen **Actualizar**, **Restablecer filtros** y **Borrar filtros**.
