---
source: f8f1debb14
title: Eliminar un parámetro
description: Elimina un parámetro global por su nombre o su ID (solo administradores).
---
Elimina un parámetro global. Los informes y el SQL de los modelos que lo referencian no se modifican, así que compruebe antes dónde se usa.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/parameter/delete` |
| Permiso | Tipo de usuario Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | formulario | string | `name` o `id` | Nombre del parámetro. |
| `id` | formulario | string | `name` o `id` | ID del parámetro. Si se envían los dos, tienen que coincidir ambos. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/delete" \
  --data-urlencode "name=region"
```

```json
{ "success": true, "msg": "success" }
```

Un nombre que no existe también devuelve `success: true`.

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `Only administrators can manage global parameters` | Quien hace la llamada no es administrador. |
| `one condition at least` | No se envió ni `name` ni `id`. |

Ver también: [Obtener los parámetros](/api/Parameters/Get%20parameters/)
