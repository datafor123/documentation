---
source: c0bc421f9e
title: Obtener la versión
description: Devuelve la versión instalada de Datafor e indica si hay una más reciente publicada.
---

Devuelve la versión instalada de Datafor y la más reciente publicada. Consulte `current` para saber qué versión tiene un servidor antes de llamar a endpoints que cambiaron de una versión a otra.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/version/info` |
| Permiso | Cualquiera |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `refresh` | query | boolean | No | Valor predeterminado: `false`, que devuelve el resultado de la última búsqueda. Con `true`, el servidor busca la versión más reciente antes de responder. |

El servidor busca en internet la versión más reciente una vez al día, empezando un segundo después de arrancar. Consulta el archivo de versión publicado en GitHub o, si no puede, el de SourceForge. En un servidor sin acceso a internet, la búsqueda falla sin avisar y `newest` queda vacío.

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/version/info"
```

```json
{
  "success": true,
  "current": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "newest": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "status": 0
}
```

| Campo | Descripción |
| --- | --- |
| `current` | La versión instalada: `version`, `branch` y `buildId` (fecha de compilación). Se lee de `pentaho-solutions/system/datafor/version.xml`. |
| `newest` | La versión más reciente publicada, con los mismos campos. Es `{}` hasta que una búsqueda termina correctamente. |
| `status` | `1`: hay una versión más reciente (un `version` más alto, o el mismo `version` con un `buildId` posterior). `0`: la versión instalada es la más reciente. `-1`: la versión instalada es posterior a la publicada, por ejemplo una compilación preliminar. |

`status` es `1` hasta que una búsqueda termina correctamente por primera vez, así que interprételo junto con `newest`: si `newest` está vacío, no hubo ninguna comparación.

## Errores

Si no se puede reunir la información de la versión, `success` es `false` y `msg` es `cannot fetch version info`.

Ver también: [Notas de la versión 11.00](/release/11.00/)
