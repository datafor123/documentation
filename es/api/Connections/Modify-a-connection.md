---
source: 2c13ca3ab1
title: Modificar una conexión
description: Modifica una conexión de datos existente o cambia su nombre.
---
Modifica una conexión de datos existente. El cuerpo reemplaza la configuración guardada. Para cambiar el nombre de la conexión, envíe su `id`; sin `id`, la conexión se busca por `name`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/connection/update` |
| Permiso | **Editar** sobre la conexión y tipo de usuario Creador o Administrador. Para el destino nuevo valen las mismas reglas que en [Crear una conexión](/api/Connections/Add%20a%20connection/). |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo tiene los mismos campos que en [Crear una conexión](/api/Connections/Add%20a%20connection/), más estos:

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | cuerpo | string | No | ID de la conexión, que devuelve [Obtener una conexión](/api/Connections/Get%20a%20connection/). Hace falta para cambiar el nombre. |
| `password` | cuerpo | string | No | Déjelo vacío para conservar la contraseña guardada. [Obtener una conexión](/api/Connections/Get%20a%20connection/) no la devuelve nunca. |

Lo más sencillo es obtener la conexión, cambiar los campos necesarios y enviar el resultado como cuerpo.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "11111111-2222-3333-4444-555555555555",
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db2.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## Errores

HTTP 200 con `success: false` y `code` `"500"`; el motivo está en `msg`.

| Inicio de `msg` | Causa |
| --- | --- |
| `CONNECTION_WRITE_FORBIDDEN` | Quien hace la llamada no tiene **Editar** sobre la conexión, o su tipo de usuario no puede crear contenido. |
| `LOCAL_CONNECTION_ADMIN_ONLY` | Quien hace la llamada no es administrador y dirigió la conexión a un destino reservado a los administradores, o intentó modificar una conexión de conjunto de datos de archivo. |
| `INTERNAL_CONNECTION_FORBIDDEN` | El nombre o el nombre JNDI es el de una fuente de datos interna de Datafor. |
| Otro texto | La conexión no existe, o no se pudo modificar. |

Ver también: [Configurar una fuente de datos MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/)
