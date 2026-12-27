---
source: 59c5139798
title: Qué son los informes paginados
description: Qué es un informe paginado, en qué se diferencia de un panel, cómo se compone de conjuntos de datos, parámetros y bandas de página, y en qué formatos se obtiene.
---

# Qué son los informes paginados

Un **informe paginado** se compone en páginas de papel: tamaño fijo, encabezado y pie en todas las páginas, y tablas y tablas cruzadas que ocupan tantas páginas como pidan sus filas. Sirve para imprimir, exportar a PDF o Excel y enviar de forma programada; el panel, en cambio, se consulta y se filtra en pantalla.

Los informes paginados son un tipo de contenido propio, `.pagereport`, con su diseñador y su visor. Aparecen junto a los paneles (`.datafor`) en las mismas carpetas y listas.

::: tip En pocas palabras
Use un panel para explorar las cifras en pantalla, y un informe paginado cuando esas cifras hagan falta como documento: un estado mensual, un listado por tienda, un PDF aprobado, una hoja de cálculo para hacer tablas dinámicas.
:::

## ¿Panel o informe paginado?

| | Panel | Informe paginado |
| --- | --- | --- |
| **Diseño** | Lienzo libre, una pantalla, componentes de cualquier tamaño | Páginas de papel con encabezado, cuerpo y pie; el contenido pasa de una página a otra |
| **Contenido** | Gráficos, tablas, tarjetas, mapas, filtros, pestañas | Texto, imágenes, números de página, tablas y tablas cruzadas; un conjunto de ellos se puede repetir por tienda, cliente o pedido |
| **Datos** | Modelos de análisis | Modelos de análisis, o SQL propio sobre una conexión |
| **Filtros** | Componentes de filtro, filtro cruzado, exploración por niveles | Parámetros que se fijan antes de generar el informe |
| **Salida** | Pantalla; PDF de la página; Excel o CSV de un componente | Páginas del visor; PDF, Excel, Word; Excel plano y CSV; impresión |
| **Envío** | Enlaces compartidos, incrustación | También envío programado por correo y a carpetas del repositorio, con una copia por destinatario o por valor de parámetro |
| **Indicado para** | Análisis interactivo, seguimiento | Documentos, listados largos, estados, envíos por lotes |

El panel y el informe paginado se complementan mediante la perforación, es decir, abrir otro informe desde un dato: el panel muestra la tendencia, y un clic en una región o un mes abre su estado detallado. Consulte [Perforación e incrustación](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).

## Cómo se compone un informe

![Un informe paginado tiene tres partes: los datos, de un conjunto de datos de modelo o SQL filtrado por parámetros; una página con la banda del encabezado, un cuerpo con texto, tablas y tablas cruzadas, y la banda del pie; y las salidas, como el visor, las exportaciones con formato, las exportaciones de datos, las suscripciones y la perforación desde paneles](./images/paginated-report-anatomy.svg)

Los **conjuntos de datos** devuelven las filas. Un **conjunto de datos de modelo** toma campos de un modelo de análisis, igual que un gráfico de un panel: la consulta se genera a partir de los campos que se colocan en el informe, y la seguridad a nivel de fila se aplica como siempre. Un **conjunto de datos SQL** ejecuta el SQL que usted escribe sobre una conexión de base de datos, con marcadores `#{parameter}` que se vinculan como parámetros de la consulta; para escribirlo hace falta el permiso de SQL nativo sobre la conexión. Los de modelo son adecuados para resúmenes; los de SQL, para listados de detalle largos.

Los **parámetros** son los valores que se eligen antes de generar el informe: un rango de fechas, una región, un cliente. Un parámetro filtra un conjunto de datos de modelo por un nivel, o se vincula en el SQL. Su valor se escribe, se elige en una lista tomada de un conjunto de datos, procede de un parámetro global de la gestión de parámetros (**Herramientas › Parámetros**) o es el del usuario con la sesión iniciada. Además, puede tener como valor predeterminado una fecha relativa, como *Primer día del mes pasado*, depender en cascada de otro parámetro, o quedar oculto y recibir el valor solo de una URL o de una suscripción.

