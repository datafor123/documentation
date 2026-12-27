---
source: a6e7508a5c
title: Agente de IA
description: Pergunte sobre os seus dados no Agente de IA, escolhendo ou não um modelo de análise, e entenda a decomposição de variações, as respostas parciais e as mensagens.
---

# Agente de IA

A página **Agente de IA** é a análise por conversa do Datafor em tela cheia (na interface em inglês, chamava-se *AI Assistant* antes da versão 10.02). Você pergunta com as suas palavras, e a resposta vem de uma consulta governada sobre um modelo de análise, sempre com as suas permissões de dados.

## 1. Abrir o Agente de IA

Clique em **Agente de IA** no menu lateral, logo abaixo de **Início**. O cartão **Agente de IA** da página **Início** abre a mesma página.

**Agente de IA** só aparece depois que um administrador ativa o serviço de IA. Quem não tem acesso à IA e clica ali vê “Entre em contato com o administrador para habilitar a IA para este usuário” e continua na mesma página.

<div align="left"><img src="./images/ai-welcome-toolbar.png" alt="Tela de boas-vindas do Agente de IA com os botões Novo Chat, Histórico, Perguntas frequentes, Operações e LLM na barra de ferramentas" width="100%" /></div>

| Botão da barra de ferramentas | Para que serve |
| --- | --- |
| **Novo Chat** | Iniciar outra conversa. |
| **Histórico** | Reabrir uma conversa anterior. |
| **Perguntas frequentes**, **Operações**, **LLM** | Só para administradores; veja a seção 9. |

Quando o agente aparece como painel lateral, essas funções são botões com ícones, por exemplo **Limpar chat**.

Para usar o Datafor a partir de um cliente de IA, como Claude Desktop, Claude Code ou Codex, crie um token pessoal em **Minha conta › Tokens pessoais**; veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/).

## 2. Escolher o modelo de análise ou deixar que o agente escolha

O seletor de modelo fica no alto do campo de pergunta. O primeiro item, **Modelo automático**, já vem selecionado, e o campo mostra “Pergunte diretamente; o modelo de análise é escolhido a partir da pergunta”.

<div align="left"><img src="./images/ai-composer-auto-select.png" alt="Campo de pergunta com Modelo automático no seletor e o texto Pergunte diretamente; o modelo de análise é escolhido a partir da pergunta" width="690px" /></div>

Para definir você mesmo o modelo, clique em um cartão de modelo na tela de boas-vindas ou escolha o modelo no seletor. O seletor tem um campo de busca: digite parte do nome e tecle Enter para ficar com o primeiro resultado. O campo passa então a mostrar “Pergunte algo sobre o modelo *modelo*”, e aparecem um resumo do modelo, o número de métricas e de dimensões de análise, perguntas sugeridas em **Você pode perguntar** e um link para a lista de métricas. As dimensões são contadas pelo nome: uma dimensão *Store* com três níveis conta uma vez. O link diz **Todas as *N* métricas** quando lista todas as métricas do modelo, o que acontece até 64; em um modelo maior, diz ***N* métricas** e lista as primeiras 64.

A lista de sugestões tem quatro lugares. As perguntas frequentes configuradas por um administrador vêm primeiro, e o agente gera as demais. **Gerar novamente** troca as geradas por outras. Elas são compartilhadas por sete dias para cada modelo e idioma da interface; por isso, os outros usuários do modelo também passam a ver o novo lote. O botão não aparece quando as perguntas configuradas ocupam os quatro lugares.

Para partir de uma métrica em vez de uma pergunta, escolha a métrica na tela de boas-vindas e uma das **Ações rápidas**: **Diagnóstico da métrica**, **Gerar relatório complexo**, **Ver tendências**, **Análise de detalhamento** ou **Comparar e ranquear**, no período que você quiser.

<div align="left"><img src="./images/ai-assistant-retail-model-selected.png" alt="Agente de IA com Retail Chain Operations selecionado: o resumo do modelo, quatro perguntas sugeridas em Você pode perguntar com Gerar novamente, e Todas as 36 métricas" width="700px" /></div>

### Como o Modelo automático escolhe

O agente considera só os modelos de análise que você pode ver, nesta ordem:

