---
source: b95ed5f1e1
title: Restaurar elementos de la papelera
description: Restaura los elementos eliminados en las carpetas de las que se eliminaron.
---
Restaura elementos de la papelera en sus carpetas originales. Es un endpoint heredado de la plataforma, así que usa códigos de estado HTTP y no devuelve cuerpo.

| | |
| --- | --- |
| Método y ruta | `PUT /api/repo/files/restore` |
| Permiso | La propia papelera de quien hace la llamada; **Editar** sobre la carpeta original para restaurar en ella |
| Tipo de contenido | `text/plain` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | string | Sí | ID que devuelve [Obtener el contenido de la papelera](/api/Files/List%20the%20Trash/), separados por comas. |
| `overwriteMode` | query | integer | No | Solo después de una respuesta `406` o `409`: restaura en la carpeta personal de quien hace la llamada, en lugar de en la original. `1` sobrescribe los elementos que tengan allí el mismo nombre, `2` añade un número al nombre del elemento restaurado y `3` omite los elementos cuyo nombre ya está en uso. |

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/restore" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

Si todo va bien, se devuelve HTTP 200 con el cuerpo vacío.

## Errores

| Estado HTTP | Causa |
| --- | --- |
| `406` | Quien hace la llamada ya no puede escribir en la carpeta original. Los elementos se pueden restaurar en la carpeta personal sin conflictos de nombre; repita la llamada con `overwriteMode`. |
| `409` | Igual que `406`, pero en la carpeta personal ya hay elementos con los mismos nombres. |
| `500` | No se pudo restaurar. |

Ver también: [Obtener el contenido de la papelera](/api/Files/List%20the%20Trash/)
