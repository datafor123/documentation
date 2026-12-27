---
source: 8839c3a375
title: Questionário de negócio
description: A IA lê um modelo de análise e pergunta o que só o negócio sabe, como registros fora dos totais, moedas, ano fiscal e o sentido de um termo, e grava as respostas na semântica do modelo.
---

# Questionário de negócio

Um modelo montado a partir de tabelas conhece nomes e tipos de colunas, mas não as convenções que todos na empresa dão por certas: que os totais de vendas não contam pedidos cancelados e de teste, em que moeda estão os valores, quando começa o ano fiscal ou o que representa uma linha da tabela fato. O Agente de IA não consegue ler isso nos dados; então supõe ou pergunta a cada usuário.

O questionário de negócio leva essas perguntas a quem monta o modelo. A IA lê o modelo, pergunta só o que ele ainda não responde e grava cada resposta na semântica: descrições, aliases, unidades, datas padrão e **Excluído por padrão**. A partir daí, o Agente de IA segue essas convenções em todas as respostas sobre o modelo.

![O caminho de uma resposta: ela deixa de fora Status Cancelled e Test; depois de salvar, Sales, Cost, Quantity e Fact Count levam Excluído por padrão, e Status ganha uma frase na descrição; o Agente de IA então acrescenta Status diferente de Cancelled, Test a "Vendas por região em junho" e avisa isso, mas não acrescenta filtro a "Quantos pedidos foram cancelados?"](./images/business-questionnaire-flow.svg)

Você precisa de **Editar** no modelo e de acesso à IA. Sem isso, a aba não aparece.

## Gerar as perguntas

1. Abra o modelo no modelador. Se ele for novo, salve-o antes.
2. Na barra da parte de baixo da tela do modelo, clique em **Questionário de negócio**. A aba mostra quantas perguntas já foram concluídas, como `1/9`.
3. Clique em **Gerar perguntas**. A leitura do modelo leva cerca de meio minuto.

![Painel Questionário de negócio com Feitas 0 / 9: sete perguntas em Convenções de negócio, como se os totais deixam de fora Status Cancelled e Test, o início do ano fiscal e a moeda de Sales e Cost, e duas em Campos e termos](./images/business-questionnaire-list.png)

As perguntas vêm da mais para a menos importante, em dois grupos:

- **Convenções de negócio**: perguntas com opções, como que registros deixar de fora, qual data vale, uma unidade ou como uma medida se soma.
- **Campos e termos**: perguntas que você responde com as suas palavras, como o que representa uma linha, um termo usado na empresa ou o que o modelo abrange.

Cada rodada tem até 20 perguntas. O que já está respondido no modelo, por exemplo uma unidade definida, não é perguntado. Um modelo com mais de 800 objetos é recusado com *Este modelo é grande demais para o questionário por enquanto.*

O questionário pertence ao modelo. Todos os que editam o modelo veem as mesmas perguntas e respostas. Ele acompanha o modelo quando este é renomeado e é excluído junto com ele.

## Responder a uma pergunta

Clique em uma pergunta para abri-la. Logo abaixo, a IA diz por que pergunta. Os links citam os objetos do modelo em questão, e o ícone de alvo antes de um link seleciona aquele objeto na tela do modelo.

![A pergunta sobre os totais de Sales, Cost, Quantity e Fact Count deixarem de fora Status Cancelled e Test, respondida com Cancelled e Test marcados e uma observação, e a linha de resultado Gravado: registros cujo Status é Cancelled, Test excluídos por padrão, medidas: 4](./images/business-questionnaire-answer.png)

Escolha uma opção, marque várias ou digite **Sua resposta** e, se ajudar, acrescente uma observação. Depois:

| Botão | O que acontece |
| --- | --- |
| **Salvar resposta** | A IA transforma a resposta em alterações no modelo e diz o que gravou, como *Gravado: registros cujo “Status” é Cancelled, Test excluídos por padrão, medidas: 4*. |
| **Não sei, pular** | A pergunta fica marcada como **Pulada** e conta como concluída. Nada é gravado. |
| **Retirar resposta** | O que a resposta gravou sai do modelo, e a pergunta volta a ficar aberta. |
| **Responder depois** | Reabre uma pergunta pulada. |