1. **Vinculações da biblioteca de métricas**: os modelos aos quais estão vinculadas as métricas citadas na pergunta.
2. **Conteúdo dos modelos**: campos, valores e descrições encontrados no índice de conhecimento de cada modelo, além do nome e da descrição do modelo.
3. **Uso recente**: os modelos sobre os quais você mais perguntou nos últimos sete dias.

Dois casos dispensam essa busca. Se você só pode ver um modelo de análise, é ele que se usa; e uma pergunta de acompanhamento fica no modelo da conversa.

Se a escolha continuar incerta, o agente pede que você escolha entre os modelos candidatos. Quando há muitos modelos e poucos indícios, ele pede que você escolha no seletor.

Uma métrica vinculada em vários modelos é respondida a partir de um deles quando as dimensões da pergunta ou o seu uso recente apontam para ele; o cartão da resposta lista então os outros. Quando nada os distingue, o agente pergunta. Como o uso recente só abrange os últimos sete dias, a mesma pergunta pode ser respondida direto em uma semana e exigir uma escolha em outra.

A escolha do modelo acrescenta alguns segundos à primeira resposta de uma conversa. Se você sabe qual é o modelo, selecione-o.

Para ver a decisão passo a passo e saber como preparar a biblioteca de métricas para que o modelo certo seja escolhido, leia [Perguntar sem escolher um modelo](/documentation/AI-Agent/Asking-Without-Choosing-a-Model/).

### O cartão da resposta

O modelo escolhido automaticamente aparece em um cartão acima da resposta, e o seletor passa a mostrar **Auto · *modelo***.

<div align="left"><img src="./images/ai-auto-model-governed-metric.png" alt="Cartão da resposta: respondido a partir do modelo de análise Retail Chain Operations, com a base de que a métrica governada Gross Margin Rate está vinculada a este modelo; o seletor mostra Auto · Retail Chain Operations" width="700px" /></div>

O título do cartão é **Respondido a partir do modelo de análise “X”**, seguido da base da escolha:

| Linha da base | Significado |
| --- | --- |
| Base: um indicador correspondente à pergunta está vinculado a este modelo. | Uma métrica da pergunta está vinculada a este modelo na biblioteca de métricas. |
| Base: os campos e as descrições dos modelos e o seu uso recente. | O conteúdo do modelo e o seu uso recente decidiram. |
| Base: o único modelo de análise que você pode ver. | Você tem acesso a um só modelo. |
| Base: a sua escolha. | Você escolheu o modelo quando o agente perguntou. |
| Base: o modelo da análise que esta continua. | A pergunta continua uma análise anterior. |
| Base: você indicou este modelo na pergunta. | A pergunta cita o modelo pelo nome. |
| Base: “X” não contém o que esta pergunta precisa, por isso foi respondida aqui. | Uma pergunta de acompanhamento precisava de algo que o modelo da conversa, X, não tem, e o agente passou para este modelo (veja abaixo). |

A linha seguinte mostra as alternativas: **Também disponível em: Y**, quando a métrica também está vinculada em outros modelos, ou **Outros modelos possíveis: Y**. Cada alternativa tem um botão **Responder com “Y” em vez disso**, que seleciona Y e refaz a pergunta nesse modelo, como uma pergunta nova na mesma conversa. Os botões não aparecem quando você reabre a conversa pelo **Histórico**.

### Perguntas de acompanhamento e troca de modelo

Definido o modelo, as próximas perguntas da conversa são de acompanhamento e usam esse modelo. Quando uma delas precisa de um campo ou de uma medida que ele não tem, o agente procura nos outros modelos que você pode ver:

| Situação | O que acontece |
| --- | --- |
| O modelo da conversa foi escolhido pelo agente, e exatamente um outro modelo tem o que a pergunta exige | O agente refaz a pergunta nesse modelo e avisa: *“Retail Sales” não contém o que esta pergunta precisa; respondendo com “Retail Returns”.* |
| O modelo foi escolhido por você, ou vários modelos servem | O agente oferece o modelo em um botão, *“Retail Returns” contém o que esta pergunta precisa.*, ou até três em *Estes modelos contêm o que esta pergunta precisa:*. Clique em um para refazer a pergunta nele. |

O agente troca de modelo no máximo uma vez por pergunta, e o novo modelo começa sem a análise anterior: um acompanhamento como `só East China` passa a se referir à resposta dada no novo modelo. Para voltar, escolha o modelo no seletor.

**Novo Chat** mantém o modelo que você escolheu no seletor, mas não o que o agente escolheu na conversa anterior: a nova conversa começa em **Modelo automático**.

