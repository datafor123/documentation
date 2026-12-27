---
source: 0a99c0748a
title: Llevar el repositorio a otro PostgreSQL
description: Traslade las bases de datos del repositorio de Datafor del PostgreSQL integrado a su propio servidor PostgreSQL con un archivo y un comando.
---

# Llevar el repositorio a otro PostgreSQL

Datafor guarda su repositorio (informes, modelos, usuarios, permisos, programaciones y datos del agente de IA) en el PostgreSQL integrado, en el puerto `25432`. En esta página se explica cómo trasladarlo a un servidor PostgreSQL administrado por usted. Basta con escribir las nuevas conexiones en un archivo y ejecutar un comando, que crea las bases de datos, copia los datos y conecta Datafor con el nuevo servidor.

> El archivo `repository.conf` y el comando `move-repository` están disponibles en las versiones posteriores a la 11.00. En la 11.00 y anteriores, actualice primero o siga la [sección 7](#_7-11-00-and-earlier-move-by-hand).

## 1. Qué se traslada

| Base de datos | Contenido | Cuenta en la instalación integrada |
| --- | --- | --- |
| `hibernate` | Ajustes de los usuarios en la plataforma | `hibuser` |
| `quartz` | Programaciones | `pentaho_user` |
| `jackrabbit` | Informes, modelos, conexiones a orígenes de datos y carpetas, con sus permisos | `jcr_user` |
| `datafor` | Usuarios, roles, permisos de datos y datos del agente de IA | `postgres` |
| `upload` | Datos que han subido los usuarios | `upload` |

Las cinco se trasladan juntas. La base de datos de ejemplo `foodmart` contiene datos de negocio y se queda donde está.

**Mantenga los datos de negocio en otro servidor.** Desde la versión 10.00, los autores que no son administradores reciben `SQL_FRAGMENT_FORBIDDEN` o `SQL_EXECUTE_FORBIDDEN` al escribir vistas SQL, condiciones o expresiones sobre una conexión cuya cuenta de base de datos tiene acceso a las bases de datos del repositorio. Ponga los datos de negocio en otra instancia de PostgreSQL, o conéctese a ellos con una cuenta para informes que no tenga permisos sobre las bases de datos del repositorio.

## 2. Antes de empezar

- Un servidor PostgreSQL al que llegue el servidor de Datafor, mejor por una red privada. Su versión principal no puede ser anterior a la del integrado; el comando lo comprueba. Está probado con PostgreSQL 15 y 17.
- Una cuenta de administrador de ese servidor que pueda crear cuentas y bases de datos. No hace falta que sea superusuario, así que sirve la cuenta de administrador de una base de datos en la nube. Si no puede disponer de una, pida al administrador de bases de datos que cree las cinco cuentas y las cinco bases de datos, con codificación `UTF8` y cada cuenta como propietaria de la suya.
- Un momento en el que nadie trabaje en Datafor. Está detenido mientras se copian los datos: calcule unos minutos, o más si hay muchos datos subidos.
- Una copia de seguridad ([Copia de seguridad y restauración](/documentation/System/backup/)).

## 3. Trasladar el repositorio

**1. Escriba las nuevas conexiones.** En la carpeta `bi-server`, copie `repository.conf` como `repository-new.conf` y cambie las cinco conexiones. Por ejemplo:

```ini
jackrabbit.url=jdbc:postgresql://db.example.com:5432/jackrabbit
jackrabbit.username=jcr_user
jackrabbit.password=your-own-password
```

- Elija contraseñas seguras. Las cuentas y las bases de datos no tienen por qué existir todavía.
- Para `datafor`, use una cuenta propia, como `datafor_owner`, en lugar de `postgres`.
- Los valores se leen tal como están escritos. No ponga comillas ni caracteres de escape.
- Para cifrar la conexión, añada `?sslmode=require` al final de cada `url`.

**2. Ejecute el comando** con Datafor en marcha y con la cuenta del sistema operativo que lo inicia. En Linux:

```bash
cd /opt/bi-server
sh move-repository.sh
```

En Windows, en el símbolo del sistema y dentro de la carpeta `bi-server`:

```bat
move-repository.bat
```

Si falta alguna cuenta o base de datos, el comando pide la cuenta de administrador, crea lo que falta y no guarda la contraseña. Nunca modifica las cuentas ni las bases de datos que ya existen.

Después comprueba el nuevo servidor. Si encuentra algún problema, indica cuál es y Datafor sigue funcionando. Si todo está listo, detiene Datafor, copia las cinco bases de datos, compara el número de filas de cada tabla, escribe las nuevas conexiones en `repository.conf` y vuelve a iniciar Datafor.

**Si falla la copia**, el comando vacía las nuevas bases de datos e inicia Datafor con la base de datos integrada, como antes. Corrija la causa y ejecútelo de nuevo.

El registro queda en `bi-server/backup/move-repository-<time stamp>.log`.

## 4. Comprobar el resultado

1. Inicie sesión como administrador. Abra informes y modelos de la carpeta **Público** y compruebe que muestran datos.
2. Compruebe el agente de IA: `curl -i http://127.0.0.1:28081/ai/health` tiene que devolver `200`.
3. Programe las copias de seguridad de las cinco bases de datos con las herramientas de su servidor de base de datos. A partir de ahora, Datafor solo copia los archivos de la aplicación y los archivos de datos subidos ([Copia de seguridad y restauración](/documentation/System/backup/)).

**Para volver atrás**, detenga Datafor, copie `repository.conf.bak` sobre `repository.conf` e inícielo. La base de datos integrada conserva todo lo que había hasta el traslado; lo que haya cambiado después se queda en el nuevo servidor.

`start-server` sigue iniciando la base de datos integrada, aunque ya no se usa.

## 5. Cambiar una dirección o una contraseña más adelante

Modifique `repository.conf` y reinicie Datafor. Lo leen tanto Datafor como el agente de IA instalado en el mismo servidor.

- Un agente de IA instalado en otro servidor no ve este archivo. Defina `DATABASE_URL` en su `ai-agent/.env`, por ejemplo `postgresql+asyncpg://datafor_owner:<password>@db.example.com:5432/datafor`, con los caracteres especiales de la contraseña codificados para URL (`@` como `%40`).
- Si Datafor no arranca después de un cambio, busque `repository database` en `tomcat/logs/catalina.out` (Linux) o en la consola del servidor (Windows). El mensaje indica la base de datos, la dirección, la cuenta y el motivo. Datafor nunca recurre por su cuenta a la base de datos integrada.
- `repository.conf` contiene contraseñas: limite quién puede leerlo. También puede escribir una contraseña [ofuscada](/documentation/Setup/Command-Line-Tools/#obfuscate-a-password-with-encr).

## 6. Actualizaciones

Los paquetes de actualización nunca reemplazan `repository.conf`, así que Datafor sigue conectado al repositorio trasladado.

La primera actualización desde la 11.00 o una versión anterior crea el archivo con las conexiones que la instalación usa en ese momento, también si trasladó el repositorio a mano (sección 7). Después, si el agente de IA está en el mismo servidor y `ai-agent/.env` contiene la línea `DATABASE_URL`, elimínela. Así, las conexiones quedan solo en `repository.conf`.

**Si la actualización se detiene con el mensaje "The repository connections of this installation do not agree"**, no se ha cambiado nada. Una actualización anterior devolvió algunos archivos a la base de datos integrada mientras otros siguen apuntando a su servidor, de modo que el contenido puede estar repartido entre las dos. El mensaje enumera cada archivo con su dirección.

1. Averigüe qué bases de datos tienen los datos actuales: mire los informes, los usuarios y las conversaciones con el agente de IA más recientes. Si en los dos servidores hay contenido que necesita, póngase en contacto con el soporte de Datafor antes de seguir.
2. Escriba `repository.conf` en la carpeta `bi-server` con las conexiones que se deben usar, cinco, como en la sección 3.
3. El script de inicio cambia el nombre del paquete después de cada intento, así que cópielo de nuevo en `bi-server/update` e inicie Datafor.

## 7. 11.00 y versiones anteriores: traslado manual

En estas versiones no existe `repository.conf`: las conexiones están repartidas en varios archivos. En una instalación nueva, inicie primero Datafor una vez con la base de datos integrada para que se inicialicen las bases de datos. Haga una copia de seguridad, guarde una copia de cada archivo que vaya a modificar y detenga Datafor y el agente de IA. Para estos pasos se necesita una cuenta de superusuario en el nuevo servidor.

### 7.1 Volcar las bases de datos integradas

Inicie solo la base de datos integrada y vuelque las cinco bases de datos con las herramientas que trae. En Linux, con el usuario `biadmin`:

```bash
cd /opt/bi-server
pgsql/bin/pg_ctl -D pgsql/data start
for db in hibernate quartz jackrabbit datafor upload; do
  pgsql/bin/pg_dump -h 127.0.0.1 -p 25432 -U postgres -Fc -f $db.dump $db
done
pgsql/bin/pg_ctl -D pgsql/data stop
```

En Windows, en el símbolo del sistema y dentro de la carpeta `bi-server`:

```bat
postgresql\bin\pg_ctl.exe -D postgresql\data start
for %d in (hibernate quartz jackrabbit datafor upload) do postgresql\bin\pg_dump.exe -h 127.0.0.1 -p 25432 -U postgres -Fc -f %d.dump %d
postgresql\bin\pg_ctl.exe -D postgresql\data stop
```

### 7.2 Crear las cuentas y las bases de datos en su servidor

Conéctese con `psql` como superusuario, por ejemplo `psql -h <database_host> -p <port> -U postgres -d postgres`, y ejecute lo siguiente con contraseñas seguras que elija usted:

```sql
CREATE USER hibuser PASSWORD '<password-1>';
CREATE USER pentaho_user PASSWORD '<password-2>';
CREATE USER jcr_user PASSWORD '<password-3>';
CREATE USER upload PASSWORD '<password-4>';
CREATE USER datafor_owner PASSWORD '<password-5>';

CREATE DATABASE hibernate OWNER hibuser ENCODING 'UTF8';
CREATE DATABASE quartz OWNER pentaho_user ENCODING 'UTF8';
CREATE DATABASE jackrabbit OWNER jcr_user ENCODING 'UTF8';
CREATE DATABASE upload OWNER upload ENCODING 'UTF8';
CREATE DATABASE datafor OWNER datafor_owner ENCODING 'UTF8';
```

La instalación integrada usa el superusuario `postgres` para la base de datos `datafor`. En el ejemplo, esa base de datos tiene su propio propietario, `datafor_owner`. La cuenta debe ser la propietaria, porque Datafor y el agente de IA crean y modifican en ella sus propias tablas.

No ejecute los scripts de `bi-server/data/postgresql/` en un servidor que ya contenga datos de Datafor: todos empiezan por `drop database if exists`.

### 7.3 Restaurar los volcados

Los volcados están en la carpeta `bi-server`. Desde esa carpeta, restaure cada uno en su base de datos, con la cuenta de la sección 7.2 como propietaria:

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

### 7.4 Conectar Datafor y el agente de IA al nuevo servidor

En cada uno de los archivos siguientes, sustituya `localhost:25432` o `127.0.0.1:25432` por `<database_host>:<port>` y ponga la cuenta y la contraseña de la sección 7.2. Todas las rutas parten de `bi-server`.

![Una vez copiadas las cinco bases de datos con pg_dump y pg_restore, server.xml conecta jdbc/Hibernate, jdbc/Quartz, jdbc/jackrabbit, jdbc/datafor_modeler_auth y jdbc/datafor_repository con hibernate, quartz, jackrabbit, datafor y upload; postgresql.hibernate.cfg.xml apunta a hibernate, los archivos repository.xml y workspace.xml de Jackrabbit a jackrabbit, y applicationContext-spring-security-jdbc.properties y DATABASE_URL en ai-agent/.env a datafor](./images/repository-separation-config-map.svg)

| Archivo | Qué hay que cambiar |
| --- | --- |
| `tomcat/conf/server.xml` | En `<Context path="/datafor" …>`, los valores `url`, `username` y `password` de las cinco entradas `<Resource>`: `jdbc/Hibernate`, `jdbc/Quartz`, `jdbc/jackrabbit`, `jdbc/datafor_modeler_auth` (base de datos `datafor`) y `jdbc/datafor_repository` (base de datos `upload`). Conserve el sufijo `?stringtype=unspecified` de las dos últimas URL. |
| `pentaho-solutions/system/applicationContext-spring-security-jdbc.properties` | `datasource.url`, `datasource.username`, `datasource.password` (base de datos `datafor`). |
| `pentaho-solutions/system/hibernate/postgresql.hibernate.cfg.xml` | `connection.url`, `connection.username`, `connection.password` (base de datos `hibernate`). |
| `pentaho-solutions/system/jackrabbit/repository.xml` | Las seis URL `jdbc:postgresql://localhost:25432/jackrabbit` y la contraseña de `jcr_user` que acompaña a cada una. |
| `pentaho-solutions/system/jackrabbit/repository/workspaces/default/workspace.xml` y `…/workspaces/security/workspace.xml` | La misma URL de Jackrabbit y su contraseña, dos veces en cada archivo. Estos archivos se crean a partir de `repository.xml` en el primer arranque, así que existen en cualquier instalación que se haya iniciado alguna vez. |
| `ai-agent/.env` | `DATABASE_URL=postgresql+asyncpg://datafor_owner:<password-5>@<database_host>:<port>/datafor`. Sin esta línea, el agente de IA sigue usando la base de datos integrada (`postgresql+asyncpg://postgres:postgres@127.0.0.1:25432/datafor`). Codifique para URL los caracteres especiales de la contraseña, por ejemplo `@` como `%40`. |

`start-server` sigue iniciando la base de datos integrada. Ya no se usa, pero consérvela hasta comprobar que la nueva configuración funciona.

> **Importante**: una actualización a la 11.00 o a una versión anterior reemplaza `tomcat/conf/server.xml`, `pentaho-solutions/system/jackrabbit/repository.xml` y los demás archivos de la tabla, de modo que Datafor vuelve a conectarse, en parte o por completo, a la base de datos integrada. `repository.xml` se reemplaza sin dejar copia en la carpeta de la copia: guarde usted una. Después de una actualización así, detenga Datafor antes de que nadie inicie sesión, ponga sus ajustes en los archivos nuevos e inícielo de nuevo.

### 7.5 Vaciar las cachés e iniciar

En la carpeta `bi-server`:

- **Windows:** haga doble clic en `clear.bat`. Elimina también `pentaho-solutions\system\jackrabbit\repository`, por lo que los archivos de los espacios de trabajo se crean de nuevo a partir de `repository.xml` y el primer arranque tarda más, mientras se reconstruye el índice de búsqueda.
- **Linux:**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

Inicie Datafor y compruebe el resultado como en la sección 4.

## Apéndice: parámetros de PostgreSQL

| Parámetro | Valor recomendado | Observaciones |
| --- | --- | --- |
| `max_connections` | 200 o más | Datafor abre al arrancar 10 conexiones con cada una de las cinco bases de datos y puede llegar a 200 con cada una; el agente de IA y otras aplicaciones también necesitan conexiones. |
| `shared_buffers` | 25&nbsp;% de la RAM del servidor | Caché de la base de datos. |
| `work_mem` | 4MB–64MB | Memoria por cada operación de ordenación o hash. |
| `wal_level` | `replica` | Necesario para la replicación y la recuperación a un momento dado. |
