---
source: d263c805a0
title: Visão geral do Agente de IA
description: O que o Agente de IA do Datafor faz, como funciona e quais limites respeita.
---

# Visão geral do Agente de IA

## 1. O agente em uma frase

O Agente de IA do Datafor é um assistente de análise que trabalha sobre os modelos de dados e as permissões do Datafor. Você pergunta com as suas palavras, ele responde com gráficos, tabelas e conclusões apoiadas em evidências, e você pode continuar perguntando.

Três compromissos o separam de um chatbot de uso geral:

- **Só usa os dados que você pode ver.** O que você não vê no Datafor, o agente também não vê.
- **Não inventa.** Se uma métrica ou definição não existe no modelo de dados, ele não a cria; quando algo não pode ser feito, avisa.
- **Todo número tem origem.** Cada valor de uma resposta vem de uma consulta que foi de fato executada.

O agente não é uma ferramenta de monitoramento automático nem de redação de relatórios, e também não é um atalho para chegar ao banco de dados sem passar pelas permissões do BI.

## 2. O que ele já faz

### 2.1 Responder a perguntas

| Tipo de pergunta | Exemplo |
| --- | --- |
| Consultar um valor | Quais são as vendas deste ano por linha de produto? |
| Comparar | Este ano em relação ao ano passado; canais online em relação aos físicos |
| Classificar | Os 10 maiores clientes em vendas no último trimestre |
| Participação | Quanto cada região representa nas vendas totais |
| Tendência | Gross Margin nos últimos 12 meses |
| Filtro ou limite | Produtos com Gross Margin abaixo de 10% |
| Contagem | Quantos clientes diferentes fizeram pedidos no mês passado? |
| Razões e médias | Taxa de custo por mês comparada com o ano passado; gasto médio por cliente |
| Explicar uma variação | Por que a Net Sales caiu neste trimestre? Que lojas causaram a queda? |
| Perguntar por uma definição | “Como a Net Sales é calculada?” explica a definição sem executar consulta |

### 2.2 Onde continuar