### Quando nenhum modelo pode ser escolhido

| Mensagem | O que fazer |
| --- | --- |
| “You have no analysis model to ask this against. Ask an administrator for access to a model.” | Você não tem nenhum modelo sobre o qual perguntar: peça a um administrador acesso de leitura a um modelo de análise. |
| “No analysis model could be chosen for this question. Pick one from the model selector and ask again.” | O agente não conseguiu escolher: selecione você mesmo o modelo. |
| “Which model to use is still unclear. Pick one from the model selector and ask again.” | A escolha continua incerta: selecione você mesmo o modelo. |
| “The chosen analysis model could not be opened. Pick a model from the selector and ask again.” | O modelo escolhido não abriu: selecione outro ou peça a um administrador que o verifique. |
| “Your list of analysis models could not be read. Please try again.” | A lista de modelos não pôde ser lida: pergunte de novo e, se continuar acontecendo, avise um administrador. |

## 3. Fazer uma pergunta de análise

Escreva a pergunta no campo e envie. O agente trabalha melhor quando ela traz:

- a métrica;
- o período;
- a dimensão de agrupamento;
- a comparação, a classificação, a participação ou a tendência que você quer.

Exemplos:

- `Mostre as vendas por mês do ano passado.`
- `Classifique os Product Departments por Margin, da maior para a menor.`
- `Compare Units Ordered e Units Shipped por Warehouse Class.`

A resposta segue o modelo de análise indicado no cartão ou no seletor e as suas permissões de dados. Uma pergunta sobre uma definição, como `Como a Net Sales é calculada?`, é respondida com a definição declarada no modelo (ou na biblioteca de métricas), sem executar consulta.

### Expressões de tempo

Expressões vagas também funcionam: “recentemente” é lido como os últimos 30 dias, e “nos últimos dias”, como os últimos 7 dias. A resposta diz que período foi usado, e uma frase basta para corrigi-lo. Se a expressão não dá um período utilizável, como “há algum tempo”, o agente pergunta.

Para agrupar “por semana”, o modelo precisa ter um nível de semana ou uma coluna com o início da semana. Se a hierarquia de datas só tem anos, trimestres, meses e dias, o agente informa que o agrupamento semanal não está disponível, em vez de devolver linhas por dia. Pergunte por dia ou por mês, ou peça ao autor do modelo uma coluna de semana.

### Limites de valor

Condições sobre uma medida, como `lojas com vendas >= 150` ou `produtos com Return Rate acima de 5%`, filtram o resultado pelo valor. O número não precisa existir nos dados.

### Acompanhar e parar

Enquanto a análise roda, cada etapa aparece na tela: entender a pergunta, associá-la ao modelo, consultar, concluir. Para cancelar, clique em **Parar geração** no campo de pergunta. A pergunta cancelada continua na conversa, marcada como cancelada, também quando você a reabre pelo **Histórico**.

### Quando o agente pede um detalhe

Se falta algo essencial, como a métrica, a data ou a definição, o agente pergunta antes de consultar. Escolha uma das opções ou escreva o que falta no campo de resposta e clique em **Enviar**. A análise continua dali, sem que você precise refazer a pergunta.

### Idioma da resposta

As respostas, as sugestões de acompanhamento, os pedidos de esclarecimento e os textos de progresso seguem o **idioma da interface**, não o da pergunta. Para receber outro idioma, peça na própria pergunta, por exemplo `Responda em inglês, por favor`. Os clientes de IA conectados por MCP podem informar o idioma com a pergunta.

## 4. Perguntar por que um número mudou

Perguntas como `Por que a Net Sales caiu no 3º trimestre em relação ao 2º?`, `De onde veio o aumento da Gross Margin?` ou `Que lojas causaram a queda?` são respondidas com a decomposição da variação:

