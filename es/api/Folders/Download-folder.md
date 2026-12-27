---
source: 7982a9e947
title: Descargar una carpeta
description: Descarga una carpeta en un zip, o un archivo suelto en un zip o tal cual.
---
Descarga una carpeta o un archivo. Una carpeta se devuelve siempre en un zip; un archivo también, salvo con `withManifest=false`. Para descargar varios elementos a la vez, consulte [Descargar carpetas y archivos](/api/Files/Download%20folders%20and%20files/).

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/download` |
| Permiso | **Leer** sobre el elemento |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta en el repositorio, por ejemplo `/public/Sales`. |
| `withManifest` | query | boolean | No | Valor predeterminado: `true`, que incluye en el zip un manifiesto de exportación con las ACL y los metadatos, para poder importarlo con [Subir archivos](/api/Files/Upload%20files/). Con `false`, un archivo se devuelve tal cual. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/download" \
  --data-urlencode "pathId=/public/Sales" \
  -o Sales.zip
```

Si todo va bien, el cuerpo es el zip (`application/zip`) o el archivo, con su nombre en `Content-Disposition`.

## Errores

Los errores se devuelven con HTTP 200, como un archivo adjunto de texto sin formato llamado `error.txt`. Compruebe el encabezado `Content-Disposition` antes de guardar el cuerpo.

| Contenido de `error.txt` | Causa |
| --- | --- |
| `Invalid Parameter` | `pathId` está vacío. |
| `Forbidden` | La ruta no es válida. |
| `Not Found` | El elemento no existe o quien hace la llamada no puede leerlo. |
| Otro texto | No se pudo exportar por otro motivo. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
