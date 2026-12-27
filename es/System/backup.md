---
source: 8e4d04b6a7
title: Copia de seguridad y restauración
description: Haga copias de seguridad de Datafor a mano o de forma programada, suba y descargue paquetes, restaure una copia y decida cuánto tiempo se conservan.
---

# Copia de seguridad y restauración

Vaya a **Configuraciones › Operaciones › Copia de seguridad y restauración**. La página tiene una barra de estado en la parte superior y dos cuadros: **Historial de copias de seguridad** (todas las copias, sean manuales, programadas o subidas, y el periodo de retención) y **Programas** (Schedules; las copias automáticas).

Todas las horas de la página se muestran como `YYYY-MM-DD HH:mm` en la zona horaria del navegador. Al pasar el puntero sobre una hora se ven los segundos y el desfase con UTC.

<div align="left"><img src="./images/settings-backup-panels.png" alt="Página Copia de seguridad y restauración con el cuadro Historial de copias de seguridad y el encabezado del cuadro Programas" width="80%" /></div>

## 1. Contenido de la copia

Cada copia contiene una o varias de estas partes:

| Contenido | Qué incluye |
| --- | --- |
| **Contenido y configuración** | Informes, modelos, usuarios y configuración del sistema: las cinco bases de datos del repositorio en el PostgreSQL integrado (`hibernate`, `quartz`, `jackrabbit`, `datafor`, `upload`), exportadas con `pg_dump`. La exportación es una instantánea coherente, así que Datafor sigue funcionando mientras se hace. El agente de IA guarda sus datos en las mismas bases de datos, de modo que también entran el historial de conversaciones con la IA, los perfiles de LLM y sus claves de API cifradas. |
| **Archivos de datos cargados** | Los archivos de datos cargados en Datafor, como los conjuntos de datos de Excel y CSV. |
| **Archivos del programa** | Solo el programa Datafor, sus complementos y los controladores JDBC. No incluye el programa del agente de IA. |

Si **Contenido y configuración** no está seleccionado, el cuadro de diálogo de la copia advierte: *Esta copia no incluye informes, modelos ni usuarios.*

