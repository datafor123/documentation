---
source: daf52575b1
title: Página, encabezado y pie de página
description: Tamaño de papel, orientación y márgenes; bandas de encabezado y pie con texto, imágenes, números de página y valores de campos en una cuadrícula de nueve celdas; bloques de texto e imagen en el cuerpo; fuentes y qué necesita el PDF.
---

# Página, encabezado y pie de página

## Papel, orientación y márgenes

**Propiedades del informe › Página** define el papel de todo el informe: **A3, A4, A5, B5, Letter, Legal** o **Personalizado** (ancho y alto en milímetros, de 50 a 2000), orientación **Vertical** u **Horizontal** y los cuatro **Márgenes**. El **Ancho útil** que aparece debajo de los márgenes es el espacio disponible para las columnas de las tablas. Los informes nuevos usan Letter con la interfaz en inglés y A4 con las demás.

Para tablas cruzadas anchas y tablas con muchas columnas, elija papel horizontal o de mayor tamaño en lugar de estrechar las columnas. Una página personalizada se imprime a su tamaño real; si es mayor que el papel de la impresora, elija *Ajustar a la página* en el cuadro de diálogo de impresión.

## Bandas de encabezado y pie

Las bandas **Encabezado** y **Pie de página** se repiten en todas las páginas. Cada una tiene un **Alto de la banda** en milímetros, que es un mínimo: la banda crece si sus elementos necesitan más espacio. Para añadir un elemento, seleccione la banda con un clic en su rótulo del lienzo y use **Insertar** en la barra de herramientas; para editar uno, selecciónelo.

![Elemento de texto del encabezado seleccionado, con el menú Insertar abierto debajo del texto: Hora actual, Usuario actual y Parámetros; más abajo, la cuadrícula de nueve celdas de Posición, Desplazamiento izquierdo, Ancho, Alto y Fuente y color](./images/designer-header-element.png)

| Elemento | Contenido |
| --- | --- |
| **Texto** | Texto fijo, valores `{parameter}`, `{_filters}`, `{_user}` y expresiones `{=…}` como `{=Now()}` o `{=Sum(amount)}`. **Insertar**, debajo del texto, los añade por usted: **Hora actual**, **Usuario actual**, un parámetro o `{_filters}` desde **Parámetros** y, en los informes con una sola tabla, una suma o el número de filas del conjunto de datos principal desde **Total**. En el lienzo, el marcador de un parámetro se ve como una etiqueta azul, por ejemplo *Resumen de filtros*. |
| **Imagen** | Una imagen del repositorio (`repo:/public/logo.png`) o un archivo subido; **Ajuste**: contener, cubrir o estirar. |
| **Número de página** | Un formato con `{page}` y `{total}`, por ejemplo `Page {page} of {total}`. |
| **Campo** | Un valor de un conjunto de datos. Con el conjunto de datos de la tabla o tabla cruzada muestra la fila que está al principio de la página, de modo que el encabezado puede imprimir el grupo con el que empieza. Con cualquier otro muestra la primera fila de su resultado, lo que sirve para el nombre de la empresa o un periodo tomados de una consulta auxiliar. **Formato** aplica patrones de número o de fecha. |

### Posición: la cuadrícula de nueve celdas

Los elementos se colocan en una cuadrícula de tres columnas (izquierda, centro, derecha) y tres filas (arriba, centro, abajo). Haga clic en una celda de **Posición**. Los elementos de una misma celda se apilan de arriba abajo en el orden de la banda, que crece si no caben.

- Si solo se usa una columna, ocupa todo el ancho. Izquierda y derecha juntas se reparten 55&nbsp;% / 45&nbsp;%; si también se usa el centro, el reparto es 25&nbsp;% / 50&nbsp;% / 25&nbsp;%. Los límites entre columnas se ajustan al borde de columna más próximo de la tabla que hay debajo, y así las exportaciones a Excel quedan limpias (se explica más abajo).
- **Ancho** y **Alto** son opcionales. Sin ancho, el elemento ocupa toda su columna; si es más estrecho, se alinea dentro de ella según su celda. El alto del texto depende del tamaño de fuente.
- **Desplazamiento izquierdo** coloca el elemento en una posición horizontal exacta y anula la columna; la fila de la celda sigue valiendo. Úselo solo cuando la cuadrícula no baste.

Los elementos no deben superponerse. Al validar, las superposiciones son errores, y los elementos mal alineados, advertencias:

::: tip Por qué importa la alineación
En las exportaciones en forma de tabla (Excel, Word), cada borde de un elemento se convierte en un límite de columna. Un elemento del encabezado cuyo borde izquierdo cae en medio de una columna de la tabla añade una columna estrecha y celdas combinadas en todas las filas de la hoja. La cuadrícula se ajusta por sí sola a los bordes de columna; si escribe un **Desplazamiento izquierdo** o un **Ancho**, hágalo coincidir con uno.
:::

