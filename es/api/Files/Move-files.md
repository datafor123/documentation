---
source: 200911cab4
title: Mover archivos
description: Mueve informes, archivos o carpetas a otra carpeta.
---
Mueve uno o varios elementos del repositorio a otra carpeta, como **Cortar** y **Pegar** en la consola. Los ID de los elementos no cambian. Es un endpoint heredado de la plataforma, así que usa códigos de estado HTTP y no devuelve cuerpo.

| | |
| --- | --- |
| Método y ruta | `PUT /api/repo/files/{pathId}/move` |
| Permiso | **Editar** sobre la carpeta de destino y sobre la carpeta de la que salen los elementos |
| Tipo de contenido | `text/plain` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | ruta | string | Sí | Carpeta de destino en la forma con dos puntos: `/public/Archive` se escribe `:public:Archive`. |
| (cuerpo) | cuerpo | string | Sí | ID de los elementos que se mueven, separados por comas. |

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/:public:Archive/move" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

Si todo va bien, se devuelve HTTP 200 con el cuerpo vacío.

## Errores

| Estado HTTP | Causa |
| --- | --- |
| `403` | Quien hace la llamada no tiene permiso sobre el origen o el destino. |
| `404` | La carpeta de destino no existe. |
| `500` | No se pudo mover, por ejemplo porque en el destino ya hay un elemento con el mismo nombre. |

Ver también: [Copiar archivos](/api/Files/Copy%20files/)
