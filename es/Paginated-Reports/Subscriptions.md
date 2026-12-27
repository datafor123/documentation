---
source: b275d3867f
title: Suscripciones a informes paginados
description: Genere un informe paginado de forma programada o cuando lo necesite y envíelo a personas, roles y canales, con una copia para todos, una por valor de parámetro o parámetros distintos para cada persona.
---

# Suscripciones a informes paginados

La **suscripción** a un informe paginado genera el informe sin que nadie lo abra y envía el archivo. Se ejecuta de forma programada o al hacer clic en **Ejecutar ahora**, y puede producir una copia para todos, una por cada valor de un parámetro o una distinta para cada persona.

Los envíos pasan por el mismo sistema que las [suscripciones a paneles y las alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/): cada persona recibe el archivo como eligió en **Mi cuenta**, los canales reciben un único mensaje compartido y el mensaje sigue la plantilla del administrador. El complemento de suscripciones y alertas debe estar instalado; sin él, el visor no muestra el botón **Suscripciones**.

Abra el informe en el visor y haga clic en **Suscripciones** en la barra de herramientas. El botón aparece para los administradores y para quien tiene el permiso de la plataforma para administrar programaciones (*manage schedules*). Los archivos los puede recibir cualquiera.

![Panel lateral Suscripciones de Regional Sales Statement: la suscripción Monthly regional statement con la salida Por valor de parámetro, programada cada mes el día 1 a las 08:00, la próxima ejecución, el último resultado Parcial, el interruptor Activa y Ejecutar ahora, Editar y Más](./images/pr-subscriptions-drawer.png)

## Crear una suscripción

1. En el visor, elija los valores de los parámetros y haga clic en **Ver**. La suscripción parte de los valores que haya en pantalla, que después se pueden cambiar en el editor.
2. Haga clic en **Suscripciones › Nueva suscripción**.
3. Elija la **Salida**, quién la recibe, **Cuándo** y el **Formato**; después, haga clic en **Enviarme una prueba** y en **Guardar**.

![Suscribirse · Regional Sales Statement: Salida en Única, Enviar a con administrator (yo), Enviar a canales, Cuándo en Diario a las 08:00 con la próxima ejecución en la zona horaria del sistema, Formato PDF, Datos con los controles de los parámetros Region y Date del informe en Todos y de 2026-01-01 a 2026-03-31, Más opciones y Enviarme una prueba](./images/pr-subscription-editor.png)

