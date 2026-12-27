---
source: 000b92f4fc
title: Salvar a configuração da identidade visual
description: Salva as configurações e as imagens da identidade visual, como faz o editor do console.
---

Salva as configurações da identidade visual e, se houver, as novas imagens. O que você envia substitui o que está gravado. Por isso, leia a configuração atual com [Consultar a configuração da identidade visual](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/), altere-a e envie de volta o objeto inteiro.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-whitelabel/api/save` |
| Permissão | Tipo de usuário Administrador |
| Tipo de conteúdo | `multipart/form-data` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `config` | form | string | Sim | A configuração completa, como string JSON, com as chaves retornadas por [Consultar a configuração da identidade visual](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/). Para que ela seja usada, defina `whiteLabelEnabled` como `true`. |
| `wl_logo.png` | form | file | Não | Novo logotipo da página de login (PNG). |
| `wl_main.png` | form | file | Não | Novo logotipo do console (PNG). |
| `wl_main_small.png` | form | file | Não | Novo logotipo para a barra lateral recolhida (PNG). |
| `wl_favicon.ico` | form | file | Não | Novo ícone da aba do navegador (ICO). |
| `loginBgImage.png` | form | file | Não | Nova imagem de fundo da página de login (PNG). |
| `wl_<card id>.png` | form | file | Não | Nova imagem de um cartão de relatório da página inicial. |

Para cada imagem enviada, defina a chave correspondente de `config` com a URL dela, por exemplo `"wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png"`. Uma string vazia remove a imagem e volta à padrão.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-whitelabel/api/save" \
  -F "config=<branding.json" \
  -F "wl_logo.png=@logo.png"
```

`branding.json` é o objeto `data` de [Consultar a configuração da identidade visual](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/) com as suas alterações.

```json
{ "success": true }
```

As alterações valem para as páginas carregadas depois de salvar. Os usuários podem ter de recarregar a página, e os navegadores podem manter o favicon em cache.

Veja também: [Identidade visual (white label)](/documentation/Console/Branding/)
