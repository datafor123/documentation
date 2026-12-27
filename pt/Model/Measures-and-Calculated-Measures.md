---
source: 05acd2e3dd
title: Medidas e medidas calculadas
description: Configure medidas, crie medidas calculadas e rápidas, peça à IA que redija e confira uma fórmula a partir de uma frase e altere ou remova medidas sem quebrar relatórios.
---

# Medidas e medidas calculadas

Uma medida agrega um campo de origem. Uma medida calculada é uma expressão reutilizável do modelo, avaliada na hora da consulta, que pode fazer referência a medidas. Se o cálculo precisa ser feito linha a linha, na camada SQL da fonte de dados, use uma coluna calculada.

## Configurar uma medida

Quando você adiciona uma tabela, os campos numéricos adequados viram, de início, medidas de soma. O grupo de medidas gerado também contém **Fact Count**.

Para adicionar ou retirar um campo de origem como medida, abra o menu do campo e ative ou desative **Definir como métrica**. Se a tabela não tem um grupo de medidas, o modelador cria um nesse momento. Um campo não numérico recebe de início Contagem, e não Soma. Não há configuração para a agregação padrão: medidas novas sempre começam com Soma nos campos numéricos e Contagem nos demais.

Selecione uma medida na árvore **Modelo de análise** e configure as propriedades.

<div align="left"><img src="./images/analysis-model-net-sales-properties.png" alt="Net Sales selecionada na árvore Métricas, com Legenda, Tipo de agregação, Formato de dados, Escala de exibição e Semântica de negócio, inclusive Unidade" width="510px" /></div>

| Propriedade | O que definir |
| --- | --- |
| **Legenda** | O nome de negócio que aparece para quem monta relatórios. |
| **Tipo de agregação** | Como os valores de origem são combinados na consulta. |
| **Formato de dados** | O formato de exibição do resultado. |
| **Descrição** | O que a medida representa e como é calculada. |
| **Aliases** | Outros termos que os usuários ou a IA podem usar para a mesma medida. |
| **Unidade** | Moeda, porcentagem, quantidade, duração ou outra unidade de negócio. É armazenada como um código independente de idioma e mostrada no idioma de cada usuário. |
| **Escala de exibição** | A ordem de grandeza padrão (mil, mi, bi; K, M, B em inglês; 万, 亿 em chinês) em que os relatórios mostram a medida. Veja [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/). |
| **Direção** | **Quanto maior, melhor**, **Quanto menor, melhor** ou **Neutro**. Além de orientar o agente, define a cor das comparações no **Cartão de medida** e no **Cartão de tendência KPI** quando a **Direção de comparação** do cartão é **Seguir a medida**: com **Quanto menor, melhor**, uma queda recebe a cor favorável; com **Neutro**, as variações ficam em cinza. |
| **Campo de tempo padrão** | A data que o agente deve usar como referência para esta medida. |
| **Dimensões recomendadas** | As dimensões que normalmente servem para analisar a medida. |

Os tipos de agregação disponíveis incluem soma, média, mínimo, máximo, contagem, contagem distinta, desvio-padrão populacional ou amostral e variância populacional ou amostral. Escolha pelo significado de negócio: um preço unitário, por exemplo, costuma pedir média, e não soma.

A mediana não é oferecida no modelador, porque vários bancos de dados não conseguem calculá-la. Quem monta relatórios ainda pode escolhê-la para um campo de um componente em **Mais › Agregação › Mediana**, no editor de relatórios; veja [Agregação das medidas](/documentation/Analysis/Aggregation-for-Measures/).

### Formato padrão das medidas novas

As medidas novas começam com o formato **Número** de **Configurações › Geral › Configuração do sistema › Formato padrão das medidas**, que é `#,##0.00`, a menos que um administrador o tenha mudado (opções: `#,##0`, `#,##0.0`, `#,##0.00`). O mesmo vale para uma medida calculada criada com **Nova métrica**. **Fact Count** sempre começa com `#,##0`.

A configuração também tem um formato **Porcentagem** (padrão: `#,##0.00%`; opções: `0%`, `0.0%`, `#,##0.00%`) para medidas cuja unidade é %.

- O modelador lê esses padrões ao abrir. Se um administrador os alterar, abra o modelador de novo.
- As medidas que já existem mantêm o formato. Para mudá-lo, use **Formato de dados** em cada uma.

Veja [Configuração do sistema](/documentation/System/System-Configuration/).

## Criar uma medida calculada

Clique em **Criar métrica calculada** e escolha:

- **Nova métrica** para escrever uma fórmula.
- **Nova métrica rápida** para gerar a fórmula a partir de um modelo pronto.

