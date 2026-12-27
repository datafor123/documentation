---
source: c13d486af8
title: Cambiar el nombre visible de un archivo o una carpeta
description: Cambia el nombre visible de un informe, un archivo o una carpeta.
---
Cambia el nombre visible (`title`) de un elemento del repositorio, como **Renombrar** en la consola. La ruta y el ID no cambian, así que los enlaces y las referencias siguen funcionando.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/repo/files/recaption` |
| Permiso | **Editar** sobre el elemento |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | formulario | string | Sí | Ruta del elemento en el repositorio, por ejemplo `/public/Sales/Revenue.datafor`. |
| `newName` | formulario | string | Sí | Nombre visible nuevo, sin la extensión del archivo. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/recaption" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor" \
  --data-urlencode "newName=Revenue 2026"
```

```json
{ "success": true, "code": 200 }
```

## Errores

HTTP 200 con `success: false`. Aquí `code` es un número.

| `code` | Causa |
| --- | --- |
| `400` | `pathId` está vacío. |
| `404` | El elemento no existe o quien hace la llamada no puede leerlo. |
| `500` | Cualquier otro error, incluida la falta del permiso **Editar** (el motivo está en `msg`). |

Ver también: [Obtener el árbol de archivos](/api/Files/Get%20file%20tree/)
