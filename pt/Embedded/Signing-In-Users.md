---
source: 875c4226d8
title: Login dos usuários em relatórios incorporados
description: As formas de identificar o usuário de um relatório do Datafor incorporado (sessão, link de compartilhamento, token de incorporação, logon único) e qual escolher.
---

# Login dos usuários em relatórios incorporados

Um relatório incorporado, em um `iframe` ou desenhado pelo [SDK](/documentation/Embedded/SDK-Embedding/), roda sempre em nome de um usuário do Datafor. O que o relatório mostra depende das permissões, da [segurança em nível de linha](/documentation/Datasource/Row-Level-Security-in-Analytics/) e do idioma desse usuário. Esta página apresenta as formas de identificá-lo.

## Opções

| Opção | Como o usuário é identificado | Funciona com | Usuários no Datafor |
| --- | --- | --- | --- |
| Sessão existente do Datafor | O usuário já entrou no Datafor no mesmo navegador. | `iframe` com a [URL de um relatório](/documentation/Embedded/Report-URLs/) | Cada usuário precisa de uma conta no Datafor. |
| [Link de compartilhamento](/documentation/Embedded/Share-link/) | Ninguém faz login: o relatório roda em nome de quem criou o link. | `iframe` | Quem vê não precisa de conta. Todos veem os dados de quem criou o link. |
| Token de incorporação (JWT) | O seu backend assina um token para o usuário atual com uma [configuração de token de incorporação](/documentation/System/JWT/). O token vai na URL do relatório, no parâmetro `token`, ou, com o SDK, no cabeçalho `Authorization: Bearer`. | `iframe`, SDK | Criados no primeiro uso, se **Criar uma conta no primeiro acesso** estiver marcado. |
| Logon único: [OAuth 2.0](/documentation/System/OAuth2-Authentication/), [SAML 2.0](/documentation/System/SAML2/), [CAS](/documentation/System/CAS-Authentication/) | Quem não tem sessão no Datafor é levado ao seu provedor de identidade para entrar e depois volta ao Datafor. | `iframe`, janela nova | Criados no primeiro login, se **Criar usuários no primeiro login** estiver marcado. |

## Qual escolher

- **A sua aplicação tem usuários próprios** (por exemplo, um produto usado pelos seus clientes): use um token de incorporação. O seu backend decide quem é o usuário, e nenhuma página de login do Datafor aparece. O SDK exige essa opção.
- **A sua organização já usa um provedor de identidade** na aplicação e no Datafor: use o logon único. Os usuários entram uma vez só, no provedor.
- **O mesmo relatório para todos, inclusive para quem não tem conta** (por exemplo, um painel público): use um link de compartilhamento com **Mostrar barra de ferramentas** desativado. Não o use para dados que mudam de um usuário para outro, porque todos veem os dados de quem criou o link.
- **Usuários do Datafor em um portal interno**: a sessão existente pode bastar, se o navegador os mantém conectados ao Datafor.

## Token de incorporação

![O seu backend assina um JWT com a chave da configuração de token de incorporação. O navegador o envia ao Datafor na URL do iframe, no parâmetro token, ou, pelo SDK, em um cabeçalho Authorization Bearer, depois de um preflight de CORS. O Datafor só verifica o token quando o navegador não tem uma sessão do Datafor: confere a assinatura e a validade, tira o nome de login do campo indicado em Campo da conta de acesso, cria o usuário se Criar uma conta no primeiro acesso estiver marcado e desenha o relatório com as permissões e a segurança em nível de linha dele](./images/embedded-sign-in-sequence.svg)

1. Crie e ative uma configuração em **Configurações › Acesso e integração › Tokens de incorporação (JWT)**.
2. Quando um usuário abre a página do relatório, o seu backend assina um token cujo payload traz o nome de login do Datafor no campo indicado em **Campo da conta de acesso** e um campo `exp`. Veja [Enviar um token](/documentation/System/JWT/#_3-send-a-token).
3. Passe o token:
   - `iframe`: acrescente-o à URL do relatório, por exemplo `http://your-server:28080/datafor/plugin/datafor/api/integrate/<report id>?__compact=true&token=your-jwt-token`.
   - SDK: passe-o na opção `jwt`. O SDK o envia como `Authorization: Bearer <jwt>`; o servidor do Datafor precisa aceitar a origem da sua página (e, antes da versão 11.00, também o cabeçalho `Authorization`) em **Acesso entre origens (CORS)** (veja [Acesso entre origens (CORS)](/documentation/System/CORS/)).

Se **Criar uma conta no primeiro acesso** estiver marcado na configuração, os usuários que ainda não existem no Datafor são criados no primeiro uso, com o **Tipo de usuário de novas contas** e as **Funções padrão de novas contas** dela. Quem já existe mantém o próprio tipo de usuário e as próprias funções. Sem essa opção, crie antes os usuários no Datafor, com os mesmos nomes de login.

O Datafor só verifica o token quando a requisição não tem uma sessão do Datafor. Se o navegador já está conectado ao Datafor, por exemplo quando um administrador testa no mesmo navegador, o relatório roda em nome desse usuário e o token é ignorado. Faça os testes em uma janela anônima.

Guarde a chave de assinatura no seu servidor e dê vida curta aos tokens: um token em uma URL fica no histórico do navegador e pode aparecer nos logs do servidor.

## Logon único

OAuth 2.0, SAML 2.0 e CAS são configurados em **Configurações › Acesso e integração › Logon único**. Cada método tem um grupo **Novos usuários**, com **Criar usuários no primeiro login**, **Tipo de usuário padrão** e **Função padrão**. O fluxo do login e os endereços que devem ser registrados no provedor estão em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/).

Em um `iframe`, muitas vezes as páginas de login de um provedor de identidade não podem ser mostradas dentro de um frame, e os navegadores que bloqueiam cookies de terceiros podem não manter a sessão do Datafor de um `iframe` em outro site. Teste o fluxo inteiro nos navegadores que os seus usuários usam. Se não funcionar, faça com que entrem uma vez em uma janela comum ou use um token de incorporação.

## Veja também

- [URLs de relatórios (abrir, editar, incorporar)](/documentation/Embedded/Report-URLs/)
- [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/)
- [Link de compartilhamento](/documentation/Embedded/Share-link/)
- [Passar parâmetros pela URL](/documentation/Embedded/URL-Parameters/)
- [Incorporar relatórios com XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/)
- [Identidade visual (white label)](/documentation/Console/Branding/)
