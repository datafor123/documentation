---
source: e0c9d80e67
title: Eliminar elementos de forma definitiva
description: Elimina de forma definitiva elementos de la papelera.
---
Elimina de forma definitiva elementos de la papelera. No se puede deshacer.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/repo/files/deletepermanent` |
| Permiso | La propia papelera de quien hace la llamada |
| Tipo de contenido | `text/plain` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | string | Sí | ID que devuelve [Obtener el contenido de la papelera](/api/Files/List%20the%20Trash/), separados por comas. Cada ID se procesa por separado; si uno falla, los demás continúan. |

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deletepermanent" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true, "code": "200" }
```

## Errores

| `code` | Causa |
| --- | --- |
| `500` | No se pudieron eliminar uno o varios elementos. `msg` los enumera por su posición en la solicitud, por ejemplo `[1]:<reason>`. |

Ver también: [Eliminar carpetas o archivos](/api/Files/Delete%20folders%20or%20files/)
