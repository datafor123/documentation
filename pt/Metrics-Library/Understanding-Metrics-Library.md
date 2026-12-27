---
source: 87c71ff4a3
title: Entender a biblioteca de métricas
description: O que é a biblioteca de métricas, quando ela é necessária e como as métricas dela se relacionam com as medidas e medidas calculadas de um modelo de análise.
---

# Entender a biblioteca de métricas

A biblioteca de métricas é a lista oficial das métricas de negócio da sua organização, como vendas líquidas, percentual de margem bruta e valor médio do pedido. Cada métrica registra o que o número significa, o que ele inclui e exclui, quem responde por ele e se a definição foi aprovada.

A biblioteca não calcula nada. Os números continuam vindo das medidas e medidas calculadas dos modelos de análise.

::: tip Em resumo
A biblioteca de métricas define o que um número significa. Uma medida de um modelo o calcula. Uma vinculação liga as duas coisas.
:::

## O problema que ela resolve

Peça “vendas” a três equipes e talvez receba três números diferentes. Uma inclui pedidos cancelados, outra desconta as devoluções, a terceira tira os impostos. Todos os números podem estar certos; o que muda é o que cada equipe entende pela mesma palavra.

O modelo de exemplo **Retail Chain Operations** mostra isso. A medida chamada **Sales** está vinculada à métrica **Gross Sales**, que inclui pedidos cancelados e não pagos e não desconta devoluções. **Net Sales** é outra métrica, que exclui esses pedidos e desconta as devoluções. A biblioteca de métricas mantém as duas separadas, e assim qualquer pessoa vê qual definição um número segue.

Uma métrica é assim:

| Campo | Exemplo: Net Sales |
| --- | --- |
| **Definição de negócio** | Valor das transações de pedidos concluídos e pagos, descontados os valores devolvidos. Pedidos cancelados e não pagos ficam de fora. |
| **Sinônimos** | Actual Sales, Valid Sales |
| **Unidade e direção** | CNY, quanto maior, melhor |
| **Responsável** | Tom |
| **Status** | Certificada (as métricas novas começam como Rascunho) |

## Quando ela é necessária

Vale a pena montar a biblioteca quando você reconhece alguma destas situações:

- **Os relatórios discordam sobre a mesma métrica.** Combine uma só definição, indique um responsável e certifique-a.
- **Vários modelos calculam a mesma métrica.** Defina-a uma vez e vincule-a em cada modelo; todos passam a ser comparados com a mesma definição.
- **As pessoas perguntam ao Agente de IA com as próprias palavras**, como “GM%” ou “AOV”. Os sinônimos levam o agente à métrica oficial e à medida vinculada a ela, não a um campo de nome parecido. Se a métrica é um rascunho ou não está vinculada naquele modelo, a resposta diz isso (nos rascunhos gerados a partir de um modelo e ainda não editados, o aviso de rascunho não aparece).
- **As fórmulas ou definições mudam.** A vinculação passa a **Requer comparação**, e **Comparar definição** pergunta à IA se as duas ainda coincidem.
- **As pessoas perguntam sem escolher um modelo.** Com **Modelo automático**, o Agente de IA usa o modelo ao qual estão vinculadas as métricas citadas na pergunta. Veja [Perguntar sem escolher um modelo](/documentation/AI-Agent/Asking-Without-Choosing-a-Model/).
- **As pessoas sempre perguntam como um número é definido.** O Agente de IA responde a “Como a Net Sales é definida?” pela biblioteca, sem executar uma consulta.

