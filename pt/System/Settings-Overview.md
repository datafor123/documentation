---
source: ca7484fe71
title: Visão geral das configurações
description: Onde fica cada página de administração na área Configurações do console.
---

# Visão geral das configurações

Os administradores abrem **Configurações** (ícone de engrenagem) no menu lateral. As páginas estão agrupadas como na tabela; uma página só aparece quando o plugin dela está instalado e incluído na licença.

| Grupo | Página | Para que serve | Guia |
| --- | --- | --- | --- |
| **Geral** | **Licença** | Ver e atualizar a licença, obter o código da máquina | [Licença e ativação](/documentation/System/License/) |
| | **Configuração do sistema** | Fuso horário da plataforma ou do locatário, padrões dos novos relatórios e modelos, limites de consulta, primeiro dia da semana | [Configuração do sistema](/documentation/System/System-Configuration/) |
| | **Marca** | Logo, nome do produto, cor da marca, página de login, título da página inicial, menu de ajuda | [Identidade visual (white label)](/documentation/Console/Branding/) |
| | **Componentes de extensão** | Enviar, publicar e desativar os seus próprios componentes de gráfico, baixar o kit de desenvolvimento | [Componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/) |
| **Acesso e integração** | **Logon único** | LDAP, OAuth 2.0, SAML 2.0 e CAS | [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/), [LDAP](/documentation/System/LDAP/), [Autenticação OAuth2](/documentation/System/OAuth2-Authentication/), [Autenticação SAML2](/documentation/System/SAML2/), [Autenticação CAS](/documentation/System/CAS-Authentication/) |
| | **Endereço do site** | O endereço público do servidor | [Endereço do site](/documentation/System/Site-Address/) |
| | **Tokens de incorporação (JWT)** | Login nos relatórios incorporados | [JSON Web Token (JWT)](/documentation/System/JWT/) |
| | **Acesso entre origens (CORS)** | Permitir que outros sites chamem o servidor a partir do navegador, por exemplo com o SDK | [Acesso entre origens (CORS)](/documentation/System/CORS/) |
| **Notificações** | **E-mail** | Definir o servidor SMTP usado por assinaturas e alertas, códigos de redefinição de senha e de cadastro, e resultado da aprovação de dados enviados | [Configuração do servidor de e-mail](/documentation/System/Mail-Server-Configuration/) |
| | **Plataformas de mensagens** | Conectar aplicativos do WeCom, DingTalk, Feishu, Slack ou Microsoft Teams para login, sincronização de contatos, perguntas no chat e envio de mensagens | [Plataformas de mensagens](/documentation/System/IM-Platforms/) |
| | **Canais de entrega** | Robôs de grupo, webhooks e canais de mensagem direta para assinaturas e alertas, e quem pode usá-los | [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| | **Assinaturas e alertas** | Status, assinaturas e alertas de todos os usuários, histórico de execuções, entrega padrão, limites e modelos de mensagem | [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) |
| **Dados** | **Drivers de banco de dados** | Enviar drivers JDBC | [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/) |
| | **Mecanismo de consulta** | Limites de consulta e exibição de valores especiais | [Mecanismo de consulta](/documentation/System/Query-Engine/) |
| | **Mapas** | Mapa de fundo padrão dos novos componentes de mapa e as chaves do Tianditu, do Google e do Mapbox | [Configurações de mapas](/documentation/Visualization/GIS-Map-Settings/) |
| **Agente de IA** | **Serviço de IA** | Conectar o Agente de IA e os modelos de linguagem | [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/) |
| | **Índices de conhecimento** | O que o Agente de IA aprendeu sobre cada modelo e quando isso é atualizado | [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| | **Configurações da plataforma** | Retenção dos registros do Agente de IA em todos os locatários; só para administradores da plataforma | [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| **Operações** | **Backup e restauração** | Fazer backup, agendar e restaurar | [Backup e restauração](/documentation/System/backup/) |
| | **Registro de auditoria** | Painéis de uso, registros pesquisáveis de logins, alterações e visualizações, e o que é registrado e por quanto tempo | [Registro de auditoria](/documentation/System/Audit-Log/) |
| | **Verificação de linhagem** | Relatórios com referências quebradas, modelos que nenhum relatório usa, métricas vinculadas a modelos excluídos; reconstrução dos dados de linhagem | [Verificação de linhagem](/documentation/Lineage/Lineage-Check/) |
| | **Integração com Git** | Conectar um repositório Git, mapear fontes de dados, implantar relatórios e modelos, reverter | [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/) |
| | **Multilocação** | Criar e gerenciar locatários | [Multilocação](/documentation/Multi-tenancy/Multi-tenancy/) |

Cada página tem endereço próprio (por exemplo, `#/settings/sso/ldap`). Por isso, ao recarregar o navegador você continua na mesma página, e o botão Voltar leva à página de configurações anterior.

As páginas de formulário salvam todas do mesmo jeito. São elas: Configuração do sistema, Marca, Logon único, Endereço do site, Acesso entre origens, E-mail, Mecanismo de consulta, Mapas, Serviço de IA e as abas **Configurações** de Assinaturas e alertas e de Registro de auditoria. Assim que você altera algo, uma barra na parte de baixo mostra *n alterações não salvas*, com **Descartar** e **Salvar**. Um valor que volta ao original sai da conta, e, se a validação falhar ao salvar, a página rola até o primeiro campo com erro. Sair da página, trocar de aba dentro dela ou fechar ou recarregar a aba do navegador com alterações não salvas pede confirmação.

As páginas em que se edita por janelas ou chaves (Licença, Tokens de incorporação, Canais de entrega, Drivers de banco de dados, Índices de conhecimento, Backup, Multilocação) salvam cada alteração separadamente; **Verificação de linhagem** não tem nada a salvar. Em janelas com menos de 1.280 px de largura, o segundo nível da navegação vira uma lista no alto da página.

Nomes de antes da versão 10.00: *Marca branca* agora é **Marca**; *Índices Vetoriais*, **Índices de conhecimento**; a página OLAP, **Mecanismo de consulta**; a página JDBC, **Drivers de banco de dados**. LDAP, OAuth2, SAML2 e CAS são cartões da página **Logon único**, e *Tarefas Vetoriais* virou a coluna **Agendamento** de Índices de conhecimento.
