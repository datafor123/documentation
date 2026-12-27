---
source: 64822fe288
title: Ajuste de rendimiento y capacidad
description: Averigüe en qué emplea el tiempo un informe lento y qué ajustes de Datafor, Tomcat y la JVM, incluido el tamaño del heap del servidor, lo cambian.
---

# Ajuste de rendimiento y capacidad

En la mayoría de los informes lentos, el tiempo se va en la base de datos. Averigüe en qué se emplea antes de cambiar la configuración del servidor.

## Encontrar la consulta lenta

En modo de edición, sitúe el puntero sobre el componente, abra **⋮** y seleccione **Coste de ejecución**. Muestra las sentencias SQL que el motor ha enviado para ese componente. Ejecútelas en la herramienta de su base de datos: si también allí son lentas, lo que hay que optimizar es la base de datos (índices, particiones, estadísticas) o el modelo, no Datafor. Consulte [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/).

## Ajustes de Datafor

| Qué se ajusta | Dónde | Efecto |
| --- | --- | --- |
| Límites del motor | **Configuraciones › Datos › Motor de consultas**: **Límite de consulta**, **Límite de resultados**, **TiempoDeEsperaDeConsulta** (en segundos) | Limita la carga que un servidor pone en las bases de datos y detiene las consultas descontroladas. Consulte [Motor de consultas](/documentation/System/Query-Engine/). |
| Hilos de SQL | `mondrian.rolap.maxSqlThreads` (100 de forma predeterminada) y `mondrian.rolap.maxSqlThreadsPerQuery` en `bi-server/pentaho-solutions/system/datafor/mondrian.properties` | Cuántas sentencias SQL se ejecutan a la vez, en total y por consulta. Consulte [Motor de consultas](/documentation/System/Query-Engine/). |
| Filas por componente | **Página › Configuraciones › Rendimiento › Máximo de registros de consulta**; el valor predeterminado (20.000) es el **Límite predeterminado de filas de consulta de los gráficos** de **Configuraciones › General › Configuración del sistema** | Con menos filas, la carga y el dibujo son más rápidos. Consulte [Configuración de la página](/documentation/Visualization/Size-Display/) y [Configuración del sistema](/documentation/System/System-Configuration/). |
| Caché del modelo | **Caducidad de la caché** en el modelo; el valor de los modelos nuevos es **Caducidad de caché predeterminada de los modelos**, en **Configuración del sistema** (0 = no caduca nunca) | Las consultas repetidas se responden desde la caché y no desde la base de datos. Elija una caducidad acorde con la frecuencia de carga de los datos. Consulte [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/). |
| Grupo de conexiones | **Agrupación** en la fuente de datos; los valores predeterminados del servidor están en `dbcp-defaults`, en `pentaho-solutions/system/pentaho.xml` (`maxActive` 20) | Una fuente de datos con mucha actividad puede necesitar un grupo mayor. Un grupo mayor no hace más rápida una consulta lenta. Consulte [Configurar una fuente de datos MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/). |
| Tablas de agregación | Modelo | Las consultas sobre tablas de hechos grandes se responden desde tablas agregadas de antemano. Consulte [Usar tablas de agregación](/documentation/Model/Use-Aggregation-Tables/). |
| Procesos del agente de IA | `AI_AGENT_DISPATCH_WORKERS` en `bi-server/ai-agent/.env` (de 1 a 8; 2 de forma predeterminada) | Las preguntas al agente de IA dejan de esperar unas a otras. Consulte [Atender muchas preguntas a la vez](/documentation/AI-Agent/Managing-High-Concurrency/). |

## Memoria (tamaño del heap)

El servidor de Datafor se ejecuta en una máquina virtual de Java (Java viene incluido). Su heap se define con dos opciones:

- `-Xms`: tamaño del heap al iniciar. Valor predeterminado: `2048m`.
- `-Xmx`: tamaño máximo del heap. Valor predeterminado: `6144m` (6 GB).

Aumente `-Xmx` si el servidor registra `java.lang.OutOfMemoryError: Java heap space` o si muchos usuarios abren a la vez informes grandes. Calcule el valor para que quepan juntos en la memoria física el heap, la base de datos PostgreSQL integrada, el agente de IA y el sistema operativo: un heap mayor que la RAM libre obliga al servidor a usar la memoria de intercambio y lo ralentiza. Por ejemplo, en un servidor de 16 GB que ejecuta también la base de datos integrada y el agente de IA, `-Xmx10240m` deja unos 6 GB para lo demás.

