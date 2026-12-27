---
source: 754d5968be
title: Probar una conexión
description: Comprueba que Datafor puede abrir una conexión de base de datos con los datos indicados.
---
Intenta abrir una conexión con los datos enviados y devuelve el resultado. No se guarda nada.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/connection/test` |
| Permiso | Para una conexión nueva, el mismo que en [Crear una conexión](/api/Connections/Add%20a%20connection/). Para una guardada (el mismo `name`), **Editar** sobre ella y tipo de usuario Creador o Administrador. |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo tiene los mismos campos que en [Crear una conexión](/api/Connections/Add%20a%20connection/). Para probar una conexión guardada con su contraseña guardada, deje `password` vacío.

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/test" \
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
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "name": "Sales DW", "success": true }
```

`success` es `false` si no se pudo llegar a la base de datos o esta rechazó el inicio de sesión.

## Errores

Los errores de permisos devuelven códigos de estado HTTP reales, con el cuerpo `{"success": false, "msg": "..."}`.

| Estado HTTP | Inicio de `msg` | Causa |
| --- | --- | --- |
| `400` | (mensaje) | El cuerpo está vacío. |
| `403` | `CONNECTION_WRITE_FORBIDDEN` | Quien hace la llamada no tiene **Editar** sobre la conexión guardada. |
| `403` | `CONNECTION_CREATE_FORBIDDEN` | El tipo de usuario de quien hace la llamada no puede crear contenido. |
| `403` | `LOCAL_CONNECTION_ADMIN_ONLY` | Quien hace la llamada no es administrador y el destino es el servidor del repositorio, un motor integrado, JNDI o un destino no identificado. |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN` | El nombre o el nombre JNDI es el de una fuente de datos interna de Datafor. |
| `500` | `database connection operation failed` | No se pudo cargar el controlador, o hubo otro error del servidor. |

Ver también: [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/)
