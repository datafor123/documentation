---
source: 16a371b1fc
title: Obtener el linaje
description: Devuelve el gráfico de linaje que enlaza conexiones, modelos y páginas de informe.
---

Devuelve el gráfico de linaje de conexiones, modelos y páginas (archivos de informe): qué modelo lee de qué conexión, qué página usa qué modelo y qué páginas enlazan entre sí. De aquí salen los datos de [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/) y de la [Comprobación de linaje](/documentation/Lineage/Lineage-Check/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/lineage/link` |
| Permiso | Cualquier usuario con la sesión iniciada. El gráfico contiene solo los modelos y archivos que puede leer quien hace la llamada. |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathIds` | cuerpo | array de string | No | Rutas de las páginas en el repositorio, por ejemplo `/public/Sales/Sales overview.datafor`. |
| `schemas` | cuerpo | array de string | No | Nombres de modelos. |
| `connections` | cuerpo | array de string | No | Nombres de conexiones. |

El punto de partida es la primera lista que no esté vacía, en el orden `pathIds` > `schemas` > `connections`. Las que van después solo acotan el resultado:

| Se envía | Se obtiene |
| --- | --- |
| `pathIds` | Esas páginas, las páginas a las que enlazan, los modelos que usan y las conexiones de esos modelos. Si se envía también `schemas`, solo las páginas que usan alguno de los modelos indicados. |
| `schemas` | Esos modelos, sus conexiones, las páginas que los usan y las páginas a las que estas enlazan. Si se envía también `connections`, solo los modelos que leen de alguna de las conexiones indicadas. |
| `connections` | Esas conexiones, los modelos que leen de ellas y las páginas que usan esos modelos. |
| Nada (`{}`) | Todas las páginas que puede leer quien hace la llamada en `/public` y en su carpeta personal, y todos los modelos que puede leer. En este caso no se incluyen los nodos de las conexiones; los identificadores `connection/...` aparecen solo en `links`. |

Sin `pathIds`, las páginas se buscan solo en `/public` y en la carpeta personal de quien hace la llamada.

## Ejemplo

Las páginas que dependen de un modelo, junto con la conexión del modelo:

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/lineage/link" \
  -H "Content-Type: application/json" \
  -d '{"schemas": ["Sales"]}'
```

```json
{
  "success": true,
  "objs": [
    {
      "lid": "schema/Sales",
      "type": "schema",
      "name": "Sales",
      "title": "Sales",
      "canRead": true,
      "dataSource": {"name": "SalesDB", "canRead": true, "canManage": true}
    },
    {
      "lid": "/public/Sales/Sales overview.datafor",
      "type": "page",
      "id": "<file-id>",
      "name": "Sales overview.datafor",
      "title": "Sales overview",
      "path": "/public/Sales/Sales overview.datafor",
      "canRead": true,
      "schemas": ["Sales"]
    },
    {
      "lid": "connection/SalesDB",
      "type": "connection",
      "name": "SalesDB",
      "title": "SalesDB",
      "canRead": true
    }
  ],
  "links": [
    {"sourceLid": "connection/SalesDB", "targetLid": "schema/Sales"},
    {"sourceLid": "schema/Sales", "targetLid": "/public/Sales/Sales overview.datafor"}
  ]
}
```

La respuesta no va envuelta en `code`/`data`.

| Campo | Descripción |
| --- | --- |
| `objs` | Los nodos. `type` es `connection`, `schema` (modelo) o `page`. |
| `objs[].lid` | Identificador del nodo que se usa en `links`: `connection/<name>`, `schema/<name>` o, en una página, la ruta del archivo. |
| `objs[].schemas` | En las páginas: los modelos que usa la página. |
| `objs[].refFiles` | En las páginas: las páginas a las que enlaza (por ejemplo, por perforación). |
| `objs[].exist` | `false` en una página enlazada que ya no existe. |
| `objs[].canRead`, `objs[].msg` | `false`, con el motivo, en una conexión que quien hace la llamada no puede leer. |
| `links` | Las aristas, de `sourceLid` a `targetLid`: conexión → modelo, modelo → página, página → página enlazada. |

Las páginas llevan además `pathTitle`, `createdDate`, `lastModifiedDate`, `versionId` y `hidden`; los modelos, los campos de la lista de modelos, como `owner` y `lastModifiedDate`.

## Errores

Un nombre desconocido no hace fallar la llamada: un modelo que no existe o que quien hace la llamada no puede leer se deja fuera, y una ruta de página que no se puede leer se omite. Si el cuerpo no es JSON, se produce un error HTTP 500.

Ver también: [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/)
