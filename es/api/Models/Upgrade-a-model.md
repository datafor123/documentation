---
source: 338dbf430a
title: Actualizar un modelo al formato actual
description: Convierte al formato actual un esquema de modelo guardado con un modelador anterior, sin guardarlo.
---
Convierte al formato actual un esquema de Mondrian 4 guardado con una versión anterior del modelador y devuelve el XML convertido. No se guarda nada; para publicar el resultado, use [Crear o modificar un modelo](/api/Models/Add%20or%20modify%20a%20model/).

La conversión transforma las relaciones `ForeignKeyLink` y `ReferenceLink` en `TableLink` (que admiten tipos de unión y relaciones de uno a varios y de varios a varios), añade una medida con el recuento de hechos y quita los atributos generados y las anotaciones vacías. Los esquemas de Mondrian 3 y los que ya están en el formato actual se devuelven sin cambios.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/mondrian/upgrade` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `xml` | cuerpo | string | Sí | El XML del esquema. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/upgrade" \
  -H "Content-Type: application/json" \
  -d '{ "xml": "<Schema name=\"SalesModel\" metamodelVersion=\"4.0\" ...>...</Schema>" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Schema name=\"SalesModel\" ...>...</Schema>"
}
```

## Errores

| `code` | Causa |
| --- | --- |
| `500` | No se pudo analizar o convertir el XML; el motivo está en `msg`. |

Ver también: [Descargar un modelo](/api/Models/Download%20a%20model/)
