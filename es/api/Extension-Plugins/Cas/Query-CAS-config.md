---
source: 233538f126
title: Obtener la configuración de CAS
description: Devuelve la configuración del inicio de sesión único con CAS.
---
Devuelve la configuración del inicio de sesión único con CAS, la misma que muestra **Configuración de CAS** en la consola.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-cas/api/query` |
| Permiso | Tipo de usuario Administrador; el complemento de CAS tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }
}
```

Los campos se describen en [Guardar la configuración de CAS](/api/Extension%20Plugins/Cas/Save%20CAS%20config/). `GET /plugin/datafor-cas/api/type/list` devuelve los tipos de servidor CAS admitidos.

Ver también: [Autenticación CAS](/documentation/System/CAS-Authentication/)
