---
source: 427e332635
title: Recorrido por la consola
description: Qué hay en Inicio, de dónde salen los informes de ejemplo y sus portadas, y para qué sirve cada área de la navegación izquierda.
---

# Recorrido por la consola

En la consola se buscan los informes, se pregunta al agente de IA y se administran los datos, los modelos y el servidor. Lo que ve cada persona depende de sus permisos.

![Inicio de la consola: la navegación con Inicio, Agente AI y los grupos Contenido, Datos y Sistema; los accesos directos Crear informe, Conectar datos, Crear modelo y Preguntar a la IA; Trabajo reciente con nombre, ubicación, última apertura y botones de favorito y de abrir en una pestaña nueva, y las primeras portadas de Informes de ejemplo](./images/console-home.png)

## Inicio

- Accesos directos: **Crear informe**, **Conectar datos**, **Crear modelo** y, si tiene la IA habilitada, **Preguntar a la IA**.
- **Trabajo reciente**: los últimos 8 informes y modelos de análisis que abrió, con su ruta; en **Ver todo** hay más.
- **Informes de ejemplo**: informes para consultar o copiar, que se explican a continuación.

Un informe creado desde Inicio se guarda en **Personal**, salvo que elija otra carpeta. Consulte [Crear su primer informe de análisis](/documentation/Start/Create-Your-First-Analysis-Report/).

### Informes de ejemplo

**Informes de ejemplo** muestra hasta cinco informes de una *carpeta de ejemplos*, que de forma predeterminada es **Público › Samples**. **Ver todo** abre la carpeta.

![Qué lista muestra Inicio: primero las tarjetas de marca guardadas, después la carpeta de ejemplos, después los ejemplos de una instalación actualizada y, si no hay nada de eso, ninguna; y la portada de cada tarjeta: una portada subida, si no una captura automática del panel y, si no, una imagen provisional](./images/home-sample-reports.svg)

