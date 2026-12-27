---
source: 04755a5bf3
title: Alterar parte das configurações do sistema
description: Altera os padrões de relatórios e modelagem, com validação dos valores e proteção contra edições simultâneas.
---

Altera alguns dos padrões de **Configurações › Geral › Configuração do sistema**. Os valores são verificados, e a alteração é recusada se as configurações tiverem mudado desde que você as leu. Novo na versão 10.00; para estas chaves, substitui [Definir as configurações do sistema](/api/System%20Settings/Set%20System%20Config/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor/api/system/settings/patch` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `revision` | body | string | Sim | A `revision` obtida em [Consultar as configurações do sistema com revisão](/api/System-Settings/Get-settings-snapshot/) (ou na alteração anterior). |
| `settings` | body | object | Sim | As chaves a alterar, com os valores em texto. As que você não envia mantêm o valor. |

Chaves e valores aceitos (todos os valores são texto):

| Chave | Valores permitidos |
| --- | --- |
| `report-default-font` | Nome da fonte, até 200 caracteres. |
| `report-default-color-scheme` | `default`, `classic`, `colorblind`, `pastel`, `paired`, `dark` |
| `report-default-tooltip-style` | `dark`, `light` |
| `report-default-empty-show` | `true`, `false` |
| `report-default-empty-text` | Até 100 caracteres. |
| `measure-default-number-format` | `#,##0`, `#,##0.0`, `#,##0.00` |
| `measure-default-percent-format` | `0%`, `0.0%`, `#,##0.00%` |
| `model-default-cache-expire` | Número inteiro de segundos, 0 ou mais (0 = sem cache). |
| `week-start-day` | `monday`, `sunday` |
| `chart-default-max-rows` | Número inteiro de 100 a 200000. |
| `auto-refresh-min-interval` | Número inteiro de segundos, de 1 a 86400. |
| `ai-index-auto-build-on-model-save` | `true`, `false` |

O que cada configuração faz está em [Configuração do sistema](/documentation/System/System-Configuration/).

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/patch" \
  -H "Content-Type: application/json" \
  -d '{
    "revision": "<revision-from-snapshot>",
    "settings": {"week-start-day": "sunday", "chart-default-max-rows": "10000"}
  }'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "week-start-day": "sunday",
      "chart-default-max-rows": "10000"
    },
    "revision": "<new-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

`data` traz o novo estado das configurações; guarde a `revision` dele para a próxima alteração. Se nada mudar de fato, volta o estado atual, sem alteração. Com o registro de auditoria ativado, a chamada é registrada como **Editar configurações do sistema**, com o valor anterior e o novo de cada chave alterada. Se não for possível gravar esse registro, a alteração é salva mesmo assim, e `data.auditWarning` é `true`.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"400"` | `No settings to update` | Falta `settings`, ou ele está vazio. |
| `"400"` | `Missing revision` | Falta `revision`. |
| `"400"` | `Invalid setting: <key>` | Chave desconhecida ou valor que não é texto. |
| `"400"` | `Invalid setting value`, `Expected an integer`, `Setting outside allowed range`, `Font name too long`, `Empty message too long` | Um valor não é permitido. |
| `"403"` | `no permission` | Quem faz a chamada não é administrador. |
| `"409"` | `System settings have changed` | `revision` está desatualizada. `data` traz o estado atual: confira-o e envie a alteração de novo com a `revision` dele. |
| `"500"` | motivo | Não foi possível gravar as configurações. |

Quando uma chave ou um valor é recusado, nada é salvo.

Veja também: [Configuração do sistema](/documentation/System/System-Configuration/), [Consultar as configurações do sistema](/api/System%20Settings/Query%20System%20Config/)
