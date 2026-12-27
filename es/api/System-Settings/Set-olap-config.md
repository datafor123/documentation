---
source: fc631df04d
title: Guardar la configuración del motor de consultas
description: Cambia uno o varios ajustes del motor de consultas, con efecto inmediato.
---

Cambia ajustes del motor de consultas, como **Guardar** en **Configuraciones › Datos › Motor de consultas**. Los valores surten efecto de inmediato.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor/api/modeler/olap/config/updateBatch` (varios) o `POST /plugin/datafor/api/modeler/olap/config/update` (uno) |
| Permiso | Administrador |
| Tipo de contenido | `application/json` para `updateBatch`; `application/x-www-form-urlencoded` para `update` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array de object | Sí, en `updateBatch` | Elementos `{"code": "<property>", "value": "<value>"}`. |
| `code` | formulario | string | Sí, en `update` | Nombre de la propiedad. |
| `value` | formulario | string | Sí, en `update` | Valor nuevo. |

Use los valores de `code` que devuelve [Obtener la configuración del motor de consultas](/api/System%20Settings/Get%20olap%20config/) con `editable=true`. Los valores son cadenas, también los números y los booleanos (`"300"`, `"true"`). El servidor no comprueba ni los códigos ni los valores: un error al escribir un código se guarda como una propiedad nueva que nadie usa.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/updateBatch" \
  -H "Content-Type: application/json" \
  -d '[{"code": "mondrian.rolap.queryTimeout", "value": "600"}, {"code": "mondrian.result.limit", "value": "1000000"}]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/update" \
  -d "code=mondrian.olap.NullMemberCaption" --data-urlencode "value=(blank)"
```

```json
{
  "success": true,
  "msg": "success"
}
```

Los ajustes de las tablas de agregación (`mondrian.rolap.aggregates.Use` y `Read`) llegan a los modelos ya cargados solo después de borrar su caché o reiniciar el servidor.

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |
| (ninguno) | No se pudieron guardar los ajustes: `success` es `false` y el motivo está en `msg`. |

Ver también: [Motor de consultas](/documentation/System/Query-Engine/)