- O agente compara os dois períodos e divide a diferença por **até três dimensões**: as que você citar ou, se não citar nenhuma, as dimensões recomendadas da medida, as dimensões da métrica na biblioteca de métricas e as hierarquias do modelo.
- Para cada membro, mostra a **contribuição** (quanto ele variou) e a **participação na variação total**, por período.
- A resposta diz primeiro onde a variação se concentra. Depois, quanto explicam as três maiores contribuições, se contribuições positivas e negativas se compensam em parte e se há variações locais maiores que a variação líquida. No fim, lista as dimensões que verificou e as que não verificou.
- Em uma **razão** com numerador e denominador declarados (na fórmula do modelo ou no método de cálculo da biblioteca de métricas), a contribuição de cada membro é separada em duas partes: a que vem da mudança do peso dele no denominador e a que vem da mudança da própria razão. A resposta diz qual delas predomina no total. Uma razão sem componentes declarados traz só os valores e as variações, e a resposta é marcada como parcial.
- Em perguntas do tipo **“foi A ou B?”** sobre uma métrica declarada como quociente ou diferença de outras, por exemplo `A Net Sales cresceu por causa de mais pedidos pagos ou de um Average Order Value maior?`, cada fator recebe uma contribuição, na unidade da métrica, e uma participação; somadas, elas dão a variação total.

Uma dimensão exige uma única consulta. Várias dimensões viram uma análise em várias etapas, que costuma levar de um a três minutos. Um nível mais detalhado que o agente acrescentaria por conta própria aparece como a primeira sugestão de acompanhamento, e um clique o executa. Os níveis que você citar na pergunta são decompostos direto.

As contribuições mostram onde a variação está nos dados, não por que ela aconteceu. Se a pergunta trata de causas que estão fora dos dados, ou de uma variação que o modelo não mede, a resposta diz que esse é o limite.

## 5. Análise em várias etapas, limite de tempo e respostas parciais

Uma pergunta que nenhuma consulta sozinha responde, como `Que lojas têm ao mesmo tempo vendas altas e Return Rate alta?`, vira uma análise em várias etapas. O agente define antes um plano de poucas etapas, executa em paralelo as que não dependem umas das outras, mostra o resultado e as evidências de cada uma e reúne tudo em uma conclusão. Ele não sai explorando sem fim definido.

No Agente de IA e nos aplicativos com o Datafor incorporado, as etapas de consulta de uma análise podem rodar por 180 segundos. A redação da resposta, que vem depois, não é interrompida por esse limite. Quando ele é atingido:

- as etapas que não começaram são descartadas, e as que estão rodando param;
- as que terminaram são reunidas em uma resposta **parcial**, que diz o que não terminou.

Se nenhuma etapa terminou, a resposta informa que a análise passou do limite de tempo antes de concluir qualquer etapa e foi interrompida, e que uma pergunta mais restrita, ou uma dimensão de cada vez, cabe no limite. Pergunte por uma só dimensão ou por um período menor, ou use as sugestões de acompanhamento para avançar uma etapa de cada vez.

## 6. Entender o resultado

### Nenhum dado correspondente

Quando a consulta não retorna linhas, a resposta é um cartão **Nenhum dado correspondente**, sem texto de insight. O cartão lista as condições que foram de fato usadas (**Métricas**, os filtros, **Período** com a dimensão de data e **Agrupado por**) e sugere remover um agrupamento ou um filtro, ou ampliar o período. Antes de perguntar de novo, compare essas condições com o que você queria.

Se o período está fora dos dados, o cartão diz isso e oferece um acompanhamento:

| O cartão diz | Acompanhamento oferecido |
| --- | --- |
| *Os dados vão até 2025-08-31, antes do início deste período.* | *Mostrar Net Sales do período mais recente, até 2025-08-31* |
| *Os dados começam em 2024-01-01, então o período anterior não tem com o que comparar.* | *Mostrar Net Sales deste período, sem a comparação* |

Se você compara com o ano anterior, ou com outro período, um intervalo que vai até hoje, e os dados terminam antes, o agente responde mesmo assim. A resposta informa a data em que os dados terminam e avisa que os dois períodos não são equivalentes: o período atual está incompleto, e o crescimento aparece menor do que é.

### Classificações com empate

“Os 5 primeiros”, “os 3 últimos” ou “o maior” trazem também os membros empatados na última posição, e a resposta diz quais estão empatados. Se duas lojas têm o mesmo número de pedidos em quinto lugar, as duas aparecem. Com mais de 32 membros empatados, são usados os primeiros 32, e a resposta é marcada como incompleta.

### Colunas de comparação

O nome de uma coluna calculada diz o que ela contém:

| Coluna | Conteúdo |
| --- | --- |
| *Net Sales* (Y-1), (Q-1), (M-1), (D-1) | O valor do período de comparação. |
| *Net Sales* (Δ vs M-1) | A diferença em relação ao período de comparação. |
| *Net Sales* (Δ% vs Y-1) | A taxa de crescimento. |
| *Net Sales* (YTD), (QTD), (MTD) | Valores acumulados. |