Las copias son archivos `.zip` que se guardan en la carpeta `backup/` del directorio de instalación de Datafor (el que contiene `tomcat` y `pentaho-solutions`) o en la carpeta indicada en [Configuración de copias](#_6-backup-settings). Cada paquete contiene:

- `db/<database>.dump`: una exportación de `pg_dump` por cada base de datos del repositorio (si se incluye **Contenido y configuración**);
- las carpetas de las demás partes, con la misma ruta que en el directorio de instalación;
- `manifest.properties`: la versión de Datafor, las partes, la hora de la copia (con su zona horaria) y el tamaño y la suma de comprobación SHA-256 de cada exportación de base de datos. Datafor los comprueba antes de restaurar el paquete.

Las copias de versiones anteriores no tienen manifiesto y contienen la carpeta de datos de PostgreSQL en lugar de `db/`. Se pueden restaurar, pero sus datos pueden no ser coherentes, porque esa carpeta se copió con la base de datos en marcha.

### Si el repositorio está en su propio servidor PostgreSQL

Si siguió [Llevar el repositorio a otro PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/) y al menos una de las cinco bases de datos de `repository.conf` (hasta la 11.00, `tomcat/conf/server.xml`) no está en el PostgreSQL integrado, Datafor deja de copiar y restaurar **Contenido y configuración**. Haga las copias de esas bases de datos con las herramientas de su servidor de base de datos.

La página lo indica en la parte superior. **Contenido y configuración** no se puede seleccionar en **Hacer copia ahora** ni en el cuadro de diálogo de los programas, y los programas existentes que lo incluyen lo omiten (*Contenido y configuración omitidos (repositorio externo)*, debajo del estado). Los **Archivos del programa** y los **Archivos de datos cargados** se siguen copiando.

### Qué no incluyen las copias

Ninguna copia incluye la carpeta `ai-agent/` ni, en particular, `ai-agent/instance-secrets.env`. Ese archivo contiene `MODEL_PROFILE_ENCRYPTION_KEY`, la clave con la que se cifran las claves de API de los LLM guardadas en la base de datos.

- Para restaurar en el **mismo** servidor no hace falta nada más: el archivo de la clave sigue ahí.
- Para restaurar en un servidor **nuevo**, copie también `ai-agent/instance-secrets.env` del servidor antiguo al nuevo. Sin la clave original no se pueden descifrar las claves de API de los LLM, y hay que volver a escribirlas todas.
- Guarde una copia de `instance-secrets.env` en un lugar seguro, junto con las copias de seguridad que descargue.

### Barra de estado

Los informes, modelos y usuarios solo se recuperan con una copia que incluya **Contenido y configuración**. Por eso, la barra de la parte superior se refiere a la última copia correcta de ese tipo:

| Barra | Significado |
| --- | --- |
| Verde | La última copia correcta con contenido y configuración tiene menos de 7 días. La barra indica cuánto hace y la fecha. |
| Amarilla | La última tiene más de 7 días. Compruebe que el programa de copias se está ejecutando. |
| Roja | *Todavía no hay ninguna copia que permita restaurar informes, modelos y usuarios*: no hay copias correctas o ninguna incluye contenido y configuración. Con **Crear un programa de copia diaria** se abre el cuadro de diálogo de los programas con **Contenido y configuración** seleccionado, todos los días a las 02:00. |

Las copias cuyo archivo ya no está en el disco no cuentan.

Tras una restauración, una segunda barra muestra el resultado durante 7 días: que la última restauración fue correcta, o que falló, con el motivo y si todo volvió a su estado anterior.

## 2. Hacer una copia ahora

1. En **Historial de copias de seguridad**, haga clic en **Hacer copia ahora**.
2. En el cuadro de diálogo **Nueva copia de seguridad**, seleccione el **Contenido de la copia de seguridad**. **Contenido y configuración** está seleccionado de forma predeterminada.
3. Haga clic en **Aceptar**. Aparece *Tarea de copia de seguridad creada con éxito.* y la copia se añade a la lista.

**Historial de copias de seguridad** tiene estas columnas:

| Columna | Qué muestra |
| --- | --- |
| **Hora de la copia de seguridad** | Cuándo se hizo y, una vez terminada, debajo, el tamaño del paquete. |
| **Contenido de la copia de seguridad** | Las partes que incluye. **Contenido y configuración** aparece resaltado en azul. |
| **Origen** | El nombre del programa en las copias programadas, **Manual**, **Cargada** o **Automática, antes de una restauración**. Las copias de versiones anteriores muestran **Manual o cargada**. Debajo figura el usuario que creó la copia. |
| **Duración** | Cuánto tardó. Mientras se ejecuta, muestra “—”. |
| **Estado** | **Correcta**, **Error**, **En curso** o **Falta el archivo**, si existe el registro pero el paquete ya no está en la carpeta `backup/`. Si la copia falló, el error aparece debajo del estado; pase el puntero sobre él para leerlo entero. |
| **Acciones** | Se describen más abajo. |

Mientras hay una copia en curso, la lista se actualiza cada 5 segundos; cuando terminan todas, deja de hacerlo. **Actualizar** vuelve a cargarla, y el cuadro de búsqueda encuentra copias por hora, origen, creador, estado o contenido.

## 3. Subir un paquete de copia de seguridad

Haga clic en **Subir copia de seguridad** y seleccione un paquete (`.zip`), por ejemplo uno descargado de otro servidor de Datafor. La subida empieza en cuanto se selecciona el archivo. Después, Datafor lee el paquete completo para comprobarlo:

- Un paquete dañado, o con archivos fuera de las carpetas que puede contener una copia, queda marcado como **Error** con el motivo, y su archivo se elimina.
- Un paquete hecho con una versión más reciente de Datafor se rechaza.
- Uno hecho con una versión anterior, sin manifiesto, se acepta y aparece en la lista como **Formato antiguo**.
- Un paquete válido se guarda en la carpeta de copias actual, aparece en **Historial de copias de seguridad** y se puede restaurar.

Si ya hay una copia con el mismo nombre, aparece *El archivo ya existe* y no se reemplaza nada.

## 4. Acciones de cada fila: restaurar, descargar, eliminar

Las copias correctas muestran **Restaurar** en la columna **Acciones**. Al lado, el menú **⋯** contiene las demás acciones:

| Acción | Qué hace |
| --- | --- |
| **Restaurar** | Restaura el sistema a partir de esta copia. Solo está disponible en copias correctas cuyo archivo existe. Se explica más abajo. |
| **Descargar** (en **⋯**) | Descarga el paquete. Solo está disponible en copias correctas cuyo archivo existe. |
| **Eliminar** (en **⋯**) | Elimina la copia y su archivo de forma definitiva. Si el archivo está en uso y no se puede eliminar, el registro se conserva y un mensaje lo indica. |

Una copia en curso no tiene acciones. Para eliminar varias a la vez, marque sus casillas y haga clic en **Eliminar** en el encabezado del cuadro.

### Restaurar una copia

1. Haga clic en **Restaurar** en la fila de la copia. El título del cuadro de diálogo es *Restaurar la copia del*, seguido de la hora de la copia.
2. Compruebe qué va a hacer la restauración:
   - **Reemplaza** muestra las partes que contiene la copia. Se sustituyen por las de la copia.
   - **No cambia** muestra las que no contiene. Se quedan como están ahora.
   - Si la copia solo tiene **Archivos del programa** o **Archivos de datos cargados**, sin **Contenido y configuración**, aparece una advertencia amarilla. Con una copia así, el programa vuelve a la versión de la copia y los datos siguen en la actual, por lo que algunas funciones pueden fallar o el servidor puede no arrancar. Si las versiones son distintas, la advertencia muestra las dos. Aun así, se puede restaurar.
   - En una copia de una versión anterior, una advertencia indica que los datos pueden no ser coherentes.
3. Deje seleccionada la opción **Copiar el estado actual antes de restaurar**, a menos que esté seguro de que no volverá a necesitar el estado actual.
4. Escriba `RESTORE` en el cuadro. Hasta entonces, **Restaurar y reiniciar** está desactivado.
5. Haga clic en **Restaurar y reiniciar**.

Antes de detener nada, Datafor comprueba que existen el registro y el archivo de la copia, que la copia fue correcta, que no hay otra en curso, que el paquete supera las comprobaciones y que el script de restauración está en el directorio de instalación. Si algo de esto falla, el cuadro de diálogo indica qué, y Datafor sigue funcionando.

Después, Datafor se detiene, restaura la copia y vuelve a arrancar. La página muestra *Restaurando y reiniciando* con el tiempo transcurrido, y se recarga sola cuando el servidor vuelve. Lo normal es que haya que iniciar sesión de nuevo. Si a los 90 segundos aproximadamente el servidor no se ha detenido, la página indica que la restauración puede no haber empezado; revise la salida del script de restauración en el servidor. Si a los 20 minutos no ha vuelto, la página lo indica, pero sigue esperando.

Con Datafor detenido, el programa de restauración:

1. comprueba otra vez el paquete y que hay espacio libre suficiente en el disco;
2. copia las partes que va a reemplazar, si se dejó seleccionada la opción. Tras el reinicio, esta copia aparece en **Historial de copias de seguridad** con el origen **Automática, antes de una restauración**, y se le aplica el periodo de retención;
3. cambia el nombre de las bases de datos y carpetas actuales, sin eliminarlas, y restaura las de la copia. Para ello se inicia el PostgreSQL integrado, que después se vuelve a detener;
4. vacía `pentaho-solutions/system/jackrabbit/repository` si ha restaurado **Contenido y configuración**, por lo que el primer arranque tarda más mientras se reconstruye el índice de búsqueda;
5. elimina las bases de datos y carpetas renombradas solo si todo ha ido bien. Si falla algún paso, las devuelve a su sitio, y Datafor arranca como estaba antes de la restauración.

Los pasos se escriben en `backup/restore-<date>-<time>.log`, en el servidor, y el resultado se muestra en la parte superior de la página después del reinicio.

::: warning
La restauración sobrescribe todo lo que se haya cambiado en las partes reemplazadas después de hacer la copia.
:::

### La auditoría y las restauraciones

Las copias, restauraciones, subidas, descargas y eliminaciones, y los cambios en los programas, la retención y la configuración de copias, quedan en el [registro de auditoría](/documentation/System/Audit-Log/), en **Copia de seguridad y restauración**. Una copia programada se registra con el origen **Sistema**; la que se inicia con **Ejecutar ahora** en un programa, a nombre del propietario del programa.

Los registros de auditoría están en una base de datos que se restaura con **Contenido y configuración**. Por eso, después de una restauración así:

- el registro termina en el momento de la copia. Los registros posteriores desaparecen y solo quedan en la copia automática hecha antes de restaurar. Si los necesita, [expórtelos](/documentation/System/Audit-Log/#export) antes;
- la propia restauración se registra cuando Datafor vuelve a arrancar, a nombre del usuario que la inició.

## 5. Programas de copia

El cuadro **Programas** muestra las copias automáticas con **Nombre del programa**, **Contenido de la copia de seguridad**, **Frecuencia** (por ejemplo, cada día laborable a las 02:00, o **Ejecutar una vez** con su fecha y hora), **Última ejecución**, **Próxima ejecución** y **Estado**:

- **Activo**: el programa se volverá a ejecutar.
- **Finalizado**: no tiene próxima ejecución, como un programa de **Ejecutar una vez** que ya se ejecutó o uno periódico que pasó su fecha de fin.
- **En pausa**: no se ejecuta hasta que se reanude.

Cada fila tiene estas acciones:

| Acción | Qué hace |
| --- | --- |
| **Ejecutar ahora** | Ejecuta el programa una vez, de inmediato. La copia aparece en **Historial de copias de seguridad** al empezar. No está disponible en un programa finalizado. |
| **Pausar** / **Reanudar** | Pone el programa en pausa en el programador, o lo reanuda. Un programa en pausa sigue así aunque se modifique. No se muestra en un programa finalizado. |
| **Editar** | Abre el cuadro de diálogo del programa. |
| **Eliminar** | Elimina el programa. Las copias que ya hizo permanecen en **Historial de copias de seguridad**. |

Para añadir un programa:

1. Haga clic en **Nuevo programa**.
2. Escriba un **Nombre del programa** y seleccione el **Contenido de la copia de seguridad**.
3. En **Circular** (Repeat), elija **Ejecutar una vez**, **Diario**, **Semanal**, **Mensual**, **Anual** o **Cron** (en este caso, escriba la **Cadena cron**).
4. Defina la **Hora de inicio** (no se usa con **Cron**) y la **Fecha de inicio**. En los programas que se repiten, elija **Sin fecha de fin** o **Fin** con una fecha.
5. Haga clic en **Guardar**.

Las copias que crea un programa aparecen en **Historial de copias de seguridad**.

### Periodo de retención

El periodo de retención se define en la barra de herramientas de **Historial de copias de seguridad**: *Eliminar las copias y sus archivos después de* N *días (0 = conservar siempre)*. Escriba un número y presione **Enter** o haga clic en otro lugar para guardarlo. Al guardarse aparece *Guardado*; si falla, se muestra el motivo.

- Con `0` se conservan todas las copias.
- Con un valor mayor que 0 se eliminan las copias con más días que los indicados, junto con sus archivos. Vale para todas las de **Historial de copias de seguridad**, no solo para las programadas, e incluye las fallidas.
- Sea cual sea el valor, se conservan siempre las 3 últimas copias correctas con **Contenido y configuración** cuyos archivos existan. Así, un programa que se detuvo durante un tiempo no hace perder todas las copias con las que se pueden recuperar informes, modelos y usuarios. Con el repositorio en su propio servidor PostgreSQL, se conservan las 3 últimas copias correctas.
- La primera limpieza se hace más o menos un minuto después de guardar, y luego una vez al día. Si el nuevo valor fuera a eliminar copias que ya están en la lista, antes de guardar nada una confirmación indica cuántas.

## 6. Configuración de copias

Haga clic en el botón del engranaje, en el encabezado de **Historial de copias de seguridad**, para abrir **Configuración de copias**.

### Carpeta de copias

De forma predeterminada, las copias se guardan en la carpeta `backup/` del directorio de instalación, en el mismo disco que Datafor. Para guardarlas en otro sitio, de preferencia en otro disco o en un NAS montado, escriba una ruta completa, por ejemplo `D:\datafor-backup` o `/mnt/nas/datafor-backup`. Con el campo vacío se vuelve a la predeterminada.

- Tiene que ser una ruta completa en la que Datafor pueda crear carpetas y escribir. No puede estar dentro de `tomcat`, de `pentaho-solutions` ni de la carpeta de la base de datos, porque una restauración reemplaza esas carpetas por completo.
- El cuadro de diálogo muestra la carpeta actual y su espacio libre, y advierte si está en el mismo disco que Datafor.
- El cambio solo afecta a las copias nuevas. Las existentes se quedan donde están y se pueden seguir descargando y restaurando.
- El ajuste se guarda en `backup/settings.properties`, en el directorio de instalación. Las actualizaciones no lo sobrescriben.

### Avisar cuando falle una copia o una restauración

Escriba los nombres de los usuarios a los que hay que avisar. Si falla una copia, manual o programada, o una restauración, Datafor les envía un mensaje mediante **Suscripciones y alertas**, por el medio que cada uno haya elegido ahí (correo electrónico o mensajería). Si **Suscripciones y alertas** no está instalado, el cuadro de diálogo lo indica y no se envían mensajes.

## 7. Guardar una copia fuera del servidor

Si no se ha definido una carpeta de copias en otro disco o en un NAS, las copias están en el mismo servidor que Datafor. Descargue las importantes y guárdelas fuera de él, para no perderlas si falla el disco o el servidor.