- Solo aparecen los informes que están directamente en la carpeta (paneles, informes paginados e informes `.prpt`, no subcarpetas), ordenados por **Última modificación**, del más reciente al más antiguo. Para poner un informe el primero, ábralo y guárdelo de nuevo, o copie uno nuevo en la carpeta. Cada usuario ve solo los informes que puede leer.
- Los administradores eligen la carpeta en [Configuración del sistema](/documentation/System/System-Configuration/#home-page). Tiene que estar dentro de **Público**. En una instalación nueva, **Público › Samples** es de solo lectura para los usuarios con la sesión iniciada y de control total para los administradores; una carpeta que elija usted conserva los permisos que le dé.
- **Portadas.** La portada de un panel es una captura que Datafor hace en segundo plano la primera vez que Inicio la necesita, y de nuevo cuando el informe se modifica. Mientras no existe se ve una imagen provisional, que se sustituye unos 15 segundos después. Los informes paginados y los `.prpt` muestran la imagen provisional salvo que un administrador suba una portada. Las capturas automáticas necesitan el servicio de renderizado que se instala con el agente de IA.
- **Establecer portada.** En la carpeta de ejemplos, un administrador (también el de un inquilino) puede abrir el menú **⋮** de un informe › **Establecer portada** y elegir una imagen PNG o JPG de hasta 2 MB; se recomiendan 640 × 400. La imagen llena la tarjeta y se recorta desde el centro. Una portada subida tiene prioridad sobre la captura y se conserva cuando el informe cambia. En ese cuadro de diálogo, **Restaurar captura automática** (paneles) muestra una vista previa de la captura automática y, al guardar, la pone en lugar de la imagen subida; **Quitar portada** (los demás informes) vuelve a la imagen provisional al guardar. Si no se puede hacer la captura, se conserva la portada subida.

![Cuadro Establecer portada de Larkwood - Sales Overview: la captura automática actual, Elegir imagen, la indicación de tamaño y formato, Cancelar y Guardar](./images/set-cover-dialog.png)

Una instalación actualizada desde una versión anterior a la 10.02 no tiene carpeta de ejemplos, así que Inicio sigue mostrando los que mostraba, sin **Ver todo**. Para cambiarlo, [importe el paquete de ejemplos de la 10.02](/documentation/Setup/Importing-the-Sample-Reports/), que crea **Público › Samples**, o cree una carpeta dentro de Público, ponga informes en ella y elíjala como carpeta de ejemplos. Si en [Marca blanca](/documentation/Console/Branding/#cards-saved-in-an-earlier-version) hay tarjetas de informes guardadas, Inicio muestra las tarjetas hasta que se migren a la carpeta de ejemplos.

## Navegación izquierda

| Elemento | Para qué sirve |
| --- | --- |
| **Inicio** | Empezar una tarea o retomar un trabajo reciente |
| **Agente AI** | Preguntar por sus datos con sus propias palabras. Aparece cuando la IA está habilitada; los usuarios sin permiso de IA ven *Pongase en contacto con el administrador para habilitar la IA para este usuario*. Consulte [Agente de IA](/documentation/AI-Agent/AI-Chat/). |
| **Contenido › Personal**, **Público** | Sus propias carpetas y las carpetas compartidas que puede abrir. **Nuevo** crea una carpeta, un panel (**Informe**) o un [informe paginado](/documentation/Paginated-Reports/Understanding-Paginated-Reports/); solo aparece en las carpetas en las que puede escribir. |
| **Contenido › Favoritos**, **Recientes** | Elementos marcados con una estrella y elementos abiertos hace poco |
| **Contenido › Papelera** | Elementos que eliminó, para restaurarlos o borrarlos de forma definitiva. Consulte [Papelera](#trash). |
| **Datos › Conexión de datos** | Conexiones de base de datos y archivos cargados |
| **Datos › Modelos** | Modelos de análisis: campos, relaciones y medidas |
| **Datos › Biblioteca de métricas** | Definiciones acordadas de las métricas de negocio. Consulte [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/). |
| **Sistema › Herramientas** | Parámetros, diccionario de datos, mapas GeoJSON y otras herramientas |
| **Sistema › Usuarios** | Usuarios, roles y sus permisos |
| **Sistema › Configuraciones** | Administración del servidor. Consulte [Resumen de las configuraciones](/documentation/System/Settings-Overview/). |

El linaje no tiene entrada en la navegación. Para ver qué usa un informe, un modelo o una fuente de datos y qué los usa a ellos, abra su menú de acciones › **Ver linaje del elemento**. Los administradores encuentran las referencias rotas y los modelos sin uso en **Configuraciones › Operaciones › Comprobación de linaje**. Consulte [Qué es el linaje](/documentation/Lineage/Understanding-Lineage/).

El botón de la izquierda de la barra superior oculta y muestra la navegación. Al editar un informe o un modelo, la navegación se oculta para dejar todo el ancho al editor; ese botón la recupera de momento, pero el siguiente editor se abre otra vez sin ella. El cuadro de búsqueda de la parte superior encuentra informes, modelos y carpetas por su nombre. Arriba a la derecha, **?** abre la ayuda y el avatar abre [Mi cuenta](/documentation/Console/My-Account/).

## Buscar un informe

Abra una carpeta y haga clic en un informe para verlo; para modificarlo, haga clic en **Editar** dentro del informe. Con la ruta de navegación se sube de nivel, y con el cuadro de búsqueda de la parte superior se encuentra un informe, un modelo o una carpeta por su nombre. Si varios elementos se llaman igual, fíjese en la ruta. La pestaña del navegador muestra el nombre del informe abierto, para distinguir varios informes en varias pestañas.

![Lista de una carpeta con tres informes marcados; junto a Nuevo y Subir aparecen los iconos Eliminar, Descargar, Copiar y Mover](./images/content-batch-toolbar.png)

Al marcar filas en una carpeta aparecen acciones para todas ellas: **Eliminar**, **Descargar** y, si solo hay archivos marcados, **Copiar** y **Mover**. Elija la carpeta de destino y haga clic en **Guardar**.

- **Copiar** da otro nombre a la copia si en el destino ya hay un archivo que se llama igual. Si no se pueden copiar algunos archivos, el mensaje los enumera.
- **Mover** traslada todos los archivos o ninguno: si en el destino ya existe alguno de los nombres, los enumera y no mueve nada.
- Las copias conservan los permisos bloqueados del original; quien copia recibe **Control total** sobre la copia.

También aparecen los archivos que no son informes, por ejemplo un PDF subido; haga clic en el nombre para descargarlo. La búsqueda filtra la lista mientras escribe. Al buscar otra cosa se desmarcan las filas, para que una eliminación o una descarga múltiple nunca afecte a filas que ya no están a la vista; si no hay coincidencias se indica *Ningún resultado coincide con «…»*. **Personal** no tiene la columna **Modificado por**, porque solo usted puede cambiar esos archivos; **Público** y las demás carpetas compartidas muestran quién guardó cada archivo por última vez. En un archivo copiado figura quien hizo la copia, no el autor del original.

Para eliminar un informe hace falta el permiso **Eliminar** o **Control total** sobre él; no basta con **Editar**. Consulte [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/).

## Papelera

**Eliminar**, en una carpeta o en la lista **Modelos**, traslada el elemento a **Contenido › Papelera**: carpetas, informes, informes paginados, modelos de análisis y otros archivos. El último elemento eliminado aparece el primero.

![Papelera con cinco elementos eliminados; el menú de acciones del primer informe muestra Eliminar permanentemente y Restaurar](./images/trash-actions.png)

| Para | Haga esto |
| --- | --- |
| Recuperar un elemento | Sitúe el cursor sobre la fila, haga clic en **⋮** y elija **Restaurar**. Vuelve a la carpeta en la que estaba. Una carpeta se restaura con su contenido. |
| Borrar un elemento de forma definitiva | Haga clic en **⋮** y elija **Eliminar permanentemente**, escriba `DELETE` y confirme. |
| Borrar varios | Marque las filas y haga clic en **Eliminar** en la barra de herramientas. |
| Vaciar la papelera | Sin ninguna fila marcada, haga clic en **Eliminar todo** en la barra de herramientas. |

- **Solo ve lo que eliminó usted.** Si un colega elimina un informe suyo de una carpeta compartida, el informe está en la papelera de esa persona, y solo ella lo ve ahí. El [registro de auditoría](/documentation/System/Audit-Log/) indica al administrador quién lo eliminó.
- **No se puede restaurar si el nombre está ocupado**: *Ya existe un archivo o una carpeta llamado «Sales» en la ubicación original. Muévalo a otro lugar o elimínelo y vuelva a restaurar.*
- **Al eliminar un elemento deja de funcionar lo que lo usa.** Los informes no funcionan mientras su modelo está en la papelera, y vuelven a funcionar cuando se restaura.
- Una eliminación definitiva no se puede deshacer; el elemento solo se recupera con una [copia de seguridad](/documentation/System/backup/).