Os nomes são os mesmos em todos os idiomas da interface, nas exportações e quando um acompanhamento cita uma coluna. Só as taxas aparecem em porcentagem.

### Gráficos

Os gráficos das respostas são desenhados pelos mesmos componentes dos painéis e têm os mesmos nomes. O agente escolhe um que combine com os dados: uma tendência mensal vira um gráfico de linhas; um resultado com dois agrupamentos, um mapa de calor; a comparação de um único ano com o anterior, um gráfico combinado. Enquanto o gráfico é desenhado, o cartão mostra *Desenhando o gráfico...*; se isso não for possível, *Este gráfico não pode ser desenhado aqui; a tabela é mostrada no lugar.*

- O seletor de visualização oferece as que cabem no resultado; **Mais gráficos** lista outros tipos, sem os que não podem ser desenhados na conversa.
- As cores são atribuídas na ordem em que os membros aparecem no resultado. Assim, as fatias de uma pizza ou as séries de um gráfico de linhas só repetem uma cor quando a paleta acaba.
- Um mapa pede no cartão **Escolher um mapa base**. As regiões que não estão no mapa escolhido são listadas (*3 de 31 regiões não estão neste mapa: …*).
- Em um aplicativo que incorpora o Agente de IA a partir de outro site (com o SDK), as respostas mostram só tabelas e cartões de KPI.

### Gráficos de pizza

Se você pede um gráfico de pizza e o resultado tem um agrupamento com mais de seis categorias, a pizza mostra as cinco maiores fatias e mais uma, **Outros (N)**, com as N categorias restantes. Um resultado truncado ou por amostra, ou com dois agrupamentos, aparece como tabela. **Adicionar à página** insere a pizza completa, sem a fatia agrupada.

### Valores especiais

Uma célula infinita ou indefinida, por exemplo o resultado de uma divisão por zero, não invalida o resultado inteiro: ela é mantida e aparece como **∞**, **−∞** ou **NaN**. As linhas que só têm valores especiais também são mantidas.

- A resposta avisa que os valores NaN não entram em cálculos nem em classificações.
- Em filtros por valor, como “acima de 10%”, ∞ e −∞ são comparados normalmente. As linhas com NaN são mantidas, e a resposta avisa que não foi possível decidir se elas atendem à condição.

### Visualizações, exportação e Adicionar à página

- **Trocar a visualização**: o seletor acima do resultado oferece as que combinam com ele, por exemplo **Tabela**, **Barras**, **Linha** ou **KPI**. Um acompanhamento como `mostre em um gráfico de pizza` também funciona. Nos dois casos, o gráfico muda em segundos, com os dados já obtidos; nada é consultado de novo.
- **Tabela** mostra todas as colunas do resultado. Quando elas não cabem no cartão, a tabela rola na horizontal.

  <div align="left"><img src="./images/ai-result-table-all-columns.png" alt="Cartão de resultado na visualização Tabela, com 5 linhas e sete colunas: Region, Net Sales, Gross Margin Amount, Gross Margin Rate, Order Count, Sales Quantity e Average Order Value, com o seletor de visualização Colunas, Barras, Tabela e Mais gráficos e o botão de exportação" width="700px" /></div>

- **Exportar imagem** salva o gráfico; **Exportar Excel** salva a tabela. A tela mostra só as primeiras linhas de um resultado grande, mas a exportação leva o resultado completo. Quando isso não é possível, o arquivo contém as linhas exibidas na tela, e você é avisado. Na pasta de trabalho, as colunas de medidas são números, que podem ser somados e usados em gráficos, e as de dimensões são texto; por isso, códigos como `011` mantêm o zero à esquerda.
- **Adicionar à página**: quando o agente está ao lado do editor de relatórios, insere o resultado na página com o tipo de gráfico escolhido e o tema da página, no primeiro espaço livre da aba atual. Qualquer gráfico que o agente desenha pode ser inserido. Um cartão de KPI com várias métricas pode virar vários cartões, e os cálculos usados na resposta entram no relatório como medidas calculadas. Os componentes executam a mesma consulta da resposta. O cartão mostra então *Adicionado à página.*; se o resultado não pode ser reproduzido, aparece “Este resultado não pode ser adicionado à página.”

