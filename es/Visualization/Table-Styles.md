---
source: ae31e59250
title: Estilos de tabla
description: Dé un aspecto completo a una Tabla, Tabla dinámica, Tabla jerárquica o Tabla padre-hijo con una plantilla, un color de acento y una densidad.
---

# Estilos de tabla

Un estilo de tabla define de una vez el encabezado, las bandas, las líneas de cuadrícula, los colores de los subtotales y totales, y la altura de las filas. Está disponible en **Tabla**, **Tabla dinámica**, **Tabla jerárquica** y **Tabla padre-hijo**, en **Estilo › Estilo de tabla**.

![Grupo Estilo de tabla, con la plantilla, Color de acento y Densidad](./images/table-style-group.png)

## Elegir una plantilla

Haga clic en el botón de la plantilla para abrir la galería.

![Galería de plantillas](./images/table-style-picker.png)

| Grupo | Plantilla | Aspecto |
| --- | --- | --- |
| Claros | **Clásico** | El que tenían las tablas antes de la 10.00. |
| | **Minimalista** | Encabezado sencillo con una línea del color de acento y solo líneas horizontales. |
| | **Con bandas** | Encabezado y filas alternas con un tono suave, sin líneas de cuadrícula. |
| | **Encabezado destacado** | Encabezado del color de acento con texto blanco y líneas horizontales. |
| | **Encabezado destacado con bandas** | Encabezado del color de acento, filas con bandas y líneas verticales. |
| | **Bandas de contraste** | Encabezado y total oscuros, bandas marcadas. |
| | **Cuadrícula** | Todas las líneas de cuadrícula y las columnas de dimensión en gris claro. |
| | **Tres líneas** | Estilo académico: solo hay líneas arriba, abajo y debajo del encabezado. |
| Oscuros | **Oscuro**, **Oscuro con acento** | Fondo oscuro del componente y texto claro. |
| Otros | **Sin estilo** | Transparente, solo con el encabezado en negrita. |

**Color de acento** da color a la plantilla: **Auto** usa el primer color del esquema de colores del informe; también puede elegir uno de los ocho predefinidos o un **Color personalizado**. Clásico, Tres líneas y Sin estilo no tienen color de acento. Sobre un fondo del color de acento, el texto pasa a blanco u oscuro para que se pueda leer.

**Densidad** define la altura de las filas: **Compacta**, **Estándar** o **Amplia** (22, 28 o 36 px en la mayoría de las plantillas).

## Las plantillas y sus propios ajustes

- Un ajuste que cambie en la tabla, como el color de fuente del encabezado, sustituye al de la plantilla. Junto a su nombre aparece **↺**; haga clic ahí para recuperar el valor de la plantilla.
- Al cambiar de plantilla se conservan los ajustes que haya cambiado.
- **Restablecer estilo de la plantilla** borra todos los cambios de aspecto. El formato condicional, el ancho de las columnas y la alineación se conservan.
- Las plantillas nunca cambian el tamaño ni el tipo de la fuente, el ancho de las columnas, la alineación o el formato condicional.

## Plantilla predeterminada de la página

Una tabla sin plantilla propia sigue la predeterminada del informe, que en la galería aparece como **Predeterminado de la página**.

- En los informes nuevos es **Minimalista**. El primer elemento de la galería, **Predeterminado de la página · Minimalista**, quita la plantilla propia de la tabla.
- Los informes creados antes de la 10.00 no tienen plantilla predeterminada, así que sus tablas, también las que añada después, usan **Clásico**.

## Ajustes relacionados

Las plantillas usan cuatro ajustes que también puede cambiar usted:

| Ajuste | Dónde |
| --- | --- |
| **Dirección de las líneas de cuadrícula**: Todas, Solo horizontales, Solo verticales, Ninguna | Estilo → Cuadrícula |
| **Líneas superior e inferior** (0–4 px) | Estilo → Cuadrícula |
| **Línea bajo el encabezado** (0–4 px) | Estilo → Encabezado |
| **Línea sobre el total** (0–4 px) | Estilo → Gran total |

**Exportar como Excel** incluye el estilo de tabla en el libro. Consulte [Exportar](/documentation/Visualization/Export/).

Ver también: [Tabla](/documentation/Visualization/Table/) · [Tabla dinámica](/documentation/Visualization/Pivot-Table/) · [Formato condicional](/documentation/Visualization/Conditional-Colors/)
