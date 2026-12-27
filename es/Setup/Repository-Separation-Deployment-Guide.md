---
source: 730f087d47
title: Llevar el repositorio a otro PostgreSQL
description: Traslade las bases de datos del repositorio de Datafor del PostgreSQL integrado a su propio servidor PostgreSQL y conecte a él Datafor y el agente de IA.
---

# Llevar el repositorio a otro PostgreSQL

Datafor guarda su repositorio (informes, modelos, usuarios, permisos, programaciones y datos del agente de IA) en el servidor PostgreSQL integrado, en el puerto `25432`. Esta guía explica cómo trasladar las bases de datos del repositorio a un servidor PostgreSQL que administre usted y conectar a él Datafor y el agente de IA. El procedimiento es el mismo para una instalación existente y para una nueva: en una nueva, inicie Datafor una vez con la base de datos integrada para que inicialice las bases de datos, y siga después estos pasos.

> **Importante**: haga antes una **copia de seguridad completa** (consulte [Copia de seguridad y restauración](/documentation/System/backup/)) y guarde una copia de cada archivo que edite en la sección 4.

## 1. Qué se traslada

| Base de datos | Cuenta en la instalación integrada | Quién la usa |
| --- | --- | --- |
| `hibernate` | `hibuser` | `jdbc/Hibernate` en `server.xml`; `postgresql.hibernate.cfg.xml` |
| `quartz` | `pentaho_user` | `jdbc/Quartz` (programaciones) |
| `jackrabbit` | `jcr_user` | `jdbc/jackrabbit`; archivos del repositorio de Jackrabbit (informes, modelos y demás contenido) |
| `datafor` | `postgres` | `jdbc/datafor_modeler_auth`; `applicationContext-spring-security-jdbc.properties` (usuarios y roles); el agente de IA (`DATABASE_URL`) |
| `upload` | `upload` | `jdbc/datafor_repository` |

La base de datos de ejemplo `foodmart` contiene datos de negocio y no forma parte del repositorio. Trasládela solo si sus informes la usan.

**Mantenga los datos de negocio en otro servidor.** Desde la versión 10.00, los autores que no son administradores reciben `SQL_FRAGMENT_FORBIDDEN` o `SQL_EXECUTE_FORBIDDEN` al escribir vistas SQL, condiciones o expresiones sobre una conexión cuya cuenta de base de datos tiene acceso a las bases de datos del repositorio. Ponga los datos de negocio en otra instancia de PostgreSQL, o conéctese a ellos con una cuenta para informes que no tenga permisos sobre las bases de datos del repositorio.

## 2. Requisitos

- Un servidor PostgreSQL al que tenga acceso el servidor de Datafor, preferiblemente por una red privada. Su versión debe ser igual o posterior a la integrada, que se consulta con `bi-server/pgsql/bin/postgres --version` (Linux) o `bi-server\postgresql\bin\postgres.exe --version` (Windows).
- Una cuenta de superusuario en ese servidor para los pasos siguientes.
- Datafor y el agente de IA detenidos (consulte la guía de instalación de su plataforma).

## 3. Copiar las bases de datos

### 3.1 Volcar las bases de datos integradas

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

### 3.2 Crear las cuentas y las bases de datos en su servidor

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

### 3.3 Restaurar los volcados

Los volcados están en la carpeta `bi-server`. Desde esa carpeta, restaure cada uno en su base de datos, con la cuenta de la sección 3.2 como propietaria:

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

## 4. Conectar Datafor y el agente de IA al nuevo servidor

En cada uno de los archivos siguientes, sustituya `localhost:25432` o `127.0.0.1:25432` por `<database_host>:<port>` y ponga la cuenta y la contraseña de la sección 3.2. Todas las rutas parten de `bi-server`.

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

> **Importante**: un paquete de actualización reemplaza por completo `tomcat/conf/server.xml` (el archivo anterior se guarda en `bi-server/update/backup<time stamp>/`), de modo que, tras una actualización, Datafor vuelve a conectarse a la base de datos integrada. Antes de cada actualización, anote los valores de `<Resource>` que cambió según la tabla anterior; después de actualizar, detenga Datafor, cópielos de la carpeta de la copia al nuevo `server.xml` e inícielo de nuevo. Consulte [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/).

## 5. Vaciar las cachés

En la carpeta `bi-server`:

- **Windows:** haga doble clic en `clear.bat`. Elimina también `pentaho-solutions\system\jackrabbit\repository`, por lo que los archivos de los espacios de trabajo se crean de nuevo a partir de `repository.xml` y el primer arranque tarda más, mientras se reconstruye el índice de búsqueda.
- **Linux:**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

## 6. Iniciar y comprobar

1. Inicie Datafor y el agente de IA y busque errores de conexión en `tomcat/logs/catalina.out` (Linux) o en la consola del servidor (Windows).
2. Inicie sesión como `admin`. Abra informes y modelos de la carpeta **Público** y compruebe que muestran datos.
3. Abra **Conexión de datos** y modifique las conexiones que apuntaban al servidor integrado, como la de ejemplo `foodmart`, si trasladó también esa base de datos.
4. Compruebe el agente de IA: `curl -i http://127.0.0.1:28081/ai/health` tiene que devolver `200`. Un `503` con `database.reachable: false` indica que `DATABASE_URL` es incorrecta.
5. Haga una nueva copia de seguridad.

## Apéndice: parámetros de PostgreSQL

| Parámetro | Valor recomendado | Observaciones |
| --- | --- | --- |
| `max_connections` | 200 o más | Cada `<Resource>` de `server.xml` abre 10 conexiones al arrancar (`initialSize`) y puede llegar hasta `maxActive`; el agente de IA y otras aplicaciones también necesitan conexiones. |
| `shared_buffers` | 25&nbsp;% de la RAM del servidor | Caché de la base de datos. |
| `work_mem` | 4MB–64MB | Memoria por cada operación de ordenación o hash. |
| `wal_level` | `replica` | Necesario para la replicación y la recuperación a un momento dado. |