### Evidências e limites

- No texto de **Insight**, os números tirados do resultado e os nomes dos campos a que pertencem ficam em negrito. Cada número é conferido com o resultado antes de a resposta aparecer; uma afirmação que não passa na conferência é retirada, e a resposta avisa: *Parte desta análise não pôde ser verificada e foi deixada de fora. O que está aqui foi verificado contra o resultado.*
- A caixa **Limitações** lista o que limita a resposta: por exemplo, um período que você não informou e foi tirado dos dados disponíveis, um resultado cortado para não ficar grande demais ou um contexto oculto pelas suas permissões.
- Uma resposta que reaproveita os dados da pergunta anterior, em vez de executar uma consulta nova, diz “Estes números reutilizam os dados já obtidos para sua pergunta anterior; nenhuma consulta nova foi executada.”

### O que foi enviado ao Datafor

Abaixo das etapas de progresso, **Detalhes técnicos** abre **Como eu li a pergunta** (as métricas, os agrupamentos, o tempo com a data de referência e os filtros que o agente usou) e o **Modelo de consulta**: a requisição que o agente enviou ao Datafor para esta resposta, carregada quando você a expande. Se a resposta precisou de várias requisições, elas aparecem em ordem, cada uma com a sua função, por exemplo “seleciona os membros do ranking”, “período atual” e “período de comparação”; a que falhou é marcada com “sem sucesso”. Só quem fez a pergunta pode abrir essa parte. Use-a para conferir que medidas, filtros e datas foram realmente consultados.

Em um cartão **Business brief** ou **Complex report**, **Copiar** e **Exportar** copiam ou salvam o texto em Markdown, com os títulos no idioma da interface.

### Criar um relatório a partir da conversa

Quando a conversa tem dois ou mais resultados que podem ir para um relatório, uma barra abaixo dela mostra *2 resultados desta conversa podem ir para um relatório.* com o botão **Relatório a partir desta conversa**. Um clique põe todos eles em ordem em um relatório novo e o abre em outra aba do navegador, no editor de relatórios:

<div align="left"><img src="./images/ai-chat-report-from-conversation.png" alt="Resposta com o gráfico de linhas mensal de Net Sales, o seletor Linha, Colunas, Barras, Tabela e Mais gráficos e, abaixo, a barra 2 de 2 resultados estão no rascunho. Ajuste-o no Datafor e salve-o; nada é salvo antes disso., com Abrir rascunho do relatório" width="700px" /></div>

<div align="left"><img src="./images/ai-report-draft-editor.png" alt="O rascunho aberto no editor de relatórios: o título Net sales by region in 2025 e dois componentes, Net sales by region in 2025 em colunas e Net sales by month in 2025 em linhas, ainda não salvo" width="100%" /></div>

- A barra informa o que entrou: *4 de 5 resultados estão no rascunho. Ajuste-o no Datafor e salve-o; nada é salvo antes disso.* Os resultados que não funcionam como componentes ligados aos dados ficam de fora e são contados.
- O relatório é um **rascunho**: só existe no Agente de IA até você clicar em **Salvar** no editor. O título do rascunho, que também preenche o nome do arquivo, é o nome da conversa, se você a renomeou, ou a pergunta que gerou o primeiro resultado do rascunho. Se você fechar a aba sem salvar, nada fica guardado; o link **Abrir rascunho do relatório** monta tudo de novo.
- Só você abre o seu rascunho. Para qualquer outra pessoa, ou em um link para um rascunho excluído, aparece *Não foi possível abrir este rascunho de relatório de IA: não existe, foi substituído ou você não tem acesso.*
- Depois que você salva, a barra mostra *Salvo como relatório no Datafor.* e o botão passa a ser **Abrir relatório**.
- Cada componente executa a própria consulta quando o relatório é aberto; por isso, o relatório mostra os dados atuais, não os números da conversa. Os cálculos feitos pelo agente, como uma diferença ou uma participação, viram medidas calculadas marcadas com *Cálculo definido por IA*.

Os rascunhos ficam guardados até que as configurações de retenção definidas pelo administrador os excluam (depois de 30 dias, por padrão, quando a exclusão está ativada); veja [Retenção dos dados do agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention). Clientes de IA como o Claude criam relatórios da mesma forma, com a ferramenta `compose_report`; veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/).

## 7. Mensagens sobre acesso e índices de conhecimento

