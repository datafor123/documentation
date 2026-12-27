---
source: 1b81ca5fb3
title: Comprobación de linaje
description: Configuraciones › Operaciones › Comprobación de linaje enumera los informes con referencias rotas, los modelos que ningún informe usa y las métricas vinculadas a modelos eliminados; indica cada problema, mueve a la papelera las filas marcadas y reconstruye los datos de linaje.
---

# Comprobación de linaje

**Configuraciones › Operaciones › Comprobación de linaje** es la lista de limpieza de los administradores. Reúne los informes que van a fallar o que no llevan a ninguna parte porque falta algo a lo que hacen referencia, los modelos que ningún informe usa y las métricas de la biblioteca de métricas cuyo modelo se eliminó. Sustituye a la barra de estado y a las listas de la antigua página **Datos › Linaje**. Para ver qué usa un objeto y qué lo usa a él, está [Ver linaje del elemento](/documentation/Lineage/Viewing-an-Items-Lineage/).

La comprobación abarca siempre todas las carpetas, también las personales de todos los usuarios. Un modelo que aparece como no usado no lo usa ningún informe del servidor.

![Comprobación de linaje con las pestañas Informes con problemas, 51, y Modelos que ningún informe usa, 16; la búsqueda Larkwood, el botón Más y tres copias de Larkwood - Sales Overview, en una carpeta personal, en Public / Gallery y en Public / Samples, todas con el problema de que el destino del enlace “Larkwood - Store Performance” ya no existe, el propietario admin y las acciones Abrir y Mover a la papelera](./images/lineage-check-reports.png)

## Las tres listas

Una lista aparece solo si tiene filas; el número de cada pestaña es el de sus filas. Si las tres están vacías, la página muestra **No se encontraron problemas** (*Todas las referencias de los informes son válidas y cada modelo lo usa algún informe.*).

| Lista | Qué contiene | Columnas |
| --- | --- | --- |
| **Informes con problemas** | Paneles e informes paginados que consultan un modelo eliminado, que abren por perforación o tienen incrustado un informe que ya no existe o, en el caso de los paginados, que ejecutan un conjunto de datos SQL sobre una fuente de datos que ya no existe | **Informe**, con su carpeta; **Problema**; **Propietario** |
| **Modelos que ningún informe usa** | Modelos que no consulta ningún informe de ninguna carpeta | **Modelo**, con su fuente de datos; **Modificado**; **Creado por** |
| **Métricas con vínculo roto** | Métricas de la biblioteca de métricas vinculadas a una medida de un modelo eliminado | **Métrica**, **Problema**, **Propietario** |

La columna **Problema** nombra el objeto, con una línea por problema:

- *El modelo "Retail Sales" se eliminó*: el informe se abre con errores en los gráficos que usan ese modelo. Restaure el modelo desde la papelera, o abra el informe y asigne otro modelo a sus componentes.
- *El destino del enlace "Store Performance" ya no existe*: una perforación o una página incrustada apunta a un informe que se eliminó, o que se movió y no se encuentra en su nuevo lugar. Abra el informe, elija de nuevo el destino y guárdelo.
- *El origen de datos "erp" no existe*: un conjunto de datos SQL de un informe paginado usa una conexión eliminada. Cree otra vez la conexión con el mismo nombre o modifique el conjunto de datos.
- *El modelo vinculado "Retail Sales" se eliminó* (métricas): la métrica ya no se calcula con ese modelo. Restaure el modelo o vincule la métrica a una medida de otro.

Los informes están ordenados por carpeta. Los modelos, por fecha de modificación, con los más recientes primero: *Un modelo modificado hace poco puede que solo aún no tenga informes. Compruébelo antes de eliminarlo.* El modelo del sistema **Platform Audit**, que usan los paneles de auditoría, no aparece nunca como no usado.

**Buscar nombre o ubicación** filtra la lista abierta por nombre, ruta y carpeta (informes) o por fuente de datos (modelos). Las listas de más de 50 filas se dividen en páginas.

## Limpiar

- **Abrir** muestra en una pestaña nueva el informe, el modelo en el modelador o la métrica en la biblioteca de métricas.
- **Mover a la papelera** está en cada fila. Para varias, márquelas y haga clic en **Mover a la papelera** en la barra que sustituye a las pestañas (*n seleccionados*, con **Borrar selección**). Después aparece la confirmación habitual. Los informes y los modelos los puede restaurar desde la **Papelera** quien los eliminó. Al mover un modelo con métricas vinculadas, se indica cuántas dejarán de funcionar.
- Las métricas no se pueden marcar ni eliminar aquí. Elimínelas o vincúlelas de nuevo en la [biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

Sin permiso para eliminarlos, un informe se rechaza con *No tiene permiso para eliminar este informe* y un modelo, con *No tiene permiso para eliminar este modelo*. La lista se actualiza después de cada operación.

Antes de mover un modelo a la papelera, mire **Modificado** y **Creado por**: un modelo creado la semana pasada para un informe que todavía se está diseñando tiene el mismo aspecto que uno abandonado. Pregunte primero a quien lo creó.

## Reconstruir los datos de linaje

**Más (⋯) › Reconstruir datos de linaje**, a la derecha del cuadro de búsqueda, analiza todos los informes del servidor y anota, para cada uno, los modelos que usa, los campos que hay detrás de sus gráficos y los informes a los que enlaza. Si no hay problemas, la misma acción es un enlace debajo de *No se encontraron problemas*. Ejecútela:

- una vez después de actualizar desde una versión anterior a la 10.01, para que los informes guardados con versiones antiguas tengan un registro a nivel de campo;
- cuando una lista de impacto dice que hay informes que *no tienen registros a nivel de campo*, o cuando la información emergente del modelo, en el gráfico de linaje, no indica cuántos miembros están sin usar;
- cuando el linaje no parece correcto, por ejemplo después de restaurar archivos desde una copia de seguridad.

![Cuadro de diálogo Reconstruir datos de linaje: analizar todos los informes y volver a identificar, a partir de su contenido, los modelos que usan y los informes a los que enlazan, con los botones Cerrar y Reconstruir](./images/lineage-rebuild-dialog.png)

Haga clic en **Reconstruir**. El trabajo se ejecuta en segundo plano y muestra *n de m informes analizados*; puede cerrar el cuadro de diálogo y abrirlo otra vez para seguirlo, y **Cancelar** lo detiene. Solo se ejecuta una reconstrucción a la vez: si otro administrador abre el cuadro de diálogo, ve la que está en marcha, con **Iniciado por**. Al terminar, aparece *n informes analizados, m actualizados.* Los informes que no se pueden leer se enumeran en **Informes no analizables**, y **Exportar lista** los guarda en un archivo. Los informes en sí no se modifican, ni tampoco los permisos.

## Temas relacionados

- [Qué es el linaje](/documentation/Lineage/Understanding-Lineage/)
- [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/)
