---
source: a15f677539
title: Consultar as configurações do sistema
description: Consulta as configurações do sistema do locatário; quem não é administrador só recebe os padrões de relatórios e modelagem.
---

Consulta as configurações do sistema do locatário atual, em um único objeto sem níveis: endereço do servidor, CORS, captcha do login e os padrões de relatórios e modelagem de **Configurações › Geral › Configuração do sistema**.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/system/settings/query` |
| Permissão | Qualquer usuário conectado. Os administradores recebem todas as chaves; os outros usuários, só os padrões de relatórios, modelagem, consultas e IA. |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "fully-qualified-server-url": "http://localhost:28080/datafor/",
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-methods": "GET,HEAD,POST",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true",
    "cors-requests-exposed-headers": "",
    "captcha-enable": "false",
    "report-default-color-scheme": "default",
    "week-start-day": "monday",
    "chart-default-max-rows": "5000"
  }
}
```

As chaves que nunca foram definidas ficam de fora. Todos os valores são texto.

| Chave | Significado | Quem vê |
| --- | --- | --- |
| `fully-qualified-server-url` | Endereço público do servidor, terminado em `/`. | Administradores |
| `cors-requests-allowed`, `cors-requests-allowed-domains`, `cors-requests-allowed-methods`, `cors-requests-allowed-headers`, `cors-requests-allow-credentials`, `cors-requests-exposed-headers` | Acesso entre origens, como em **Acesso entre origens (CORS)**. | Administradores |
| `captcha-enable`, `captcha-try-count` | Captcha do login e número de tentativas malsucedidas a partir do qual ele é exigido. Veja [Fazer login](/api/Authentication/Restful%20Login/#captcha). | Administradores |
| `trusted-domains`, `backup-reserve-sec`, `locale-language`, `locale-country` | Outras configurações do servidor. | Administradores |
| `report-default-font`, `report-default-color-scheme`, `report-default-tooltip-style`, `report-default-empty-show`, `report-default-empty-text`, `measure-default-number-format`, `measure-default-percent-format`, `model-default-cache-expire`, `week-start-day`, `chart-default-max-rows`, `auto-refresh-min-interval`, `ai-index-auto-build-on-model-save` | Os padrões de **Configuração do sistema**. Altere-os com [Alterar parte das configurações do sistema](/api/System-Settings/Patch-settings/). | Todos |
| `report-default-table-style` | Estilo de tabela dos relatórios novos. | Todos |

## Erros

Nenhum específico; quem não é administrador apenas recebe menos chaves.

Veja também: [Configuração do sistema](/documentation/System/System-Configuration/), [Consultar as configurações do sistema com revisão](/api/System-Settings/Get-settings-snapshot/)
