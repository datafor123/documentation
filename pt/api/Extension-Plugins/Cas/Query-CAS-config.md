---
source: 233538f126
title: Consultar a configuração do CAS
description: Consulta as configurações de logon único por CAS.
---

Consulta as configurações de logon único por CAS, que aparecem em **Configurações CAS** no console.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-cas/api/query` |
| Permissão | Tipo de usuário Administrador; o plugin CAS precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Exemplo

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

Os campos estão descritos em [Salvar a configuração do CAS](/api/Extension%20Plugins/Cas/Save%20CAS%20config/). `GET /plugin/datafor-cas/api/type/list` retorna os tipos de servidor CAS aceitos.

Veja também: [Autenticação CAS](/documentation/System/CAS-Authentication/)
