---
source: b5e2987edf
title: Descargar un modelo
description: Descarga el XML del esquema de Mondrian de un modelo de análisis.
---
Devuelve el esquema de un modelo de análisis en un archivo XML que lleva su nombre visible. Si el modelo tiene además anotaciones, los dos archivos se devuelven en un zip.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/download` |
| Permiso | **Leer** sobre el modelo |
| Tipo de contenido | ninguno |

El esquema se devuelve en el formato actual, con enlaces entre tablas, igual que lo dejaría [Actualizar un modelo al formato actual](/api/Models/Upgrade%20a%20model/). Para obtener el archivo tal como está guardado, llame a `GET /plugin/datafor-modeler/api/datasource/analysis/catalog/{catalog}?raw=true`.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `catalog` | ruta | string | Sí | Nombre del modelo (no el nombre visible), con codificación URL. |

## Ejemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/download" \
  -o SalesModel.xml
```

Si la llamada funciona, el cuerpo es el XML (`application/xml`) o un zip (`application/zip`).

## Errores

| Estado HTTP | Causa |
| --- | --- |
| `401` | Se denegó el acceso al modelo. |
| `400` o `500` | El modelo no existe o no se pudo leer. |

Ver también: [Descargar modelos](/api/Models/Download%20models/), [Crear o modificar un modelo](/api/Models/Add%20or%20modify%20a%20model/)
