---
source: 0daef6e87b
title: Crear una conexión
description: Crea una conexión de datos JDBC; quien la crea recibe Control total sobre ella.
---
Crea una conexión de datos. La ACL de la conexión nueva da **Control total** a quien hace la llamada y ningún acceso a los demás; para compartirla, use [Cambiar la ACL de conexiones](/api/Connections/Change%20acl%20for%20connections/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/connection/add` |
| Permiso | Tipo de usuario Creador o Administrador. Solo los administradores pueden crear conexiones al servidor que contiene el repositorio de Datafor, a los motores que se ejecutan dentro de Datafor (DuckDB, SQLite, MS Access, CSV), a fuentes de datos JNDI o a destinos que Datafor no puede identificar. |
| Tipo de contenido | `application/json` |

Pruebe antes los datos de la conexión con [Probar una conexión](/api/Connections/Test%20a%20connection/).

## Parámetros

El cuerpo es un objeto de conexión. Estos son los campos que necesita la mayoría de las integraciones:

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | cuerpo | string | Sí | Nombre de la conexión, único en el servidor. Se quitan los espacios iniciales y finales. |
| `databaseType` | cuerpo | object | Sí | Tipo de base de datos, como mínimo con `name` y `shortName`, por ejemplo `{"name": "PostgreSQL", "shortName": "POSTGRESQL"}`. Consulte [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/). |
| `accessType` | cuerpo | string | Sí | `NATIVE` para JDBC. Con `JNDI` (solo administradores), `databaseName` es el nombre JNDI. |
| `hostname` | cuerpo | string | Sí | Host de la base de datos. |
| `databasePort` | cuerpo | string | Sí | Puerto. |
| `databaseName` | cuerpo | string | Sí | Nombre de la base de datos (o del servicio, según la base de datos). |
| `username`, `password` | cuerpo | string | No | Cuenta de la base de datos. Use una sin derechos sobre la base de datos del repositorio de Datafor. |
| `attributes` | cuerpo | object | No | Pares de clave y valor de tipo string: `PORT_NUMBER` (igual que `databasePort`), `driverId` (un controlador subido en [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/)), `CUSTOM_DRIVER_CLASS` y `CUSTOM_URL` (para el tipo de base de datos genérico). |
| `extraOptions` | cuerpo | object | No | Opciones de la URL de JDBC, con claves de la forma `<SHORTNAME>.<option>`, por ejemplo `"POSTGRESQL.sslmode": "require"`. |
| `connectSql` | cuerpo | string | No | SQL que se ejecuta al abrir cada conexión. |
| `usingConnectionPool` | cuerpo | boolean | No | Usa un grupo de conexiones. |
| `connectionPoolingProperties` | cuerpo | object | No | Ajustes del grupo de conexiones, como `maxActive`, `maxIdle`, `minIdle` y `validationQuery`. Valores predeterminados: [Obtener los parámetros de agrupación](/api/Connections/Get%20pooling%20parameters/). |
| `id` | cuerpo | string | No | Déjelo en `null`; lo asigna el servidor. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/add" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "db-password",
    "attributes": { "PORT_NUMBER": "5432" },
    "extraOptions": {},
    "usingConnectionPool": true,
    "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## Errores

HTTP 200 con `success: false` y `code` `"500"`; el motivo está en `msg`.

| Inicio de `msg` | Causa |
| --- | --- |
| `CONNECTION_CREATE_FORBIDDEN` | El tipo de usuario de quien hace la llamada no puede crear contenido. |
| `LOCAL_CONNECTION_ADMIN_ONLY` | Quien hace la llamada no es administrador y el destino es el servidor del repositorio, un motor integrado, JNDI o un destino no identificado. |
| `INTERNAL_CONNECTION_FORBIDDEN` | El nombre o el nombre JNDI es el de una fuente de datos interna de Datafor. |
| Un texto que contiene el nombre de la conexión | Ya existe una conexión con ese nombre, o la base de datos rechazó los datos de la conexión. |

Ver también: [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/), [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
