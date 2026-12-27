---
source: 4e5d2e3238
title: Autenticação SAML2
description: Permita que os usuários entrem no Datafor por um provedor de identidade SAML 2.0, configurado na página Logon único.
---

O SAML 2.0 é configurado em **Configurações › Acesso e integração › Logon único**. A página, o fluxo de login, os endereços a cadastrar no provedor e as opções de **Novos usuários** estão explicados em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/).

## 1. Cadastrar o Datafor no provedor de identidade

No seu IdP, crie uma aplicação (provedor de serviços) para o Datafor com estes valores:

| Configuração no IdP | Valor |
| --- | --- |
| Assertion Consumer Service (ACS) / URL de resposta | `https://your-server/datafor/saml/consumer` (binding HTTP POST) |
| ID de entidade / identificador | O mesmo valor que você informa em **ID de entidade do SP**, por exemplo `bi` |

Use o endereço em que os usuários abrem o Datafor, com a porta, se não for a padrão, por exemplo `http://your-server:28080/datafor/saml/consumer`. Nas requisições de login, o Datafor envia como URL de ACS o valor de `fully-qualified-server-url`, do arquivo `pentaho-solutions/system/server.properties`, seguido de `saml/consumer`. Portanto, defina nesse arquivo o mesmo endereço público e reinicie o Datafor (veja [Protocolo e host dos endereços de retorno](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)). Depois do login, o Datafor devolve o usuário à página que ele tinha solicitado.

## 2. Configurações do SAML 2.0

Selecione o cartão **SAML 2.0** (“Login por um provedor de identidade SAML”). Os campos marcados com * são obrigatórios enquanto **Ativar** está ligado. Os valores do IdP vêm do seu provedor de identidade (por exemplo, Microsoft Entra ID / Azure AD ou Okta).

| Seção | Campo | O que informar | Observações |
| --- | --- | --- | --- |
| Provedor de identidade (IdP) | **Ativar** | Ligue para usar o login por SAML 2.0. | Ligue antes de preencher os outros campos. |
| Provedor de identidade (IdP) | **URL SSO do IdP** * | URL de logon único do IdP, por exemplo `https://login.microsoftonline.com/<tenant-id>/saml2`. | Enquanto está vazio, o cartão mostra **Não configurado**. |
| Provedor de identidade (IdP) | **ID de entidade do IdP** * | ID de entidade do IdP, por exemplo `https://sts.windows.net/<tenant-id>/`. | |
| Provedor de identidade (IdP) | **Certificado de assinatura do IdP** * | Certificado X.509 com que o IdP assina as respostas. | Cole-o com as linhas `-----BEGIN CERTIFICATE-----` e `-----END CERTIFICATE-----`. |
| Provedor de serviços (SP) | **ID de entidade do SP** * | ID de entidade do Datafor cadastrado no IdP, por exemplo `bi`. | Precisa ser igual ao da configuração do IdP. O Datafor recusa uma resposta cuja audiência seja outro ID de entidade. |
| Provedor de serviços (SP) | **Diferença de Relógio Permitida** * | Diferença de horário tolerada entre o Datafor e o IdP, em minutos, por exemplo `2`. | Vale para o período de validade da resposta SAML. `0` equivale a `2`. |
| Mapeamento de atributos do usuário | **Atributo de Nome de Usuário** * | Atributo da asserção que traz o nome de usuário, por exemplo `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name`. | É lido de qualquer declaração de atributos (attribute statement), como `xs:string` ou texto sem tipo. |
| Mapeamento de atributos do usuário | **Atributo de E-mail** | Atributo que traz o endereço de e-mail, por exemplo `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress`. | |
| Mapeamento de atributos do usuário | **Atributo de Nome** | Atributo que traz o nome completo, por exemplo `http://schemas.microsoft.com/identity/claims/displayname`. | |
| Gerenciamento de URLs | **Caminhos sem logon único** | Caminhos que nunca passam pelo logon único. | Um caminho por linha, ou separados por vírgulas. |
| Gerenciamento de URLs | **Caminhos com logon único** | Caminhos que sempre passam pelo logon único. | Um caminho por linha, ou separados por vírgulas. |
| Novos usuários | **Criar usuários no primeiro login** | Marque para criar o usuário no Datafor automaticamente na primeira vez que alguém entrar pelo IdP. | |
| Novos usuários | **Tipo de usuário padrão** | Tipo dos usuários criados assim, por exemplo `Reader`. | Disponível só com **Criar usuários no primeiro login** marcado. |
| Novos usuários | **Função padrão** | Uma ou mais funções dadas aos usuários criados assim. | Igual ao anterior. |

O Datafor só aceita uma resposta SAML assinada com o certificado do IdP, dentro do período de validade, com o **ID de entidade do SP** como audiência e que ainda não tenha sido usada.

## 3. Salvar e testar

1. Clique em **Salvar**, na barra que aparece na parte de baixo quando algo muda; **Descartar** desfaz as alterações.
2. Para conferir, entre pelo IdP em outra sessão do navegador. Não há botão **Testar conexão** para o SAML 2.0.

- Para desativar o SAML 2.0, desligue **Ativar** e clique em **Salvar**. Com **Ativar** desligado, o Datafor salva sem verificar os campos obrigatórios.
- Se **Criar usuários no primeiro login** estiver desmarcado ao salvar, **Tipo de usuário padrão** e **Função padrão** também são apagados.

## 4. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| A resposta SAML é recusada | **URL SSO do IdP**, **ID de entidade do IdP** ou **Certificado de assinatura do IdP** incorreto | Copie de novo os valores dos metadados do IdP; cole o certificado completo, com as linhas BEGIN e END. |
| O IdP não reconhece o Datafor | **ID de entidade do SP** é diferente do valor cadastrado no IdP | Use o mesmo ID de entidade dos dois lados. |
| O IdP informa que a URL de resposta é inválida | A URL de ACS cadastrada no IdP não é a do Datafor | Cadastre `https://your-server/datafor/saml/consumer` com o endereço que os usuários realmente usam. |
| Toda tentativa de login volta para a página de login do Datafor | A resposta foi recusada: certificado errado, validade vencida ou emitida para outro ID de entidade | Procure `SAML sign-in refused` em `tomcat/logs/datafor.log`; a linha informa o motivo. |
| O log informa que a asserção expirou ou ainda não é válida | Os relógios do Datafor e do IdP marcam horas diferentes | Sincronize os relógios dos servidores ou aumente a **Diferença de Relógio Permitida**. |
| Faltam o nome de usuário, o e-mail ou o nome | Os nomes dos atributos não correspondem aos da asserção | Compare **Atributo de Nome de Usuário**, **Atributo de E-mail** e **Atributo de Nome** com os atributos que o IdP envia. |
| Nenhum usuário é criado no Datafor no primeiro login | **Criar usuários no primeiro login** está desmarcado | Marque a opção, defina **Tipo de usuário padrão** e **Função padrão** e salve. |
