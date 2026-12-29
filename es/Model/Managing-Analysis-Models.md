---
source: 0029ab81de
title: Administrar los modelos de análisis
description: Agrupe, suba, descargue, copie, renombre, comparta y elimine modelos de análisis desde la lista Modelos, o cambie su fuente de datos, con el permiso que necesita cada acción.
---

# Administrar los modelos de análisis

Abra **Datos › Modelos**. La lista muestra de cada modelo **Nombre**, **ID**, **Fuente de datos**, **Última modificación**, **Modificado por**, **Creado** y **Creado por**. Un icono de error en la columna **Fuente de datos** indica un problema con la conexión del modelo; sitúe el puntero encima para leer el motivo.

- **Nuevo** crea un modelo (consulte [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)).
- **Subir** importa modelos desde un archivo ZIP creado con **Descargar**.
- Con uno o varios modelos seleccionados, use **Descargar** para obtenerlos en un solo archivo ZIP, **Eliminar** para borrarlos a la vez o **Mover a un grupo**.
- El menú de acciones de cada modelo, junto a su nombre, contiene las acciones de la sección siguiente. Aparecen solo las que admiten sus permisos sobre ese modelo.

En cuanto algún modelo está en un grupo, la lista se divide en secciones, una por grupo más **Sin grupo**; consulte [Grupos de modelos](#model-groups).

## Acciones de un modelo

| Acción | Qué hace | Necesita |
| --- | --- | --- |
| **Nuevo informe** | Abre un informe nuevo con este modelo. | Permiso para crear informes. Sin una licencia válida, Datafor muestra *La licencia es inválida, ha expirado o excede los límites de la licencia*. |
| **Renombrar** | Abre **Editar**, donde se cambia el **Nombre del modelo**. El ID sigue siendo el mismo. | Editar |
| **Mover a un grupo** | Pone el modelo en un grupo, lo pasa a otro o lo devuelve a **Sin grupo**. Consulte [Grupos de modelos](#model-groups). | Editar |
| **Abrir en una nueva ventana** | Abre el modelo en el modelador, en otra pestaña del navegador. | Leer |
| **Eliminar** | Mueve el modelo a la papelera después de confirmar. Consulte [Eliminar un modelo](#deleting-a-model). | Eliminar o Control total |
| **Crear copia** | Abre **Guardar como** con el nombre `<name>_copy_<time stamp>`. Escriba el **Nombre del modelo de análisis**; de él sale el **ID del modelo de análisis**, y con **Modificar** se puede poner otro. La copia mantiene la fuente de datos y el grupo, y solo usted tiene Control total sobre ella. | Permiso para crear contenido y Leer sobre la fuente de datos |
| **Descargar** | Descarga el modelo en un archivo ZIP que **Subir** puede importar aquí o en otro servidor. | Leer |
| **Cambiar fuente de datos** | Abre **Editar conexión**, donde se elige otra **Fuente de datos** para el modelo. El cuadro de diálogo enumera los informes que usan el modelo. | Eliminar o Control total sobre el modelo, y Leer sobre la fuente de datos nueva |
| **Permisos** | Abre **Configuración de acceso**, donde se concede a usuarios y roles **Leer**, **Editar**, **Eliminar** o **Control total**. Consulte [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/). | Control total |
| **Copiar permisos a...** | Copia los permisos de este modelo a los modelos marcados en la columna **Copiar**. | Control total |
| **Ver linaje del elemento** | Muestra el modelo, su fuente de datos y los informes que lo usan. Consulte [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/). | Leer |
| **Historial de versiones** | Muestra las versiones guardadas del modelo para compararlas, restaurarlas, nombrarlas o copiarlas. Consulte [Historial de versiones](/documentation/Console/Version-History/). | Editar |
| **Agregar al índice** (Prep data for AI) | Construye o actualiza en segundo plano el índice de conocimiento del modelo y abre **Configuraciones › Agente de IA › Índices de conocimiento**. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/). | Administrador |

**Aplicar seguridad de datos** y **Caducidad de la caché** se configuran en el modelador, con el engranaje de la barra de herramientas: consulte [Seguridad de datos y caché](/documentation/Model/Creating-an-Analysis-Model/#_6-data-security-and-cache-settings).

## Grupos de modelos

Los grupos dividen una lista de modelos larga en secciones, por ejemplo una por departamento o área temática. Un grupo es solo una etiqueta del modelo: no lleva permisos y no cambia el ID del modelo, su fuente de datos ni los informes que lo usan. Cada modelo está como mucho en un grupo. Los grupos existen mientras contienen algún modelo, así que no hay un paso aparte para crearlos o eliminarlos.

### Poner modelos en un grupo

1. Marque los modelos y haga clic en **Mover a un grupo** en la barra de herramientas, o elija **Mover a un grupo** en el menú de acciones de un modelo.
2. En **Mover N modelo(s) a:**, elija un grupo existente o **Sin grupo**, o escriba un nombre en **Nombre del grupo nuevo**.
3. Haga clic en **Mover**.

<div align="left"><img src="./images/model-groups-move-dialog.png" alt="Cuadro de diálogo Mover a un grupo: Mover 1 modelo(s) a:, con la opción Sin grupo y el nombre de grupo nuevo Docs Examples escrito, y los botones Cancelar y Mover" width="420px" /></div>

- El nombre de un grupo puede tener hasta 30 caracteres y no puede contener `/`. Si solo se diferencia en mayúsculas y minúsculas del de un grupo existente, los modelos entran en ese grupo y se mantiene la escritura que ya tenía.
- Necesita Editar sobre cada modelo. Los que no pueda editar se quedan donde están, y el resultado indica cuántos son: *N modelo(s) no se movieron porque no puede editarlos.*
- Si todos los modelos marcados están ya en un mismo grupo, ese grupo aparece preseleccionado.

### Trabajar con la lista agrupada

- Los grupos se ordenan por nombre, con **Sin grupo** al final. Cada encabezado muestra el nombre del grupo y su número de modelos, por ejemplo **Docs Examples (1)**. Haga clic en él para contraer o expandir el grupo; este navegador recuerda cuáles están contraídos. El encabezado permanece arriba mientras se recorren sus modelos.
- El cuadro de búsqueda encuentra también nombres de grupo: escriba uno para ver todos sus modelos. Durante la búsqueda, todos los grupos están expandidos.
- Al ordenar por una columna, se ordenan los modelos dentro de cada grupo.
- Al contraer un grupo se desmarcan sus modelos, de modo que las acciones nunca afectan a modelos que no están a la vista.

### Cambiar el nombre de un grupo o disolverlo

Los administradores ven **⋯** (**Acciones del grupo**) junto al encabezado de cada grupo, con:

- **Cambiar nombre del grupo**: escriba el nuevo **Nombre del grupo**. Si coincide con el de otro grupo, los dos se unen.
- **Disolver grupo**: después de confirmar *Los N modelo(s) de «…» pasarán a «Sin grupo». Los modelos, sus permisos y los informes que los usan no cambian.*, los modelos pasan a **Sin grupo** y el grupo desaparece.

<div align="left"><img src="./images/model-groups-group-actions.png" alt="Lista de modelos filtrada por Docs Examples: el encabezado de grupo Docs Examples (1) con el menú Acciones del grupo abierto, que contiene Cambiar nombre del grupo y Disolver grupo, encima del modelo Docs Query Editor Example" width="100%" /></div>

Solo los administradores pueden hacerlo, porque ambas acciones cambian todos los modelos del grupo, incluidos los que otros usuarios no pueden editar.

### Los grupos en otras partes

- **Crear copia** pone la copia en el mismo grupo que el original.
- **Descargar** guarda en el archivo ZIP el grupo de cada modelo. **Subir** pone los modelos nuevos en el grupo que indica el archivo; si ya existe un grupo con ese nombre, se mantiene su escritura. Un modelo que reemplaza a otro existente conserva el grupo que tenía en este servidor.
- En los permisos sobre modelos de un usuario o un rol, en **Usuarios**, los modelos aparecen en los mismos grupos. Al marcar la fila de un grupo se marcan todos sus modelos que usted puede cambiar, una sola vez: los que se añadan después al grupo no reciben el permiso.

## Eliminar un modelo

**Eliminar** mueve el modelo a la papelera. Puede eliminar un modelo desde su menú de acciones, varios desde la lista, o hacerlo desde **Modelos que ningún informe usa** en la [comprobación de linaje](/documentation/Lineage/Lineage-Check/). Los informes que usan el modelo dejan de funcionar hasta que se restaura o se les asigna otro.

1. **Datafor comprueba qué depende del modelo.** La confirmación enumera los informes, los informes paginados y las métricas que lo usan, para que se vea qué dejará de funcionar. Consulte [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/).
2. **Los informes que usted no puede ver bloquean la eliminación.** Si todavía usa el modelo un informe al que no tiene acceso, por ejemplo uno de la carpeta **Personal** de otro usuario, Datafor no lo elimina y muestra **Este modelo no se puede eliminar**: *Informes a los que no tiene acceso todavía usan …, por lo que no se puede eliminar. Póngase en contacto con un administrador.* Si había varios modelos seleccionados, el mensaje nombra los bloqueados.
3. **Los administradores ven todos los informes**, así que esta comprobación nunca los bloquea; la confirmación les enumera todos los informes afectados.

La regla existe porque la papelera muestra a cada usuario solo lo que él mismo eliminó: el propietario de un informe oculto no podría restaurar el modelo, y nadie vería que el informe dejó de funcionar. El administrador puede eliminar el modelo después de revisar la lista completa, o pedir antes a los propietarios que pasen sus informes a otro modelo.

Un modelo eliminado por error se restaura desde la **Papelera** con la cuenta que lo eliminó. Para encontrar los informes que aún apuntan a un modelo eliminado, use **Informes con problemas** en la [comprobación de linaje](/documentation/Lineage/Lineage-Check/), que nombra el modelo eliminado de cada informe.

## Subir y descargar

**Descargar** crea un solo archivo ZIP con los modelos seleccionados. Contiene cada modelo con su fuente de datos asignada y sus ajustes de seguridad de datos y de caché.

Para subirlos, haga clic en **Subir**, elija el archivo ZIP en **Seleccione archivo para cargar** y haga clic en **Guardar**.

- Necesita permiso para subir contenido; sin él, aparece el error *User is not authorized to perform this operation*.
- Un modelo cuyo ID ya existe se reemplaza y conserva sus permisos actuales.
- Cada modelo mantiene el nombre de fuente de datos guardado en el archivo. Si la conexión se llama de otra forma en este servidor, use después **Cambiar fuente de datos**.
- Los modelos nuevos entran en el grupo que indica el archivo; los reemplazados siguen en el que estaban. Consulte [Los grupos en otras partes](#groups-in-other-places).
- Si un modelo del archivo tiene desactivada la opción **Aplicar seguridad de datos**, se rechaza con *Connection MANAGE permission is required to disable data policies*, salvo que usted pueda administrar esa fuente de datos.
- Desde la versión 10.03 se rechazan los modelos en los que una tabla tiene varias dimensiones, y el mensaje indica la tabla y sus dimensiones. El modelador nunca construye un modelo así; procede de un XML escrito a mano o generado. Antes de la 10.03 solo la última de esas dimensiones quedaba enlazada con las medidas: las demás mostraban sus miembros, pero las medidas salían vacías y sin ningún error. Dé a cada dimensión su propia tabla, o la misma tabla añadida otra vez con otro alias, y vuelva a subir el modelo.
- Compruebe con **Permisos** los permisos de los modelos subidos.

## Reglas de permisos desde la versión 10.00

- **Leer sobre la fuente de datos.** Guardar un modelo nuevo, copiarlo o cambiar su fuente de datos exige Leer sobre esa fuente de datos. Sin él, Datafor responde con *Connection READ permission is required:* y el nombre de la fuente de datos. Los administradores están exentos.
- **Para eliminar hace falta Eliminar.** El permiso Editar ya no basta para eliminar un modelo. Si un modelo no se puede eliminar, el error lo nombra, por ejemplo `Delete Denied: <model ID>`, y el modelo sigue en la lista.
- **Modelos creados con la API.** Un modelo creado con la API sin permisos en la solicitud es visible solo para el usuario que lo creó, con Control total. Ya no hereda los permisos de la carpeta de modelos.
- **Conceder el modelo no es suficiente.** Al guardar permisos, **Permisos guardados** enumera los usuarios y roles que necesitan además Leer sobre la fuente de datos del modelo: *Los siguientes usuarios y roles también necesitan permiso de lectura sobre estas fuentes de datos; de lo contrario, no podrán usar los modelos concedidos:*. Concédalo en la lista **Conexión de datos**.
- **Índice de conocimiento.** Con **Construir automáticamente el índice de conocimiento** activado (**Configuraciones › Agente de IA › Índices de conocimiento**) y la IA habilitada, Datafor construye o actualiza en segundo plano el índice de un modelo cuando se guarda, se copia o se sube.
- **El ID del modelo es permanente.** Se fija al guardar el modelo por primera vez (*Este ID no se puede cambiar más tarde*). **Renombrar** y **Crear copia** no lo cambian; la copia tiene su propio ID.

## Temas relacionados

- [Qué es un modelo de análisis](/documentation/Model/Analysis-Model-Overview/)
- [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
- [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/)
- [Seguridad de datos](/documentation/Datasource/Data-Security/)
