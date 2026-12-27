---
source: 7594b9635d
title: Consultar a configuração da identidade visual
description: Consulta as configurações atuais de identidade visual da página de login e do console.
---

Consulta as configurações atuais de identidade visual. Se nada foi salvo, retorna os padrões do produto. A página de login lê este endpoint; por isso, ele funciona sem login.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor/api/core/wl/query` |
| Permissão | Nenhuma |
| Tipo de conteúdo | nenhum |

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor/api/core/wl/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "whiteLabelEnabled": true,
    "wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png",
    "wl_main.png": "/datafor/plugin/datafor/api/core/wl/wl_main.png",
    "wl_main_small.png": "/datafor/plugin/datafor/api/core/wl/wl_main_small.png",
    "wl_favicon.ico": "/datafor/plugin/datafor/api/core/wl/wl_favicon.ico",
    "loginShowWelcomeMessage": true,
    "loginWelcomeText": "Welcome to Example Analytics",
    "loginBgColor": "#F5F7FA",
    "loginPrimaryButtonBg": "#1F6FEB",
    "loginCopyrightText": "Copyright 2026 Example Inc.",
    "allowRegister": false,
    "allowGoogleLogin": false,
    "consoleSoftwareNameTitle": "Example Analytics",
    "consoleSoftwareNameSubtitle": "Sales reporting",
    "consoleSidebarBackground": "#0B1F33",
    "consoleShowHelpMenu": true,
    "homePageTitle": "Example Analytics",
    "otherFontFamily": "",
    "cards": [
      { "id": "sales", "title": "Sales Preview", "pageLink": "/public/Sales/Revenue.datafor", "image": "/datafor/plugin/datafor/api/core/wl/wl_sales.png" }
    ]
  }
}
```

A resposta acima está resumida. As chaves seguem as seções do editor de identidade visual:

| Início da chave | Seção |
| --- | --- |
| `whiteLabelEnabled` | A chave principal, **Ativado / Desativado**. Com `false`, valem os padrões do produto. |
| `login...`, `allowRegister`, `allowGoogleLogin` | Página de login: tamanho do logotipo, mensagem de boas-vindas, fundo, cartão, campos de entrada, botões, botão do Google, visibilidade de **Lembrar de mim**, **Cadastro**, **Esqueci a senha** e da área de SSO, e o rodapé legal. |
| `console...` | Console: nome do software, barra superior, barra lateral, campo de busca, menu de ajuda. |
| `homePageTitle`, `cards` | Título da página inicial e os cartões de relatório mostrados nela. |
| `otherFontFamily` | Fonte padrão. |
| `wl_*.png`, `wl_favicon.ico`, `loginBgImage.png` | URLs das imagens; para obtê-las, use [Baixar uma imagem da identidade visual](/api/Extension%20Plugins/White%20Label/Get%20a%20branding%20image/). |

Veja também: [Identidade visual (white label)](/documentation/Console/Branding/), [Salvar a configuração da identidade visual](/api/Extension%20Plugins/White%20Label/Save%20white%20label%20config/)
