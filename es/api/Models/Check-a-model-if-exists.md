---
source: eba5156e17
title: Comprobar si existe un modelo
description: Comprueba si un nombre de modelo de análisis ya está en uso.
---
Indica si existe un modelo con el nombre dado, aunque quien hace la llamada no pueda leerlo. Úselo antes de publicar para decidir si envía `overwrite=true` o elige otro nombre.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/mondrian/checkexists` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre del modelo (no el nombre visible). |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/checkexists" \
  --data-urlencode "name=SalesModel"
```

```json
{ "success": true, "exists": true }
```

Ver también: [Crear o modificar un modelo](/api/Models/Add%20or%20modify%20a%20model/)
