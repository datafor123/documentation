---
source: 732ab41968
title: Descargar modelos
description: Descarga uno o varios modelos de análisis en un archivo zip.
---
Descarga modelos de análisis en un archivo zip que se puede importar con [Subir archivos](/api/Files/Upload%20files/) (en los zip de modelos, `importDir` puede quedar vacío). Para obtener el XML del esquema de un solo modelo, consulte [Descargar un modelo](/api/Models/Download%20a%20model/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList` |
| Permiso | **Leer** sobre cada modelo |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `nameList` | formulario | string | Sí | Array JSON de nombres de modelos, enviado como una sola cadena, por ejemplo `["SalesModel","Finance"]`. |

Si se solicita un solo modelo, el zip lleva su nombre visible; si son varios, se llama `Models.zip`.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList" \
  --data-urlencode 'nameList=["SalesModel","Finance"]' \
  -o Models.zip
```

Si la llamada funciona, el cuerpo es el zip (`Content-Type: application/zip`).

## Errores

Los errores se devuelven con HTTP 200, como un archivo adjunto de texto sin formato llamado `error.txt`. Compruebe el encabezado `Content-Disposition` antes de guardar el cuerpo.

| Contenido de `error.txt` | Causa |
| --- | --- |
| `Not Found` | Uno de los modelos solicitados no existe o quien hace la llamada no puede leerlo. |
| Otro texto | `nameList` no es un array JSON, o no se pudo hacer la exportación. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