Talvez você ainda não precise dela se tem um só modelo, uma equipe pequena e medidas cujo significado ninguém discute. Por enquanto, bons nomes de exibição, descrições e aliases nas medidas podem ser suficientes. Quando começar, registre as 5 a 15 métricas que vão para a diretoria ou que geram discussão, não todas as medidas. Se os seus modelos já as definem, **Gerar a partir de um modelo** cria as métricas e as vinculações de uma vez; veja [Gerar métricas a partir de um modelo de análise](/documentation/Metrics-Library/Metrics-Library/#_3-generate-metrics-from-an-analysis-model).

## Métricas, medidas e medidas calculadas

| | Medida | Medida calculada | Métrica |
| --- | --- | --- | --- |
| **Onde fica** | Em um modelo de análise | Em um modelo de análise | Na biblioteca de métricas |
| **O que é** | Soma, conta ou tira a média de uma coluna de dados | Uma fórmula que combina outras medidas | A definição oficial de um número de negócio |
| **Exemplo** | Net Sales | Gross Margin Rate = Gross Margin Amount ÷ Net Sales | Gross Margin Rate: o valor da margem bruta como parcela das vendas líquidas |
| **Calcula números** | Sim | Sim | Não |
| **Usada em** | Um modelo | Um modelo | Todos os modelos que a vinculam |
| **Quem mantém** | Autor do modelo | Autor do modelo | Responsável pela métrica |

Uma métrica e a medida que a calcula muitas vezes têm o mesmo nome, como Gross Margin Rate acima, mas fazem coisas diferentes: a medida **calcula** o número, e a métrica registra o que ele **significa** para o negócio. Os dois tipos de medida podem ser vinculados a uma métrica. Um total simples costuma ser uma medida; uma taxa ou razão, uma medida calculada.

## Como a vinculação liga as duas

<div align="left"><img src="./images/metric-measure-binding.svg" alt="Gross Margin Rate é definida uma vez na biblioteca de métricas e vinculada, em cada modelo de análise, à medida que a calcula; os números dos relatórios e das respostas da IA vêm dos modelos" width="100%" /></div>

Uma **vinculação** diz ao Datafor: *neste modelo, esta medida calcula aquela métrica.* Quem a cria é o autor do modelo, no modelador: ele seleciona a medida ou medida calculada, expande **Governança de métricas**, escolhe a métrica em **Métrica corporativa** e salva o modelo. O passo a passo completo está em [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

Mantenha as vinculações claras:

- **Uma medida por métrica em cada modelo.** Se duas medidas do mesmo modelo estão vinculadas a uma métrica, o Datafor avisa, porque o Agente de IA não tem como saber qual usar.
- **Uma métrica pode servir a muitos modelos.** Cada modelo vincula a própria medida, e cada vinculação é revisada à parte.
- **Nem toda medida precisa de uma métrica.** As medidas técnicas ou intermediárias, como Fact Count, podem ficar sem vinculação.

## Certificada, vinculada e comparada são três verificações

Cada uma responde a uma pergunta diferente, e nenhuma garante as outras:

| Verificação | O que ela diz | O que ela não diz |
| --- | --- | --- |
| **Certificada** | O responsável pela métrica aprovou a definição, e o Agente de IA precisa segui-la. | Que algum modelo consegue calculá-la. |
| **Vinculada** (aparece como *Referências de modelo*) | Um modelo tem uma medida que calcula esta métrica. | Que a definição foi aprovada ou que a fórmula está certa. |
| **Corresponde à definição** | A comparação feita pela IA concluiu que a fórmula do modelo está de acordo com a definição. | Que os dados estão corretos. A comparação lê o modelo, não os dados, e nunca altera o modelo. |

Só considere uma métrica pronta para produção quando as três valem para o modelo que você usa. Se depois uma definição certificada ou vinculada mudar, a métrica ganha uma nova versão, e as vinculações dela precisam ser comparadas de novo.

## Perguntas frequentes

**A biblioteca de métricas é uma fonte de dados? Posso criar um relatório a partir dela?**\
Não. Ela só guarda definições. Os números dos relatórios e das respostas da IA vêm dos modelos de análise.

**Vincular uma medida muda os meus relatórios?**\
Não. A vinculação não muda a fórmula, a agregação nem os filtros da medida e não copia o texto da biblioteca para ela. Se a unidade, a direção ou os sinônimos forem diferentes, o modelador mostra a diferença para você decidir.

**A biblioteca mostra um cálculo como “Gross Margin Amount ÷ Net Sales”. É essa a fórmula que o Datafor executa?**\
Não do jeito que está escrita. Ela descreve como a métrica se relaciona com outras, e os números vêm sempre das medidas do modelo. O uso da relação depende do **Método de cálculo**. Em **Razão**, **Diferença** e **Taxa de atingimento**, o Agente de IA encontra cada métrica que entra no cálculo pela vinculação dela no modelo, consulta essas medidas e calcula ele mesmo o resultado, a menos que a fórmula do modelo já declare as partes. A relação de uma **Fórmula personalizada** só é usada para comparar definições.

**Uma medida se chama “Sales”, mas está vinculada a “Gross Sales”. É um erro?**\
Não. O que decide qual métrica uma medida calcula é a vinculação, não o nome.

**Qual é a diferença entre os aliases de uma medida e os sinônimos de uma métrica?**\
Os aliases ajudam as pessoas e o Agente de IA a encontrar uma medida em um modelo. Os sinônimos levam à métrica oficial em todos os modelos que a vinculam. O Agente de IA compara os nomes e sinônimos das métricas de forma exata; por isso, inclua as palavras que as pessoas realmente usam. Ao vincular uma medida, o modelador lista os aliases que faltam na biblioteca e pode incluí-los para você.

**Uma métrica certificada já pode ser usada?**\
Não por si só. A certificação aprova a definição; falta ainda que um autor do modelo vincule uma medida a ela no modelo que você usa. Até lá, o Agente de IA consegue explicar a definição, mas os números dele vêm dos campos do próprio modelo, com uma nota que diz isso.

**Não encontro a biblioteca de métricas no menu.**\
Para abri-la, é preciso ter permissão de administrador ou de criação de métricas. Mesmo sem ela, você pode perguntar ao Agente de IA como uma métrica é definida ou pedir uma lista exportada ao responsável por ela.

**O que é a aba Conceitos de dimensão?**\
Ela lista dimensões de negócio compartilhadas entre modelos, como Region, com os sinônimos. As métricas fazem referência a elas para indicar onde se aplicam, e o Agente de IA as usa para reconhecer que palavras como “região” e “território” querem dizer a mesma coisa.

## Veja também

- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Melhorar as respostas do Agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/)