Para mudar uma resposta, escolha outra opção e clique de novo em **Salvar resposta**. O que a resposta antiga gravou é substituído.

Se uma resposta não pode ser transformada em alteração, ela é mantida assim mesmo, e o cartão mostra *Não foi possível alterar o modelo com esta resposta:* com o motivo. Em *Precisa da sua atenção:*, a IA lista o que uma pessoa precisa fazer, por exemplo mudar a agregação de uma medida para que corresponda à resposta.

## O que uma resposta grava

| A pergunta é sobre | O que é gravado no modelo |
| --- | --- |
| Registros fora dos totais | **Excluído por padrão** nas medidas, como *Store Sales / Status é Cancelled, Test*, e uma frase na descrição do campo. As medidas calculadas não podem levá-lo. |
| A que medida um termo comum se refere | Um alias na medida escolhida, que sai das outras, e uma frase na descrição das outras. |
| Qual data vale | A **Dimensão de tempo padrão** do modelo ou o **Campo de tempo padrão** das medidas. |
| Unidade ou moeda | A **Unidade** das medidas. |
| Se maior é melhor | A **Direção** da medida. |
| Dimensões pelas quais uma medida costuma ser dividida | **Dimensões recomendadas**. |
| Ano fiscal, início da semana | Uma linha na **Descrição** do modelo. |
| Como uma medida se soma entre linhas | Uma frase na descrição da medida. O **Tipo de agregação** não muda, porque isso mudaria os números; *Precisa da sua atenção:* pede que você mesmo o confira. |
| O significado de um campo, um termo de negócio | A descrição do campo ou os aliases dele. |
| O que o modelo abrange | A **Descrição** do modelo, se estiver vazia. |

![Semântica de negócio da medida Sales depois de salvar a resposta: Excluído por padrão mostra Store Sales / Status é Cancelled, Test, com um botão para remover](./images/measure-excluded-by-default.png)

As respostas acrescentam texto às descrições e aliases; nunca substituem o que alguém escreveu. As propriedades são explicadas em [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).

## Salvar o modelo

Uma resposta é salva assim que você clica em **Salvar resposta**, mas as alterações entram no modelo aberto como se fossem edições suas: o modelo fica marcado como não salvo, e **Desfazer** as reverte. Para que elas valham para o Agente de IA, salve o modelo.

Se você fechar o modelo sem salvar, na próxima vez o painel mostra *1 resposta(s) ainda não estão no modelo.* **Gravar** aplica as alterações de novo; depois, salve. Uma alteração não é gravada se alguém editou o campo depois da resposta, e o cartão diz quantas ficaram de fora por esse motivo.

## Quando o modelo muda

Depois que você adiciona tabelas, medidas ou campos, o painel mostra *O modelo mudou. Você pode procurar novas perguntas.* **Procurar novas perguntas** pergunta sobre o que é novo; as perguntas já respondidas ficam como estão.

Se os objetos de uma pergunta foram excluídos ou renomeados, ela passa para **Não mais válidas**, com *Os objetos desta pergunta mudaram. A resposta é mantida.*

## Como o Agente de IA usa as respostas

As respostas atuam por meio da semântica do modelo. Por isso, valem para toda pergunta sobre ele, feita por qualquer pessoa que possa usá-lo.

**Excluído por padrão** é aplicado como filtro: “Vendas por região em junho” é calculado sem os pedidos cancelados e de teste, e a resposta declara o filtro para que o leitor saiba. O filtro não é aplicado quando a pergunta é sobre os registros deixados de fora: quando cita um dos valores (“Quantos pedidos foram cancelados?”), filtra ou agrupa por aquele campo (“Vendas por status”) ou pede para incluí-los (“Vendas com os pedidos de teste”).

Para conferir uma resposta, faça ao Agente de IA uma pergunta que dependa dela e leia os filtros e a data de referência em **Detalhes técnicos**.

## Veja também

- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
- [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
