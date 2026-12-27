---
source: 18d4ebc003
title: Visão geral do logon único (SSO)
description: Como funciona o login por LDAP, OAuth 2.0, SAML 2.0 e CAS no Datafor, que endereços cadastrar no provedor de identidade e o que acontece com os novos usuários e ao sair.
---

# Visão geral do logon único (SSO)

Com o logon único, as pessoas entram no Datafor com a conta que já têm no diretório ou no provedor de identidade da empresa, em vez de uma senha do Datafor. Esta página explica o que todos os métodos têm em comum. Os campos de cada método estão nas páginas de [LDAP](/documentation/System/LDAP/), [OAuth 2.0](/documentation/System/OAuth2-Authentication/), [SAML 2.0](/documentation/System/SAML2/) e [CAS](/documentation/System/CAS-Authentication/).

## A página Logon único

Abra **Configurações › Acesso e integração › Logon único**. Cada método tem um cartão na parte de cima. O cartão só aparece quando o plugin do método está instalado em `pentaho-solutions/system/`; a página em si aparece quando pelo menos um deles está instalado.

| Cartão | Plugin | Como os usuários entram |
| --- | --- | --- |
| **LDAP** | `datafor-ldap` | Na página de login do Datafor, com o nome de usuário e a senha do diretório |
| **OAuth 2.0** | `datafor-oauth2` | No provedor de identidade, e depois voltam ao Datafor |
| **SAML 2.0** | `datafor-saml` | No provedor de identidade SAML (IdP), e depois voltam ao Datafor |
| **CAS** | `datafor-cas` | No servidor CAS, e depois voltam ao Datafor |

Cada cartão mostra a situação do método: **Ativado**, **Desativado** (configurado, mas não ativado), **Não configurado** (o campo de endereço do método está vazio: **URL LDAP**, **Endpoint de autorização**, **URL SSO do IdP** ou **URL do servidor CAS**) ou **Desconhecido** (não foi possível ler a situação). Selecione um cartão para ver, abaixo dos cartões, as configurações daquele método. Se o método atual tiver alterações não salvas, o Datafor pede antes que você as salve ou descarte. Os cartões são atualizados cada vez que você salva.

Cada método tem a sua chave **Ativar**. Enquanto ela está desligada, os campos ficam esmaecidos. Em uma instalação com vários locatários, cada um tem as próprias configurações nesta página.

<div align="left"><img src="./images/settings-sso.png" alt="Página Logon único com os cartões LDAP, OAuth 2.0, SAML 2.0 e CAS, todos com Não configurado, e as configurações do LDAP abaixo" width="80%" /></div>

## Como funciona um login (OAuth 2.0, SAML 2.0, CAS)

OAuth 2.0, SAML 2.0 e CAS levam o navegador até o provedor de identidade e o trazem de volta. O LDAP não: o Datafor compara com o diretório o nome de usuário e a senha digitados na própria página de login.

![O navegador solicita uma página do Datafor sem sessão. O Datafor aplica as regras de caminho, guarda a página e redireciona para o provedor. O usuário entra ali, e o provedor devolve o navegador: no OAuth 2.0, ao redirect_uri com um código; no SAML 2.0, por POST a /datafor/saml/consumer; no CAS, à página com um ticket. O Datafor verifica o resultado, encontra ou cria o usuário, cria a sessão e abre a página solicitada](./images/sso-sign-in-sequence.svg)

1. **O Datafor decide se a requisição precisa do logon único.** Só uma requisição `GET` do navegador, sem sessão do Datafor, pode iniciar um login. O Datafor deixa passar a requisição sem mudá-la quando:
   - ela é de um arquivo estático (a última parte do endereço tem uma extensão que não é `.html` nem `.jsp`);
   - ela abre um [link de compartilhamento](/documentation/Embedded/Share-link/) ou vem de uma página aberta por um;
   - o endereço contém um item de **Caminhos sem logon único** ou um dos itens internos `/Login`, `/Logout` e `/saml/consumer`;
   - **Caminhos com logon único** tem itens, e o endereço não contém nenhum deles. Enquanto essa lista está vazia, todos os outros endereços passam pelo logon único.

   Um item se aplica quando aparece como texto no endereço da requisição, por exemplo `/plugin/datafor/api/integrate` ou `/api/repos`. Curingas como `*` não são aceitos. Se um endereço consta das duas listas, vale a dos caminhos sem logon único.
