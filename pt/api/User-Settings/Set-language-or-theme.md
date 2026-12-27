---
source: dceb43f6ea
title: Definir o idioma ou o tema
description: Define o idioma e o tema da interface do usuário conectado.
---

Define o idioma e o tema do usuário conectado (a configuração de usuário `display`) e aplica o idioma à sessão atual.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user-settings/display` |
| Permissão | Qualquer usuário conectado (só as próprias configurações) |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo é a configuração completa, um array de itens `{"id", "value"}`:

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | body | string | Sim | `language` ou `theme`. |
| `value` | body | string | Sim | Para `language`, um código de idioma que o servidor oferece, como `en` ou `zh` (os de `localeList` em [Consultar dados do usuário e do sistema](/api/User%20Settings/Get%20user%20settings%20and%20system%20information/)); no lugar de um código desconhecido, vale `en`. Para `theme`, `light`. |

O array substitui a configuração gravada; por isso, envie os dois itens.

## Exemplo

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display" \
  -H "Content-Type: application/json" \
  -d '[{"id": "language", "value": "en"}, {"id": "theme", "value": "light"}]'
```

```json
{
  "success": true,
  "data": "[{\"id\":\"language\",\"value\":\"en\"},{\"id\":\"theme\",\"value\":\"light\"}]"
}
```

`data` é o valor gravado, como string JSON.

## Erros

A resposta sempre traz `"success": true`; se a gravação falhou, traz também `msg`.

Veja também: [Consultar o idioma e o tema](/api/User%20Settings/Get%20language%20and%20theme/)
