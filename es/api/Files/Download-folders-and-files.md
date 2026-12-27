---
source: 4512ac5d7e
title: Descargar carpetas y archivos
description: Descarga varios archivos y carpetas del repositorio en un solo archivo zip.
---
Descarga varios archivos y carpetas del repositorio en un solo archivo zip. Para descargar un único elemento, consulte [Descargar una carpeta](/api/Folders/Download%20folder/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/repo/files/downloadList` |
| Permiso | **Leer** sobre todos los elementos |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathList` | formulario | string | Sí | Un array JSON de rutas del repositorio, enviado como una sola cadena, por ejemplo `["/public/Sales","/public/Finance/Budget.datafor"]`. |

El zip lleva el nombre del elemento si todas las rutas tienen el mismo título; si no, el de la carpeta superior común más cercana. Las rutas dentro del zip son relativas a esa carpeta.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/downloadList" \
  --data-urlencode 'pathList=["/public/Sales","/public/Finance/Budget.datafor"]' \
  -o export.zip
```

Si todo va bien, el cuerpo de la respuesta es el archivo zip (`Content-Type: application/zip`, con el nombre del archivo en `Content-Disposition`).

## Errores

Los errores se devuelven también con HTTP 200, como un archivo adjunto de texto sin formato llamado `error.txt` en lugar del zip. Compruebe el encabezado `Content-Disposition` antes de guardar el cuerpo.

| Contenido de `error.txt` | Causa |
| --- | --- |
| Mensaje del analizador | `pathList` no es un array JSON. |
| Otro texto | No se pudo exportar por otro motivo. |

Si una ruta no existe o quien hace la llamada no puede leerla, falla toda la solicitud. Compruebe antes las rutas con [Obtener el árbol de archivos](/api/Files/Get%20file%20tree/).

Ver también: [Subir archivos](/api/Files/Upload%20files/)
