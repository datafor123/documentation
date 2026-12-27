---
source: 7aacb91936
title: Obtener la ACL de un archivo o una carpeta
description: Devuelve la lista de control de acceso de un informe, un archivo o una carpeta.
---
Devuelve la lista de control de acceso (ACL) de un elemento del repositorio: el propietario, si hereda de la carpeta superior y cada permiso concedido.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/acl` |
| Permiso | **Leer** sobre el elemento |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta en el repositorio, por ejemplo `/public/Sales/Revenue.datafor`. Se acepta también la forma con dos puntos, `:public:Sales:Revenue.datafor`. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "owner": "admin",
  "ownerType": 0,
  "tenantPath": null,
  "entriesInheriting": false,
  "aces": [
    { "recipient": "admin", "recipientType": 0, "permissions": [0, 1, 2, 3, 4], "modifiable": true, "tenantPath": null },
    { "recipient": "SYS_Reader", "recipientType": 2, "permissions": [0], "modifiable": true, "tenantPath": null },
    { "recipient": "Administrator", "recipientType": 2, "permissions": [4], "modifiable": false, "tenantPath": null }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `owner`, `ownerType` | Nombre del propietario; `ownerType`: 0 = usuario, 1 = rol. |
| `entriesInheriting` | `true` si el elemento usa la ACL de la carpeta superior. En ese caso, `aces` contiene los permisos efectivos, que son los heredados. |
| `aces[].recipient` | Nombre del usuario, rol o tipo de usuario. |
| `aces[].recipientType` | 0 = usuario, 1 = rol, 2 = tipo de usuario (`Administrator`, `SYS_Creator`, `SYS_Reader`). |
| `aces[].permissions` | 0 = Leer, 1 = Editar, 2 = Eliminar, 3 = Administrar permisos, 4 = Control total. |
| `aces[].modifiable` | `false` en los permisos bloqueados, que no se pueden cambiar, como los del rol Administrator. |

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "responseCode": 410}` | La ruta no existe o quien hace la llamada no puede leerla. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), [Cambiar la ACL de archivos](/api/Files/Change%20acl%20for%20files/)
