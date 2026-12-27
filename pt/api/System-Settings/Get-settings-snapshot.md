---
source: 5618e0baad
title: Consultar as configurações do sistema com revisão
description: Consulta os padrões de relatórios e modelagem junto com a revisão necessária para alterá-los.
---

Consulta os padrões de **Configurações › Geral › Configuração do sistema** e retorna uma `revision` que identifica o estado atual deles. Envie essa revisão em [Alterar parte das configurações do sistema](/api/System-Settings/Patch-settings/) para não sobrescrever uma alteração que outra pessoa tenha feito nesse meio-tempo. Novo na versão 10.00.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/system/settings/snapshot` |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/snapshot"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "report-default-color-scheme": "default",
      "week-start-day": "monday",
      "chart-default-max-rows": "5000"
    },
    "revision": "<64-hex-character-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

| Campo | Descrição |
| --- | --- |
| `settings` | Os valores gravados das doze chaves listadas em [Alterar parte das configurações do sistema](/api/System-Settings/Patch-settings/). Uma chave que nunca foi definida fica de fora; o console mostra então o valor padrão dela. |
| `revision` | Identificador calculado a partir dos valores atuais. Muda sempre que uma das doze chaves muda. |
| `tenant` | Locatário a que as configurações pertencem. |

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |
| `"500"` | Não foi possível ler as configurações. |

Veja também: [Configuração do sistema](/documentation/System/System-Configuration/)