### Linux y Windows (script de inicio)

1. Detenga Datafor.
2. Abra el script de inicio, en la carpeta `bi-server`:
   - Linux: `start-server.sh`
   - Windows: `start-server.bat`
3. Busque la línea que define `CATALINA_OPTS` y cambie los dos valores:

   ```bash
   # start-server.sh
   CATALINA_OPTS="-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ..."
   ```

   ```bat
   rem start-server.bat
   set CATALINA_OPTS=-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ...
   ```

   Cambie solo los números y deje como están las demás opciones de la línea.
4. Inicie Datafor. El script de Linux escribe las opciones que ha usado (`Using CATALINA_OPTS: …`).

Un paquete de actualización sustituye `start-server.*`, `set-env.*` y `tomcat/conf/server.xml`; los archivos sustituidos se guardan en `bi-server/update/backup<time stamp>/`. Anote los valores de `-Xms`/`-Xmx` antes de cada actualización y vuelva a ponerlos después en la línea `CATALINA_OPTS`.

### Servicio de Windows

Si Datafor se ejecuta como el servicio de Windows `DataforSolutionServer`, el script de inicio no se usa. El heap del servicio sale de los valores que `tomcat\bin\service.bat` pasa al instalarlo (`JvmMs` 2048 y `JvmMx` 6144, en MB). Para cambiarlos en un servicio ya instalado, ejecute como administrador:

```bat
bi-server\tomcat\bin\tomcat9w.exe //ES//DataforSolutionServer
```

En la pestaña **Java**, defina **Initial memory pool** y **Maximum memory pool** (en MB), haga clic en **OK** y reinicie el servicio. También puede cambiar `JvmMs` y `JvmMx` en `service.bat`, y después quitar el servicio y volver a instalarlo.

### Docker

El contenedor ejecuta el mismo `/opt/bi-server/start-server.sh`, que define él mismo `CATALINA_OPTS`; por eso no tiene efecto pasar `CATALINA_OPTS` o `JAVA_OPTS` con `docker run -e`. Modifique el script en el contenedor y reinícielo:

```shell
docker cp datafor-ee:/opt/bi-server/start-server.sh .
# edit -Xmx in start-server.sh
docker cp start-server.sh datafor-ee:/opt/bi-server/start-server.sh
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/start-server.sh
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

Use un editor que conserve los finales de línea de Linux. El cambio se mantiene en un contenedor nuevo solo si `/opt/bi-server` está en un volumen (consulte [Implementar Datafor con Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/)). Si limita la memoria del contenedor con `--memory`, deje el límite muy por encima de `-Xmx`, porque PostgreSQL se ejecuta en el mismo contenedor.

## Tomcat

El conector web está en `bi-server/tomcat/conf/server.xml`. Escucha en el puerto 28080 y ya comprime las respuestas (`compression="on"`, `compressionMinSize="2048"` para HTML, JavaScript, CSS, JSON y texto), así que no hay nada que activar.

No define `maxThreads`, de modo que Tomcat atiende como máximo 200 solicitudes a la vez. Aumente el valor solo si trabajan muchos usuarios al mismo tiempo y las solicitudes esperan aunque queden CPU y memoria libres. Añada el atributo al elemento `<Connector … port="28080" …>` que ya existe, conserve los demás atributos y reinicie Datafor:

```xml
<Connector URIEncoding="UTF-8" ... port="28080" protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="28443"
           maxThreads="400"
           ... />
```

Para HTTPS, la caché de archivos estáticos y las solicitudes de larga duración, ponga Nginx delante de Datafor. Consulte [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/).

## Registro de recolección de basura

Desde la versión 10.03, los scripts de inicio y el servicio de Windows escriben un registro de la recolección de basura en `bi-server/tomcat/logs/gc.log`, en un máximo de 5 archivos de 20 MB que se sobrescriben por turno. Para saber si las pausas se deben a la recolección de basura, compare las horas de las recolecciones largas de este registro con las de las pausas.

Los scripts definen ellos mismos las opciones del registro; no añada las suyas. Con el primer error de falta de memoria escriben además en la misma carpeta un volcado del heap, `java_pid*.hprof`; reserve en ese disco espacio para un archivo de tamaño parecido al del heap. No hacen falta opciones de JIT: Java 8 ya activa la compilación por niveles y los punteros de objetos comprimidos.
