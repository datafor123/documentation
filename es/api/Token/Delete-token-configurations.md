---
source: 848d71c637
title: Eliminar configuraciones de token
description: Elimina por su nombre una o varias configuraciones de tokens de incrustación (JWT).
---

Elimina configuraciones de tokens de incrustación (JWT). Los tokens emitidos con una configuración eliminada, incluidos los personales, dejan de funcionar de inmediato.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/token/deleteBatch` (varias) o `POST /plugin/datafor-modeler/api/token/delete` (una) |
| Permiso | Administrador |
| Tipo de contenido | `application/json` para `deleteBatch`; `application/x-www-form-urlencoded` para `delete` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array de string | Sí, en `deleteBatch` | Nombres de las configuraciones, en un array JSON. |
| `name` | formulario | string | Sí, en `delete` | Nombre de la configuración. |

Un nombre que no existe se omite sin dar error.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["ERP", "OA"]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/delete" \
  -d "name=ERP"
```

```json
{
  "success": true,
  "msg": "success"
}
```

La eliminación es definitiva: las configuraciones no pasan por la papelera. Con el registro de auditoría activado, cada una se registra como **Eliminar token**.

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |
| (ninguno) | No se pudo eliminar una configuración: `success` es `false` y el motivo está en `msg`. Con `deleteBatch`, las que la preceden en la lista ya están eliminadas. |

Ver también: [JSON Web Token (JWT)](/documentation/System/JWT/)
