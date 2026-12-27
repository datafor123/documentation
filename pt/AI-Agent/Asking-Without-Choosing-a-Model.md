---
source: e06c185098
title: Perguntar sem escolher um modelo
description: Como o Agente de IA escolhe o modelo de análise quando você deixa Modelo automático selecionado, por que as vinculações da biblioteca de métricas decidem a maioria dessas escolhas e o que usuários, responsáveis por métricas, autores de modelos e administradores podem fazer para acertar de primeira.
---

# Perguntar sem escolher um modelo

Com **Modelo automático** no Agente de IA, ou em uma chamada MCP sem modelo, o agente precisa decidir primeiro que modelo de análise responde à pergunta. Tudo o que vem depois, da leitura dos campos à execução da consulta, acontece dentro desse modelo. Uma escolha errada nesse momento não se conserta com uma pergunta melhor mais adiante na conversa.

::: tip Em resumo
- Uma métrica da **biblioteca de métricas** citada na pergunta decide o modelo pela **vinculação** dela. É o único sinal governado e exato de que o agente dispõe.
- Sem uma métrica vinculada, o agente compara os nomes, as descrições e os índices de conhecimento dos modelos. É um julgamento por semelhança, e é daí que vêm as escolhas erradas ou hesitantes.
- Quando os indícios não bastam, o agente pergunta a você. Ele nunca escolhe pela ordem da lista.
:::

