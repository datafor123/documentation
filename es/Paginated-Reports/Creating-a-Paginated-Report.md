---
source: dd080e6587
title: Crear un informe paginado
description: Cree un informe paginado desde la consola, construya la primera tabla con el asistente y conozca el diseñador (panel de datos, esquema, lienzo y panel de propiedades); guarde, valide, vea la vista previa y abra el visor.
---

# Crear un informe paginado

## Crear el archivo

Abra la carpeta donde quiera tener el informe (en **Personal** o en **Público**) y elija **Nuevo › Informe paginado**. El diseñador se abre en una pestaña nueva con esa carpeta ya seleccionada; el archivo se crea al guardar por primera vez.

![Menú Nuevo de una carpeta con Carpeta, Informe e Informe paginado](./images/console-new-paginated-report.png)

Hace falta permiso de escritura en la carpeta. Para editar más tarde un informe existente, use **Editar** en el menú de la fila o en el visor.

## Construir la primera tabla con el asistente

Un informe nuevo se abre con el asistente, que construye en dos pasos una tabla o una tabla cruzada completa. Todo lo que genera se puede cambiar después.

![Paso 1 del asistente, Datos: Conjunto de datos de modelo seleccionado y Larkwood Retail Sales como modelo de análisis](./images/wizard-step1-data.png)

1. **Datos.** Elija **Conjunto de datos de modelo** (un modelo de análisis) o **Conjunto de datos SQL** (una conexión y una consulta); consulte [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/). Si el informe ya tiene conjuntos de datos, también puede elegir **Usar un conjunto de datos de este informe**. Con un conjunto de datos SQL cuya consulta no se haya ejecutado todavía, **Siguiente** la ejecuta primero; si da error, el asistente no pasa al paso siguiente.
2. **Diseño.** Elija arriba la forma: **Tabla de detalle** (una fila por registro, con total opcional), **Informe agrupado** (grupos con subtotales y saltos de página opcionales), **Tabla cruzada** (filas por columnas con totales; atenuada si el conjunto de datos no tiene ningún campo numérico) o **Jerarquía** (con sangría por padre e hijo y totales de los padres; se explica más abajo). Después, elija los campos.

![Paso 2 del asistente, Diseño: Informe agrupado con Region como Grupo y City, Net Sales, Units Sold y Average Order Value como Columna, con subtotal y total general marcados](./images/wizard-step2-layout.png)

Los campos van a las áreas de la derecha: **Grupo** y **Columna** en un informe agrupado; **Fila**, **Columna** y **Valor** en una tabla cruzada; **Columna** en una tabla de detalle; y **Número del nodo**, **Número del padre**, **Nombre** y **Otras columnas** en una jerarquía.

- Al marcar un campo a la izquierda se añade con una función predeterminada: la primera dimensión es el grupo (o la fila), la siguiente es la columna, y las medidas son columnas (o valores). También puede arrastrar los campos a un área, entre dos campos o de un área a otra; para quitar uno, arrástrelo de vuelta a la izquierda.
- Las áreas que no admiten el campo que arrastra se atenúan e indican el motivo: **Valor** solo acepta medidas (medidas del modelo o campos numéricos de SQL), y una medida del modelo solo puede ser columna o valor. La lista desplegable de funciones atenúa esas mismas opciones.
- Las áreas vacías indican qué falta, y **Generar** está desactivado hasta que todas las obligatorias tienen un campo.
- Con las opciones de abajo se añaden **Subtotal por grupo**, **Fila de total general**, **Salto de página tras cada grupo** o, en las tablas cruzadas, **Totales de filas y columnas**.
- Con una tabla cruzada, o con una tabla cuyas columnas se calculan más anchas que el papel vertical, aparece *Se usará orientación horizontal* y la página pasa a horizontal.

### Jerarquía padre-hijo

![Paso 2 del asistente con Jerarquía seleccionada: Item ID como Número del nodo, Parent Item ID como Número del padre, Item como Nombre, Closing Balance y Opening Balance en Otras columnas, y marcada la opción de completar los padres sin datos propios](./images/wizard-parent-child.png)

