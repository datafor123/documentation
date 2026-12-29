---
source: e9cf9b56bc
title: Registro de auditoría
description: Averigüe quién hizo qué y cuándo, consulte el uso de la plataforma en los paneles integrados, exporte los registros y decida qué se registra y cuánto tiempo se conserva.
---

# Registro de auditoría

El registro de auditoría guarda quién inició sesión, quién abrió, modificó, exportó o eliminó algo, y qué ejecutó el servidor por su propia programación. Los registros están en una tabla de base de datos, así que se pueden buscar, filtrar y exportar, y se eliminan automáticamente al superar el periodo de retención.

Abra **Configuraciones › Operaciones › Registro de auditoría**. La página aparece si está instalado el complemento `datafor-audit`, y solo pueden abrirla los administradores. Cada inquilino tiene sus propios registros y ajustes; un administrador ve únicamente los del inquilino en el que inició sesión.

La página tiene tres pestañas:

| Pestaña | Para qué sirve |
| --- | --- |
| **Resumen** | Ver tendencias de uso y de seguridad en tres paneles integrados |
| **Actividad** | Buscar registros, abrir sus detalles y exportarlos |
| **Configuración** | Activar o desactivar el registro, elegir qué se registra y fijar la retención |

## Qué se registra

Las operaciones se dividen en tres categorías. En la pestaña **Configuración**, cada una tiene su propia tarjeta.

| Categoría | Contiene | Interruptor |
| --- | --- | --- |
| **Inicios de sesión y cambios** | Inicios y cierres de sesión e intentos fallidos; creación, edición, traslado, eliminación y restauración de contenido; cambios en usuarios, roles, permisos de acceso, seguridad de datos, fuentes de datos, tokens, servicios de IA y configuración del sistema; exportaciones de datos; cambios en suscripciones, alertas, plataformas de mensajería y copias de seguridad | No tiene: se registra siempre que la auditoría está activada. Se pueden desmarcar operaciones sueltas. |
| **Consultas** (Viewing) | **Abrir informe**, **Abrir enlace compartido**, **Pregunta a la IA**, **Ver estadísticas de auditoría** | Activado de forma predeterminada. En un sistema con mucho uso, son la mayoría de los registros. |
| **Tareas programadas** | **Ejecutar suscripción**, **Ejecutar alerta**, **Sincronizar contactos** | Activado de forma predeterminada |

**Editar configuración de auditoría**, **Limpiar registros de auditoría** y **Exportar registros de auditoría** se registran siempre, incluso con la auditoría desactivada, así que desactivarla o vaciarla deja rastro.

Esta es la lista completa, por grupos:

| Grupo | Operaciones |
| --- | --- |
| **Autenticación** | Inicio de sesión, Cierre de sesión, Inicio de sesión fallido |
| **Usuarios y roles** | Crear usuario, Editar usuario, Eliminar usuario, Transferir contenido privado, Importar usuarios, Restablecer contraseña, Cambiar la propia contraseña, Crear rol, Eliminar rol |
| **Informes** | Abrir informe, Crear informe, Editar informe, Eliminar informe, Copiar informe, Mover informe, Restaurar informe, Eliminar informe definitivamente, Restaurar versión del informe |
| **Uso compartido** | Abrir enlace compartido, Crear enlace compartido, Editar enlace compartido, Eliminar enlace compartido |
| **Carpetas** | Crear carpeta, Editar carpeta, Eliminar carpeta, Copiar carpeta, Mover carpeta, Restaurar carpeta, Eliminar carpeta definitivamente |
| **Datos** | Exportar datos |
| **Modelos** | Crear modelo, Editar modelo, Eliminar modelo, Restaurar versión del modelo |
| **Orígenes de datos** | Crear origen de datos, Editar origen de datos, Eliminar origen de datos |
| **Seguridad de datos** | Crear, Editar y Eliminar seguridad de filas; Crear, Editar y Eliminar seguridad de objetos; Cambiar permisos de acceso |
| **Diccionarios** | Crear diccionario, Editar diccionario, Eliminar diccionario |
| **Parámetros** | Crear parámetro, Editar parámetro, Eliminar parámetro |
| **Tokens** | Crear token, Editar token, Eliminar token, Emitir token personal, Revocar token personal |
| **IA** | Crear servicio de IA, Editar servicio de IA, Eliminar servicio de IA, Pregunta a la IA |
| **Sistema** | Editar configuración del sistema, Editar configuración de auditoría, Limpiar registros de auditoría, Exportar registros de auditoría, Ver estadísticas de auditoría, Cambiar la configuración de Git, Confirmar en Git, Actualizar desde Git, Exportar un paquete de despliegue, Desplegar desde Git, Revertir un despliegue |
| **Suscripciones y alertas** | Crear, Editar, Eliminar, Activar o desactivar, Transferir y Ejecutar suscripción; lo mismo para las alertas, además de Silenciar alerta; Dejar de recibir, Reanudar recepción; Crear, Editar, Eliminar y Probar canal de entrega; Editar configuración de suscripciones y alertas; Rotar token del sistema de notificaciones |
| **Plataformas de mensajería** | Crear aplicación de mensajería, Editar aplicación de mensajería, Eliminar aplicación de mensajería, Vincular usuario de mensajería, Desvincular usuario de mensajería, Sincronizar contactos, Editar configuración de mensajería, Rotar token del sistema de mensajería |
| **Copia de seguridad y restauración** | Ejecutar copia de seguridad, Restaurar copia de seguridad, Subir copia de seguridad, Descargar copia de seguridad, Eliminar copia de seguridad, Editar configuración de copia de seguridad |

