---
source: 76e790a29b
title: Eliminar un diccionario
description: Elimina un diccionario de datos por su nombre o su ID.
---
Elimina un diccionario de datos. Los modelos que lo usan como formateador de miembros no se modifican; compruebe antes dónde se usa.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/dict/delete` |
| Permiso | Quien creó el diccionario, o un administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | formulario | string | `name` o `id` | Nombre del diccionario. |
| `id` | formulario | string | `name` o `id` | ID del diccionario. Si se envían los dos, tienen que coincidir ambos. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/delete" \
  --data-urlencode "name=product_names"
```

```json
{ "success": true, "msg": "success" }
```

La respuesta es también `success: true` cuando no se eliminó nada, por ejemplo porque el nombre no existe o el diccionario es de otro usuario. Confírmelo con [Obtener los diccionarios](/api/Dictionaries/Get%20dictionaries/).

## Errores

| `msg` | Causa |
| --- | --- |
| `one condition at least` | No se envió `name` ni `id`. |

Ver también: [Diccionario de datos](/documentation/Tools/Data-Dictionary/)