Para un balance, un plan de cuentas o una lista de la organización. Las tres primeras áreas empiezan vacías. Haga clic en los campos en el orden nodo, padre y nombre: el primer clic ocupa **Número del nodo**; el segundo, **Número del padre**; el tercero, **Nombre**. (Antes de la 10.03, el asistente los deducía de los nombres de los campos y a menudo elegía una pareja equivocada.) Cada una de las tres admite un campo de dimensión (cualquier campo en un conjunto de datos SQL); si suelta otro, lo reemplaza. En **Otras columnas** van los números que los padres suman de sus hijos, como los saldos, y las demás columnas que quiera. **Generar** está desactivado hasta que las tres primeras áreas están ocupadas; al pasar el puntero por encima se ve cuál falta.

| Opción | Efecto |
| --- | --- |
| **Mostrar la columna de números** | Desactivada de forma predeterminada: los ID sirven para formar el árbol, pero no se imprimen. Activada, el ID del nodo aparece en una columna después del nombre. |
| **Completar los padres sin datos propios** | Solo con conjuntos de datos de modelo; activada de forma predeterminada. Añade un conjunto de datos de estructura del mismo modelo para que aparezcan también las cuentas padre sin saldo. Déjela activada, salvo que cada padre tenga su propia fila en los datos. |
| **Lado a lado (forma de cuenta)** | Dos mitades, izquierda y derecha, con ambos totales en la misma fila; cambia a papel horizontal. |