| Para | Veja |
| --- | --- |
| Fazer perguntas no portal: escolha do modelo, decomposição de variações, análises em várias etapas, pedidos de esclarecimento, visualizações, exportação e **Adicionar à página** | [Agente de IA](/documentation/AI-Agent/AI-Chat/) |
| Explicar os dados de um painel ou de uma página de relatório | [Componente Insight de IA](/documentation/AI-Agent/Insight-Component/) |
| Consultar o Datafor no Claude Desktop, no Claude Code, no Codex e em outros clientes MCP | [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/) |
| Descrever um painel no Claude ou no ChatGPT e receber um relatório do Datafor ligado aos dados | [Montar painéis no Claude e no ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/) |
| Ativar o Agente de IA e liberar o acesso dos usuários | [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/) |
| Atribuir os modelos de linguagem às etapas e definir o modelo de embedding | [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/) |
| Criar e acompanhar os índices de conhecimento | [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| Definir cotas de perguntas e acompanhar o uso | [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| Manter as perguntas da tela de boas-vindas | [Perguntas frequentes de um modelo](/documentation/AI-Agent/Common-Questions/) |
| Tornar as respostas mais precisas | [Melhorar as respostas do Agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/) |
| Governar as definições de métricas que o agente deve seguir | [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/) |

Em todos esses pontos de entrada valem as mesmas permissões, as mesmas consultas governadas e as mesmas regras.

## 3. Como o agente funciona

<div align="left"><img src="./images/agent-architecture-overview.svg" alt="Como funciona o Agente de IA do Datafor, do ponto de vista do usuário" width="100%" /></div>

De cima para baixo, uma pergunta passa por estas camadas:

1. **Pontos de entrada**: o Agente de IA no portal, o insight de IA nos painéis, os aplicativos com o Datafor incorporado e os clientes de IA. Por trás dos quatro está o mesmo agente.
2. **Agente de IA (entender, planejar, explicar)**: a camada em que o modelo de linguagem trabalha. Ele entende a pergunta, escolhe o modelo de dados quando você não escolheu, associa as suas palavras às métricas, dimensões e valores do modelo e decide entre uma consulta única e algumas etapas. Com os resultados, escreve os insights, aponta as evidências e os limites e sugere perguntas de acompanhamento. O serviço de LLM é externo e escolhido pelo administrador.
3. **Fronteira governada**: a IA só propõe a intenção da consulta, de forma estruturada; nunca escreve SQL nem MDX. Os metadados que ela recebe já foram filtrados pelas suas permissões, e é o Datafor que compila, valida e executa a consulta. Por mais capaz que a IA seja, ela não ultrapassa as suas permissões nem muda a forma de calcular os dados.
4. **Plataforma de BI do Datafor**: o modelo semântico, as permissões, o mecanismo de consulta, a biblioteca de métricas, os painéis e os relatórios.
5. **Dados da empresa**: bancos de dados, data warehouses e sistemas de negócio. O agente nunca se conecta a eles; todo acesso aos dados passa pelo Datafor.

## 4. O que garante a confiança

| Compromisso | Como é cumprido |
| --- | --- |
| Exatamente as suas permissões | Os metadados e os resultados que o agente recebe já vêm filtrados pelas suas permissões no Datafor. Não há outro caminho até os dados. A escolha automática do modelo só considera os que você pode ver e nunca cita os outros. |
| Nada inventado | Só entram métricas, dimensões e valores que existem no modelo. Quando uma expressão não encontra correspondência, o agente diz isso, em vez de escolher algo parecido. |
| Rastreável | Cada número corresponde a uma consulta executada, e as citações de um insight apontam para a célula exata. |
| Nada roda sem autorização | A IA nunca escreve SQL nem MDX. O Datafor compila, valida e executa todas as consultas, dentro da política de complexidade da plataforma. |
| Dados usados só para responder | O LLM recebe apenas os metadados e os resultados agregados de que a pergunta precisa, e nada é usado para treinamento. Quem decide que serviço de modelo usar é o administrador. |
| Cuidado com as palavras | Correlação nunca é apresentada como causa: a decomposição de uma variação mostra contribuições, não motivos. O agente não faz previsões, a menos que o modelo já tenha dados de plano ou orçamento. |
| Limites declarados | A leitura da pergunta, inclusive a data de referência, aparece em **Detalhes técnicos**, e o que limita a resposta fica em **Limitações**. |

## 5. Limites atuais

Para você não insistir à toa, isto é o que o agente ainda não faz, ou faz só em parte:

| Situação | Hoje | Sugestão |
| --- | --- | --- |
| Mapas | São desenhados sobre um mapa base que você mesmo escolhe; as regiões que não estão nesse mapa são indicadas abaixo dele. Quando o Agente de IA está incorporado em outro site, as respostas mostram só tabelas e cartões de KPI | Para ter um mapa sempre à mão, use um gráfico de mapa em um painel |
| Distribuição de valores e histogramas (por exemplo, pedidos por faixa de peso) | Não há suporte | Use um histograma em um painel |
| Um relatório completo a partir de um único pedido | Não há suporte | Use a ação rápida **Gerar relatório complexo** ou pergunte passo a passo |
| Previsão | O agente não faz previsões | Compare com dados de plano ou orçamento que já existam no modelo |
| Atribuição e causa | Perguntas sobre variações recebem a decomposição das contribuições em até três dimensões e, nas métricas declaradas como razão ou diferença, a separação por fator. Contribuição não é causa, e o agente não afirma causas que estejam fora dos dados. | Cite na pergunta as dimensões ou os fatores que interessam |
| Razões sem numerador e denominador declarados (por exemplo, uma fórmula com `*100` ou com uma função) | A comparação entre períodos e a decomposição dessa razão podem ficar parciais | Peça ao autor do modelo que escreva a razão como numerador / denominador; veja [Escrever proporções como numerador e denominador](/documentation/Model/Business-Semantics-for-AI/#write-ratios-as-numerator-and-denominator) |
| Vários modelos de dados ao mesmo tempo | Uma conversa trabalha com um modelo de dados, que pode ser escolhido automaticamente a partir da pergunta | Troque o modelo no seletor ou abra um **Novo Chat** |
| Análises longas, em várias etapas | As etapas de consulta param no limite de tempo (180 segundos no Agente de IA); o que terminou volta como resposta parcial | Restrinja a pergunta ou trate uma dimensão de cada vez |
| Problemas nos próprios dados | O agente não corrige, não completa nem redefine dados | Siga o processo de governança de dados da empresa |
| Perguntas combinadas muito complexas | O agente pode sugerir dividir a pergunta em duas | Em geral, isso resolve |

A qualidade do modelo de dados é o teto da qualidade das respostas. O agente acerta quando há nomes de campos legíveis, sinônimos nas descrições, hierarquias de tempo completas e valores bem formados. Esse trabalho é feito no modelo semântico do Datafor; o agente não substitui a modelagem. Veja [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).

## 6. Relatar um problema

Se uma resposta estiver errada, incompleta ou parecer estranha, envie ao administrador três coisas: **a pergunta como você a escreveu, a hora aproximada e uma captura de tela da resposta**, com **Detalhes técnicos** aberto. Isso é suficiente para localizar o problema.

## Veja também

- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Segurança de dados](/documentation/Datasource/Data-Security/)
