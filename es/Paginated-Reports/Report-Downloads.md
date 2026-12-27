---
source: 5ba2641ae5
title: Descargas de informes
description: Las exportaciones e impresiones de informes paginados se ejecutan como tareas en segundo plano; dónde encontrar los archivos, qué límites hay por usuario y por tarea y qué significan los mensajes de error.
---

# Descargas de informes

Cada exportación o impresión de un informe paginado es una **tarea** que se ejecuta en el servidor. Las de informes pequeños terminan en pocos segundos y el archivo se descarga directamente, sin que se note. Con los más grandes, el visor indica *El informe es grande y se está generando en segundo plano*, y la tarea continúa; cuando el archivo está listo, aparece un aviso con el botón **Descargar** y el archivo queda en **Descargas de informes**.

Los archivos que genera una [suscripción](/documentation/Paginated-Reports/Subscriptions/) también son tareas, y pertenecen a quien la creó.

## Dónde encontrar los archivos

- **En el visor:** **Descargas de informes**, en la barra de herramientas, abre un panel lateral con las tareas de este informe solamente. Si el visor está dentro de la consola, **Ver todo en Mi cuenta**, arriba en ese panel, abre la página de la consola que se describe a continuación. En la vista previa del diseñador, el botón está atenuado hasta que el informe se guarda una vez.
- **En la consola:** **Mi cuenta › Descargas de informes** reúne las tareas de todos sus informes, con filtros por informe y por estado. La página aparece solo si está instalado el complemento de informes paginados.

![Panel lateral Descargas de informes del visor, con los archivos PDF y Excel (plano) de este informe y sus parámetros, estado, hora de envío, duración y tamaño](./images/viewer-report-downloads.png)

![Mi cuenta › Descargas de informes con los archivos de varios informes y los filtros por informe y por estado](./images/report-downloads-my-account.png)

Cada fila muestra el resumen de parámetros (el mismo texto que el marcador `{_filters}`, sin los parámetros ocultos), el formato, el estado, cuándo se envió la tarea, cuánto duró y el tamaño del archivo; en Mi cuenta, también el nombre del informe. Acciones:

| Acción | Cuándo está disponible |
| --- | --- |
| **Descargar** / **Abrir** | La tarea está completada. Los PDF se abren en el navegador; los demás formatos se descargan. |
| **Cancelar** | La tarea está en cola o en curso. Al cancelar una tarea en curso se detiene la generación; una consulta que ya se esté ejecutando en la base de datos puede tardar un momento en parar. |
| **Eliminar** | Cualquier tarea terminada. Elimina el registro y el archivo. |
| **Motivo** | La tarea dio error. Muestra uno de los mensajes que se explican más abajo. |

Las listas se actualizan solas cada pocos segundos mientras tenga alguna tarea en curso. Cada persona ve únicamente sus propias tareas.

## Límites

| Límite | Valor predeterminado | Ajuste en `settings.xml` |
| --- | --- | --- |
| Tareas en cola y en curso por usuario | 5 | `task-max-queued-per-user` |
| Duración de una tarea | 30 minutos | `task-timeout-minutes` |
| Conservación de los archivos | 90 días | `task-retention-days` |
| Tareas simultáneas (conjuntos de datos SQL) | 2 | `task-concurrency` |
| Tareas simultáneas (conjuntos de datos de modelo) | 1 | `model-task-concurrency` |
| Filas exportadas, conjunto de datos SQL | 200.000 | `export-max-rows` |
| Filas exportadas, conjunto de datos de modelo | 100.000 | `model-export-max-rows` |
| Secciones exportadas | 1000 | `list-max-sections` |

Los conjuntos de datos de modelo los calcula el mismo motor de análisis que los paneles y se mantienen en memoria como un solo resultado; por eso se ejecutan de uno en uno y su límite de filas es menor. Los archivos se guardan en el servidor, en `pentaho-solutions/system/datafor-pagereport-output/<user>/` o en la carpeta indicada en `output-dir`, y se conservan al actualizar el complemento.

## Mensajes de error

| Mensaje | Qué ocurrió | Qué hacer |
| --- | --- | --- |
| *Los datos superan el límite de exportación. Use parámetros para acotar el rango.* | Un conjunto de datos SQL devolvió más filas que `export-max-rows`. | Añada parámetros o hágalos más estrictos, o divida el informe. |
| *Los datos del modelo superan el límite de exportación…* | Un conjunto de datos de modelo devolvió más filas que `model-export-max-rows`. | Acote el rango; para listados de detalle, use un conjunto de datos SQL. |
| *Demasiadas secciones para exportar.* | El informe tendría más secciones que `list-max-sections`. | Acótelo con parámetros, o use una [suscripción](/documentation/Paginated-Reports/Subscriptions/) que genere un archivo por valor de parámetro. |
| *El resultado de la consulta supera el límite del motor de análisis.* | El motor de análisis rechazó la consulta (más de 500.000 filas de resultado). | Acote el rango o use un conjunto de datos SQL. |
| *La consulta superó el tiempo de espera.* | La base de datos o el motor de análisis no respondieron dentro del tiempo de espera de la consulta. | Acote el rango, o pida a un administrador que aumente `query-timeout-seconds`. |
| *La tarea superó el tiempo máximo y se detuvo.* | La tarea pasó de `task-timeout-minutes`. | Acote el rango o elija una exportación de solo datos, más rápida que el PDF. |
| *Ya tiene varias tareas en cola o en curso.* | Llegó a `task-max-queued-per-user`. | Espere a que termine una tarea o cancele alguna. |
| *El servidor se reinició y la tarea se interrumpió.* | Las tareas no continúan después de reiniciar el servidor. | Envíela de nuevo. |
| *El servidor se quedó sin memoria.* | La generación necesitó más memoria de la que tenía el servidor. | Acote el rango o use una exportación de solo datos; si se repite, avise a un administrador. |
| *La definición del informe tiene errores.* | El informe se guardó con problemas, o dejó de ser válido tras un cambio en el modelo. | Ábralo en el diseñador, corrija los errores de la lista y guarde. |

## Abrir directamente una URL de exportación

El visor usa tareas, pero la dirección de exportación también se puede abrir directamente, por ejemplo desde un script: `GET /datafor/plugin/datafor-pagereport/api/render/export?path=<report path>&format=pdf&p_<name>=<value>`. Esa llamada genera el archivo de forma síncrona y devuelve **413** si se supera el límite de filas. Úsela con informes pequeños o cuando necesite el archivo en la propia respuesta HTTP; para archivos programados, use una suscripción.

## Temas relacionados

- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Mi cuenta](/documentation/Console/My-Account/)
