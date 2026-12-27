---
source: 1e8a4eb66d
title: Ordenar los datos
description: Ordene un gráfico o una tabla por el orden propio de un campo de categoría o por una medida. Qué orden prevalece, cómo ordenar desde los encabezados de las tablas y cómo poner los meses en orden de calendario.
---

# Ordenar los datos

Las categorías se pueden ordenar por su propio orden o por el valor de una medida.

1. Seleccione el componente y abra **Datos**.
2. Sitúe el puntero sobre el campo y haga clic en **⋮**.
3. Elija **Orden de clasificación › Ascendente**, **Descendente** o **Sin ordenar**.

![Menú de ordenación del campo](../Visualization/images/current/sort.jpg)

## Ordenar por el campo o por una medida

| Se ordena | Orden que resulta | Ejemplo |
| --- | --- | --- |
| Un campo de categoría | El orden del campo en el modelo: la columna definida en **Campo de ordenación** del atributo o, si no hay ninguna, su clave. No el texto que se muestra. | Meses en orden de calendario, regiones por código de región |
| Una medida | Las categorías, según el valor de esa medida | Provincias por Net Sales, de mayor a menor |

Solo uno de los dos decide el orden del campo de categoría más interior: al ordenar por una medida se quita el orden de ese campo y el de todas las demás medidas, y al ordenar por ese campo se quitan los de todas las medidas. **Sin ordenar** devuelve el campo al orden del modelo.

## Nombres de meses y otros órdenes de negocio

Un campo sigue su orden en el modelo, no el alfabético. Si los meses salen como April, August, December…, la clave del atributo o su **Campo de ordenación** es el texto del nombre. En el modelo de análisis, abra el atributo del mes, defina en **Avanzado › Campo de ordenación** una columna con el número del mes y guarde el modelo. Los informes muestran entonces de enero a diciembre con **Ascendente** o con **Sin ordenar**. Lo mismo sirve para prioridades (High, Medium, Low) con una columna de rango. Consulte [Crear jerarquías](/documentation/Model/Creating-Hierarchy/) para los niveles y [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/) para las tablas de fechas.

## Tablas y tablas dinámicas

Los encabezados de las tablas y las tablas dinámicas tienen un icono de ordenación. Con cada clic se pasa, por este orden, a descendente, ascendente y sin ordenar. Una columna de medida se puede ordenar si no está dividida por un campo de las columnas; la columna de total de una tabla dinámica, siempre.

En el editor, el clic en un encabezado define el mismo **Orden de clasificación** que el menú del campo y se guarda con el informe. Los lectores pueden ordenar igual al ver un informe, sin cambiar el que está guardado.

## Límites

- **Top/Bottom N** con **Agrupar el resto como «Otros»**: **Otros** queda siempre al final, sea cual sea el orden. Consulte [Límite de filas: los N primeros o últimos](/documentation/Analysis/Top-Bottom-N/).
- En un eje X de fechas continuo, las fechas siguen el orden del tiempo: no se puede ordenar por una medida, y **Descendente** en el campo de fecha invierte el eje. Consulte [Tipo de eje X](/documentation/Visualization/X-Axis-Type-Settings/).
- **Orden de clasificación** no se ofrece en Mapa de árbol ni en Radar.
