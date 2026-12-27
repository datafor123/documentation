---
source: eb66d13b9c
title: Copiar archivos
description: Copia informes, archivos o carpetas en otra carpeta.
---
Copia uno o varios elementos del repositorio en una carpeta, como **Copiar** y **Pegar** en la consola.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/repo/files/children` |
| Permiso | **Leer** sobre los elementos y **Editar** sobre la carpeta de destino |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta de la carpeta de destino, por ejemplo `/public/Archive`. |
| `fileId` | query | string | Sí | ID de los elementos que se copian, separados por comas. |
| `mode` | query | integer | No | Qué hacer si en el destino ya hay un elemento con el mismo nombre: `1`, sobrescribirlo; `2` (valor predeterminado), añadir un número al nombre nuevo; `3`, omitir el elemento. |
| (cuerpo) | cuerpo | object | Sí | ACL que se asigna a cada copia, con el formato de [Cambiar la ACL de archivos](/api/Files/Change%20acl%20for%20files/). Envíe `{}` para dejar la ACL predeterminada. |

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public/Archive&mode=2&fileId=66666666-7777-8888-9999-000000000000" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{ "success": true, "responseCode": 200 }
```

## Errores

HTTP 200 con `success: false`; el motivo está en `responseCode` (un número).

| `responseCode` | Causa |
| --- | --- |
| `401` | Quien hace la llamada no puede leer un elemento o no puede escribir en la carpeta de destino. |
| `409` | Destino no válido, por ejemplo al copiar una carpeta dentro de sí misma. |
| `500` | Cualquier otro error. |

Ver también: [Mover archivos](/api/Files/Move%20files/)
