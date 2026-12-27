---
source: f5c8812f84
title: Cambiar la ACL de archivos
description: Reemplaza la lista de control de acceso de uno o varios informes, archivos o carpetas.
---
Reemplaza la lista de control de acceso (ACL) de un elemento del repositorio. La ACL enviada sustituye a la actual; obtenga primero la actual con [Obtener la ACL de un archivo o una carpeta](/api/Files/Get%20file%20or%20folder's%20acl/), modifíquela y envíela.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/repo/files/acl` |
| Permiso | **Control total** sobre el elemento |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta en el repositorio, por ejemplo `/public/Sales`. |
| `owner` | cuerpo | string | Sí | Nombre del usuario o rol propietario. |
| `ownerType` | cuerpo | integer | No | 0 = usuario, 1 = rol. |
| `entriesInheriting` | cuerpo | boolean | Sí | `true` para usar la ACL de la carpeta superior; en ese caso `aces` no se tiene en cuenta. `false` para aplicar `aces`. |
| `aces` | cuerpo | array | Sí | Permisos concedidos. Cada uno tiene `recipient`, `recipientType` (0 = usuario, 1 = rol, 2 = tipo de usuario), `permissions` y `modifiable`. |
| `aces[].permissions` | cuerpo | array de integer | Sí | Cuenta el nivel más alto, que incluye los inferiores: 0 = Leer, 1 = Editar, 2 = Eliminar, 3 = Administrar permisos, 4 = Control total. `[2]` se guarda como `[0, 1, 2]`. |
| `aces[].modifiable` | cuerpo | boolean | Sí | Envíe `true`. Los elementos con `false` (permisos bloqueados, tal como los devuelve la llamada GET) se descartan antes de guardar. |

Los nombres de usuarios y roles no pueden contener `# , + " \ < >`.

## Ejemplo

Dar **Leer** al rol `Sales` y **Editar** al usuario `alice` sobre una carpeta:

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl?pathId=/public/Sales" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true },
      { "recipient": "alice", "recipientType": 0, "permissions": [1], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### Varios elementos a la vez

`PUT /plugin/datafor-modeler/api/repo/files/aclBatch` recibe un objeto JSON que asigna a cada ruta una ACL con el formato anterior. El resultado se indica por separado para cada elemento:

```json
{
  "success": true,
  "data": [ { "/public/Sales": "200" }, { "/public/Finance": "401" } ]
}
```

## Errores

Estos endpoints indican los errores en `responseCode` (un número), con HTTP 200.

| `responseCode` | Causa |
| --- | --- |
| `400` | El cuerpo no es una ACL válida (el error del analizador está en `msg`). |
| `401` | `owner` o un `recipient` está vacío o contiene un carácter no válido. |
| `410` | La ruta no existe. |
| `500` | El repositorio rechazó el cambio, por ejemplo porque quien hace la llamada no tiene **Control total**. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/)
