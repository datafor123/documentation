---
source: 3287eccdea
title: Autenticação CAS
description: Permita que os usuários entrem no Datafor por um servidor CAS, configurado na página Logon único.
---

O CAS é configurado em **Configurações › Acesso e integração › Logon único**. A página, o fluxo de login, os endereços a cadastrar no provedor e as opções de **Novos usuários** estão explicados em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/).

## 1. Configurações do CAS

Selecione o cartão **CAS** (“Login por um servidor CAS”). Os campos marcados com * são obrigatórios enquanto **Ativar** está ligado.

| Seção | Campo | O que informar | Observações |
| --- | --- | --- | --- |
| Servidor | **Ativar** | Ligue para usar o login por CAS. | Ligue antes de preencher os outros campos. |
| Servidor | **Tipo de servidor CAS** | A implementação de CAS do seu servidor. | Por enquanto, `jasig` (Jasig/Apereo CAS) é o único tipo aceito. |
| Endereços | **URL do servidor CAS** * | Ponto de entrada do servidor CAS, por exemplo `http://127.0.0.1:8080/cas`. | Enquanto está vazio, o cartão mostra **Não configurado**. |
| Endereços | **URL de logout** * | Endereço de logout do CAS, por exemplo `http://127.0.0.1:8080/cas/logout`. | É obrigatório, mas o **Sair** do Datafor não leva os usuários até ele; veja [Sair do Datafor](/documentation/System/Single-Sign-On/#logout). |
| Endereços | **URL de login** * | Endereço de login do CAS, para onde vão os usuários não autenticados, por exemplo `http://127.0.0.1:8080/cas/login`. | |
| Regras de caminho | **Caminhos sem logon único** | Caminhos que nunca passam pelo logon único, por exemplo `/plugin/datafor-modeler/api,/Login`. | Um caminho por linha, ou separados por vírgulas. A regra se aplica quando a URL da requisição contém o caminho. |
| Regras de caminho | **Caminhos com logon único** | Caminhos que sempre passam pelo logon único. | Um caminho por linha, ou separados por vírgulas. A regra se aplica quando a URL da requisição contém o caminho. |
| Novos usuários | **Criar usuários no primeiro login** | Marque para criar o usuário no Datafor automaticamente na primeira vez que alguém entrar pelo CAS. | |
| Novos usuários | **Tipo de usuário padrão** | Tipo dos usuários criados assim, por exemplo `Creator`. | Disponível só com **Criar usuários no primeiro login** marcado. |
| Novos usuários | **Função padrão** | Uma ou mais funções dadas aos usuários criados assim. | Igual ao anterior. |

## 2. Autorizar o Datafor no servidor CAS

O CAS só emite tickets para os serviços que conhece. Cadastre o Datafor no registro de serviços do servidor CAS com um padrão que cubra o endereço em que os usuários abrem o Datafor, por exemplo `^https?://your-server(:28080)?/datafor/.*`. Sem esse cadastro, a página de login do CAS recusa a requisição como serviço não autorizado.

O Datafor envia como serviço o endereço solicitado, sem o parâmetro `ticket` e com a query string exatamente como veio do navegador. Por isso, o padrão precisa aceitar query strings.

## 3. Salvar e testar

1. Clique em **Salvar**, na barra que aparece na parte de baixo quando algo muda; **Descartar** desfaz as alterações.
2. Para conferir, entre pelo CAS em outra sessão do navegador. Não há botão **Testar conexão** para o CAS.

- Para desativar o CAS, desligue **Ativar** e clique em **Salvar**. Com **Ativar** desligado, o Datafor salva sem verificar os campos obrigatórios.
- Se **Criar usuários no primeiro login** estiver desmarcado ao salvar, **Tipo de usuário padrão** e **Função padrão** também são apagados.

## 4. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| O login pelo CAS falha | **URL do servidor CAS**, **URL de login** ou **URL de logout** incorreta | Compare os endereços com os do seu servidor CAS. |
| O CAS informa que o serviço é desconhecido ou não autorizado | O Datafor não está cadastrado no servidor CAS | Adicione um serviço que cubra o endereço do Datafor (veja a seção 2). |
| Os usuários ficam indo e voltando entre o Datafor e a página de login do CAS | Configuração de sessão do CAS | Verifique as configurações de sessão no servidor CAS. |
| Uma página que deveria ser pública pede login, ou o contrário | Regras de caminho | Ajuste **Caminhos sem logon único** e **Caminhos com logon único**. |
| Nenhum usuário é criado no Datafor no primeiro login | **Criar usuários no primeiro login** está desmarcado | Marque a opção, defina **Tipo de usuário padrão** e **Função padrão** e salve. |
