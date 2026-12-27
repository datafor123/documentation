---
source: f38c682711
title: Eliminar carpetas o archivos
description: Mueve a la papelera, por su ID, uno o varios informes, archivos o carpetas.
---
Mueve a la papelera uno o varios elementos del repositorio. Se quedan en ella hasta que se restauran o se eliminan de forma definitiva.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/repo/files/deleteBatch` |
| Permiso | **Eliminar** o **Control total** sobre todos los elementos, concedido directamente o heredado. No basta con **Editar** sobre la carpeta superior. |
| Tipo de contenido | `text/plain` |

La solicitud se cumple entera o no se cumple: el servidor comprueba primero todos los elementos y, si falta el permiso **Eliminar** sobre alguno, no elimina nada y devuelve todas las rutas rechazadas.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | string | Sí | ID de los archivos o carpetas, separados por comas (el campo `id` que devuelven [Obtener el árbol de archivos](/api/Files/Get%20file%20tree/) y [Obtener el contenido de una carpeta](/api/Folders/Get%20folder's%20children/)). Los ID que no existen se omiten. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleteBatch" \
  -H "Content-Type: text/plain" \
  --data "11111111-2222-3333-4444-555555555555,66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true }
```

Respuesta cuando un elemento no se puede eliminar:

```json
{
  "success": false,
  "msg": "no delete permission: /public/Sales/Revenue.datafor"
}
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `no delete permission: <paths>` | Quien hace la llamada no tiene **Eliminar** ni **Control total** sobre uno o varios elementos. No se eliminó nada. |
| Otro texto | Error del repositorio al mover un elemento a la papelera. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), [Para eliminar hace falta Eliminar o Control total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control), [Obtener el contenido de la papelera](/api/Files/List%20the%20Trash/)
