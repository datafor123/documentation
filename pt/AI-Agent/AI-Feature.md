---
source: 69356c1667
title: Ativar os recursos de IA
description: Ative o serviço do Agente de IA em Configurações › Agente de IA › Serviço de IA, defina as URLs pública e interna e confira se o Agente de IA abre.
---

# Ativar os recursos de IA

O Datafor usa o serviço do Agente de IA na análise por conversa da página Agente de IA, no insight de IA dos painéis, nos clientes de IA conectados por MCP e nos índices de conhecimento dos modelos de análise. Um administrador ativa o serviço e define os endereços dele em uma única página.

Na instalação padrão, o Agente de IA roda no servidor do Datafor, e os navegadores chegam a ele passando pelo Datafor:

![Os navegadores acessam o Tomcat na porta 28080; o Tomcat encaminha /datafor/ai para a API do Agente de IA na URL interna (padrão 127.0.0.1:28081/ai). O Agente de IA executa a API, um worker de roteamento, de 1 a 8 workers de análise e o servidor MCP na porta 38081, que os clientes de IA acessam com um token Bearer. O Agente de IA chama o Datafor em DATAFOR_URL com o cabeçalho X-Datafor-Agent-Secret, guarda seus dados no PostgreSQL incluído, na porta 25432, e chama os provedores de LLM e de embedding. O Datafor lê o mesmo DATAFOR_AGENT_SECRET em ai-agent/.env ou instance-secrets.env](./images/ai-agent-deployment-topology.svg)

## 1. Abrir as configurações do serviço de IA

1. Entre no Datafor com uma conta de administrador.
2. Abra **Configurações › Agente de IA › Serviço de IA**.

A página tem uma única seção, **Conexão do serviço**, e o botão **Salvar** no fim.

## 2. Ativar o serviço

Ative a chave **Ativar o agente de IA**. Enquanto ela está desativada, o Datafor não mostra **Agente de IA** no menu lateral nem o cartão **Agente de IA** na página **Início**.

Cada usuário também precisa de acesso à IA: em **Usuários**, use a chave **Agente de IA** da lista (no formulário do usuário, **Ativar AI Agent**). Quem não tem esse acesso e clica em **Agente de IA** vê a mensagem “Entre em contato com o administrador para habilitar a IA para este usuário” e continua na mesma página.

## 3. Definir os endereços do serviço

| Campo | Texto de ajuda na página | O que informar |
| --- | --- | --- |
| **URL pública** | “Endereço que os navegadores usam para acessar o agente de IA.” | A URL que os navegadores dos usuários conseguem acessar. |
| **URL interna** | “Endereço que o servidor Datafor usa para chamar o agente de IA; normalmente igual à URL pública.” | O mesmo endereço da URL pública, a menos que o servidor do Datafor precise usar outra rota, privada. |

Na instalação padrão, em que o Agente de IA roda no servidor do Datafor, os dois campos podem ficar vazios. Os navegadores usam então a **URL do site** (**Configurações › Acesso e integração › Endereço do site**) seguida de `ai`, por exemplo `https://bi.example.com/datafor/ai`, e o servidor do Datafor chama o Agente de IA em `http://127.0.0.1:28081/ai`. Defina em **URL do site** o endereço que os usuários abrem: com o valor de fábrica, `http://localhost:28080/datafor/`, o Agente de IA só funciona em um navegador aberto no próprio servidor. Veja [Endereço do site](/documentation/System/Site-Address/). O texto `http://localhost:28080/datafor/ai` que aparece nos campos é só um exemplo, não um valor a copiar em qualquer ambiente.

## 4. Salvar e conferir

1. Clique em **Salvar**. O botão só fica disponível depois que você altera algum valor.
2. Clique em **Agente de IA** no menu lateral, logo abaixo de **Início**.
3. Confira se a página **Agente de IA** abre e se a barra de ferramentas mostra **Novo Chat**, **Histórico**, **Connect AI**, **Perguntas frequentes**, **Operações** e **LLM**. **Perguntas frequentes**, **Operações** e **LLM** só aparecem para administradores.

Depois:

- Atribua os modelos de linguagem às etapas e defina o modelo de embedding: [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/).
- Confira os índices de conhecimento dos seus modelos de análise: [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- Se muitos usuários vão perguntar ao mesmo tempo, siga [Atender muitas perguntas ao mesmo tempo](/documentation/AI-Agent/Managing-High-Concurrency/). O número de workers é definido no arquivo `.env` do agente instalado, no servidor; as configurações desta página não mudam a capacidade de análise.

## 5. Agente de IA em outro servidor

Quando o Agente de IA roda em outro servidor, ou em qualquer lugar que não seja a pasta `ai-agent` da instalação padrão, ao lado da pasta `pentaho-solutions` do Datafor, faça também o seguinte:

1. Informe os endereços desse servidor em **URL pública** e **URL interna**.
2. Configure o mesmo segredo compartilhado no Agente de IA e no servidor do Datafor, para que os usuários que não são administradores possam usar os modelos configurados no Datafor. Veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| **Agente de IA** não aparece no menu lateral | Se **Ativar o agente de IA** está ativado e foi salvo. |
| Um usuário recebe “Entre em contato com o administrador para habilitar a IA para este usuário” | Libere o acesso à IA para ele em **Usuários**. |
| O Agente de IA não abre | Se o navegador consegue acessar a **URL pública** configurada. |
| A página carrega, mas as requisições de IA feitas pelo servidor falham | A **URL interna** e o acesso de rede entre os servidores. |
| **Salvar** está desativado | O formulário não tem alterações a salvar. |
| Os recursos de IA funcionam para administradores, e os outros usuários recebem erros de modelo | O segredo compartilhado falta ou é diferente no Agente de IA e no Datafor. Veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/). |
| O Agente de IA carrega, mas o título do progresso não muda até a resposta aparecer | O Datafor está atrás de um proxy reverso que retém o fluxo do Agente de IA em buffer. Desative o buffer para `/datafor/ai/`, como em [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). |
