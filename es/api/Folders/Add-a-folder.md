---
source: 8b45638bca
title: Crear una carpeta
description: Crea una carpeta, y las carpetas superiores que falten, con una ACL opcional.
---
Crea una carpeta en la ruta indicada, junto con las carpetas superiores que falten.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/repo/dirs/add` |
| Permiso | **Editar** sobre la carpeta superior |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta completa de la carpeta nueva, por ejemplo `/public/Sales/2026`. No se pueden crear carpetas directamente en la raíz (`/`). |
| (cuerpo) | cuerpo | object | No | ACL de la carpeta nueva, con el formato de [Cambiar la ACL de archivos](/api/Files/Change%20acl%20for%20files/). Sin cuerpo, la carpeta hereda la ACL de la carpeta superior. Si `owner` o `recipient` está vacío, se usa quien hace la llamada. |

## Ejemplo

Crear una carpeta que solo puedan abrir quien la crea y el rol `Sales`:

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/dirs/add?pathId=/public/Sales/2026" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "code": 200 }
```

## Errores

HTTP 200 con `success: false`. Aquí `code` es un número.

| `code` | `msg` | Causa |
| --- | --- | --- |
| `403` | `couldNotCreateRootLevelFolder` | La ruta está directamente en `/`. |
| `409` | `couldNotCreateFolderDuplicate` | La carpeta ya existe. |
| `410` | `pathId could not be null` | Falta `pathId`. |
| `410` | `containsIllegalCharacters` | El nombre contiene un carácter no permitido, como `\`. |
| `410` | `invalid acl` | El cuerpo no es una ACL válida. |
| `500` | (motivo) | Cualquier otro error, incluida la falta del permiso **Editar** sobre la carpeta superior. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/)
