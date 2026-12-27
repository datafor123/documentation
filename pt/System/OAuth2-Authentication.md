---
source: 666a046ee7
title: Autenticação OAuth2
description: Permita que os usuários entrem no Datafor por um provedor de identidade OAuth 2.0, configurado na página Logon único.
---

O OAuth 2.0 é configurado em **Configurações › Acesso e integração › Logon único**. A página, o fluxo de login, os endereços a cadastrar no provedor e as opções de **Novos usuários** estão explicados em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/).

## 1. Configurações do OAuth 2.0

Selecione o cartão **OAuth 2.0** (“Login no provedor de identidade e retorno”). Os campos marcados com * são obrigatórios enquanto **Ativar** está ligado. As URLs dos endpoints, o ID e o segredo do cliente vêm do cadastro da aplicação no seu provedor de identidade.

| Seção | Campo | O que informar | Observações |
| --- | --- | --- | --- |
| Autenticação | **Ativar** | Ligue para usar o login por OAuth 2.0. | Ligue antes de preencher os outros campos. |
| Configuração de endpoints | **Endpoint de autorização** * | URL que inicia o login no provedor, por exemplo `https://accounts.google.com/o/oauth2/v2/auth`. | Enquanto está vazio, o cartão mostra **Não configurado**. |
| Configuração de endpoints | **Endpoint de token** * | URL que troca o código de autorização por um token de acesso, por exemplo `https://oauth2.googleapis.com/token`. | |
| Configuração de endpoints | **Endpoint de UserInfo** * | URL que retorna os dados do usuário conectado, por exemplo `https://www.googleapis.com/oauth2/v2/userinfo`. | |
| Credenciais do cliente | **ID do Cliente** * | ID do cliente da aplicação cadastrada no provedor. | |
| Credenciais do cliente | **Segredo do Cliente** * | Segredo do cliente dessa aplicação. | Depois de salvo, o segredo aparece mascarado; clique em **Substituir** para informar outro. |
| Configurações de autorização | **Parâmetro do código de autorização** * | Nome do parâmetro que traz o código de autorização, em geral `code`. | |
| Configurações de autorização | **Tipo de Concessão (Grant Type)** * | Em geral, `authorization_code`. | |
| Configurações de autorização | **Escopo (scope)** * | Escopos a solicitar, separados por espaços, por exemplo `openid profile email`. | |
| Mapeamento de atributos do usuário | **Método de Requisição de Informações do Usuário** * | **GET** ou **POST**, conforme o endpoint de UserInfo espera. | |
| Mapeamento de atributos do usuário | **JSONPath do nome de usuário** * | JSONPath do nome de usuário na resposta do UserInfo, por exemplo `$.preferred_username` ou `$.email`. | |
| Mapeamento de atributos do usuário | **JSONPath do nome de exibição** | JSONPath do nome completo do usuário, por exemplo `$.name`. | |
| Mapeamento de atributos do usuário | **JSONPath do e-mail** | JSONPath do endereço de e-mail, por exemplo `$.email`. | |
| Regras de caminho | **Caminhos sem logon único** | Caminhos que nunca passam pelo logon único. | Um caminho por linha, ou separados por vírgulas. |
| Regras de caminho | **Caminhos com logon único** | Caminhos que sempre passam pelo logon único. | Um caminho por linha, ou separados por vírgulas. |
| Novos usuários | **Criar usuários no primeiro login** | Marque para criar o usuário no Datafor automaticamente na primeira vez que alguém entrar pelo provedor. | |
| Novos usuários | **Tipo de usuário padrão** | Tipo dos usuários criados assim, por exemplo `Reader`. | Disponível só com **Criar usuários no primeiro login** marcado. |
| Novos usuários | **Função padrão** | Uma ou mais funções dadas aos usuários criados assim. | Igual ao anterior. |

## 2. Salvar e testar

1. Clique em **Salvar**, na barra que aparece na parte de baixo quando algo muda; **Descartar** desfaz as alterações.
2. Para conferir, entre pelo provedor em outra sessão do navegador. Não há botão **Testar conexão** para o OAuth 2.0.

- Para desativar o OAuth 2.0, desligue **Ativar** e clique em **Salvar**. Com **Ativar** desligado, o Datafor salva sem verificar os campos obrigatórios.
- Se **Criar usuários no primeiro login** estiver desmarcado ao salvar, **Tipo de usuário padrão** e **Função padrão** também são apagados.

## 3. Botão de login na página de login do Datafor

Na página de login, os usuários também podem iniciar o login por OAuth 2.0 com um botão abaixo do formulário, que abre `/datafor/oauth2`. O botão tem a identificação do Google e só aparece quando se cumprem estas duas condições:

- O OAuth 2.0 está ativado para o locatário da página de login. Um locatário sem configuração própria de OAuth 2.0 não mostra o botão.
- Em **Configurações › Geral › Marca › Página de login**, **Login com Google** está ativado e **Login único** não está desativado. **Login com Google** vem desativado até que um administrador o ative; veja [Identidade visual (white label)](/documentation/Console/Branding/#sign-in-page).

Ative o botão só se o seu provedor for o Google, já que ele traz o logo do Google. Com outros provedores, encaminhe os usuários diretamente para `https://your-server/datafor/oauth2`.

## 4. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| O provedor recusa o login | **ID do Cliente** ou **Segredo do Cliente** incorreto | Copie os dois de novo do provedor; use **Substituir** para informar outro segredo. |
| O provedor informa que o URI de redirecionamento não confere | O Datafor envia como `redirect_uri` o endereço da página em que o login começou, e esse endereço não está cadastrado no provedor | Cadastre `https://your-server/datafor/oauth2` e encaminhe os usuários para lá; veja [Cadastrar o Datafor no provedor de identidade](/documentation/System/Single-Sign-On/#register-datafor-at-the-identity-provider). |
| A troca do código falha | **Endpoint de token**, **Tipo de Concessão (Grant Type)** ou **Parâmetro do código de autorização** incorreto | Compare os valores com a documentação do provedor. |
| O login dá certo no provedor, mas o Datafor não encontra o usuário | **JSONPath do nome de usuário** não corresponde à resposta do UserInfo, ou o **Escopo (scope)** não inclui os dados necessários | Examine a resposta do UserInfo e ajuste o JSONPath ou os escopos. |
| Nenhum usuário é criado no Datafor no primeiro login | **Criar usuários no primeiro login** está desmarcado | Marque a opção, defina **Tipo de usuário padrão** e **Função padrão** e salve. |