| Mensagem | O que significa e o que fazer |
| --- | --- |
| “Você não tem acesso aos metadados deste modelo analítico, por isso a análise não pode começar. Peça acesso a um administrador.” | Você não tem permissão de leitura no modelo de análise ou na conexão de dados dele. Perguntar de novo não adianta; peça acesso a um administrador. |
| Aviso **O índice de conhecimento está temporariamente indisponível** | O modelo não tem um índice de conhecimento utilizável. Você pode continuar perguntando, mas o agente reconhece pior os termos de negócio e os valores. |
| “Esta pergunta cita valores específicos (como uma loja ou uma região), e para associá-los aos dados deste modelo é preciso o índice vetorial do modelo, que ainda não está pronto. …” | A pergunta depende do índice de conhecimento. Um administrador precisa criá-lo. |
| “…que está sendo criado agora. Isso costuma levar alguns minutos; depois disso, a pergunta funcionará como está.” | A primeira criação está em andamento. Pergunte de novo em alguns minutos. |

Para criar um índice, veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

## 8. Continuar ou rever conversas

- As **sugestões de acompanhamento** abaixo de cada resposta partem dos objetos e das constatações daquele resultado; um clique faz a próxima pergunta.
- Continue a partir da resposta anterior sem repeti-la: `só East China`, `detalhe por mês`, `exclua os pedidos devolvidos`. Os acompanhamentos ficam no modelo da conversa, a menos que ele não tenha o que a pergunta exige (seção 2).
- Uma pergunta que falha não estraga a conversa. Reformule e pergunte de novo.
- Uma conversa reaberta pelo **Histórico** volta com o modelo usado na época; as perguntas que falharam mostram a mensagem original.
- O nome da conversa é a primeira pergunta. Para dar outro nome, abra **Mais ações** na linha dela, no **Histórico**, e escolha **Renomear**; o nome se mantém quando você faz mais perguntas.

## 9. Recursos de administração

- **Perguntas frequentes** guarda perguntas prontas para cada modelo de análise.
- **Operações** mostra o uso e gerencia a cota diária de perguntas.
- **LLM** gerencia os perfis de modelo, a atribuição deles às etapas e os esquemas.
- **Connect AI** está disponível para todos os usuários; os administradores configuram o endereço MCP e os tokens pessoais como descrito em [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/).

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Não há modelo para selecionar | Se o usuário tem acesso a pelo menos um modelo de análise. |
| O cartão da resposta indica o modelo errado | Clique em **Responder com “Y” em vez disso** ou selecione o modelo no seletor e pergunte de novo. |
| Um acompanhamento foi respondido em outro modelo | O modelo da conversa não tinha um campo ou uma medida de que a pergunta precisava (seção 2). Se não era isso que você queria, escolha o modelo no seletor. |
| Uma resposta vazia diz que os dados terminam em uma data anterior | O modelo não tem dados do período que você pediu. Use o acompanhamento oferecido, com o período mais recente. |
| **Relatório a partir desta conversa** não aparece | A conversa precisa de pelo menos dois resultados que possam virar componentes de relatório. |
| O agente sempre pergunta que modelo usar | Selecione você mesmo o modelo. Peça ao autor do modelo que vincule cada métrica ao modelo principal dela na biblioteca de métricas. |
| O resumo do modelo ou as sugestões não carregam | A conexão com o Agente de IA, as atribuições em **LLM** e o índice de conhecimento do modelo selecionado. |
| Uma consulta não retorna dados | Leia as condições no cartão **Nenhum dado correspondente** (seção 6) e depois verifique os dados de origem e as permissões em nível de linha. |
| Uma resposta com os “N primeiros” tem mais de N linhas | Há membros empatados na última posição (seção 6). |
| A resposta veio no idioma errado | As respostas seguem o idioma da interface. Peça outro idioma na pergunta. |
| O agente informa um erro em uma etapa de modelo | Abra **LLM** e confira se as 16 atribuições obrigatórias estão completas e verificadas. |
| Uma resposta em várias etapas para no limite de tempo | Restrinja a pergunta ou trate uma dimensão de cada vez (seção 5). |
| O título do progresso fica em **Entendendo sua pergunta** até a resposta inteira aparecer de uma vez | O Datafor está atrás de um proxy reverso que retém o fluxo de progresso em buffer. Configure o proxy como descrito em [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). |