| Campo | Qué hace |
| --- | --- |
| **Nombre** | Es la primera fila. Se genera con la forma *Informe · programación* hasta que usted escribe otro. |
| **Salida** | Cuántas copias se generan; consulte [Cómo genera los archivos una suscripción](#how-a-subscription-produces-its-files). |
| **Enviar a** | Personas y roles; usted figura de forma predeterminada. Escriba parte de un nombre para buscar; los roles se buscan igual que las personas. Los miembros de un rol se consultan en cada ejecución, así que quien se incorpora al rol recibe la siguiente. Debajo del campo aparecen, antes de guardar, las personas que se van a omitir y el motivo. |
| **Enviar a canales** | Canales de Slack y Teams y los robots de grupo que un administrador le haya autorizado a usar; consulte [Enviar a canales](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#post-to-channels). No está disponible con **Parámetros por persona**, porque cada copia contiene datos distintos. |
| **Cuándo** | **Diario**, **Días laborables** (de lunes a viernes), **Semanal** en los días elegidos, **Mensual** en un día o en el último, o **Solo manual**. Las horas son las de la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino; **Próximo:** muestra la siguiente ejecución. |
| **Formato** | **PDF**, **Excel**, **Word (RTF)**, **Excel (plano)** o **CSV**. CSV no se ofrece en informes con [varias tablas o secciones](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/#export). |
| **Datos** | Los valores de parámetros que usa la suscripción, en el propio panel de parámetros del informe. Se cambian aquí, también al editar una suscripción guardada. Un parámetro de fecha que conserva su valor predeterminado relativo sigue siendo relativo (se explica más abajo). |
| **Más opciones** | **Fechas**: inicio y fin, opcionales. Pasada la fecha de fin, la suscripción se desactiva sola y usted recibe un aviso. |

## Cómo genera los archivos una suscripción

| Salida | Archivos que genera | Quién los recibe |
| --- | --- | --- |
| **Única** | Un archivo con los parámetros de la suscripción | Todas las personas de **Enviar a** y todos los canales |
| **Por valor de parámetro** | Un archivo por cada valor del parámetro que elija: los valores seleccionados o, si no hay ninguno, todos los posibles. El editor enumera las copias que se van a generar. | Todas las personas de **Enviar a** y todos los canales, con todos los archivos en un solo mensaje |
| **Parámetros por persona** | Un archivo por cada fila de una tabla de destinatarios; la fila aporta los valores de los parámetros | La persona o el rol de esa fila |

**Fechas que siguen la fecha de ejecución.** Si un parámetro de fecha conserva su valor predeterminado relativo (por ejemplo, *Primer día del mes pasado*), la suscripción guarda la palabra clave, no la fecha. Cada ejecución la calcula de nuevo en la zona horaria del inquilino, de modo que una suscripción mensual abarca siempre el mes anterior. El resumen de parámetros la muestra como *Primer día del mes pasado (según la fecha de ejecución; hoy 2026-09-01)*. Una fecha que se cambió por un valor fijo no varía. Consulte [Fechas relativas](/documentation/Paginated-Reports/Datasets-and-Parameters/#relative-dates).

::: warning Qué datos ven los destinatarios
El informe se genera **con la identidad de usted** y con los parámetros guardados en la suscripción. Los destinatarios reciben los datos que dan esos parámetros, sin el filtro de su propia seguridad a nivel de fila, y en un canal todos ven el mismo archivo. Para dar datos distintos a cada persona, use **Parámetros por persona**.
:::

**Parámetros que toman el usuario actual.** Cuando un parámetro toma su valor del usuario con la sesión iniciada (**Origen del valor** en **Usuario**, o una referencia a la variable del sistema con el nombre de usuario):

- con **Parámetros por persona** se usa el nombre de usuario de cada destinatario, así que cada persona recibe su propia copia aunque no se indique ningún otro parámetro, y el texto del informe que muestra el usuario actual muestra también al destinatario. Los datos se siguen leyendo con los permisos de usted, y las demás variables del sistema, como el departamento, conservan los valores de usted;
- con **Única** o **Por valor de parámetro**, todos reciben la copia generada con el nombre de usuario de usted, y el editor lo advierte.

## Parámetros distintos para cada persona

![Salida en Parámetros por persona: las casillas de Parámetros distintos por persona Region, Date desde y Date hasta, y una tabla de destinatarios con Añadir fila, Importar xlsx / csv y Consultar con SQL en cada ejecución](./images/pr-subscription-per-person.png)

1. Marque los **Parámetros distintos por persona**. Cada parámetro marcado es una columna de la tabla; los demás usan los valores de **Datos**.
2. Añada una fila por **Destinatario (usuario o rol)** y complete sus valores. Una celda vacía usa el valor de **Datos**. Si la fila es de un rol, todos sus miembros reciben los valores de esa fila.
3. Las filas con valores idénticos se generan una sola vez, y el archivo se envía a todos sus destinatarios.

La tabla admite hasta 1000 filas; si hay más, solo se procesan las primeras 1000 y se le avisa. Para listas largas:

- **Descargar plantilla** guarda un CSV con una columna **Destinatario (usuario o rol)** seguida de una columna por cada parámetro marcado. Complétela en Excel y cárguela con **Importar xlsx / csv**, que pasa el archivo a la tabla, donde se puede seguir editando. La primera fila contiene los nombres de columna, sin distinguir mayúsculas de minúsculas.

  | Columna | Significado |
  | --- | --- |
  | `Recipient` | El destinatario. Un valor con `@` es la dirección de correo de un usuario de Datafor; `Role: Sales East` es un rol; cualquier otro es un nombre de usuario. También vale el encabezado de la columna en el idioma de su interfaz. |
  | `user`, `email` o `role` | Lo mismo, con el tipo de destinatario indicado por la columna |
  | Una columna con el nombre de un parámetro del informe, por ejemplo `region` | El valor de esa fila. Los parámetros de varios valores admiten una lista separada por comas. |
  | `format` (opcional) | `pdf`, `xlsx`, `xlsxflat`, `csv` o `rtf`; las filas sin él usan el formato de la suscripción |

  Una columna `subject` se ignora: el asunto sale de la plantilla de mensaje.

  Después de importar, el editor enumera lo que no pudo usar, por número de fila: columnas que no reconoció (*Estas columnas no se reconocieron y se ignoraron: …*), filas sin destinatario (se omiten al guardar), valores que el parámetro no admite y filas idénticas a otra anterior. Corríjalo en la tabla, o en el archivo y vuelva a importarlo.

  También avisa de un nombre de columna repetido (*La columna … aparece más de una vez; solo se leyó la última*) y de celdas sin nombre de columna (*Fila …: algunas celdas no tienen nombre de columna … y no se leyeron*); quite las columnas que sobran o añada los nombres. Con unas comillas sin cerrar (*La comilla de la línea … no está cerrada*) o un archivo que no sea xlsx ni CSV en UTF-8 (*No se puede leer esta lista*) no se carga nada. Los números de línea y de fila son los del archivo.

- **Consultar con SQL en cada ejecución** lanza una consulta sobre una conexión cada vez que se ejecuta la suscripción; sus columnas siguen las mismas reglas.

## Envío

- Cada persona recibe el mensaje como eligió en **Mi cuenta › Mis suscripciones y alertas › Cómo recibo**: correo electrónico, mensaje directo en una aplicación de mensajería o ambos. A quien no se puede localizar se lo omite, y queda registrado el motivo.
- El asunto y el texto siguen la [plantilla de suscripción](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates) del administrador. El asunto predeterminado es el nombre del informe y la fecha; los valores de los parámetros aparecen en una línea *Parámetros*. El mensaje termina con el enlace **Abrir el informe**, que lo abre con los parámetros predeterminados del destinatario.
- **Archivos.** En el correo van adjuntos; si los adjuntos de un correo superan los 25 MB, el mensaje lleva enlaces de descarga en su lugar. En Slack se suben los archivos que no pasan del límite para mensajería (20 MB), y los mayores van como enlace; Teams recibe siempre enlaces. Los enlaces de descarga exigen iniciar sesión: cada destinatario puede descargar la copia que se le envió, y la publicada en un canal la puede descargar cualquiera que pueda abrir el informe. Los archivos se conservan 90 días.
- Cada archivo es también una tarea en segundo plano de usted, y figura en **Mi cuenta › Descargas de informes**. Consulte [Descargas de informes](/documentation/Paginated-Reports/Report-Downloads/).

Un destinatario se omite, con el motivo registrado, si el usuario no existe o está desactivado, si no puede abrir el informe o si no tiene ni dirección de correo ni una cuenta de mensajería vinculada. Los miembros de un rol que están desactivados o eliminados se excluyen sin aviso.

## Probar y ejecutar

- **Enviarme una prueba** (en el editor, con la suscripción guardada o no, y en el menú **Más** de la fila) genera la suscripción con sus ajustes actuales y se la envía solo a usted, por el medio de recepción que tenga elegido. El asunto empieza por *[Envío de prueba]*. Con **Parámetros por persona**, usted recibe la copia de la primera persona de la primera fila, y así ve lo que va a recibir. Los problemas encontrados (alguien sin permiso, alguien a quien no se puede localizar) se escriben en el mensaje de prueba. Una prueba no se registra en el historial ni cuenta como error.
- **Ejecutar ahora** pide confirmación y envía el informe a todos los destinatarios y canales.

## Reglas de la programación

- Si el servidor estaba parado a la hora programada, una ejecución perdida hace menos de una hora se recupera una vez tras el reinicio; las más antiguas se omiten.
- Después de **5** ejecuciones programadas seguidas que no generaron ningún archivo, la suscripción se desactiva sola y usted recibe un aviso con el motivo. Una ejecución correcta o parcialmente correcta pone la cuenta a cero; las manuales no cuentan. Los administradores cambian el número con `dist-max-failures` en el archivo `settings.xml` del complemento (0 anula esta regla).
- Si el complemento de suscripciones y alertas se quita o no está disponible, las ejecuciones programadas no generan nada y registran *El complemento de suscripciones y alertas no está disponible*. No cuenta como error, y las suscripciones se reanudan cuando el complemento vuelve.

## Historial de ejecuciones y administración

En el panel lateral, sitúe el puntero sobre un último resultado **Error** o **Parcial** para ver sus tres primeros problemas. Haga clic en él, o expanda la suscripción, para ver las ejecuciones: la hora, si fue programada o manual, cuántos archivos se generaron, cuántos fallaron, cuántos envíos salieron y los problemas. Una ejecución cuyos archivos no llegaron a nadie cuenta como **Error**. Las ejecuciones se conservan 90 días, y también quedan en el [registro de auditoría](/documentation/System/Audit-Log/). Cuando una ejecución falla, del todo o en parte, usted recibe un aviso con los problemas. Los destinatarios que [dejaron de recibir](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) la suscripción aparecen en gris; no son problemas.

- El interruptor **Activa** pausa una suscripción sin eliminarla.
- **Editar** cambia cualquier ajuste; las ejecuciones anteriores se conservan.
- **Más › Eliminar** quita la suscripción y su historial. Los archivos ya entregados no se ven afectados.
- Usted ve sus propias suscripciones; los administradores ven las de todos.

Sus suscripciones a informes paginados figuran también junto a las suscripciones a paneles en **Mi cuenta › Mis suscripciones y alertas**; con el informe abierto en la consola, **Gestionar todas mis suscripciones**, arriba a la derecha en el panel lateral, abre esa página. Los administradores las ven todas en **Configuraciones › Notificaciones › Suscripciones y alertas**, donde también pueden [transferirlas](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#transfer-to-another-owner) a otro propietario. Se editan en el visor.

Los administradores pueden cambiar el límite de filas de la lista y el tiempo de conservación en el archivo `settings.xml` del complemento (`dist-list-max-rows`, `task-retention-days`).

## Temas relacionados

- [Qué son las suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
- [Descargas de informes](/documentation/Paginated-Reports/Report-Downloads/)
- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
