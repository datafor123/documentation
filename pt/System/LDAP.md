---
source: ad24ca69df
title: LDAP
description: Permita que os usuários entrem no Datafor com a conta que têm no diretório LDAP. A configuração fica na página Logon único.
---

O LDAP é configurado em **Configurações › Acesso e integração › Logon único**. A página, os outros métodos de login e as opções de **Novos usuários** estão explicados em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/).

<div align="left"><img src="./images/settings-sso.png" alt="Página Logon único com o cartão LDAP selecionado e, abaixo, as configurações do servidor LDAP" width="80%" /></div>

## 1. Configurações do LDAP

Selecione o cartão **LDAP** (“Login com conta de diretório e senha”). Os campos marcados com * são obrigatórios enquanto **Ativar** está ligado.

| Seção | Campo | O que informar | Observações |
| --- | --- | --- | --- |
| Servidor | **Ativar** | Ligue para usar o login por LDAP. | Ligue antes de preencher os outros campos. |
| Servidor | **URL LDAP** * | Endereço do servidor de diretório, com protocolo e porta, por exemplo `ldap://127.0.0.1:389` ou um endereço `ldaps://`. | Enquanto está vazio, o cartão mostra **Não configurado**. |
| Servidor | **Fábrica de contexto (JNDI)** * | `com.sun.jndi.ldap.LdapCtxFactory` | É a única opção e já vem selecionada. |
| Autenticação | **Método de Autenticação** * | **Autenticação Simples** ou **Autenticação Anônima**. | |
| Autenticação | **DN de vinculação** | DN da conta com que o Datafor se conecta ao diretório, por exemplo `cn=admin,dc=example,dc=com`. | |
| Autenticação | **Senha de vinculação** | Senha da conta de **DN de vinculação**. | |
| Novos usuários | **Padrão de DN do usuário** * | Modelo que monta o DN do usuário a partir do nome digitado no login, por exemplo `cn=${username},dc=example,dc=com`. | `${username}` é trocado pelo nome de login. |
| Novos usuários | **Criar usuários no primeiro login** | Marque para criar o usuário no Datafor automaticamente na primeira vez que alguém do diretório entrar. | |
| Novos usuários | **Tipo de usuário padrão** | Tipo dos usuários criados assim, por exemplo `Reader`. | Disponível só com **Criar usuários no primeiro login** marcado. |
| Novos usuários | **Função padrão** | Uma ou mais funções dadas aos usuários criados assim. | Igual ao anterior. |

## 2. Testar e salvar

1. Clique em **Testar conexão**, no fim das configurações de **Autenticação**, para verificar a conexão com o servidor LDAP usando os valores que estão no formulário; não é preciso salvar antes. O botão só fica disponível enquanto **Ativar** está ligado. Se der certo, aparece **Validação bem-sucedida**; se não, aparece o erro.
2. Clique em **Salvar**, na barra que aparece na parte de baixo quando algo muda; **Descartar** desfaz as alterações.

- Para desativar o LDAP, desligue **Ativar** e clique em **Salvar**. Com **Ativar** desligado, o Datafor salva sem verificar os campos obrigatórios.
- Se **Criar usuários no primeiro login** estiver desmarcado ao salvar, **Tipo de usuário padrão** e **Função padrão** também são apagados.

## 3. O que acontece no login

Os usuários digitam o nome e a senha do diretório na página de login do Datafor. O Datafor monta o DN do usuário com o **Padrão de DN do usuário** e se autentica no diretório com esse DN e a senha digitada, pelo **Método de Autenticação**. A partir daí:

- **Quem define as permissões é a conta do Datafor.** O Datafor procura o usuário com o mesmo nome de login no locatário a que a página de login pertence, e a pessoa recebe o tipo de usuário e as funções dessa conta. As funções não são lidas do diretório. Em cada locatário valem as configurações de LDAP e as contas dele.
- **Uma conta desativada é recusada**, mesmo que o diretório aceite a senha.
- **Um usuário sem conta no Datafor** ganha uma quando **Criar usuários no primeiro login** está marcado, com o **Tipo de usuário padrão** e a **Função padrão**. Desde a versão 11.00, essa conta não guarda a senha do diretório como senha do Datafor: ela recebe uma senha aleatória, e a pessoa só entra pelo LDAP. Sem a criação automática, o login falha; crie a conta antes, com o mesmo nome de login.
- **Quando o diretório recusa a senha**, o Datafor tenta a senha própria da conta. Por isso, as contas criadas no Datafor, como `admin`, continuam entrando com a senha do Datafor.
- **Autenticação Anônima** não consegue confirmar uma senha; enquanto ela está selecionada, o login por LDAP é recusado. Para o login, use **Autenticação Simples**.

## 4. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| **Testar conexão** não chega ao servidor | **URL LDAP**, porta ou protocolo incorretos, ou um firewall no caminho | Verifique o endereço e se o servidor do Datafor alcança a porta do diretório. |
| **Testar conexão** informa um erro de autenticação | **DN de vinculação** ou **Senha de vinculação** incorretos, ou **Método de Autenticação** errado | Verifique a conta de vinculação, ou use **Autenticação Anônima** se o diretório permitir. |
| Os usuários não conseguem entrar | **Padrão de DN do usuário** não corresponde à estrutura do diretório | Compare o padrão com o DN real de um usuário no diretório. |
| Nenhum usuário é criado no Datafor no primeiro login | **Criar usuários no primeiro login** está desmarcado | Marque a opção, defina **Tipo de usuário padrão** e **Função padrão** e salve. |
| Um usuário do diretório é recusado mesmo com a senha certa | A conta do Datafor está desativada, ou o **Método de Autenticação** é **Autenticação Anônima** | Ative a conta na página **Usuários** ou mude para **Autenticação Simples**. |
| Uma conta criada no primeiro login por LDAP não consegue entrar com senha depois que o LDAP é desativado | Essas contas não têm uma senha do Datafor utilizável | Defina uma senha para o usuário na página **Usuários**. |
