---
source: c40e2286e0
title: Endereço do site
description: Defina a URL do site, o endereço público único do servidor do Datafor, usado para montar os endereços dos locatários, os links das mensagens, os endereços dos aplicativos de mensagens e o endereço padrão do Agente de IA.
---

# Endereço do site

A **URL do site** é o endereço em que as pessoas abrem o Datafor. Defina-a quando o servidor já tiver o nome de host definitivo, por exemplo depois de colocá-lo atrás de um proxy reverso.

Existe uma única URL do site para o servidor inteiro. Só os administradores do locatário padrão veem esta página. Os administradores dos outros locatários não a veem, e nesses locatários vale a URL definida para o servidor.

## Definir a URL do site

1. Abra **Configurações › Acesso e integração › Endereço do site**.
2. Em **URL do site**, informe o endereço que os usuários digitam no navegador, com o caminho `/datafor/`, por exemplo `https://bi.example.com/datafor/`.
3. Clique em **Salvar**.

Se faltar a `/` no final, o Datafor a acrescenta. Enquanto nenhum valor é salvo, o campo mostra o `fully-qualified-server-url` do arquivo `pentaho-solutions/system/server.properties`, que vem de fábrica como `http://localhost:28080/datafor/`. O valor fica no repositório e vale sem reiniciar o servidor. Os valores que os locatários salvaram antes da versão 10.02 são ignorados.

## Onde ela é usada

| Onde | Endereço montado com a **URL do site** |
| --- | --- |
| Lista de **Multilocação** | O endereço de cada locatário: **URL do site** seguida de `t/<tenant id>`, por exemplo `https://bi.example.com/datafor/t/tenant16`. Veja [Multilocação](/documentation/Multi-tenancy/Multi-tenancy/). |
| Agente de IA | Enquanto a **URL pública** em **Configurações › Agente de IA › Serviço de IA** está vazia, os navegadores chegam ao Agente de IA pela **URL do site** seguida de `ai`, por exemplo `https://bi.example.com/datafor/ai`. Veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/). |
| **Plataformas de mensagens** | Os endereços de callback, da página inicial do aplicativo e de redirecionamento que você informa no WeCom, no DingTalk e no Feishu, por exemplo `https://bi.example.com/datafor/plugin/datafor-im/api/sso/dingtalk/<app id>/start`, os links dos cartões enviados nas mensagens e o pacote do aplicativo do Teams. Veja [Plataformas de mensagens](/documentation/System/IM-Platforms/#addresses-to-enter-in-the-platform). |
| Assinaturas e alertas | Os links **Abrir o relatório** e os links dos anexos nas mensagens; em um locatário, **URL do site** seguida de `t/<tenant id>/` |
| Links de compartilhamento | Os links copiados da janela de um compartilhamento, inclusive o código de incorporação |

Com o valor de fábrica, esses endereços apontam para `localhost` e só funcionam no próprio servidor. O administrador de um locatário pode notar isso, por exemplo, pelo aviso da página de plataformas de mensagens de que os aplicativos de mensagens e os celulares não conseguem acessar o endereço do site. Nesse caso, ele precisa pedir a mudança ao administrador do sistema.

O campo **Domínios confiáveis**, que ficava nesta página, está agora em [Acesso entre origens (CORS)](/documentation/System/CORS/#settings) e é definido por locatário.

## Configurações relacionadas em server.properties

O `fully-qualified-server-url`, no arquivo `server.properties`, é outra configuração, lida pelo Datafor ao iniciar. É dela que o logon único tira o protocolo dos endereços de retorno e que o SAML 2.0 monta a URL de ACS (veja [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)). Ao implantar o Datafor atrás de um proxy reverso, defina o mesmo endereço público nos dois lugares: no arquivo, como explica [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/), e na **URL do site**, nesta página.