Los tres últimos grupos aparecen solo si están instalados sus complementos.

### Qué contiene un registro

Cada registro indica la hora, el usuario (nombre de inicio de sesión y nombre visible), la operación, el objeto (tipo, nombre, ruta e ID), el resultado y, si falló, el motivo, la duración, la dirección IP y el origen: **Web**, el navegador; **Token**, llamadas autenticadas con un token; **Sistema**, lo que hace el servidor por su cuenta. Los detalles añaden el agente de usuario del navegador, la sesión, el nodo del servidor y valores propios de cada operación.

Las operaciones que cambian ajustes guardan el valor anterior y el nuevo de cada campo: **Editar usuario** (con los roles, el tipo de usuario y si la cuenta está activa), **Cambiar permisos de acceso** (una fila por cada usuario o rol cuyo permiso cambió, además del propietario y la herencia), **Editar configuración del sistema** y **Editar configuración de auditoría**. Las contraseñas, los tokens y los códigos de verificación no se guardan nunca; de una contraseña modificada solo consta que cambió.

**Eliminar usuario** y **Transferir contenido privado** registran qué pasó con los archivos privados del usuario: si se transfirieron o se eliminaron, el destinatario, el número de archivos y la carpeta a la que se movieron, por ejemplo `/home/admin/From demo3`. Consulte [Eliminar usuarios](/documentation/System/Users/#_9-deleting-users-and-handing-over-their-private-content).

### Detalles que conviene conocer

- **Inicio de sesión fallido** guarda el motivo: usuario o contraseña incorrectos (también si el usuario no existe), código de verificación incorrecto, cuenta bloqueada, desactivada o vencida, o token no válido. Para que un ataque de prueba de contraseñas no inunde el registro, se anotan como máximo 20 fallos por minuto para una misma IP y nombre de usuario, y 100 por minuto para una misma IP; el registro siguiente indica cuántos se omitieron.
- **Cierre de sesión** indica si el usuario cerró la sesión, si venció por inactividad o si se apagó el servidor, y cuánto duró la sesión.
- **Enlaces compartidos**: el objeto es el informe compartido, no el ID del enlace. Quien abre un enlace sin iniciar sesión aparece como **Visitante anónimo**.
- **Exportar datos** se registra cuando alguien exporta los datos de un componente a Excel o CSV, o exporta un informe paginado; el objeto es el informe, con su ruta. Los detalles indican el formato y el título del componente. También se registran los archivos de Excel que adjunta una suscripción, con la indicación de que los generó el servicio de renderizado.
- **Cambiar permisos de acceso** se registra solo si algo cambió: guardar el cuadro de diálogo de permisos sin cambios no deja registro. Los cambios por lotes dan un registro por archivo.
- **Ejecutar suscripción** se registra una vez por ejecución, al terminar. Las ejecuciones programadas figuran a nombre del propietario con el origen **Sistema**; las de **Ejecutar ahora**, a nombre de quien hizo clic. Una ejecución que llegó solo a algunos destinatarios aparece como **Correcto**, y los detalles indican cuántos envíos se entregaron y cuántos no.
- **Ejecutar alerta**: las comprobaciones programadas se registran solo si enviaron una notificación o fallaron, porque la mayoría no encuentra nada. **Evaluar ahora** se registra siempre. **Enviarme una prueba** y **Comprobar ahora**, en los editores, no se registran.
- **Restaurar copia de seguridad** se registra cuando Datafor vuelve a arrancar tras la restauración. Esta recupera también la base de datos que contiene la auditoría, de modo que los registros posteriores a la copia dejan de estar. Consulte [Copia de seguridad y restauración](/documentation/System/backup/#audit-records-and-restores).
- **Ver estadísticas de auditoría** se registra en lugar de **Abrir informe** cuando alguien mira los paneles de auditoría, para que no cuenten en las estadísticas de uso.

**No se registran**: los archivos que se copian, mueven, restauran o eliminan definitivamente llamando de forma directa a la API REST propia de la plataforma (`/api/repo/files/...`), sin pasar por las páginas y las API de Datafor; los envíos sueltos de las suscripciones y alertas (consulte su [historial de ejecuciones](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-history)); las consultas a la base de datos que hay detrás de los informes, ni los cambios hechos directamente en la base de datos o en los archivos de configuración.

## Pestaña Resumen

![Pestaña Resumen del registro de auditoría: el selector Resumen del uso de la plataforma, Uso del contenido y Seguridad y anomalías, la hora de Actualizado en Asia/Shanghai con Abrir en una ventana nueva, y el panel Resumen del uso de la plataforma con usuarios activos, aperturas, exportaciones y preguntas a la IA y su evolución diaria](./images/audit-overview.png)

La pestaña muestra uno de tres paneles, que se elige en la parte superior. **Abrir en una ventana nueva** abre el seleccionado en el visor de informes.

| Panel | Qué muestra |
| --- | --- |
| **Resumen del uso de la plataforma** | Usuarios activos, aperturas de informes, exportaciones y preguntas a la IA frente al periodo anterior; evolución diaria; usuarios activos por departamento; los usuarios más activos |
| **Uso del contenido** | Los informes más abiertos y los más lentos; aperturas por carpeta; informes que nadie abre desde hace mucho tiempo |
| **Seguridad y anomalías** | Inicios de sesión fallidos por día y por nombre de usuario; operaciones fallidas; los usuarios que más exportan; cambios recientes en la seguridad de datos, las fuentes de datos, los tokens, los usuarios, las copias de seguridad y la configuración del sistema |

Para interpretarlos bien:

- Las cifras salen de un resumen diario de los registros, repartidos en días según la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino. **Actualizado** indica cuándo se hizo el último resumen. **Actualizando (quedan N días por resumir)** aparece mientras se pone al día, por ejemplo después de cambiar la zona horaria, lo que vuelve a contar todos los días, solo en ese inquilino.
- No se cuenta lo que hace el servidor por su cuenta (origen **Sistema**): las ejecuciones y sincronizaciones programadas, ni los inicios de sesión y aperturas de informes del servicio de renderizado, que abre un panel como cada destinatario de una suscripción o alerta. Así, una suscripción para 200 personas no suma 200 aperturas ni 200 inicios de sesión, y no saca de la lista de informes *sin abrir desde hace mucho tiempo* a uno que nadie usa.
- **Visitante anónimo** (enlaces compartidos que se abren sin iniciar sesión, enlaces para silenciar en los mensajes de alerta) no cuenta como usuario activo. Las estadísticas resumidas antes de que existiera esta regla se vuelven a contar una vez tras la actualización.
- Si no se registra una operación que necesita un panel, un aviso lo indica, por ejemplo *Abrir informe no se registra; los gráficos relacionados están vacíos*, con el botón **Activar**.
- Si las consultas se conservan menos tiempo que el resto, una nota indica hasta cuándo llegan hacia atrás sus gráficos.
- Al hacer clic en un usuario o en un informe de un panel se abre **Actividad**, filtrada por él, en una ventana nueva.
- Datafor mantiene estos paneles y los reemplaza al actualizar. Para modificar uno, guarde una copia en una carpeta propia. El modelo que hay detrás solo lo pueden usar los administradores y no se puede abrir en el modelador, y sus paneles no se pueden compartir con un enlace.

## Pestaña Actividad

![Pestaña Actividad con el selector Todo, Inicios de sesión y cambios, Consultas y Tareas programadas, el periodo Últimos 7 días, los filtros de usuario, operación, resultado y palabra clave, y registros como Ejecutar alerta, Abrir informe, Ver estadísticas de auditoría, Crear alerta e Inicio de sesión, con su objeto, duración, dirección IP y resultado](./images/audit-activity.png)

Los filtros se combinan:

- **Todo**, **Inicios de sesión y cambios**, **Consultas**, **Tareas programadas**: elija *Inicios de sesión y cambios* para ver qué cambió sin las aperturas de informes, que son muchas más.
- Periodo: **Hoy**, **Últimos 7 días** (predeterminado), **Últimos 30 días**, **Últimos 90 días** o **Personalizado**, hasta 366 días.
- **Usuarios**, **Operaciones** (un grupo u operaciones sueltas), **Resultado** y **Nombre o ruta del objeto**.

Las horas se muestran en la zona horaria del navegador. Haga clic en el nombre de un usuario para dejar solo los suyos. Haga clic en un informe o una carpeta para abrirlos; funciona aunque se les haya cambiado el nombre o la ubicación, mientras que los eliminados muestran *Eliminado o no accesible*. Al pasar el puntero sobre un resultado fallido se ve el motivo.

En la lista se pueden recorrer los primeros 10.000 registros que coinciden; si hay más, acote el periodo o añada filtros.

Haga clic en una fila para ver sus detalles:

![Detalles de un registro de Editar configuración del sistema: hora, usuario, operación, resultado, objeto, dirección IP, origen, agente de usuario, sesión, nodo del servidor e ID del registro, y la tabla de cambios, donde time-zone pasa de Asia/Tokyo a Asia/Shanghai](./images/audit-event-drawer.png)

En la parte inferior, **Todas las operaciones de este usuario** y **Todas las operaciones sobre este objeto** limitan la lista a ese usuario o a ese objeto.

### Exportar

**Exportar** descarga los registros que coinciden con los filtros en un archivo CSV (UTF-8, se abre en Excel) llamado `audit-<from>-<to>.csv`. La columna de la hora usa la zona horaria del navegador y la indica en el encabezado. Las demás son usuario, nombre visible, operación, grupo, tipo de objeto, objeto, ruta, ID del objeto, resultado, duración en milisegundos, IP, origen, error y los detalles en JSON. Una exportación admite hasta 100.000 registros. Cada exportación se registra a su vez como **Exportar registros de auditoría**, con sus filtros y su número de filas.

### Abrir el registro desde otras páginas

Los administradores pueden ir directamente a los registros que les interesan:

| Dónde | Opción del menú | Qué muestra |
| --- | --- | --- |
| **Usuarios**, menú de la fila de un usuario | **Ver la actividad de este usuario** | Lo que hizo ese usuario en los últimos 30 días |
| | **Ver cambios en esta cuenta** | Lo que se hizo con esa cuenta en los últimos 90 días |
| Listas de contenido, menú de la fila de un informe o una carpeta | **Ver actividad** | Las operaciones sobre él en los últimos 90 días |
| Lista **Modelos** y listas de fuentes de datos, menú de la fila | **Ver actividad** | Las operaciones sobre él en los últimos 90 días |

## Pestaña Configuración

![Pestaña Configuración con el interruptor Registrar auditoría, las tres tarjetas de categoría con su número de registros de los últimos 7 días, los dos campos de retención y el cuadro Resumen con el número de registros, el más antiguo, el almacenamiento estimado y el estado de escritura](./images/audit-settings.png)

**Estado › Registrar auditoría** activa o desactiva el registro. Mientras está desactivado, solo se anotan los cambios de esta configuración y las exportaciones y limpiezas del registro, y los paneles de Resumen dejan de actualizarse.

**Qué se registra** tiene una tarjeta por categoría, con el número de registros de los últimos 7 días. **Ver qué incluye** muestra las operaciones; desmarque una para dejar de registrar solo esa. Al desactivar **Consultas** o **Tareas programadas** se dejan de registrar todas las operaciones de ese tipo, también las que añadan complementos más adelante. Si hay operaciones de inicio de sesión o de cambio desmarcadas, una advertencia indica cuántas, y **Registrarlas** las vuelve a marcar.

**Retención**:

- **Conservar inicios de sesión y cambios** *N* días: 180 de forma predeterminada, entre 30 y 3650.
- **Conservar consultas y tareas programadas**: **Igual que arriba**, o marque **Definir por separado** para un periodo más corto. Como las consultas son la mayor parte del volumen, es lo que más espacio ahorra; por ejemplo, puede conservar los cambios dos años y las aperturas de informes 180 días.

Los registros que superan la retención se eliminan cada día hacia las 03:30, hora del servidor. No hay un botón para vaciar el registro: para eliminar registros ya, acorte la retención.

Antes de aplicar, **Guardar** muestra los efectos del cambio y pide confirmación si se desactiva el registro, si se desactivan las **Consultas** (los paneles que dependen de ellas quedarán vacíos) o si se acorta un periodo de retención, con el número de registros que se eliminarán. La eliminación se hace después en segundo plano, y al terminar aparece en **Actividad** una entrada **Limpiar registros de auditoría**. Los registros eliminados no se pueden recuperar.

El cuadro **Resumen**, a la derecha, muestra el estado, el número de registros, el más antiguo, **Almacenamiento actual (est.)**, **Con retención completa (est.)**, **Estado de escritura**, la última limpieza y quién hizo el último cambio de configuración.

## Almacenamiento y capacidad

Los registros se guardan en la base de datos de configuración de Datafor, la misma de los usuarios y los ajustes: la conexión `datafor_modeler_auth` si existe; si no, la base de datos Hibernate del repositorio. Con el PostgreSQL integrado, forman parte de las [copias de seguridad](/documentation/System/backup/) que incluyen **Contenido y configuración**.

Cada registro ocupa alrededor de 1 KB, índices incluidos, y el cuadro estima el almacenamiento a partir de los últimos 7 días. Casi todo procede de las aperturas de informes y de enlaces compartidos:

| Uso | Registros por día | Conservados 180 días |
| --- | --- | --- |
| 1000 usuarios activos, con 20 aperturas de informes y 5 operaciones más por persona y día | 25.000 | Unos 4,5 GB |
| 5000 usuarios activos, con 50 aperturas de informes y 5 operaciones más por persona y día | 275.000 | Unos 50 GB |
| 1000 usuarios activos, sin registrar las consultas | 5000 | Alrededor de 1 GB |

Los informes incrustados en un portal o abiertos con enlaces compartidos pueden generar muchas más aperturas que los usuarios propios.

Si falla la escritura en la base de datos, los registros se guardan en `pentaho-solutions/system/logs/audit/pending-<node>-<date>.jsonl` y se escriben más tarde; **Estado de escritura** indica cuántos esperan. Los archivos que siguen sin poder escribirse a los 30 días pasan a tener la extensión `.failed`.

### Ajustes del servidor

`pentaho-solutions/system/applicationContext-datafor-audit.xml` contiene los límites que valen para todo el servidor. Los cambios requieren reiniciar.

| Propiedad | Valor predeterminado | Significado |
| --- | --- | --- |
| `defaultRetentionDays` | 180 | Retención de los inquilinos que nunca guardaron la configuración de auditoría |
| `minRetentionDays`, `maxRetentionDays` | 30, 3650 | Intervalo de retención permitido. Suba el mínimo si una norma exige más tiempo, por ejemplo 180 |
| `cleanupTime` | 03:30 | Hora de la limpieza diaria |
| `queryMaxDays` | 366 | Periodo más largo de una búsqueda |
| `exportMaxRows` | 100000 | Número máximo de registros de una exportación |
| `capacityWarnGb` | 20 | Almacenamiento estimado a partir del cual se avisa a los administradores |
| `trustedProxies` | `127.0.0.1,::1` | Proxies cuyo encabezado `X-Forwarded-For` se acepta para obtener la IP del cliente. Añada el proxy inverso; si no, todos los registros muestran su dirección |
| `loginFailedPerMinute`, `loginFailedPerIpPerMinute` | 20, 100 | Inicios de sesión fallidos que se registran por minuto, como se explica más arriba |
| `auditDatasource` | vacío | Nombre de una conexión de fuente de datos, para guardar las tablas de auditoría en una base de datos aparte y no en la de configuración |
| `mirrorToFile` | false | Escribe además cada registro como una línea JSON en `pentaho-solutions/system/logs/audit/audit-<node>-<date>.jsonl`, para recolectores de registros como Filebeat |

## Actualizar desde versiones anteriores

- Donde nunca se guardó la configuración de auditoría, el registro queda **activado** tras la actualización, con 180 días de retención. La configuración guardada en una versión anterior se conserva.
- Las versiones anteriores escribían en el archivo de texto `PentahoAuditLog.log`, y su limpieza no funcionaba. Ese archivo ya no recibe operaciones de Datafor y no se importa.
- Si se creó a mano una tabla `pro_audit` en la base de datos Hibernate, ya no se usa y se puede eliminar.

## Temas relacionados

- [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/)
- [Configuración del sistema](/documentation/System/System-Configuration/)
- [Copia de seguridad y restauración](/documentation/System/backup/)
- [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/), para las ejecuciones de suscripciones y alertas
