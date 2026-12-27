---
source: 938234beb7
title: Secciones y varias tablas
description: Ponga varias tablas y tablas cruzadas en un informe paginado, o repita un conjunto de ellas por tienda, cliente o pedido con secciones; vínculos, números de página, hojas de Excel y límites.
---

# Secciones y varias tablas

Desde la versión 11.00, un informe paginado puede contener más de una tabla o tabla cruzada. Hay dos formas de aprovecharlo:

| Necesita | Use |
| --- | --- |
| Un documento con varios bloques: cifras clave, una clasificación, una tabla cruzada | **Varias tablas**, una debajo de otra |
| El mismo conjunto de bloques repetido para cada tienda, cliente o pedido | **Secciones** |

Las dos se pueden combinar: por ejemplo, una tabla de resumen en la página 1 y, después, una sección por tienda.

## Varias tablas en un informe

![Executive Sales Summary en el visor: en una página, una tabla de cifras clave, una por tipo de tienda, las 10 mejores tiendas y una tabla cruzada por trimestre](./images/multi-table-viewer.png)

En el diseñador, elija **Insertar › Tabla**. Se abre **Añadir una tabla**, el mismo asistente con el que se construye un informe nuevo: elija un conjunto de datos del informe o **Nuevo conjunto de datos**, y después **Tabla de detalle**, **Informe agrupado**, **Tabla cruzada** o **Jerarquía**. Las tablas cruzadas se añaden también aquí; el menú no tiene una opción propia para ellas.

- Los bloques se imprimen de arriba abajo y, si no caben, siguen en la página siguiente. Con las flechas del panel de propiedades, el bloque seleccionado sube o baja.
- Ponga encima de cada tabla un bloque de **Texto** con un título. Ese texto da también nombre a la hoja al exportar a Excel.
- **Espacio superior** fija la distancia al bloque anterior; **Salto de página antes** empieza el bloque en una página nueva.
- Cada bloque puede tener su conjunto de datos, o varios pueden compartir uno. Un parámetro filtra todos los conjuntos de datos de modelo que tienen su campo, así que un solo parámetro *Region* acota todos los bloques.

## Secciones

Una sección repite su contenido para cada valor de un campo y muestra solo las filas de ese valor.

![El conjunto de datos de secciones contiene las tiendas Chicago y Boston. El vínculo con la sección relaciona el campo Store del conjunto de datos de la tabla con el de la sección: la sección Chicago imprime dos filas y un total de 300; la sección Boston, dos filas y un total de 130](./images/report-sections.svg)

### Crear secciones

En este ejemplo se imprime una página por tienda, con una tabla por categoría y una tabla cruzada por mes.

![Diseñador con el panel Secciones: conjunto de datos de secciones Larkwood Retail Sales, Seccionar por Store, Nueva página por sección marcada y Reiniciar numeración por sección; en el lienzo, el rótulo Secciones por Store y los bloques que contiene](./images/sections-designer.png)

1. Si el informe todavía no tiene ningún conjunto de datos, añada uno con **+**, junto a **Conjuntos de datos**. Hasta entonces no aparece **Insertar › Secciones**.
2. Elija **Insertar › Secciones** y defina en el panel de propiedades:
   - **Conjunto de datos de secciones**: el que contiene la lista de secciones.
   - **Seccionar por**: el campo con un valor por sección, aquí *Store*. Déjelo vacío para tener una sección por fila, por ejemplo cuando un conjunto de datos SQL devuelve una fila por pedido.
   - **Nueva página por sección**: activada de forma predeterminada. Desactívela para imprimir secciones cortas una debajo de otra.
3. Para poner un título, seleccione las secciones en el lienzo y elija **Insertar › Texto** en la barra de herramientas. Después, en el panel de propiedades, abra **Insertar** debajo del texto y elija el campo en **Campo de sección**, aquí *Store*.
4. Seleccione de nuevo las secciones y elija **Insertar › Tabla** para cada tabla o tabla cruzada que vayan a contener.
5. Haga clic en **Vista previa**. El lienzo muestra juntas las filas de ejemplo de todas las secciones; solo la vista previa las reparte.

![Primera página del resultado: Store Performance Pack, página 1 de 25, Chicago Michigan Avenue con las ventas por categoría y por mes](./images/sections-page.png)

### Vínculo con la sección