Cómo funciona el resultado y qué se puede cambiar después está en [Tabla padre-hijo](/documentation/Paginated-Reports/Tables-and-Crosstabs/#parent-child-table).

**Generar** reemplaza el cuerpo por la tabla y la llena con filas de ejemplo. Las medidas numéricas que en el modelo son sumas o recuentos se totalizan. Los promedios, los recuentos distintos y las medidas calculadas quedan en **Calculado por el modelo**: sus subtotales vienen del modelo, no de sumar filas. Si el resultado no es el que quería, **Deshacer** (Ctrl+Z) vuelve al informe vacío, y **Usar el asistente**, con el cuerpo vacío, lo abre de nuevo. El encabezado empieza con el título *Nuevo informe paginado*; haga clic en él y escriba el suyo.

Para una segunda tabla o tabla cruzada, elija **Insertar › Tabla**: el mismo asistente la añade debajo. Consulte [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).

## El diseñador

![Diseñador con Executive Sales Summary: parámetros y conjuntos de datos a la izquierda, el lienzo con el encabezado y varias tablas en el centro y las propiedades del informe a la derecha](./images/designer-overview.png)

| Zona | Qué contiene |
| --- | --- |
| **Barra de herramientas** | Deshacer, Rehacer, **Insertar**, Eliminar selección e [**Historial de versiones**](/documentation/Console/Version-History/); a la derecha, **Guardar como**, **Guardar** y **Vista previa**. |
| Pestaña **Datos** (izquierda) | Primero los **Parámetros**, cada uno con su tipo, y después los **Conjuntos de datos**, cada uno con el nombre de su modelo o conexión, botones para editarlo y eliminarlo (los de SQL, también **Ejecutar**) y su árbol de campos. Con un clic en el conjunto de datos se contrae. La flecha de arriba contrae el panel. |
| Pestaña **Esquema** (izquierda) | La estructura del informe: elementos del encabezado, bloques del cuerpo con sus grupos y columnas, y elementos del pie. Un clic en un elemento lo selecciona en el lienzo, lo que ayuda con los bloques difíciles de acertar con el puntero. |
| **Lienzo** | La página en sus proporciones reales: las bandas **Encabezado** y **Pie de página** y el cuerpo con sus bloques. La tabla muestra filas de ejemplo reales, los títulos de los grupos, los subtotales y el total general. La barra de zoom está abajo a la derecha. |
| **Panel de propiedades** | Las propiedades del elemento seleccionado: el informe (sin nada seleccionado), un elemento de una banda, la tabla o la tabla cruzada, una columna o un parámetro. |

**Insertar** ofrece **Texto**, **Imagen**, **Número de página**, **Resumen de filtros** (cuando el informe tiene algún parámetro) y, cuando tiene un conjunto de datos, **Tabla** y **Secciones**. El menú depende de la selección: con el encabezado seleccionado, añade en el encabezado; dentro de las secciones, añade en la sección.

<img src="./images/designer-insert-menu.png" alt="Menú Insertar: Texto, Imagen, Número de página, Resumen de filtros atenuado, Tabla y Secciones" width="480" />

En el lienzo se trabaja directamente:

- **Añadir campos**: arrastre un campo del árbol a la tabla para añadir una columna, o a la franja **Grupos**, encima de la tabla, para añadir un grupo. El menú contextual del campo tiene **Añadir como columna** y **Filtrar por parámetro**.
- **Ajustar las columnas**: arrastre el borde derecho de un encabezado para cambiar el ancho; una indicación muestra el ancho y los milímetros que quedan en la página. Arrastre el encabezado a la izquierda o a la derecha para cambiar el orden, y haga doble clic en él para cambiarle el nombre. Cada clic en la marca de orden alterna entre sin orden, ascendente y descendente.
- **Seleccionar**: haga clic en un encabezado para seleccionar la columna, en la franja **Grupos** para la tabla, en un elemento del encabezado o del pie para ese elemento, y en una zona vacía del papel para volver a las propiedades del informe.

### Propiedades del informe

Sin nada seleccionado, el panel de propiedades muestra las del informe:

<img src="./images/report-properties-language.png" alt="Propiedades del informe: Fuente predeterminada, Idioma del informe en Seguir el idioma de la interfaz, Panel de parámetros a la izquierda; Página con el papel Letter, orientación Vertical, los cuatro márgenes y el ancho útil de 196,1 mm" width="300" align="right" />

| Propiedad | Observaciones |
| --- | --- |
| **Fuente predeterminada** | Vacía, se usa la fuente predeterminada del servidor (una fuente CJK, para que el texto chino salga en el PDF). En la lista, las fuentes sin caracteres chinos llevan la nota *sin glifos chinos*. Consulte [Página, encabezado y pie de página](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/#fonts). |
| **Idioma del informe** | El idioma de las palabras que escribe el motor en el informe: el resumen de filtros, *Todos*, las etiquetas de subtotal y total, el aviso de que no hay datos, Sí/No, el *–* entre fechas y la columna **Nivel** de las exportaciones planas. Con **Seguir el idioma de la interfaz** (predeterminado) se usa el idioma de quien ve el informe y, en una suscripción, el que se guardó con ella; elija un idioma para que, por ejemplo, un informe en inglés salga en inglés para todos. La barra de herramientas y el panel de parámetros del visor siguen siempre el idioma de la interfaz. |
| **Panel de parámetros** | **Izquierda** o **Arriba** en el visor. Quien lee el informe puede contraerlo, pero no moverlo. |
| **Papel**, **Orientación**, **Márgenes (mm)** | A3, A4, A5, B5, Letter, Legal o **Personalizado**, con ancho y alto. El **Ancho útil** que aparece bajo los márgenes es el espacio en el que deben caber las columnas. |

<br clear="all" />

## Guardar, validar y ver la vista previa

- **Guardar** escribe el archivo en su ruta. La primera vez que se guarda un informe nuevo, y siempre con **Guardar como**, se abre un cuadro de diálogo para elegir **Personal** o **Público**, una carpeta y un nombre de archivo. Si el nombre ya existe, se pide confirmación. Cada vez que guarda, usted queda registrado como último editor en la columna **Modificado por** de las listas de archivos de la consola, igual que con los paneles.
- Al guardar se comprueba el informe. Desde la versión 11.00, un informe con problemas (columnas más anchas que la página, un campo que falta, una expresión incorrecta) también se guarda, para no perder el trabajo a medias, pero nadie puede abrirlo en el visor: *Guardado, pero quedan n problema(s); los demás no podrán abrir el informe hasta corregirlos*. En la lista de problemas, **Localizar** selecciona el elemento afectado. Corríjalos y guarde de nuevo.
- **Vista previa** genera el informe con el motor real, con parámetros, saltos de página y totales, sin salir del diseñador; funciona también antes de guardar por primera vez. **Editar** vuelve al lienzo. Exportar, imprimir y **Descargas de informes** están atenuados hasta que el informe se guarda una vez.

![Vista previa de un informe dentro del diseñador: a la izquierda, los parámetros Region y Date con el botón Ver; a la derecha, la página 1 de 25 con una tabla y una tabla cruzada; arriba, Editar](./images/designer-preview.png)

Los cambios sin guardar están protegidos. Al cerrar la pestaña se pide confirmación, y al pasar del diseñador a otra página de la consola se puede elegir entre **Guardar y salir**, **Descartar cambios** y **Seguir editando**.

## Pasos siguientes

- Añada parámetros para que cada lector acote los datos: [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/).
- Dé formato a columnas, grupos y totales, o pase a una tabla cruzada: [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/).
- Añada más tablas o repítalas por tienda o cliente: [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).
- Prepare el encabezado y el pie: [Página, encabezado y pie de página](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/).
- Compruebe cómo se exporta y se imprime: [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/).
