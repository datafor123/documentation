---
source: 54e41f424a
title: Pasar parámetros en la URL
---

# Pasar parámetros en la URL

Añada valores con nombre a una URL de apertura o de incrustación para dar valor a los parámetros del informe o globales en el momento de cargarla.

Esta guía trata de los parámetros del informe y globales, con la forma `?<ParameterName>=<value>`. Para fijar directamente la selección inicial de un componente de filtro, use `default_<component title or id>=value1;value2` (consulte [Filtros](/documentation/Visualization/Filters/)); la opción `initialFilterValues` del SDK hace lo mismo (consulte [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/)).

Los valores de la URL solo reducen los datos que ya puede ver el usuario con la sesión iniciada. Cualquiera puede cambiar una URL, así que no confíe en ella para restringir datos; para eso está la [seguridad a nivel de fila](/documentation/Datasource/Row-Level-Security-in-Analytics/).

## Requisito: vincular el valor predeterminado de un filtro a un parámetro

1. [Cree un parámetro](/documentation/Analysis/Creating-Parameters/) del tipo que necesite, con su valor predeterminado.
2. Seleccione un componente de filtro en el informe.
3. En su opción **Valor predeterminado**, elija **Parámetro** y seleccione el parámetro.
4. Guarde el informe.

En la página tiene que haber al menos un componente de filtro cuyo valor predeterminado sea un parámetro: en la versión actual, los parámetros de la URL solo se leen si existe un componente así. No basta con que el parámetro se use en un título, una medida calculada, una acción de pestaña o un filtro avanzado.

## Formar la URL

Parta de la URL de apertura o de incrustación que genera Datafor y añada el nombre exacto del parámetro, con sus mayúsculas y minúsculas, y su valor:

```text
<report-url>?<encoded-parameter-name>=<encoded-value>
```

Los demás parámetros se añaden con `&`. Si la URL generada ya contiene una cadena de consulta, añada también el primer parámetro con `&`, no con otro `?`.

Codifique los nombres y los valores con una herramienta estándar para formar URL o con `encodeURIComponent`. Para los espacios es preferible `%20`; `+` también se lee como espacio. En este ejemplo están codificados los dos espacios:

```text
?Business%20Region=North%20America
```

Evite los valores que contienen el signo de porcentaje (`%`). La versión actual hace una descodificación más después de leer la cadena de consulta, y una secuencia con porcentaje que quede puede hacer que falle la inicialización.

No ponga un operador de comparación en el nombre del parámetro. Los operadores, como **es mayor o igual a**, se configuran en el filtro; en la URL va solo el valor:

```text
?Minimum%20Sales=1000
```

## Valores según el tipo de parámetro

| Entrada | Valor en la URL | Requisitos |
| --- | --- | --- |
| **Texto** | `North%20America` | El valor exacto de la opción, tal como lo muestra el filtro vinculado. Se distingue entre mayúsculas y minúsculas. |
| **Numérico** | `1000` o `-2.5` | Un número sin separadores de miles. El operador de comparación se configura en el informe. |
| **Fecha** | `2026-08-31` | Una fecha ISO sin ambigüedad (`YYYY-MM-DD`). |
| **Rango de fechas** | `2026-08-01,2026-08-31` | El inicio y el fin, separados por una coma. Un filtro de fecha usa los dos primeros valores. |
| **Varios valores** | `East,West` | En un filtro de selección múltiple, separe los valores con comas. No repita el mismo nombre en la URL. |

La coma separa los valores, y no hay forma segura de conservarla como parte de uno de ellos.

## Ejemplos completos de URL

URL de apertura:

```text
https://analytics.example.com/datafor/plugin/datafor/api/open/<pageId>?Business%20Region=North%20America&Minimum%20Sales=1000
```

URL de incrustación que ya lleva una opción del sistema:

```text
https://analytics.example.com/datafor/plugin/datafor/api/integrate/<pageId>?__compact=true&Business%20Region=North%20America&Reporting%20Period=2026-08-01,2026-08-31
```

`<pageId>` es la ruta codificada del informe que genera Datafor. Copie la URL de apertura o de incrustación generada; no intente formar este identificador a partir del título del informe.

## Valores ausentes y no válidos

| Entrada | Qué ocurre |
| --- | --- |
| Falta el parámetro | Conserva el valor que ya tenía asignado o el valor predeterminado guardado. |
| Nombre desconocido o con otras mayúsculas y minúsculas | Se ignora esa parte de la URL. |
| El mismo nombre repetido | Vale la última aparición. Para una selección múltiple, separe los valores con comas. |
| Valor vacío | Depende del componente que lo usa y puede no coincidir con el valor predeterminado guardado. No envíe valores vacíos. |
| Texto que no está entre las opciones del filtro | Puede no aparecer como seleccionado y dar una consulta que no se pretendía. Compárelo con las opciones que muestra el informe. |
| Número o fecha no válidos | Puede dar una consulta no válida o que falla. Valide los valores antes de formar la URL. |

## Comprobar el resultado

1. Guarde el informe antes de probar la URL.
2. Abra la URL en una pestaña nueva del navegador, para que el informe se inicialice con la cadena de consulta.
3. Compruebe la selección del filtro y los datos resultantes, no solo la URL que se ve.
4. Pruebe todos los valores de texto admitidos y los valores límite de los números y las fechas.

## Temas relacionados

- [Crear parámetros](/documentation/Analysis/Creating-Parameters/)
- [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/)
- [URL de los informes: abrir, editar, incrustar](/documentation/Embedded/Report-URLs/)
- [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/)
