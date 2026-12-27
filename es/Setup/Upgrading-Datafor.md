---
source: 4b6e80377a
title: Actualizar Datafor
description: Haga una copia de seguridad, aplique el paquete de actualización, recupere los ajustes que sobrescribe, complete los pasos de cada versión que se salte y compruebe el resultado.
---

# Actualizar Datafor

Una instalación existente se actualiza sobre sí misma con un paquete de actualización, un archivo `.jar` como `datafor-updater.jar`. El paquete reemplaza archivos del programa y algunos de configuración, así que reserve una breve ventana de mantenimiento para la copia de seguridad, el paquete, la recuperación de sus ajustes y la comprobación.

## 1. Antes de actualizar

1. **Lea las notas de actualización** de la versión, por ejemplo las [Notas de actualización de la 11.00](/release/11.00/#upgrade-notes). Recogen los cambios de comportamiento y los pasos propios de esa versión.
2. **Haga una copia de seguridad** con **Contenido y configuración** seleccionado y descárguela en otro equipo (consulte [Copia de seguridad y restauración](/documentation/System/backup/)). Si el repositorio está en su propio servidor PostgreSQL ([Llevar el repositorio a otro PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/)), haga también una copia de esas bases de datos con sus propias herramientas.
3. **Guarde en un lugar seguro dos archivos del agente de IA**: `bi-server/ai-agent/instance-secrets.env` y `bi-server/ai-agent/.env`. Ninguna copia de seguridad de Datafor los contiene. `instance-secrets.env` tiene la clave con la que se cifran las claves de API de los modelos de lenguaje guardadas en la base de datos; sin él, un sistema restaurado no puede leerlas. `.env` tiene la configuración del agente de IA, como `DATABASE_URL`, las claves `MCP_*` y `AI_AGENT_DISPATCH_WORKERS`.
4. **Anote lo que tiene cambiado en los archivos que reemplaza el paquete** (sección 3): el heap de Java en el script de inicio; los puertos y demás ajustes de `server.xml`, y cualquier otro archivo de `pentaho-solutions/system` editado a mano.
5. **Si el repositorio está en su propio servidor PostgreSQL y va a actualizar a la 11.00 o a una versión anterior**, copie también los archivos que contienen sus conexiones, enumerados en [Llevar el repositorio a otro PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server), porque el paquete los reemplaza. Las versiones posteriores guardan las conexiones en `repository.conf`, que ningún paquete reemplaza.
6. **Reúna todos los componentes del paquete de actualización** e instálelos juntos: varias funciones necesitan que las partes del navegador y del servidor sean de la misma versión, y un motor antiguo no funciona con un complemento más reciente.

## 2. Aplicar el paquete de actualización

Datafor aplica los paquetes al arrancar: `start-server` ejecuta todos los archivos `.jar` de `bi-server/update` antes de iniciar el servidor y después cambia el nombre de cada uno por otro con marca de tiempo (por ejemplo, `datafor-updater_20260918171548`) para no aplicarlo de nuevo.

**Linux** (instalación en `/opt/bi-server`):

1. Con el usuario `root`, instale las bibliotecas y fuentes del servicio de renderizado. El paquete de actualización instala este servicio a partir de la versión 10.02, y el Chromium que usa las necesita en el sistema. Sin ellas la actualización termina, pero el servicio de renderizado se detiene nada más arrancar y las suscripciones salen solo con el enlace al informe; sin una fuente CJK, los textos en chino y japonés se ven como recuadros. Omita este paso si `curl http://127.0.0.1:38082/health` ya responde `"ok":true`.

   ```bash
   # RHEL / Rocky / AlmaLinux / openEuler
   yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
     glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
     google-noto-sans-cjk-ttc-fonts liberation-fonts
   ```

   ```bash
   # Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
   apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
     libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
     libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
     fonts-noto-cjk fonts-liberation
   ```

2. Copie el paquete en `/opt/bi-server/update` y ponga a `biadmin` como propietario: `chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar`.
3. Cambie al usuario `biadmin` con `su - biadmin` y detenga Datafor; con él se detiene también el agente de IA:

   ```bash
   cd /opt/bi-server && ./stop-server.sh
   ```

4. Inicie Datafor con `./start-server.sh` en `/opt/bi-server`. Primero se aplica el paquete y después se inician la base de datos, el agente de IA y el servidor web.

**Windows:**

1. Copie el paquete en `bi-server\update`.
2. Ejecute `stop-server.bat`.
3. Ejecute `start-server.bat`. Primero se aplica el paquete y después se inician la base de datos, el agente de IA y el servidor web.

Para aplicar el paquete sin iniciar el servidor, ejecute `update.bat` en `bi-server`. Se detiene en el primer paquete que falle y muestra `Update failed, keeping "…\update" for inspection.`

**Docker:** descargar una imagen más reciente no actualiza una instalación existente, porque la instalación está en el volumen. Copie el paquete dentro del contenedor y reinícielo:

```shell
docker cp datafor-updater.jar datafor-ee:/opt/bi-server/update/
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

Para lo relativo al contenedor, consulte [Implementar Datafor con Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).

**Si la actualización se detiene con el mensaje "The repository connections of this installation do not agree"** (las conexiones del repositorio no coinciden entre sí), no se ha cambiado nada y la versión anterior vuelve a arrancar. Siga los pasos de [Llevar el repositorio a otro PostgreSQL, Actualizaciones](/documentation/Setup/Repository-Separation-Deployment-Guide/#_6-upgrades).

## 3. Recuperar sus propios ajustes

El paquete reemplaza los archivos enteros; no incorpora los cambios que usted tenga en ellos. Entre los reemplazados están los scripts `start-server.*`, `set-env.*`, `import-export.*` y `encr.*`; `tomcat/conf/server.xml`; `tomcat/webapps/datafor/WEB-INF/web.xml`; todo lo que hay en `tomcat/webapps/datafor/WEB-INF/classes/` (incluido `log4j2.xml`), y archivos de `pentaho-solutions/system` como `pentaho.xml`, `applicationContext-spring-security*.xml` y las carpetas de los complementos, con sus archivos `settings.xml` y con `datafor/mondrian.properties`. Revise todos los archivos que tenga cambiados a mano.

Los archivos reemplazados se guardan en `bi-server/update/backup<time stamp>/`, con la misma estructura de carpetas que en `bi-server`. En esa carpeta, `change-list.md` enumera los archivos de configuración cuyo contenido cambió. En Linux, `start-server.sh` y `stop-server.sh` se reemplazan sin dejar copia en ella: si los tiene modificados, guarde usted una.

| Ajuste propio | Archivo | Después de actualizar |
| --- | --- | --- |
| Heap de Java (`-Xms`/`-Xmx` en `CATALINA_OPTS`) | `start-server.sh` o `start-server.bat` | Vuelva a poner sus valores. |
| Conexiones del repositorio | Después de la 11.00: `repository.conf`. Hasta la 11.00: `tomcat/conf/server.xml` y [otros archivos](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server) | Con `repository.conf`, nada: el paquete no lo contiene. Si actualiza a la 11.00 o a una versión anterior, ponga sus conexiones en los archivos nuevos antes de que nadie inicie sesión; si no, Datafor vuelve a usar la base de datos integrada. |
| Puertos, `RemoteIpValve` | `tomcat/conf/server.xml` | Copie sus entradas `<Connector>` y `<Valve>` en el archivo nuevo. Si no lo hace, una instalación [detrás de un proxy](/documentation/Setup/Deploying-Datafor-Behind-Nginx/) deja de interpretar los encabezados reenviados. |
| Valores predeterminados de la agrupación de conexiones, propiedades del motor | `pentaho-solutions/system/pentaho.xml`, `pentaho-solutions/system/datafor/mondrian.properties` | Vuelva a poner sus valores. |
| Secreto compartido del agente de IA, agente de IA en otro servidor | `-Ddatafor.agent.secret` en `CATALINA_OPTS`, en `start-server.sh` o `start-server.bat` | Añada de nuevo la opción, o lleve el valor a la variable de entorno `DATAFOR_AGENT_SECRET`, que las actualizaciones no tocan. Si el agente de IA está en el mismo servidor no hay que hacer nada: Datafor lee el valor en `ai-agent/instance-secrets.env`. Desde la versión 10.01 se ignora `<agent-secret>` en el `settings.xml` del modelador ([Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)). |
| Configuración del agente de IA | `ai-agent/.env` | Desde la versión 10.03, el paquete no contiene `.env` y nunca reemplaza el suyo; solo actualiza la plantilla `ai-agent/.env.example`. Antes de la 10.03, el paquete podía modificar `.env` (en ese caso figuraba en `change-list.md`): compárelo con su copia y recupere sus ajustes. |

Detenga Datafor, copie sus valores en los archivos nuevos en lugar de volver a poner los antiguos (un archivo nuevo puede traer entradas nuevas) e inícielo otra vez.

## 4. Pasos de la versión 11.00

Al actualizar a la versión 11.00, haga además lo siguiente. Si viene de una versión anterior, complete también los pasos de la 10.03 (sección 5), la 10.02 (sección 6), la 10.01 (sección 7) y la 10.00 (sección 8). La lista completa de cambios está en las [Notas de actualización de la 11.00](/release/11.00/#upgrade-notes).

- **Instale juntos todos los complementos de la 11.00.** El complemento de Datafor, el del modelador (`datafor-modeler`) y el de informes paginados (`datafor-pagereport`) deben ser los tres de la 11.00. No se admite un complemento de una versión anterior junto a los de la 11.00; instale de una vez todos los componentes del paquete de actualización.
- **Registro del servidor.** El registro principal es ahora `tomcat/logs/datafor.log`, con un archivo por día llamado `datafor.log.yyyy-MM-dd`. El nombre procede de `WEB-INF/classes/log4j2.xml`, que el paquete reemplaza. Cambie el nombre en los sistemas de supervisión, recopilación de registros y limpieza que leen `pentaho.log`. Los archivos `pentaho.log` antiguos se quedan donde están; elimínelos cuando ya no los necesite.
- **Archivos reemplazados.** Se reemplazan `tomcat/conf/server.xml`, `pentaho-solutions/system/applicationContext-spring-security.xml`, `tomcat/webapps/datafor/WEB-INF/web.xml`, `tomcat/webapps/datafor/WEB-INF/classes/log4j2.xml` y los scripts `import-export`, `encr` y `set-env`. Si modificó alguno, copie sus cambios de la carpeta de la copia a los archivos nuevos (sección 3). Un `log4j2.xml` propio que siga escribiendo en `pentaho.log` recuperaría el nombre antiguo.
- **Portal antiguo.** Un servidor actualizado conserva la antigua consola de usuario, que se sigue abriendo en `/datafor/Home`. Al iniciar sesión, los usuarios llegan a la consola de Datafor. Las instalaciones nuevas no incluyen el portal antiguo, y en ellas `/Home` abre la consola.
- **Totales con uniones.** Las medidas situadas al otro lado de una relación de uno a varios o de varios a varios antes se multiplicaban y ahora se cuentan una sola vez; los promedios de columnas de números enteros en SQL Server y Redshift conservan los decimales. Compare los informes cuyas cifras se cotejan con otros sistemas.
- **Mediana.** Ya no se ofrece en SQL Server, Doris, Vertica ni Hive. Elija otra agregación en los informes que la usen con esas bases de datos.
- **Conexiones a la nube.** Ejecute **Probar conexión** en las conexiones existentes a Snowflake, BigQuery, Databricks y Azure SQL; Datafor tiene ahora sus propios controladores para ellas.
- **Linaje.** La página **Datos › Linaje** desaparece. Los administradores encuentran los informes con referencias rotas y los modelos sin uso en **Configuraciones › Operaciones › Comprobación de linaje**, y todos los usuarios abren **Ver linaje del elemento** desde el menú de acciones de un informe, un modelo o una fuente de datos. Consulte [Comprobación de linaje](/documentation/Lineage/Lineage-Check/).
- **Modelo de lenguaje para Vinculación semántica.** El cuestionario de negocio y las medidas calculadas que redacta la IA se ejecutan en la etapa **Vinculación semántica**. La actualización conserva sus asignaciones: en **Agente AI › LLM › Asignaciones**, elija para **Vinculación semántica** un perfil con mayor capacidad de razonamiento, por ejemplo el que usa **Enrutamiento del flujo**, y haga clic en **Guardar**.
- **Agente de IA en Windows.** Los scripts de inicio del agente de IA son distintos; si los tenía editados, copie sus cambios en los nuevos. Puede eliminar las carpetas `_MEI*` que las versiones anteriores dejaron en la carpeta TEMP de Windows.

## 5. Pasos de la versión 10.03

Al actualizar a la versión 10.03, haga además lo siguiente. Si viene de una versión anterior, complete también los pasos de la 10.02 (sección 6), la 10.01 (sección 7) y la 10.00 (sección 8). La lista completa de cambios está en las [Notas de actualización de la 10.03](/release/10.03/#upgrade-notes).

- **JAR de revisión de la plataforma.** El paquete de actualización guarda una copia de `WEB-INF/lib/datafor-pba-patch.jar`, `soap-2.3.jar` y `tomcat/lib/hsqldb-2.3.2.jar`, los elimina e instala los nuevos archivos `pentaho-platform-*`. Si en su lugar copia los archivos a mano, elimine usted `datafor-pba-patch.jar`: si se queda, entra en conflicto con los nuevos.
- **Scripts de inicio.** Se reemplazan `start-server.sh`, `start-server.bat` y `service.bat`, que ahora escriben un registro de la recolección de basura en `tomcat/logs/gc.log` (5 archivos de 20 MB) y un volcado del heap (`tomcat/logs/java_pid*.hprof`) en el primer error de falta de memoria. Si modificó estos scripts, por ejemplo las opciones de memoria o `-Ddatafor.agent.secret`, copie sus cambios en los archivos nuevos en lugar de restaurar los antiguos (sección 3).
- **Un `applicationContext-spring-security.xml` propio.** Elimine las dos reglas anónimas cuyo patrón contiene `(require)(-js)?(-cfg)?.js` y reinicie. Con ellas, cualquier dirección que termine en `/require.js` se salta la comprobación del inicio de sesión. El archivo del paquete ya no las incluye.
- **Integraciones propias.** `/plugin/datafor/api/core/getSysteminfo`, `core/server/*` y `core/auth/*` requieren un usuario con la sesión iniciada, y las consultas se atienden solo en `/plugin/datafor/api/cube/query`. Los scripts que llamaban a esas direcciones de forma anónima, o que usaban otra dirección de consulta, reciben 401 o 404; haga que inicien sesión (por ejemplo, con un [JWT](/documentation/System/JWT/)) y que envíen las consultas a la dirección indicada.
- **Informes paginados.** Instale juntos el complemento de Datafor y el de informes paginados (`datafor-pagereport`) de la 10.03: los enlaces compartidos de los informes paginados necesitan los dos.
- **Perforaciones.** Las condiciones sin asignación se pasan ahora al campo del mismo nombre del informe de destino. Si una de ellas no debe restringir un informe de destino, cambie la configuración de la perforación en el informe en el que los lectores hacen clic: en la 11.00, seleccione el campo en **Pasar filtros** y desmarque sus casillas; en la 10.03, elija **No pasar** para ese campo. Consulte [Perforación: abrir otro informe desde un dato](/documentation/Analysis/Drill-through/).
- **Informes con medidas de periodos anteriores.** Los N primeros, la ordenación y los filtros por condición sobre medidas del *año anterior* y de *variación interanual* daban antes resultados incorrectos. Compare los informes cuyas cifras se cotejan con otros sistemas.
- **Los inquilinos creados antes de la 10.03** recibieron copias de las carpetas personales de template0 en `/home`. Si un usuario de uno de esos inquilinos no puede abrir su carpeta personal, sus elementos recientes o sus favoritos, un administrador del inquilino debe eliminar la carpeta de ese usuario en `/home`, y el usuario, iniciar sesión de nuevo. Consulte [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0).
- **Archivos de modelo guardados fuera de Datafor.** Al subir un modelo en el que una sola tabla lleva varias dimensiones, se rechaza. Corríjalo antes de subirlo de nuevo; consulte [Subir y descargar](/documentation/Model/Managing-Analysis-Models/#upload-and-download).
- **Configuración del agente de IA.** El paquete ya no contiene `ai-agent/.env`, de modo que su archivo queda como está. Todos los ajustes tienen un valor predeterminado incorporado, y los que son nuevos en la 10.03 no necesitan ninguna línea en `.env`. El paquete añade `ai-agent/.env.example`, una plantilla comentada con los ajustes habituales; una instalación nueva crea `.env` a partir de ella en el primer arranque. Las líneas que escribían en `.env` los paquetes anteriores (`ENV`, `AGENT_VNEXT_WORKER_BROKER_URL`, `AGENT_VNEXT_PUBLIC_URL` y las tres de MCP) coinciden con los valores predeterminados y pueden quedarse.
- **Linux.** El servicio de renderizado necesita glibc 2.17 o posterior. El servidor MCP escucha ahora de forma predeterminada en el puerto 38081, también en las instalaciones actualizadas desde el paquete 10.02 para Linux, cuyo `.env` no tenía `MCP_SERVER_MODE=http`.
- **Dirección del sitio.** Ponga en **Configuraciones › Acceso e integración › Dirección del sitio** la dirección que abren los usuarios. La usan ahora los enlaces a informes del agente de IA y de los clientes de IA, y la confirmación del inicio de sesión por MCP; sin ella recurren a `DATAFOR_PUBLIC_URL` o `DATAFOR_URL`, que suele ser `127.0.0.1`. Consulte [Dirección del sitio](/documentation/System/Site-Address/).
- **Conservación de los datos del agente de IA.** Después de actualizar, los registros de ejecución, los de diagnóstico y los borradores de informes se siguen conservando de forma indefinida. Para eliminar los antiguos, el administrador de la plataforma activa **Eliminar registros caducados** en **Configuraciones › Agente de IA › Configuración de la plataforma**; consulte [Retención de los datos del agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention). Los plazos de conservación que tuviera en `ai-agent/.env` siguen vigentes y se muestran como **Desde .env**.
- **Clientes de IA.** Se elimina `generate_sample_questions` y se añaden `compose_report` y `describe_report`. Los usuarios de Claude Desktop deben desactivar y volver a activar una vez la extensión de Datafor; consulte [Después de actualizar](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).

## 6. Pasos de la versión 10.02

Al actualizar a la versión 10.02, haga además lo siguiente. Si viene de una versión anterior, complete también los pasos de la 10.01 (sección 7) y la 10.00 (sección 8). La lista completa de cambios está en las [Notas de actualización de la 10.02](/release/10.02/#upgrade-notes).

- **Instale los complementos nuevos junto con los demás.** Son nuevos el de suscripciones y alertas (`datafor-notify`) y el de plataformas de mensajería (`datafor-im`); el del registro de auditoría (`datafor-audit`) está rehecho. Sin `datafor-notify`, las suscripciones a informes paginados no envían nada.
- **Servicio de renderizado.** Si el agente de IA que actualiza todavía no tiene servicio de renderizado, copie del paquete nuevo el programa `ai-agent-render`, sus scripts de inicio, `render-runtime-*.properties` y la carpeta `browsers` completa. Sin ellos, las suscripciones se envían sin capturas ni PDF. En Linux, instale sus bibliotecas y fuentes antes de aplicar el paquete (paso 1 de Linux, en la sección 2).
- **Un `applicationContext-spring-security.xml` propio.** Si lo mantiene usted, sustituya `wecomFilter` por `imFilter` y añada las tres reglas anónimas que figuran en las [notas de actualización](/release/10.02/#upgrade-notes); de lo contrario, Datafor no arranca.
- **WeCom.** La antigua integración con WeCom se elimina y su configuración no se conserva. Registre de nuevo la aplicación de WeCom en **Configuraciones › Notificaciones › Plataformas de mensajería** y ponga como página de inicio de la aplicación la dirección que aparece ahí. Consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/).
- **Registro de auditoría.** Si la configuración de auditoría no se guardó nunca, la auditoría queda activada después de actualizar, con 180 días de conservación. Revísela en **Configuraciones › Operaciones › Registro de auditoría**. Consulte [Registro de auditoría](/documentation/System/Audit-Log/).
- **Zona horaria.** Si la zona del servidor no es la de su negocio, defina **Zona horaria de la plataforma** en **Configuraciones › General › Configuración del sistema** del inquilino predeterminado. La usan las programaciones de suscripciones y alertas, incluidas las de las suscripciones a informes paginados que ya existen. Los inquilinos de otras zonas pueden definir su propia **Zona horaria del sistema** en esa página.
- **Inquilinos.** En **Configuraciones › Operaciones › Multitenencia**, ejecute **Reparar permisos** en cada inquilino existente y en template0, y defina el **Límite de usuarios de IA** de cada inquilino con **Cambiar cuotas** (empieza en 0, así que ningún usuario nuevo puede recibir el agente de IA). Para incrustar en un inquilino, la configuración de tokens de incrustación tiene que estar en ese inquilino; una configuración del inquilino predeterminado con `?tenantId=` ya no inicia sesión en él. Consulte [Actualizar los inquilinos a la 10.02](/documentation/Multi-tenancy/Multi-tenancy/#upgrading-tenants-to-10-02).
- **Los tokens personales** dejan de funcionar tras 90 días sin uso, contados desde el último uso que ya esté registrado. Los usuarios cuyos clientes de IA dejen de conectarse deben crear un token nuevo o hacer clic otra vez en **Permitir**. Consulte [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **Conjuntos de datos de archivo.** Para ver las cargas, los archivos originales y las vistas previas de las tablas de un conjunto de datos de archivo ahora hace falta el permiso **Editar** sobre él. Concédalo a quienes mantienen los archivos; con Leer se pueden seguir creando modelos e informes a partir del conjunto.
- **Mapas de Mapbox.** Haga clic en **Borrar caché de geocodificación** en la tarjeta de Mapbox, en **Configuraciones › Datos › Mapas**. Consulte [Configuración de los mapas](/documentation/Visualization/GIS-Map-Settings/#geocoding-and-its-cache).
- **Cookies.** Ponga `session-expired-dialog` en `false` en `pentaho-solutions/system/pentaho.xml` para que dejen de enviarse las cookies `session-expiry` y `server-time`.
- **Marca blanca.** Si usa una marca propia, abra **Configuraciones › General › Marca**: los ajustes que siguen con los valores predeterminados de la versión anterior aparecen señalados, y **Revisar y actualizar** los lleva al aspecto actual y al color de marca. Complete **Nombre del producto**, **Dirección de la documentación** y **Correo de soporte** si no deben mencionar Datafor. En una instalación multiinquilino, los inquilinos sin marca propia muestran ahora la del inquilino predeterminado; consulte [Marca blanca › Inquilinos](/documentation/Console/Branding/#tenants).
- **Informes de ejemplo en Inicio.** Inicio conserva los ejemplos que ya mostraba. Para tener los de la 10.02, importe el paquete de ejemplos: consulte [Importar los informes de ejemplo](/documentation/Setup/Importing-the-Sample-Reports/). Para mostrar sus propios informes, cree una carpeta dentro de **Público** con acceso de solo lectura para los lectores y elíjala en **Configuraciones › General › Configuración del sistema › Página de inicio**; las portadas de los paneles necesitan el servicio de renderizado. Consulte [Informes de ejemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

## 7. Pasos de la versión 10.01

Al actualizar a la versión 10.01, haga además lo siguiente. Si viene de una versión anterior a la 10.00, complete también los pasos de la 10.00 (sección 8). La lista completa de cambios está en las [Notas de actualización de la 10.01](/release/10.01/#upgrade-notes).

- **Instale juntos el complemento del modelador y el agente de IA.** La 10.01 saca el secreto compartido del agente de IA del `settings.xml` del modelador, y con un modelador de la 10.00 y un agente de IA de la 10.01 (o al revés) el secreto se pierde.
- **Agente de IA en otro servidor.** Si puso `<agent-secret>` a mano en `settings.xml`, la 10.01 lo ignora: ponga ese valor en la variable de entorno `DATAFOR_AGENT_SECRET` del servidor de Datafor y reinicie Datafor. Si el agente de IA está en el mismo servidor, no hay que hacer nada. Consulte [Actualizar desde la 10.00](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00).
- **Reconstruya los datos de linaje.** Inicie sesión como administrador y ejecute una vez **Reconstruir datos de linaje**, para que los informes guardados antes de actualizar aparezcan en las listas de uso y en las de elementos afectados que se muestran al confirmar una eliminación o un cambio. En la 11.00 está en **Configuraciones › Operaciones › Comprobación de linaje › Más (⋯)**. Consulte [Reconstruir los datos de linaje](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).
- **Los informes paginados** son un complemento aparte (`datafor-pagereport`). Instálelo con los demás componentes si quiere tener **Nuevo › Informe paginado**.
- **Informes con filtros de componente relativos.** Un filtro con **Incluir tiempo de referencia** abarca ahora exactamente N unidades, un día menos que antes. Abra los informes cuyas cifras se cotejan con otros sistemas y compárelas. Consulte [Filtros relativos de componente](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).
- **Los componentes de fecha con fechas predeterminadas fijas** guardados en otra zona horaria se abren ahora con las fechas del autor. Guarde una vez esos informes para almacenar las fechas en el nuevo formato.
- **Los filtros de lista sobre un campo de tiempo cuyo valor predeterminado era Último** usan ahora **Período más reciente**: el último periodo que tiene datos, y no el último miembro de la tabla de fechas. Revise los informes que dependían del comportamiento anterior para mostrar un mes futuro.
- **Los botones de acción vinculados a un campo del modelo** siguen funcionando como **Botón de datos (antiguo)**. No hay que hacer nada; si quiere convertirlos, consulte [Botón de acción](/documentation/Visualization/Action-Button/#data-button-legacy).

## 8. Pasos de la versión 10.00

Al actualizar a la versión 10.00, haga además lo siguiente. La lista completa de cambios está en las [Notas de actualización de la 10.00](/release/10.00/#upgrade-notes).

- **Secreto compartido del agente de IA.** Datafor entrega las claves de API de los modelos de lenguaje al agente de IA solo si los dos usan el mismo secreto. Con la disposición de archivos del paquete, lo crea el iniciador del agente de IA y Datafor lo lee en `ai-agent/instance-secrets.env`. Si el agente de IA se ejecuta en otro servidor, dé a Datafor ese mismo valor. Consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).
- **Etapa Resolución del modelo.** Abra **Agente AI › LLM › Asignaciones**. La etapa nueva se ejecuta con el perfil de **Enrutamiento del flujo** hasta que tenga su propia asignación; haga clic en **Guardar** para registrarla, o elija antes otro perfil. Si **Enrutamiento del flujo** tampoco tiene asignación, asigne las dos. Consulte [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/).
- **Índices de conocimiento.** Los índices se crean ahora en segundo plano al guardar, copiar o importar un modelo. Si programa usted su creación, desactive **Construir automáticamente el índice de conocimiento** en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento**. Deje que el índice de cada modelo se cree o se sincronice una vez (guarde el modelo, ejecute **Agregar al índice** o espere a su programación) para que se reconozcan los miembros de los campos con clave numérica. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- **Vinculaciones de métricas.** Ejecute de nuevo **Comparar todo** en la pestaña **Vinculaciones de métricas** de cada modelo que las tenga. Hasta entonces se conservan los veredictos emitidos con las reglas antiguas, y los usuarios los ven como notas en las respuestas. Consulte [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/).
- **Clientes de IA.** Los usuarios de Claude Desktop deben desinstalar la extensión antigua e instalar la nueva, [datafor.mcpb](/downloads/datafor.mcpb) (también está en `bi-server/ai-agent/claude-extension/`), que solo admite un token personal. Los clientes configurados con encabezados de usuario y contraseña dejan de funcionar salvo que se defina `MCP_PASSWORD_SESSION_AUTH_ENABLED=true`; habilite los tokens personales y deje que los usuarios creen el suyo en **Mi cuenta › Tokens personales**. Consulte [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **Las tablas de agregación** están desactivadas de forma predeterminada. Si sus modelos las usan, active **UsarAgregados** (UseAggregates) y **LeerAgregados** en **Configuraciones › Datos › Motor de consultas** (consulte [Usar tablas de agregación](/documentation/Model/Use-Aggregation-Tables/)).
- **Permisos.** Para eliminar contenido hace falta **Eliminar** o **Control total**, y para publicar un modelo o cambiar su fuente de datos, Leer sobre la fuente de datos. Compruebe que los usuarios que había desactivado siguen desactivados. Consulte [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/).
- **Conversaciones.** En una conversación iniciada antes de actualizar, una pregunta de seguimiento puede no continuar una jerarquía de la pregunta anterior; empiece un **Nuevo chat**.

## 9. Comprobar la actualización

1. Busque errores de la actualización y del arranque en la salida del proceso (`tomcat/logs/catalina.out` en Linux, la consola del servidor en Windows) y en el registro del servidor, `tomcat/logs/datafor.log` (`pentaho.log` antes de la 11.00).
2. Inicie sesión como administrador. Abra algunos informes y modelos y compruebe que muestran datos. Si falta su contenido y solo aparece el de ejemplo, Datafor está conectado a la base de datos integrada: revise las conexiones del repositorio (sección 3).
3. Ejecute `curl -i http://127.0.0.1:28081/ai/health` en el servidor. `HTTP/1.1 200` indica que el agente de IA está listo; con `503`, el cuerpo de la respuesta dice la causa. Para el servicio de renderizado, ejecute `curl http://127.0.0.1:38082/health`, que responde `"ok":true`. Envíese después una prueba de una suscripción a un panel (**Suscribirse › Enviarme una prueba**) y compruebe que lleva una captura.
4. Abra **Agente AI › LLM** y compruebe que **Asignaciones** muestra **16/16 asignados**.
5. Si **Revisión del panel**, **Resumen del modelo** o **Sugerencias de preguntas** no tienen asignación propia, pruebe esa función con un usuario que no sea administrador. Un error del modelo de lenguaje en ese caso apunta al secreto compartido.
6. Si Datafor está detrás de Nginx, haga una pregunta al agente de IA y compruebe que el título de avance pasa por varias etapas ([Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/#_4-enable-and-verify-the-nginx-configuration)).
7. Abra **Configuraciones › Agente de IA › Índices de conocimiento** y compruebe que los índices se crean sin errores.
8. Haga una nueva copia de seguridad.
