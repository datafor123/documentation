---
source: 03db3cd971
title: Consultar o idioma e o tema
description: Consulta o idioma e o tema da interface que o usuário conectado salvou.
---

Consulta o idioma e o tema que o usuário conectado salvou, a configuração de usuário `display`.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user-settings/display` |
| Permissão | Qualquer usuário conectado (só as próprias configurações) |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display"
```

```json
[
  {"id": "language", "value": "en"},
  {"id": "theme", "value": "light"}
]
```

A resposta é o próprio array gravado, que não vem dentro de `success`/`data`. É `[]` quando o usuário nunca salvou a configuração; nesse caso, o console usa o idioma do navegador e o tema `light`.

| `id` | `value` |
| --- | --- |
| `language` | Um código de idioma, como `en` ou `zh`. `null` significa “usar o idioma do navegador”. |
| `theme` | Tema da interface; o padrão é `light`. |

## Erros

Em caso de erro do servidor, a resposta é `{"success": false, "msg": "<reason>"}`.

Veja também: [Definir o idioma ou o tema](/api/User%20Settings/Set%20language%20or%20theme/)
