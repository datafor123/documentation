---
source: a933246b69
title: Ver, paginar y exportar
description: Cómo se genera y se recorre un informe paginado en el visor, cómo se cortan las páginas y por qué aparecen páginas en blanco o columnas cortadas, qué conserva cada formato de exportación, los límites de la vista previa y de la exportación, y los parámetros de la URL del visor para enlaces e incrustación.
---

# Ver, paginar y exportar

## El visor

Un informe paginado se abre en el visor al hacer clic en él en la consola. Elija los valores de los parámetros a la izquierda, haga clic en **Ver** y recorra las páginas del resultado.

![Visor con Region y un rango de fechas en el panel de parámetros, la barra de herramientas con exportar, imprimir, descargas, suscripciones y compartir, y la primera página filtrada por 2026-01-01 – 2026-03-31](./images/viewer-overview.png)

| Control | Qué hace |
| --- | --- |
| **Parámetros › Ver** | Genera el informe con los valores indicados y vuelve a leer los datos, aunque no haya cambiado ninguno. Pasar páginas, exportar, imprimir, **Abrir en una pestaña nueva** y crear una suscripción usan los valores del último **Ver**; lo que se cambie después en el panel solo cuenta al hacer clic de nuevo en **Ver**. Los parámetros obligatorios están marcados: hasta que tienen un valor, el informe no se genera, y exportar e imprimir aparecen atenuados. Un parámetro de selección múltiple ofrece **Seleccionar todo** y **Borrar**; vacío muestra **Todos** y no filtra. Un rango de fechas tiene un solo selector, con **Este mes**, **Trimestre pasado** y otros rangos listos. Al borrar un parámetro, queda en **Todos**, no en su valor predeterminado. Todas las reglas están en [Cómo se comportan los valores en el visor](/documentation/Paginated-Reports/Datasets-and-Parameters/#how-values-behave-in-the-viewer). |
| **Primera / anterior / siguiente / última página** | Pasa de una página a otra. Cada página se abre por el principio. Las páginas se generan una vez y se guardan en la caché, así que recorrerlas no repite la consulta. |
| **Zoom** | Ajustar al ancho, ajustar a la página, tamaño real o un porcentaje; también en la barra flotante de abajo a la derecha. |
| **Pantalla completa** | Ocupa toda la ventana del navegador, también cuando el visor está dentro de la consola. |
| **Exportar** | Descarga el informe. Consulte [Formatos de exportación](#export-formats). |
| **Imprimir (PDF)** | Genera un PDF y lo abre en una pestaña nueva para imprimirlo. |
| **Descargas de informes** | Los archivos de este informe que se generaron en segundo plano. Consulte [Descargas de informes](/documentation/Paginated-Reports/Report-Downloads/). |
| **Suscripciones** | Envío programado a personas, roles y canales, para quien tiene el permiso de administrar programaciones (*manage schedules*). Aparece solo si está instalado el complemento de suscripciones y alertas. Consulte [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/). |
| **Compartir** | Crea enlaces que abren el informe sin iniciar sesión y muestra los que usted ya tiene. Consulte [Enlaces compartidos](#share-links). |
| **Abrir en una pestaña nueva**, **Editar** | Sale del marco de la consola, o abre el diseñador (hace falta permiso de escritura). |

El panel de parámetros está a la izquierda o encima de las páginas, según la elección del autor en **Propiedades del informe › Panel de parámetros**. Quien lee el informe puede contraerlo, pero no moverlo.

En una ventana de menos de 640 píxeles de ancho, la barra de herramientas conserva **Editar**, los botones de página y el icono de exportar. Imprimir, descargas de informes, suscripciones, compartir, pestaña nueva y pantalla completa pasan a **Más**.

## Enlaces compartidos

**Compartir** abre **Enlaces compartidos**. Elija cuándo vence el enlace (**Nunca**, o **Hasta** una fecha y hora) y haga clic en **Nuevo enlace**: el enlace se crea y se copia. Cualquiera que lo tenga puede abrir el informe sin iniciar sesión, cambiar los parámetros, recorrer las páginas y exportar, pero no editar; el informe se genera con los permisos de usted. Un enlace se desactiva con **Activo** y se elimina con el icono de la papelera.

![Cuadro de diálogo Enlaces compartidos de un informe paginado, con la explicación, Caduca en Nunca o Hasta, Nuevo enlace y una lista vacía](./images/paginated-share-dialog.png)

Los enlaces funcionan como los de los paneles; qué está al alcance de los visitantes y qué no se describe en [Enlaces compartidos](/documentation/Embedded/Share-link/#what-visitors-can-do). Necesitan la versión 10.03 o posterior del complemento de Datafor y del complemento de informes paginados.

Para enviar un enlace a personas que pueden iniciar sesión, copie en su lugar la dirección del visor desde **Abrir en una pestaña nueva**; consulte [Parámetros de la URL del visor](#viewer-url-parameters).

## Cómo se cortan las páginas

El informe se compone con el tamaño de papel, la orientación y los márgenes de sus propiedades. Las filas pasan de una página a la siguiente; las bandas de encabezado y pie se repiten en todas, y también los encabezados de columna de una tabla si **Repetir el encabezado en cada página** está activado. Un grupo con **Salto de página tras el grupo** hace que cada grupo empiece en una página nueva.

Cuando algo no sale bien, casi siempre es por una de estas causas:

| Síntoma | Causa | Solución |
| --- | --- | --- |
| *Los anchos de columna superan el ancho útil* al guardar | Los anchos de las columnas suman más que el ancho de la página menos los márgenes. El ancho útil aparece debajo de **Columnas**. | Estreche las columnas, quite una, reduzca los márgenes o cambie a papel horizontal. |
| Columnas de una tabla cruzada cortadas en el borde derecho | Una tabla cruzada nunca se reparte a lo ancho. Con **Ajustar al ancho de la página** activado, las columnas de valores se comprimen hasta 8 mm; lo que siga sin caber se corta. | Use papel horizontal o de mayor tamaño, filtre la dimensión de columna para que tenga menos miembros, quite los totales que no necesite o intercambie las dimensiones de fila y de columna. |
| Un elemento del encabezado o del pie pasa a la página siguiente o sale recortado | El elemento es más ancho que el ancho útil o queda fuera de la banda. | Deje **Ancho** vacío para que ocupe su columna, o reduzca el ancho. |
| Muchas páginas cortas | **Salto de página tras el grupo** está activado y los grupos son pequeños. | Desactívelo, o déjelo y acepte ese número de páginas. |
| Una línea en blanco después de cada grupo | **Espacio tras el grupo** tiene un valor; el grupo exterior empieza con 4 mm. | Ponga 0 si no lo quiere. |
| *Este informe tiene n problema(s) sin resolver y no se puede abrir hasta corregirlos en el diseñador* | El informe se guardó con problemas, o un cambio en el modelo quitó un campo que usa. | Ábralo con **Editar**, corrija los problemas de la lista y guarde. |

## Límites de la vista previa y datos recortados

- El visor muestra **5000 filas** como máximo. Si hay más datos, el informe lo indica al principio, *Los datos superan el límite de la vista previa; solo se muestran las primeras N filas*, y los subtotales y totales se calculan solo con esas filas. Las exportaciones no tienen ese límite.
- De un informe con [secciones](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/), el visor muestra las primeras **50**; las exportaciones contienen hasta **1000**.
- Las exportaciones llegan hasta **200.000 filas** con conjuntos de datos SQL y **100.000 filas** con conjuntos de datos de modelo. Por encima, la exportación da error y un mensaje pide acotar el rango con parámetros. Los conjuntos de datos de modelo comparten el motor de análisis con los paneles, así que los listados de detalle largos van en un conjunto de datos SQL.
- Una consulta que tarda más de **120 segundos** se cancela.
- Una exportación a Excel con formato de más de **20.000 filas** pasa a un método de escritura más rápido que usa menos memoria; el libro resultante es el mismo.
- Una exportación hecha justo después de una vista previa con los mismos parámetros reutiliza sus datos y no repite la consulta, salvo que la vista previa estuviera recortada.

Los administradores cambian estos límites en el archivo `settings.xml` del complemento: `preview-max-rows`, `export-max-rows`, `model-export-max-rows`, `query-timeout-seconds`, `xlsx-fast-threshold-rows`, `list-max-sections`.

## Formatos de exportación

El menú **Exportar** tiene dos grupos.

![Menú Exportar con el grupo Con formato (PDF, Excel, Word) y el grupo Solo datos (Excel plano, CSV)](./images/viewer-export-menu.png)

| Grupo | Formato | Qué se obtiene |
| --- | --- | --- |
| **Con formato** | **PDF** | Las páginas exactamente como las muestra el visor. Es también lo que usa **Imprimir**. |
| | **Excel** | El informe como una tabla continua por hoja, con los estilos de la página: fondos, fuentes, líneas de cuadrícula, anchos de columna y filas de encabezado inmovilizadas. No se corta en páginas. |
| | **Word (RTF)** | La misma disposición en tabla, en un documento que Word puede abrir y editar. No incluye los números de página. |
| **Solo datos** | **Excel (plano)** | Una fila por registro, con los valores de grupo repetidos en todas las filas, sin subtotales, totales ni celdas combinadas y con los títulos de columna como encabezados. Pensado para tablas dinámicas. |
| | **CSV** | Las mismas filas como texto sin formato, en UTF-8 con BOM para que Excel lo abra directamente; números sin separador de miles y fechas como `2026-10-27`. No se ofrece en informes con varias tablas o con secciones. |

Reglas de la exportación a Excel con formato:

- La banda del encabezado se escribe al principio de cada hoja y queda inmovilizada. En una tabla sin grupos se inmoviliza también la fila de encabezados de columna, y en una tabla cruzada, todas las filas de encabezados de columna. Al imprimir, una tabla cruzada repite esas filas en cada página y se ajusta a una página de ancho.
- La banda del pie pasa al pie de página de Excel y se imprime en todas las páginas; los números de página se convierten en los de Excel.
- Un grupo con **Salto de página tras el grupo** da una hoja por grupo, con el nombre del valor del grupo. El total general queda en la última hoja. Con **Reiniciar la numeración en cada grupo**, el PDF y la impresión vuelven a la página 1 en cada grupo.
- Sin un grupo así, la hoja lleva el nombre del informe; **Excel (plano)** también lo usa para la suya. Se aplican las reglas de Excel para los nombres de hoja: `: \ / ? * [ ]` y un `'` al principio o al final se convierten en `_`, y el nombre se recorta a 31 caracteres. Así, *Q1/Q2 Review* pasa a ser *Q1_Q2 Review*.
- Un informe con varias tablas tiene una hoja por tabla, con el nombre del texto que hay encima; uno con secciones, una hoja por sección.
- En las salidas en forma de tabla (Excel, Word) hay un corte de columna allí donde empieza un elemento: en cada borde de columna de la tabla y en el borde izquierdo de cada elemento del encabezado o del pie. Un elemento que empieza en medio de una columna añade una columna estrecha y celdas combinadas en todas las filas. El diseñador coloca los elementos del encabezado y del pie en los bordes de columna; si usted pone uno a mano, la validación le avisa.

Qué formato elegir:

| Quiere | Use |
| --- | --- |
| Imprimir, enviar, archivar | PDF |
| Seguir trabajando con las cifras, crear una tabla dinámica | Excel (plano); CSV si hay muchos datos |
| Editar el texto en Word | Word (RTF) |
| Entregar un libro con formato | Excel |

Las exportaciones de solo datos son las más rápidas y las que menos memoria necesitan, porque omiten la composición. El PDF es el que más tarda; el Excel con formato, el que más memoria usa.

Las exportaciones y las impresiones se ejecutan como tareas en segundo plano. Lo que termina en pocos segundos se descarga al momento; los archivos más grandes siguen en segundo plano, y recibe un aviso cuando están listos. Consulte [Descargas de informes](/documentation/Paginated-Reports/Report-Downloads/).

## Informes grandes

- **Resúmenes desde un modelo, detalle desde SQL.** Un conjunto de datos de modelo lo calcula el motor de análisis y se mantiene entero en memoria; exporta 100.000 filas como máximo y en segundo plano se ejecuta de uno en uno. Un listado de detalle de decenas de miles de filas debe ser un conjunto de datos SQL.
- **Acotar con parámetros.** Con un parámetro de fechas o de región, cada ejecución lee solo las filas necesarias, y una suscripción puede generar un archivo por valor en lugar de uno enorme.
- **Elegir una exportación de solo datos** cuando haya muchas filas.

## Parámetros de la URL del visor

La dirección del visor es `…/datafor/api/repos/<path with ":" instead of "/">/viewer`, es decir, la ruta del informe con `:` en lugar de `/`; por ejemplo, `/datafor/api/repos/:public:Docs:Regional Sales Statement.pagereport/viewer`. **Abrir en una pestaña nueva** la muestra en la barra de direcciones. Se le pueden añadir estos parámetros:

| Parámetro | Valores | Efecto |
| --- | --- | --- |
| `p_<name>` | Un valor; para una lista de varios, repita la clave: `p_region=East&p_region=North` | Da valor a un parámetro del informe. Las fechas se escriben `yyyy-MM-dd` o con una palabra clave de fecha relativa, como `firstDayOfLastMonth`; las fechas con hora, `yyyy-MM-dd HH:mm:ss`; los sí/no, `true`/`false`. Un valor que no es del tipo del parámetro se descarta con un mensaje. |
| `paramPanel` | `left`, `top`, `collapsed`, `hidden`; se combinan como `top,collapsed` | Cambia la posición del panel. Con `hidden`, el informe se genera de inmediato con los valores de la URL y los predeterminados; si queda vacío un parámetro obligatorio, el panel se abre de todos modos para completarlo. |
| `toolbar` | `false` | Oculta la barra de herramientas; los botones de página pasan a la barra flotante de abajo a la derecha. |
| `locale` | `en-US`, `zh-CN`, … | Fija el idioma de la interfaz del visor. Sin él, el visor usa el idioma del usuario con la sesión iniciada, igual que la consola. |

Una URL completa para incrustar queda así: `…/viewer?toolbar=false&paramPanel=hidden&p_region=East%20China`. `paramPanel` y `toolbar` solo valen en la página del visor; la vista previa del diseñador sigue siempre las propiedades del informe. El inicio de sesión dentro de un iframe se explica en [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/).

## Temas relacionados

- [Descargas de informes](/documentation/Paginated-Reports/Report-Downloads/)
- [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Página, encabezado y pie de página](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/)