2. **O Datafor guarda a página solicitada e redireciona o navegador para o provedor**: no OAuth 2.0, para o **Endpoint de autorização**; no SAML 2.0, para a **URL SSO do IdP**; no CAS, para a **URL de login**.
3. **O usuário entra no provedor**, que devolve o navegador ao Datafor.
4. **O Datafor verifica o resultado e lê o nome de usuário.**
   - OAuth 2.0: o Datafor troca o código por um token de acesso no **Endpoint de token**, usa esse token para chamar o **Endpoint de UserInfo** e lê o nome de usuário com o **JSONPath do nome de usuário**.
   - SAML 2.0: o Datafor verifica a assinatura da resposta com o **Certificado de assinatura do IdP** e lê o **Atributo de Nome de Usuário**. Os atributos são lidos de todas as declarações de atributos da asserção, quer o provedor os envie como `xs:string`, quer como texto sem tipo.
   - CAS: o Datafor valida o ticket na **URL do servidor CAS** (protocolo CAS 2.0) e usa o nome de usuário que o CAS retorna. O endereço de serviço é o endereço solicitado, exatamente como o navegador o enviou, sem o `ticket`. Por isso, links de relatórios com caracteres codificados na query string, como `%20` ou `%2F`, são validados com o mesmo endereço para o qual o ticket foi emitido.