<div align="left"><img src="./images/analysis-model-create-calculated-measure.png" alt="Menu Criar métrica calculada com Nova métrica rápida e Nova métrica" width="100%" /></div>

Em uma medida calculada comum:

1. Informe o **Rótulo**.
2. Digite a **Fórmula**.
3. Selecione um **Formato**.
4. Clique em **Adicionar**.

<div align="left"><img src="./images/analysis-model-calculated-measure-editor.png" alt="Editor Nova métrica com Rótulo, Fórmula e Formato" width="100%" /></div>

Para fazer referência a uma medida do modelo, use uma sintaxe como:

```text
[Measures].[Net Sales]
```

Uma referência a uma medida desconhecida gera um aviso no diagnóstico.

## Pedir à IA que redija a fórmula

Se a IA está disponível para você, a janela **Nova métrica** começa com uma caixa acima dos campos. Diga em uma frase o que calcular, com palavras de negócio, e pressione Enter ou clique em **Gerar**. Inclua a condição, como “só pedidos concluídos”; o rascunho a transforma em um filtro nos membros certos.

![Janela Nova métrica com o pedido Gross margin rate: vendas menos custo, dividido pelas vendas, só pedidos concluídos; o Rótulo, o Formato 0.00% e a fórmula IIF gerados; O que calcula; e Verificação nos dados com Sales, Cost e a nova medida por Category e uma linha Total](./images/analysis-model-ai-draft-measure.png)

A IA lê as medidas do modelo e os membros de que precisa (*A ler membros…*), redige a fórmula e pede ao mecanismo que a verifique (*A validar…*). Se o mecanismo recusa o rascunho, a IA o revisa uma vez. O rascunho preenche:

- **Rótulo** (que não muda quando você edita uma medida existente) e **Formato**, como `0.00%` para uma taxa;
- **Fórmula**, distribuída em várias linhas. Uma divisão costuma vir com uma proteção que retorna um valor vazio quando o denominador é vazio ou zero;
- **O que calcula**: a definição em linguagem comum;
- **Verificação nos dados**: a nova medida ao lado das medidas que ela usa, por um nível do modelo, com uma linha **Total**. Compare alguns valores com o que você espera antes de clicar em **Adicionar**.

Leia a fórmula antes de adicioná-la, como faria com a de um colega. Os valores em **Verificação nos dados** são calculados com a fórmula gerada; depois que você a edita, eles deixam de corresponder, e a janela avisa. Uma fórmula com parâmetro, ou calculada ao longo das linhas de um relatório, não é calculada na janela.

Se você adiciona a medida sem mudar a fórmula, **O que calcula** vira a **Descrição** da medida. O Agente de IA e quem monta relatórios passam a ler a mesma definição.

Para mudar uma medida calculada existente, abra-a e diga o que mudar, como “só pedidos pagos”. Se o modelo já tem uma medida que calcula a mesma coisa, a IA avisa (*O modelo já tem «Gross Margin Rate». Use-a em vez de criar outra.*) e não redige nada: uma só definição por número mantém as respostas coerentes.

Se o mecanismo ainda recusa o rascunho revisado, ele fica na caixa da fórmula para você corrigir. Você também pode descrever o cálculo de outra forma e gerar de novo.

## Usar uma medida rápida

As medidas rápidas geram fórmulas para padrões comuns. Entre os grupos de modelos de fórmula atuais estão:

- Cálculo básico
- Valor do período comparável
- Taxa de variação entre períodos
- Valor da variação entre períodos
- Acumulado
- Agregado por categoria
- Cálculo de porcentagem

<div align="left"><img src="./images/analysis-model-quick-measure-templates.png" alt="Janela Nova métrica rápida com os grupos de cálculo disponíveis" width="100%" /></div>

Depois de criar uma medida rápida, examine a fórmula gerada e confirme se a hierarquia de tempo, o período de comparação, a agregação e o denominador correspondem à definição de negócio. Antes de usar um modelo de fórmula de inteligência de tempo, veja [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

## Alterar ou remover medidas com segurança

- Renomear ou excluir uma medida pode quebrar referências em medidas calculadas.
- Fact Count não pode ser excluída sozinha.
- A exclusão de uma medida ou de uma medida calculada vale na hora; a de um grupo de medidas pede confirmação.
- Ao excluir uma medida vinculada, o modelador tenta remover a vinculação à métrica corporativa. Desfazer pode recuperar o objeto no editor, mas não uma alteração no registro externo.

Revise sempre o [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/) depois de mudar nomes de medidas, fórmulas, grupos ou campos de origem.

## Veja também

- [Questionário de negócio](/documentation/Model/Business-Questionnaire/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
- [Funções MDX](/documentation/Advanced/MDX-Functions/)
