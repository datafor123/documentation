---
source: f8de68606d
title: Obtener la configuración del motor de consultas
description: Devuelve los ajustes del motor de consultas, como el tiempo de espera, el límite de filas y las consultas simultáneas.
---

Devuelve los ajustes del motor de análisis (OLAP) con sus valores actuales. Los que se pueden modificar son los de **Configuraciones › Datos › Motor de consultas**.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/modeler/olap/config/meta` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `editable` | query | string | No | Con `true` se devuelven solo los ajustes que muestra la página **Motor de consultas**; con `false`, solo los demás. Se omite para obtenerlos todos. |

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/meta?editable=true"
```

```json
{
  "success": true,
  "msg": "success",
  "data": [
    {
      "code": "mondrian.rolap.queryTimeout",
      "name": "QueryTimeout",
      "type": "Integer",
      "value": "300",
      "defaults": "0",
      "range": "",
      "editable": true,
      "desc": "the timeout value (in seconds) for queries"
    },
    {
      "code": "mondrian.olap.NullMemberCaption",
      "name": "NullMemberCaption",
      "type": "String",
      "value": "",
      "defaults": "",
      "range": "",
      "editable": true,
      "desc": "how a null member value is represented in the result output"
    }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `code` | Nombre de la propiedad. Es el que se envía a [Guardar la configuración del motor de consultas](/api/System%20Settings/Set%20olap%20config/). |
| `name` | Nombre corto. |
| `type` | `String`, `Integer` o `Boolean`. |
| `value` | Valor actual, como cadena. |
| `defaults` | Valor predeterminado propio del motor. Datafor trae sus propios valores para varios ajustes, por lo que `value` puede ser distinto de `defaults` en una instalación nueva. |
| `range` | Valores permitidos, separados por comas, si el ajuste tiene una lista fija. |
| `editable` | `true` en los ajustes que muestra la página **Motor de consultas**. |
| `desc` | Descripción. Algunos elementos llevan además `zhdesc`, una descripción en chino. |

Los ajustes que se pueden modificar:

| `code` | Campo de **Motor de consultas** |
| --- | --- |
| `mondrian.olap.InfinityRepresentation` | **Representación de infinito** |
| `mondrian.olap.NullMemberCaption` | **Mostrar miembros vacíos como** |
| `mondrian.query.limit` | **Límite de consulta** |
| `mondrian.result.limit` | **Límite de resultados** (0 = sin límite) |
| `mondrian.rolap.queryTimeout` | **TiempoDeEsperaDeConsulta** (en segundos; 0 = sin límite de tiempo) |
| `mondrian.rolap.aggregates.Use`, `mondrian.rolap.aggregates.Read` | **UsarAgregados**, **LeerAgregados** |

## Errores

Si no se pueden leer los ajustes, `success` es `false` y el motivo está en `msg`.

Ver también: [Motor de consultas](/documentation/System/Query-Engine/)