5. **O Datafor procura o usuário com esse nome de login** no locatário do endereço em que o login começou, e a sessão recebe o tipo de usuário, as funções e as permissões daquele locatário. Um usuário que não está ativo no Datafor não entra. Um usuário que não existe é criado quando **Criar usuários no primeiro login** está marcado (veja [Novos usuários](#new-users)); se não, ele não entra.
6. **O Datafor cria a sessão** e abre a página que o usuário tinha solicitado.

Se mais de um entre OAuth 2.0, SAML 2.0 e CAS estiver ativado, o Datafor tenta primeiro o CAS, depois o OAuth 2.0 e por fim o SAML 2.0. Ative só um deles.

::: tip Mantenha uma entrada com senha do Datafor
O endereço `https://your-server/datafor/Login` nunca passa pelo logon único. Se o provedor de identidade estiver fora do ar ou mal configurado, os administradores ainda podem entrar por ali com a senha do Datafor.
:::

## Cadastrar o Datafor no provedor de identidade

O provedor precisa conhecer os endereços para os quais devolve os usuários. Use o endereço em que os usuários abrem o Datafor.

| Método | Configuração no provedor | Valor |
| --- | --- | --- |
| OAuth 2.0 | URI de redirecionamento | O endereço da página do Datafor em que o login começou, sem a query string, por exemplo `https://bi.example.com/datafor/oauth2` (veja abaixo). |
| SAML 2.0 | Assertion Consumer Service (ACS) / URL de resposta, binding HTTP POST | `https://bi.example.com/datafor/saml/consumer` |
| SAML 2.0 | ID de entidade / identificador | O valor de **ID de entidade do SP**, por exemplo `bi` |
| CAS | Serviço (item do registro de serviços) | Um padrão que cubra todos os endereços do Datafor, por exemplo `^https://bi\.example\.com/datafor/.*`. O Datafor envia como serviço o endereço da página solicitada, sem o parâmetro `ticket`. |

**URI de redirecionamento do OAuth 2.0.** O Datafor envia como `redirect_uri` o endereço da página que o usuário abriu. A maioria dos provedores só aceita URIs cadastrados exatamente iguais; por isso, dê aos usuários um ponto de entrada fixo:

- Cadastre `https://bi.example.com/datafor/oauth2` e encaminhe os usuários para esse endereço na hora de entrar. Abrir `/datafor/oauth2` sempre inicia um login por OAuth 2.0, sejam quais forem as regras de caminho, e depois abre a página inicial do Datafor.
- Quem está sem sessão e abre outro endereço do Datafor, como um favorito ou o link de um relatório, começa o login a partir dele, e é esse endereço que vira o `redirect_uri`. Cadastre também esses endereços ou, se o provedor aceitar, use uma regra de prefixo ou com curinga, como `https://bi.example.com/datafor/*`.

### Protocolo e host dos endereços de retorno

O Datafor monta esses endereços a partir da requisição que recebe: o nome do host e a porta vêm da requisição, e o protocolo (`http` ou `https`), de `fully-qualified-server-url`, em `pentaho-solutions/system/server.properties`. A URL de ACS que o Datafor coloca na requisição de login do SAML é esse valor inteiro seguido de `saml/consumer`. O arquivo vem de fábrica com `http://localhost:28080/datafor/`. Portanto:

- Defina em `fully-qualified-server-url` o endereço público, por exemplo `https://bi.example.com/datafor/`, e reinicie o Datafor. Sem isso, os endereços de retorno do OAuth 2.0 e do CAS começam com `http://` mesmo que os usuários usem HTTPS, e as requisições SAML indicam uma URL de ACS em `localhost`.
- Atrás de um proxy reverso, repasse o cabeçalho `Host` original. Veja [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/).

A **URL do site**, na página [Endereço do site](/documentation/System/Site-Address/), não muda esses endereços.

## Novos usuários

Cada método tem o seu grupo **Novos usuários**:

| Campo | Efeito |
| --- | --- |
| **Criar usuários no primeiro login** | Quando entra alguém sem conta no Datafor, a conta é criada. O nome de login é o nome de usuário que vem do provedor. |
| **Tipo de usuário padrão** | Tipo de usuário das contas criadas assim, por exemplo `Reader`. Disponível só com **Criar usuários no primeiro login** marcado. |
| **Função padrão** | Uma ou mais funções dadas às contas criadas assim. A mesma condição. |

Esses valores só se aplicam na criação da conta. Quem já existe mantém o tipo de usuário e as funções que tem no Datafor; para mudá-los, use a página **Usuários**. Se **Criar usuários no primeiro login** estiver desmarcado ao salvar, **Tipo de usuário padrão** e **Função padrão** também são apagados. Sem a criação automática, crie os usuários no Datafor antes, com os mesmos nomes de login do provedor.

## Sair do Datafor

**Sair**, no menu do usuário, encerra a sessão do Datafor e mostra a página de login. A sessão no provedor de identidade continua aberta, e o Datafor não abre o endereço de logout do provedor. Enquanto ela durar, abrir uma página do Datafor que passa pelo logon único faz o usuário entrar de novo, sem que nada seja pedido. Para encerrar as duas sessões, é preciso sair também no provedor.

## Relatórios incorporados

Os links de compartilhamento nunca passam pelo logon único. Nos relatórios incorporados em outra aplicação, um token de incorporação autentica o usuário sem redirecionar para o provedor; além disso, as páginas de login de muitos provedores não podem ser mostradas dentro de um `iframe`. Veja [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/).

## Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| O provedor informa que o URI de redirecionamento ou a URL de resposta não confere | O endereço que o Datafor enviou não está cadastrado ou começa com `http://`, e o cadastrado é `https://` | Cadastre os endereços acima. Verifique `fully-qualified-server-url` em `server.properties` e reinicie. |
| As requisições SAML indicam `localhost` como URL de ACS | `fully-qualified-server-url` ainda tem o valor de fábrica | Defina o endereço público e reinicie. |
| O login dá certo no provedor, mas o usuário não entra no Datafor | O usuário não existe no Datafor e **Criar usuários no primeiro login** está desmarcado, o usuário não está ativo ou o nome de usuário lido do provedor está vazio | Crie ou ative o usuário, ou marque **Criar usuários no primeiro login**. Verifique **JSONPath do nome de usuário** ou **Atributo de Nome de Usuário**. |
| Uma página que deveria ser pública pede login, ou o contrário | Regras de caminho | Ajuste **Caminhos sem logon único** e **Caminhos com logon único**; um item se aplica quando aparece como texto no endereço. |
| O login nem começa | **Ativar** está desligado, as regras de caminho excluem o endereço, ou o navegador já tem uma sessão do Datafor | Verifique as configurações do método e teste em uma janela anônima do navegador. |
| Depois de **Sair**, o usuário entra de novo na mesma hora | A sessão no provedor continua ativa | Saia também no provedor. |