<img src="./images/sections-link.png" alt="Pestaña Datos de una tabla cruzada dentro de una sección, con Vínculo con la sección: Campo de sección en Store y Campo de este bloque en Store" width="300" align="right" />

Cada tabla o tabla cruzada de la sección necesita saber cuáles de sus filas corresponden a la sección actual. En su pestaña **Datos**, **Vínculo con la sección** define la pareja: **Campo de sección** y **Campo de este bloque**.

- Si el conjunto de datos es el mismo que el de las secciones, el vínculo ya viene completo.
- Si es otro, elija el campo que contiene el mismo valor. **+** añade una segunda pareja, por ejemplo tienda y año.
- Los valores deben ser iguales. Los números coinciden con números guardados como texto (`7` y `'7'`). Una fecha de un modelo no coincide con una de SQL, porque el modelo devuelve texto como `2026-08`; vincule esos conjuntos de datos por un código.
- Un nivel del modelo que tiene un nombre visible devuelve ese nombre. Vincúlelo a un campo que contenga nombres, no códigos.

Un bloque sin vínculo imprimiría todas sus filas en cada sección; el diseñador lo señala como un problema.

<br clear="all" />

### Totales y textos

- Los subtotales y totales generales de un bloque cuentan las filas de su sección. **Calculado por el modelo** también funciona: en el ejemplo, el margen es el de esa tienda, no un promedio de las categorías.
- Un texto colocado **después** de una tabla o tabla cruzada puede usar `{=Sum(…)}` y los demás totales, que cuentan las filas de ese bloque en la sección.
- Si una sección no tiene filas en un bloque, aparece el aviso de falta de datos de ese bloque.

### Números de página

Los números de página van en el encabezado o en el pie. **Reiniciar numeración por sección** empieza en 1 en cada tienda y toma como total las páginas de esa tienda, de modo que cada parte se puede entregar como un documento aparte. Necesita **Nueva página por sección** y solo funciona si todas las tablas y tablas cruzadas del informe están dentro de las secciones.

### Qué no puede contener una sección

- otra sección ni una tabla padre-hijo;
- saltos de página propios: **Salto de página tras el grupo** y los saltos de los bloques que contiene no tienen efecto; solo cuenta **Nueva página por sección**.

Cada informe admite un solo conjunto de secciones.

## Totales en el encabezado y en el pie

Con una sola tabla, el encabezado puede imprimir un total como `{=Sum(amount)}`. Con varias tablas o con secciones no puede, porque no está claro a qué tabla se refiere. Ponga el total en un texto del cuerpo, después de la tabla a la que pertenece. Por la misma razón, los grupos no pueden reiniciar la numeración de páginas cuando el informe tiene varias tablas.

## Exportación

| Formato | Varias tablas | Secciones |
| --- | --- | --- |
| PDF, Word, impresión | Como en el visor | Como en el visor |
| Excel | Una hoja por tabla, con el nombre del texto que tiene encima | Una hoja por sección |
| Excel (plano) | Una hoja por tabla | Una hoja por tabla |
| CSV | No se ofrece: un archivo CSV contiene una sola tabla | No se ofrece |

Lo mismo vale para las [suscripciones](/documentation/Paginated-Reports/Subscriptions/).

## Límites

- La vista previa y el visor muestran las primeras **50** secciones. Las exportaciones las contienen todas, hasta **1000**; por encima de esa cifra se detienen con *Demasiadas secciones para exportar*. Acote el informe con un parámetro o use una suscripción que genere un archivo por valor de parámetro. Los administradores cambian el límite con `list-max-sections` en el archivo `settings.xml` del complemento.
- Cada conjunto de datos se consulta una sola vez para todo el informe, y después sus filas se reparten entre las secciones: 500 secciones no son 500 consultas. Los [límites de filas](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#preview-limits-and-truncation) cuentan juntas las filas de todas las secciones.

## ¿Secciones, grupos o una suscripción?

| Quiere | Use |
| --- | --- |
| Una tabla dividida por región, con subtotales | Un [grupo](/documentation/Paginated-Reports/Tables-and-Crosstabs/#groups); añada **Salto de página tras el grupo** para tener una página por región |
| Varios bloques distintos por región en un mismo documento | **Secciones** |
| Un archivo aparte por región, enviado a personas distintas | Una [suscripción](/documentation/Paginated-Reports/Subscriptions/) con **Por valor de parámetro** o **Parámetros por persona** |

## Temas relacionados

- [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
