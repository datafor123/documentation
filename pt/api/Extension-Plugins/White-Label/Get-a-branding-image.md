---
source: f303ea075a
title: Baixar uma imagem da identidade visual
description: Baixa uma imagem da identidade visual, como o logotipo da página de login ou o favicon.
---

Baixa uma das imagens da identidade visual. Se nenhuma imagem própria foi salva, retorna a imagem padrão do produto. A página de login usa este endpoint; por isso, ele funciona sem login.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/core/wl/{name}` |
| Permissão | Nenhuma |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | path | string | Sim | Nome do arquivo da imagem. Só são atendidos nomes terminados em `.png` e `.ico`. |

| `name` | Imagem |
| --- | --- |
| `wl_logo.png` | Logotipo da página de login |
| `wl_main.png` | Logotipo do console |
| `wl_main_small.png` | Logotipo do console com a barra lateral recolhida |
| `wl_favicon.ico` | Ícone da aba do navegador |
| `loginBgImage.png` | Imagem de fundo da página de login |
| `wl_<card id>.png` | Imagem de um cartão de relatório da página inicial |

## Exemplo

```bash
curl -o logo.png "http://localhost:28080/datafor/plugin/datafor/api/core/wl/wl_logo.png"
```

O corpo da resposta é a imagem (`image/png` ou `image/x-icon`).

## Erros

| Status HTTP | Quando |
| --- | --- |
| `404` | O nome não termina em `.png` nem em `.ico`, ou não há imagem com esse nome, nem própria nem padrão. |

Veja também: [Identidade visual (white label)](/documentation/Console/Branding/)