Esta página explica as etapas e, depois, o que cada pessoa pode fazer. Para o campo de pergunta, o cartão da resposta e os botões, veja [Agente de IA](/documentation/AI-Agent/AI-Chat/#_2-choose-the-analysis-model-or-let-the-agent-choose).

## 1. O que acontece antes da primeira resposta

<div align="left"><img src="./images/auto-select-model-flow.svg" alt="Como o Agente de IA escolhe um modelo quando nenhum está selecionado: um acompanhamento mantém o modelo dele e um único modelo visível é usado direto; nos outros casos, ficam só os modelos visíveis. Uma pergunta que cita uma métrica da biblioteca vinculada a um deles segue as vinculações (uma só vinculação responde; várias são distinguidas pelas dimensões ou pelo uso recente, ou o agente pergunta). Sem métrica vinculada, decidem os nomes, as descrições, os resultados do índice de conhecimento e o uso recente, ou o agente pede que você escolha." width="100%" /></div>

### Casos resolvidos sem julgamento

| Caso | Resultado |
| --- | --- |
| A pergunta continua uma análise anterior da conversa | Fica no modelo daquela análise, a menos que ele não tenha o que a pergunta exige; nesse caso, o agente passa para outro modelo que tenha, ou o oferece. Veja [Perguntas de acompanhamento e troca de modelo](/documentation/AI-Agent/AI-Chat/#follow-ups-and-switching-models). |
| Você só pode ver um modelo de análise | Esse modelo é usado. |
| A pergunta cita um modelo que você pode ver, pelo nome ou pelo título completo com pelo menos 3 caracteres (*vendas do workshop-model no mês passado*) | Esse modelo é usado. As vinculações da biblioteca de métricas não levam a pergunta para outro. Se a pergunta cita vários modelos, a escolha fica entre eles. |
| A pergunta vem de um aplicativo de mensagens que tem um modelo padrão e não cita nenhum | O modelo padrão do aplicativo, se você pode vê-lo |

O que segue vale para a primeira pergunta de uma conversa, quando você pode ver dois ou mais modelos.

### As etapas

1. **Listar os modelos que você pode ver.** Só entram os modelos de análise em que você tem permissão de leitura. Uma vinculação de métrica que aponta para um modelo que você não vê é descartada aqui, e o nome desse modelo nunca aparece em uma pergunta, uma opção ou uma resposta.
2. **Encontrar as métricas citadas na pergunta.** O agente procura no texto os nomes e os sinônimos das métricas. Maiúsculas, espaços e pontuação não contam, mas o nome ou o sinônimo precisa estar lá. Ele também lê um panorama da biblioteca (até 60 métricas, com sinônimos e modelos); assim, uma pergunta com outras palavras, ou em outro idioma, ainda pode ser associada a uma métrica pelo significado.
3. **Se uma métrica encontrada está vinculada a um modelo que você pode ver**, as vinculações decidem:
   - Vinculada em um dos seus modelos: é esse.
   - Vinculada em vários dos seus modelos: veja a tabela abaixo.
4. **Se nenhuma métrica encontrada está vinculada a um modelo que você pode ver**, o agente julga os modelos pelo conteúdo:
   - o nome e a descrição de cada um;
   - do índice de conhecimento de cada um, os campos (até 5) e os valores (até 3) mais próximos das palavras da pergunta;
   - os modelos sobre os quais você mais perguntou nos últimos sete dias (até 3).

   Ele espera os índices por até 8 segundos. Um modelo sem índice, ou cujo índice não responde a tempo, é julgado só pelo nome e pela descrição.
5. **Responder ou perguntar.** O agente indica um modelo ou pede que você escolha entre 2 e 8 candidatos.

### Uma métrica vinculada em vários modelos

| O que distingue os modelos | Resultado |
| --- | --- |
| **Dimensões**: as dimensões, os filtros ou a granularidade da pergunta combinam com o que uma vinculação registra, e não com as outras | A resposta vem desse modelo; o cartão lista os outros. |
| **Uso recente**: nos últimos sete dias, você perguntou sobre um deles e não sobre os outros | A resposta vem desse modelo; o cartão lista os outros. |
| **Qualidade da vinculação**: uma está certificada e coincide com a definição; as outras são rascunho, não foram comparadas, têm desvio ou estão desatualizadas | O agente pergunta. |
| **Idioma**: o seu idioma coincide com o dos nomes de um dos modelos | O agente pergunta. |
| Nada | O agente pergunta. |

Só os dois primeiros casos permitem responder sem perguntar. Uma vinculação mais bem governada ou um idioma que coincide nunca decidem por você; nesses casos, o agente pergunta.

### Quando ele pergunta

A pergunta do agente cita os candidatos e o que os distingue, com base nos nomes e nas descrições. Clique em um ou responda com as suas palavras, por exemplo com o nome do modelo ou com o que ele abrange. Se a resposta não identifica nenhum candidato, o agente não pergunta de novo: mostra “Which model to use is still unclear. Pick one from the model selector and ask again.” Nesse caso, escolha o modelo no seletor e refaça a pergunta.

Campos e valores encontrados nos índices de conhecimento podem influenciar a escolha, mas nunca são citados nessa pergunta, porque um índice pode conter objetos que você não tem permissão para ver.

## 2. Por que a biblioteca de métricas decide a maior parte

Uma vinculação registra, de forma governada e no próprio Datafor, que *este modelo calcula esta métrica*. Tudo o mais que o agente pode usar é indício:

| | A pergunta cita uma métrica vinculada | A pergunta não cita métrica vinculada |
| --- | --- | --- |
| **Evidência** | A vinculação, mantida por um autor de modelos | Nomes, descrições e resultados da busca nos índices |
| **Natureza** | Exata: o modelo calcula a métrica ou não calcula | Semelhança: o campo mais próximo não é necessariamente o certo |
| **Dois modelos parecidos** | Distinguidos pelas dimensões, pelo uso recente ou por uma pergunta a você | Muitas vezes impossíveis de distinguir; por isso, o agente pergunta |
| **Base no cartão da resposta** | “um indicador correspondente à pergunta está vinculado a este modelo” | “os campos e as descrições dos modelos e o seu uso recente” |
| **Igual para todos os usuários e em todas as semanas** | Sim, enquanto as vinculações não mudam | Pode variar com o uso recente e com o que está nos índices |

Daí vêm duas consequências:

- **Uma vinculação prevalece sobre todo o resto.** Quando uma métrica encontrada está vinculada a um dos seus modelos, os índices de conhecimento nem são consultados. Uma vinculação correta torna a escolha rápida e estável; uma vinculação perdida em um modelo de teste decide com a mesma força.
- **Sem vinculação, a escolha volta a ser palpite.** Se as pessoas perguntam por “GMV” e a biblioteca só conhece “Gross Merchandise Value”, o panorama ainda pode associá-los pelo significado. Em uma biblioteca grande, porém, uma métrica fora do panorama só é encontrada pelo nome ou por um sinônimo que esteja na pergunta.

## 3. Preparar a biblioteca de métricas para perguntas sem modelo

Para responsáveis por métricas e autores de modelos. Todos os itens abaixo mudam o modelo que responde.

1. **Registre as métricas por que as pessoas de fato perguntam.** Comece pelas 5 a 15 que vão para a diretoria ou que geram discussão. Se os seus modelos já as definem, **Gerar a partir de um modelo** cria as métricas e as vinculações de uma vez; veja [Gerar métricas a partir de um modelo de análise](/documentation/Metrics-Library/Metrics-Library/#_3-generate-metrics-from-an-analysis-model).
2. **Use sinônimos iguais ao que as pessoas digitam.** Inclua abreviações (“GM%”, “AOV”), palavras do dia a dia e os idiomas em que os usuários perguntam. Um sinônimo encontrado na pergunta dá ao agente o registro completo da métrica, com as dimensões aplicáveis e cada vinculação; uma métrica encontrada só pelo panorama traz bem menos.
3. **Nunca dê o mesmo sinônimo a duas métricas.** As duas entram na escolha do modelo, talvez apontando para modelos diferentes, e o agente ainda precisa perguntar depois de qual métrica você falava.
4. **Vincule a métrica no modelo que deve responder por ela e salve o modelo.** A vinculação só vale depois que o modelo é salvo. Uma vinculação que aparece como **Não registrada** na aba **Vinculações de métricas** (comum depois de importar um modelo) é invisível para o agente até o modelo ser salvo de novo.
5. **Não vincule métricas em modelos de teste, cópias ou modelos experimentais.** Cada vinculação é uma candidata. Quem vê o modelo de produção e a cópia dele terá de escolher entre os dois ou receberá a resposta da cópia, porque a usou há pouco. Se a cópia precisa manter as vinculações, retire o acesso dos usuários a ela.
6. **Quando uma métrica existe mesmo em vários modelos, deixe a diferença visível.** É o caso de um modelo por unidade de negócio ou região, ou de um modelo detalhado e outro resumido. O agente só os distingue pelo que está registrado:
   - a **Descrição** de cada modelo diz o que ele abrange, por exemplo a unidade de negócio, o período e o nível de detalhe;
   - a **Granularidade válida** de uma vinculação diz em que granularidade o valor vale, quando há de fato uma restrição;
   - as **Dimensões aplicáveis** da métrica citam os conceitos de dimensão em que ela faz sentido.

   Sem isso, o agente pergunta a todos os usuários, todas as vezes; é o comportamento correto quando nada distingue os modelos.
7. **Certifique e compare.** A qualidade da vinculação nunca faz o agente escolher sozinho, mas uma vinculação em rascunho, com desvio ou desatualizada acrescenta notas de governança a toda resposta que a usa. Veja [Revisar a consistência das definições](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

As mudanças na biblioteca chegam ao agente em cerca de um minuto e não exigem reconstruir nenhum índice de conhecimento.

::: warning Todos podem ler as definições das métricas
Qualquer usuário conectado pode ler os nomes, os sinônimos e as definições das métricas; o agente os mostra a quem perguntar. As vinculações a modelos que o usuário não vê são retiradas antes que o agente as leia, mas a métrica em si não fica oculta. Não ponha informação confidencial em uma definição.
:::

## 4. Quando a pergunta não cita uma métrica

Nem toda pergunta cita uma métrica governada, e nem todo modelo tem vinculações. Nesses casos, a escolha depende do conteúdo dos modelos. Autores de modelos e administradores podem torná-la confiável:

| O que fazer | Por quê |
| --- | --- |
| Escrever na **Descrição** do modelo o assunto, a abrangência, o período e o nível de detalhe, por exemplo “Expedições por transportadora e depósito, de 2023 até hoje, uma linha por expedição” | O agente lê o nome e os primeiros 400 caracteres da descrição de cada modelo candidato. Um modelo sem descrição concorre só com o nome. |
| Manter criado o índice de conhecimento de todos os modelos sobre os quais se pergunta | Um modelo sem índice é julgado só pelo nome e pela descrição e nunca é favorecido por campos ou valores encontrados. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/). |
| Usar nomes de exibição e aliases de negócio em medidas, níveis e membros | A busca no índice os compara com as palavras da pergunta. `AMT_1` não corresponde a nada que alguém digite. |
| Diferenciar na descrição os modelos parecidos ou limitar quem pode vê-los | Cópias e versões em outro idioma têm os mesmos campos; o índice não consegue separá-las, e o agente pergunta. |
| Manter razoável o número de modelos que cada usuário vê | O agente considera no máximo 64 modelos por pergunta, ordenados pelo seu uso recente e pelas métricas que a pergunta alcança; além disso, um modelo só pode ser escolhido no seletor. |

## 5. Como perguntar sem escolher um modelo

Para quem usa os dados no dia a dia.

- **Use o nome oficial da métrica ou um sinônimo.** Se você não sabe quais são, abra a lista de métricas na tela de boas-vindas ou pergunte “Como a Gross Margin Rate é definida?”
- **Cite a dimensão ou o filtro que importa.** “Gross Margin Rate por Warehouse” pode separar um modelo de logística de um de varejo que tem a mesma métrica vinculada; só “Gross Margin Rate”, talvez não.
- **Trate de um só assunto por conversa.** Os acompanhamentos ficam no modelo da conversa. Para uma métrica que está em outro modelo, clique em **Novo Chat** ou use **Responder com “Y” em vez disso** no cartão da resposta.
- **Quando o agente perguntar pelo modelo, responda em uma só mensagem.** Clique no candidato ou digite o nome dele ou o que ele abrange.
- **Se você sabe qual é o modelo, selecione-o.** Escolher o modelo leva alguns segundos na primeira pergunta da conversa, e o modelo que você seleciona nunca é questionado.
- **Leia a linha da base na primeira resposta.** Ela diz por que aquele modelo foi usado; veja a próxima seção.

A mesma pergunta pode ser respondida direto em uma semana e exigir uma escolha em outra. O uso recente só abrange os últimos sete dias: o resultado depende do que você andou perguntando, não do acaso.

## 6. Ler a linha da base e saber o que corrigir

O cartão acima da primeira resposta diz o modelo e a base da escolha. Cada base aponta para algo que você pode verificar.

| Linha da base | O que ela diz | Se o modelo está errado |
| --- | --- | --- |
| um indicador correspondente à pergunta está vinculado a este modelo | Uma vinculação decidiu. | A vinculação está no modelo errado, ou uma cópia de teste a tem. Corrija a vinculação (autor do modelo). |
| os campos e as descrições dos modelos e o seu uso recente | Nenhuma métrica vinculada foi encontrada na pergunta. | Se a pergunta citava uma métrica registrada: acrescente a expressão como sinônimo ou vincule a métrica em um modelo que você possa ver (responsável pela métrica, autor do modelo). Se não: melhore as descrições dos modelos (autor do modelo). |
| o único modelo de análise que você pode ver | Você tem acesso a um só modelo. | Peça a um administrador acesso ao modelo de que precisa. |
| a sua escolha | Você o escolheu quando o agente perguntou. | Use **Responder com “Y” em vez disso** ou escolha outro modelo no seletor. |
| o modelo da análise que esta continua | Um acompanhamento ficou no modelo da conversa. | Para outro assunto, clique em **Novo Chat**. |
| “X” não contém o que esta pergunta precisa, por isso foi respondida aqui | Um acompanhamento precisava de um campo ou de uma medida que o modelo X não tem, e este tem. | Se você queria X, escolha-o no seletor; pergunte ao autor do modelo se X deveria ter o campo. |

**Também disponível em: Y** quer dizer que a métrica também está vinculada em outros modelos que você pode ver e que o agente escolheu pelas dimensões ou pelo uso recente. Se isso acontece muito com a mesma métrica, descreva as diferenças entre os modelos (seção 3, item 6).

## 7. Solução de problemas

| Sintoma | Causa provável | O que fazer | Quem |
| --- | --- | --- | --- |
| O agente pergunta que modelo usar sempre que uma métrica é citada | A métrica está vinculada em vários modelos que você vê, e nada registrado os distingue | Remova as vinculações dos modelos de teste e das cópias, ou o acesso a eles; descreva o que cada modelo abrange; cite na pergunta a dimensão que os distingue | Autor do modelo, administrador, usuário |
| Resposta do modelo errado, com a base “um indicador correspondente à pergunta” | Uma vinculação no modelo errado | Passe a vinculação para o modelo certo e salve os dois modelos | Autor do modelo |
| Resposta do modelo errado, com a base “os campos e as descrições” | As palavras da pergunta não levaram a uma métrica vinculada, e outro modelo pareceu mais próximo | Acrescente a expressão como sinônimo; vincule a métrica; melhore as descrições dos modelos | Responsável pela métrica, autor do modelo |
| Uma métrica registrada nunca é usada na escolha | Não há sinônimo na pergunta; ela só está vinculada em modelos que o usuário não vê; o modelo não foi salvo depois da vinculação (**Não registrada**) | Acrescente sinônimos; verifique o acesso do usuário aos modelos; salve o modelo | Responsável pela métrica, autor do modelo, administrador |
| Dois usuários fazem a mesma pergunta e recebem modelos diferentes | Eles veem modelos diferentes ou usaram modelos diferentes há pouco | É o esperado. Vincule e descreva os modelos para que a escolha não dependa do uso recente | Autor do modelo |
| O agente oferece modelos que claramente não servem | A pergunta não cita métrica, e os modelos não têm descrição ou índice de conhecimento | Escreva as descrições; crie os índices | Autor do modelo, administrador |
| “No analysis model could be chosen …” ou “Which model to use is still unclear …” | Os indícios não apontaram nenhum modelo, ou a resposta à pergunta sobre o modelo não citou nenhum candidato | Escolha o modelo no seletor | Usuário |
| Um acompanhamento sobre outra métrica recebe uma resposta ruim | A conversa fica no primeiro modelo enquanto ele tem uma medida que serve | Clique em **Novo Chat** | Usuário |

Para as outras mensagens, veja [Quando nenhum modelo pode ser escolhido](/documentation/AI-Agent/AI-Chat/#when-no-model-can-be-chosen).

## 8. Clientes de IA por MCP

`ask_datafor` sem `model` segue as mesmas etapas, com as permissões do dono do token. A resposta indica o modelo em `data.resolved_model`; se é preciso escolher, volta `clarification_needed` com os candidatos como opções. Um acompanhamento que envia o `analysis_context_id` da etapa anterior fica no mesmo modelo. Se esse modelo não tem o que a pergunta exige, a resposta lista os que têm em `data.model_handoff.options` (de um a três), e o cliente pergunta de novo com a opção escolhida em `model`. A IA do próprio cliente não vê as evidências do índice de conhecimento. Veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/).

## 9. Os números de relance

| Item | Valor |
| --- | --- |
| Modelos considerados por pergunta | Até 64 que você pode ver |
| Panorama da biblioteca lido para associar pelo significado | Até 60 métricas: as que a pergunta alcança, depois as vinculadas aos seus modelos, depois as demais |
| Descrição do modelo lida | Os primeiros 400 caracteres |
| Evidências do índice por modelo | Até 5 campos e 3 valores; espera de até 8 segundos |
| Uso recente | Os 3 modelos sobre os quais você mais perguntou nos últimos 7 dias |
| Candidatos quando o agente pergunta | De 2 a 8 |
| Vezes que o agente pergunta pelo modelo, por pergunta | Uma |
| Prazo para as mudanças na biblioteca de métricas valerem | Cerca de um minuto |

## Veja também

- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Entender a biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Melhorar as respostas do Agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/)
