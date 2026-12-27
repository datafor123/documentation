---
source: 980b243b0e
title: JSON Web Token (JWT)
description: Crie e gerencie tokens de incorporação (JWT), com os quais sistemas externos, como ERP ou CRM, autenticam os usuários no Datafor.
---

# JSON Web Token (JWT)

Com os tokens de incorporação, um sistema externo, como um ERP ou CRM, passa ao Datafor um JSON Web Token assinado, e os usuários dele entram sem digitar uma senha do Datafor. Cada configuração de token define como o Datafor lê e verifica o token e a que usuário do Datafor ele corresponde.

## 1. Abrir a lista de tokens de incorporação

Vá a **Configurações › Acesso e integração › Tokens de incorporação (JWT)**. A lista mostra:

| Coluna | Significado |
| --- | --- |
| **Nome da configuração** | Clique nele para editar a configuração. |
| **Ativado** | **Sim** ou **Não**. |
| **Última modificação** | Hora em que a configuração foi salva pela última vez. |
| **Criado por** | Usuário que criou a configuração. |

O campo de busca acima da lista filtra as configurações.

## 2. Criar ou editar um token de incorporação

1. Clique em **Nova configuração de acesso**, à esquerda na barra de ferramentas da tabela, ou clique em um **Nome da configuração** para editá-la (nesse caso, o título da janela é **Editar** seguido do nome).
2. Preencha os campos abaixo. Os marcados com * são obrigatórios.
3. Clique em **Salvar**. Se o nome já estiver em uso, aparece “O nome já existe”.

**Informações básicas**

| Campo | O que informar | Observações |
| --- | --- | --- |
| **Ativar** | Ligue para aceitar os tokens desta configuração. | Enquanto está desligado, os outros campos ficam esmaecidos. |
| **Nome da configuração** * | Um nome único para a configuração, por exemplo `ERP`. | |
| **Prazo de validade** * | Por quanto tempo valem os tokens que o próprio Datafor emite com esta configuração, em dias, horas ou segundos, por exemplo 24 horas. | Não afeta os tokens emitidos pelo sistema externo: neles, quem define a expiração é o campo `exp` do próprio token. Os tokens pessoais emitidos com esta configuração duram no máximo um ano. |

**Configurações de acesso**

| Campo | O que informar | Observações |
| --- | --- | --- |
| **Chave de acesso** * | Com **HS256**/**HS384**/**HS512**: o segredo compartilhado usado para assinar e verificar os tokens. Com os algoritmos **RS*** e **ES***: a **chave pública** do sistema externo em Base64 (o corpo de um PEM `PUBLIC KEY` sem as linhas `-----BEGIN`/`-----END`). | Mantenha a chave HS em sigilo. Com RS*/ES*, a chave privada fica com o emissor e nunca é informada aqui. |
| **Algoritmo de Assinatura** * | Algoritmo usado para assinar e verificar o token: **HS256**, **HS384**, **HS512**, **RS256**, **RS384**, **RS512**, **ES256**, **ES384** ou **ES512**. | Precisa ser o mesmo do sistema externo. |

**Tokens pessoais**

| Campo | O que informar | Observações |
| --- | --- | --- |
| **Permitir criar tokens de acesso pessoais** | Marque para que os usuários conectados criem, com esta configuração, tokens para clientes de IA. | Veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens). |

**Configurações avançadas › Novas contas**

| Campo | O que informar | Observações |
| --- | --- | --- |
| **Criar uma conta no primeiro acesso** | Marque para criar as contas de usuário automaticamente a partir do token. | Os dois campos abaixo só aparecem com esta opção marcada. |
| **Tipo de usuário de novas contas** | Tipo dos usuários criados assim, por exemplo `Reader`. | |
| **Funções padrão de novas contas** | Uma ou mais funções dadas aos usuários criados assim. | Só vale na criação do usuário. Quem já existe entra com o tipo de usuário e as funções que tem no Datafor. |

**Configurações avançadas › Mapeamento dos campos de usuário**

| Campo | O que informar | Observações |
| --- | --- | --- |
| **Campo da conta de acesso** * | Campo do token que traz o nome de usuário do Datafor, por exemplo `loginname`. | |
| **Campo do nome exibido** | Campo do token que traz o nome completo do usuário, por exemplo `name`. | |
| **Campo de e-mail** | Campo do token que traz o endereço de e-mail, por exemplo `email`. | |

Ao editar uma configuração existente com **Ativar** desligado, **Salvar** grava os dados sem verificar os campos obrigatórios.

![Janela Nova configuração de acesso com as configurações avançadas abertas: Informações básicas, Configurações de acesso, Tokens pessoais, Novas contas e Mapeamento dos campos de usuário](./images/jwt-new-token.png)

## 3. Enviar um token

O sistema externo assina um JWT cujo payload traz, no mínimo, o campo indicado em **Campo da conta de acesso**, com o nome de login do Datafor como valor. O Datafor verifica a assinatura com a **Chave de acesso** e o **Algoritmo de Assinatura** de cada configuração ativada. Se o token tem o campo `exp` e já expirou, ele é recusado; por isso, inclua `exp` em todos os tokens.

Envie o token de uma destas formas:

- Cabeçalho HTTP: `Authorization: Bearer your-jwt-token`
- Parâmetro de URL `token`, acrescentado à URL do Datafor que está sendo aberta, por exemplo `?token=your-jwt-token`. Uma configuração anterior à versão 10.00 com outro **Nome do Token** continua com esse nome; a janela não o mostra mais.

O Datafor lê primeiro o cabeçalho e só usa o parâmetro da URL quando não há cabeçalho.

Exemplo de payload, com **Campo da conta de acesso** `loginname`, **Campo do nome exibido** `name` e **Campo de e-mail** `email`:

```json
{
  "loginname": "analyst1",
  "name": "Analyst One",
  "email": "analyst1@example.com",
  "exp": 1767225600
}
```

## 4. Excluir um token de incorporação

Selecione uma ou mais configurações e clique em **Excluir** na barra de ferramentas, ou escolha **Excluir** no menu de ações de uma linha. Confirme; a exclusão não pode ser desfeita.

## 5. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| Os tokens são recusados | A **Chave de acesso** ou o **Algoritmo de Assinatura** é diferente do usado no sistema externo, ou **Ativar** está desligado | Use a mesma chave e o mesmo algoritmo dos dois lados e ligue **Ativar**. |
| O usuário não é reconhecido | **Campo da conta de acesso** não corresponde ao campo do payload | Informe em **Campo da conta de acesso** o campo do payload que traz o nome de usuário. |
| Os tokens expiram cedo demais | Nos tokens emitidos pelo Datafor, o **Prazo de validade** é curto; nos externos, o emissor define um `exp` curto | Aumente o **Prazo de validade** ou o `exp` definido pelo sistema externo. |
| Os usuários não são criados no primeiro acesso | **Criar uma conta no primeiro acesso** está desmarcado | Marque a opção e defina o tipo de usuário e as funções padrão. |
| Um usuário que já existia não recebeu as **Funções padrão de novas contas** | As funções padrão só valem para usuários recém-criados | Atribua as funções a esses usuários na página **Usuários**. |