La **página** tiene tamaño de papel, orientación y márgenes fijos. Las bandas del **encabezado** y del **pie de página** se repiten en todas las páginas y contienen texto, imágenes, números de página y valores de campos. El **cuerpo** contiene bloques de texto y tantos bloques de datos como hagan falta: **tablas** (columnas, grupos con subtotales y un total general) y **tablas cruzadas** (dimensiones de fila y de columna con medidas y totales). Las **secciones** repiten un conjunto de bloques para cada valor de un campo, por ejemplo una página por tienda; consulte [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). El aspecto de las tablas y tablas cruzadas sale de plantillas de estilo, las mismas que usa la tabla dinámica de los paneles.

Las **salidas** se generan todas a partir de la misma definición. El informe se recorre página a página en el visor, se exporta o se imprime. Hay dos grupos de exportaciones: las que llevan formato (PDF, Excel, Word) conservan el diseño de la página, y las de solo datos (Excel plano, CSV) dan una fila por registro para seguir trabajando en una hoja de cálculo. Una **suscripción** genera el informe de forma programada y lo envía a personas, roles y canales.

## Dónde aparecen los informes paginados

- **Crear:** **Nuevo › Informe paginado** en una carpeta de la consola (Personal o Público). El diseñador se abre en una pestaña nueva con un asistente.
- **Abrir:** haga clic en el informe en una carpeta, en **Recientes**, en **Favoritos** o en los resultados de búsqueda. El visor se abre dentro de la consola; **Abrir en una pestaña nueva** le da la ventana completa.
- **Editar:** **Editar** en el menú de la fila del informe o en la barra de herramientas del visor.
- **Administrar:** se cambian de nombre, se mueven, se copian, se comparten, reciben permisos y se eliminan como cualquier otro archivo. Los eliminados van a la **Papelera** y se pueden restaurar. También figuran en el [linaje](/documentation/Lineage/Understanding-Lineage/), con sus modelos y las conexiones de sus conjuntos de datos SQL.
- **Descargas:** los archivos generados en segundo plano quedan en **Mi cuenta › Descargas de informes**.

Los permisos son los de la carpeta: para guardar un informe hace falta permiso de escritura en ella, y para verlo o exportarlo, permiso de lectura sobre el informe. Quien lo abre necesita además permiso de lectura sobre el modelo de cada conjunto de datos de modelo y permiso para ver la conexión de cada conjunto de datos SQL; sin ellos, el informe da error al generarse. Escribir o cambiar el SQL de un conjunto de datos exige el permiso de SQL nativo sobre la conexión (consulte [Conjunto de datos SQL](/documentation/Paginated-Reports/Datasets-and-Parameters/#sql-dataset)). Crear suscripciones exige el permiso de la plataforma para administrar programaciones (*manage schedules*).

## Límites de esta versión

- Las tablas y las tablas cruzadas se colocan una debajo de otra, no en paralelo. Un balance en forma de cuenta (activo a la izquierda, pasivo a la derecha) es una sola [tabla padre-hijo](/documentation/Paginated-Reports/Tables-and-Crosstabs/#parent-child-table) dispuesta en dos mitades.
- Cada informe admite un solo conjunto de secciones, y una sección no puede contener otras secciones ni tablas padre-hijo.
- No hay gráficos ni códigos de barras.
- Las jerarquías padre-hijo funcionan en las tablas, no en las tablas cruzadas, y no se combinan con grupos.
- Una tabla cruzada no se reparte a lo ancho en varias páginas: si es demasiado ancha, se corta en el borde, salvo que se ensanche el papel o se deje comprimir (consulte [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)).
- La exportación a Word es un archivo RTF.
- La vista previa muestra 5000 filas como máximo. Las exportaciones llegan hasta 200.000 filas con conjuntos de datos SQL, 100.000 con conjuntos de datos de modelo y 1000 secciones. Los administradores pueden cambiar estos límites en el archivo `settings.xml` del complemento.
- Los informes paginados son un complemento opcional (`datafor-pagereport`). Si no está instalado, no aparecen la opción **Nuevo › Informe paginado** ni los archivos `.pagereport`. Los conjuntos de datos de modelo necesitan además que esté instalado el complemento de paneles.

## Temas relacionados

- [Crear un informe paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/)
- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/)