## Bloques del cuerpo

Además de tablas y tablas cruzadas, el cuerpo admite cualquier número de bloques de **Texto** e **Imagen** (**Insertar**, en la barra de herramientas), que se imprimen de arriba abajo junto con los bloques de datos. Para imprimir varias tablas, o repetir bloques por tienda o cliente, consulte [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). Un bloque de texto tiene alto, tamaño de fuente y negrita, y admite los mismos marcadores que el texto del encabezado. Usos habituales:

- `{_filters}` debajo del título (**Insertar › Resumen de filtros**), para que la primera página indique con qué filtros se generó el informe. El diseñador inserta este bloque al añadir el primer parámetro; elimínelo si el encabezado ya muestra los parámetros.
- Un total encima de la tabla: `Total net sales: {=Format(Sum(Net Sales), "#,##0")}`.
- Notas o una línea de firma después de la tabla.

Todos los bloques tienen **Espacio superior**, **Salto de página antes** y **Salto de página después**.

## Fuentes

**Propiedades del informe › Fuente predeterminada** se aplica a todos los elementos que no eligen una fuente propia en **Fuente y color**. Déjela vacía para usar la predeterminada del servidor, una fuente CJK (Noto Sans CJK SC, salvo que un administrador haya cambiado `font-cjk` en la configuración del complemento) que incluye también los caracteres latinos.

El PDF y el HTML se comportan de forma distinta:

- **En el visor y en HTML**, el navegador sustituye los caracteres que faltan en la fuente elegida, así que cualquiera se ve bien.
- **En PDF**, cada elemento se dibuja con una sola fuente incrustada. Una fuente latina como Arial no tiene caracteres chinos, y el texto chino de un elemento en Arial se perdería. Por eso, cuando la fuente elegida no está instalada en el servidor, este usa una fuente CJK instalada (PingFang, Microsoft YaHei, Hiragino, Noto Sans CJK, SimHei, WenQuanYi o SimSun, en ese orden); las fuentes básicas de PDF Helvetica, Times y Courier se mantienen como están. Si el servidor no tiene ninguna fuente CJK, el texto chino se escribe con la fuente estándar de PDF STSong-Light, que no se incrusta: los lectores de PDF (Acrobat, Chrome, Edge, Vista Previa de macOS) lo muestran con su propia fuente Song, y el texto latino de esos elementos sale con caracteres de ancho fijo y medio ancho. Para que los PDF se vean igual en todas partes, un administrador puede instalar en el servidor una fuente CJK, como Noto Sans CJK, o poner su archivo TTF en `pentaho-solutions/system/datafor-pagereport/fonts` y reiniciar. En los informes con texto chino o japonés, mantenga la fuente predeterminada o elija una fuente CJK.

Desde la versión 10.02, cuando se elige una fuente latina instalada, como Arial:

- **El texto fijo cambia de fuente automáticamente.** Las etiquetas, los bloques de texto con sus parámetros ya reemplazados, los textos del encabezado y del pie, los títulos de grupo, las etiquetas de subtotal y total y el aviso de falta de datos se comprueban uno a uno. Un elemento con caracteres que la fuente no puede dibujar pasa a una fuente china instalada del mismo estilo (de tipo Song si la fuente tiene serifas, sin serifas en los demás casos); el resto conserva la fuente elegida. Así, un título en chino, o un resumen de filtros con nombres de miembros en chino, ya no pierde caracteres en el PDF.
- **Los datos no.** Las celdas de tablas y tablas cruzadas y los resultados de las expresiones `{=…}` solo se conocen al generar el informe. Los datos en chino de una columna en Arial se siguen perdiendo en el PDF; para esas columnas, elija una fuente con caracteres chinos.
- En el diseñador, las listas de fuentes señalan las que no tienen caracteres chinos con *sin glifos chinos*, y al elegir una aparece un aviso.

Las palabras que añade el propio motor (resumen de filtros, *Todos*, *Subtotal*, *Total*) siguen **Propiedades del informe › Idioma del informe**. Si se fija en inglés, un informe en inglés sale en inglés aunque lo exporte alguien con la interfaz en chino; consulte [Propiedades del informe](/documentation/Paginated-Reports/Creating-a-Paginated-Report/#report-properties).

La lista de fuentes del diseñador es la misma que ofrece el editor de paneles, con las fuentes chinas y japonesas cuando la interfaz está en esos idiomas.

## Posición del panel de parámetros

**Propiedades del informe › Panel de parámetros** decide si el visor muestra los parámetros a la **Izquierda** (cuando son muchos) o **Arriba** (en una sola fila encima de las páginas, adecuado para pocos parámetros o para incrustar el visor en un iframe ancho). Quien lee el informe puede contraer el panel, y la URL con la que se incrusta puede cambiar su posición u ocultarlo; consulte [Parámetros de la URL del visor](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#viewer-url-parameters).

## Temas relacionados

- [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
