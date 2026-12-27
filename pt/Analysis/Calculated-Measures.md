---
source: fd3914b931
title: Medidas calculadas
description: Crie uma medida calculada do relatório no painel Modelo de análise ou em um componente, escreva a fórmula MDX ou peça um rascunho à IA, evite a divisão por zero em uma razão e edite ou exclua a medida com segurança.
---

# Medidas calculadas

Use uma medida calculada para uma razão, uma variação, um cenário ou outro cálculo que precisa acompanhar o agrupamento e os filtros da consulta. A medida calculada criada em um relatório pertence a esse relatório e a um modelo de análise; todos os componentes do relatório que usam o modelo podem usá-la. Para aproveitá-la em outros relatórios, defina-a no modelo.

## Criar uma medida

1. Abra a janela por um destes dois caminhos:
   - No painel **Modelo de análise**, passe o mouse sobre o grupo **Medida** e clique em **+ › Nova medida**. Não é preciso selecionar um componente: a medida é criada para o modelo indicado no alto do painel e aparece em **Medidas calculadas**, de onde você a arrasta para os componentes que precisam dela.
   - Em um componente selecionado, abra **Dados**, clique em **+** abaixo de uma caixa de medida e escolha **Nova medida ▾ › Nova medida** no fim da lista. A medida também entra nessa caixa.
2. Informe **Legenda**, **Fórmula** e **Formato**. O **Formato** começa como `#,##0.00`; para uma razão, mude para `0.0%`.
3. Se a fórmula precisa do valor de um parâmetro, use **Inserir parâmetro**; veja [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
4. Clique em **Adicionar**.

![Menu + do grupo Medida no painel Modelo de análise, com Nova medida rápida e Nova medida](./images/measure-pane-new-menu.png)

![Janela Nova medida: a linha da IA com Gerar no alto, a Legenda Gross Margin, o Formato 0.0% e uma fórmula IIf que divide Gross Profit por Net Sales](./images/calculated-measure-new.png)

As fórmulas usam referências MDX a medidas, por exemplo **[Measures].[Net Sales]**. Uma expressão simples de escala é **[Measures].[Net Sales] / 1000**; indique no nome de exibição e no formato que o resultado está em milhares.

O **Formato** aceita uma string de formato, como `#,##0.00`, `0.0%` ou `#,##0;(#,##0);-`, ou uma expressão MDX que retorna uma, para medidas cujo formato depende de um parâmetro. Veja [Trocar a medida com um grupo de botões](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/#switch-the-measure-with-a-button-group).

### A fórmula é verificada quando você clica em Adicionar

Antes de salvar a medida, o Datafor executa a fórmula uma vez no modelo. Se ela falha, a janela continua aberta e mostra o motivo:

| Mensagem | Causa |
| --- | --- |
| A mensagem do próprio mecanismo, como um erro de sintaxe com linha e coluna ou argumentos errados em uma função | A fórmula não pode ser interpretada ou avaliada. Uma função de período, como `ParallelPeriod`, sobre uma hierarquia sem formato de data também falha aqui. |
| *A fórmula refere uma hierarquia ou um nível que não existe no modelo. Verifique a escrita.* | Um nome entre colchetes não existe, por exemplo `[Date].[Calender]`. |
| *A fórmula refere uma medida, [Measures].[Profit], que não existe no modelo. Verifique a escrita.* | A medida está escrita com o nome de exibição, mas o modelo a conhece por outro nome. Use o nome que ela tem no modelo; você o encontra na lista de campos da janela ou em **Ver membros**, nos metadados do modelo. |

Um nome de medida que não corresponde a nada, como `[Measures].[Net Sale]` no lugar de Net Sales, passa sem aviso: o mecanismo o trata como vazio, e a medida é salva. Se uma medida nova mostra células vazias, abra-a de novo e confira os nomes. Funções que só fazem sentido nas linhas de um relatório, como uma posição ao longo das linhas, também não são recusadas; elas são avaliadas quando um componente usa a medida.

### Pedir à IA um rascunho da fórmula

Quando a IA está ativa para você, a janela tem uma linha acima da fórmula. Descreva a medida em uma frase, por exemplo *margem bruta: lucro bruto dividido pelas vendas, só pedidos pagos*, e clique em **Gerar**. A IA preenche o nome de exibição, a fórmula e o formato, a fórmula passa pela verificação acima, e a janela mostra **O que calcula**, em palavras, e **Verificação nos dados**, com o total e algumas linhas, para você comparar os valores com o que espera antes de clicar em **Adicionar**. Até lá, nada é salvo. Ao editar uma medida existente, descreva a mudança, por exemplo *só pedidos pagos*.

A IA trabalha com os campos e as descrições do modelo. Veja em [Pedir à IA que redija a fórmula](/documentation/Model/Measures-and-Calculated-Measures/#let-ai-draft-the-formula) como o rascunho é montado e o que conferir. Se a linha não aparece, a IA está desativada ou a sua licença não a inclui.

## Exemplo: margem bruta com proteção contra zero

Legenda `Gross Margin`, Formato `0.0%`:

```mdx
IIf([Measures].[Net Sales] = 0, NULL, [Measures].[Gross Profit] / [Measures].[Net Sales])
```

A fórmula é avaliada em cada célula do resultado, inclusive nos totais. A linha de total mostra, portanto, a margem do total, e não a soma nem a média das margens das linhas.

Sem o `IIf`, uma categoria com Net Sales igual a 0 e Gross Profit diferente de zero retorna infinito. Se uma das duas medidas está vazia, a célula fica vazia; se Gross Profit é 0, o resultado é 0. A proteção transforma o caso do zero em uma célula vazia, que **Valores vazios como** pode mostrar como `-` nas tabelas.

## Editar ou excluir

As medidas calculadas do relatório, inclusive as [medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/), ficam no painel **Modelo de análise**, em **Medida › Medidas calculadas**, junto das medidas calculadas do próprio modelo. Passe o mouse sobre uma medida do relatório e clique em **…**:

![Grupo Medidas calculadas com a medida do relatório Gross Margin abaixo das medidas do modelo e o menu … aberto, com Editar e Excluir](./images/calculated-measure-actions.png)

- **Editar** abre **Editar medida calculada**. O nome de exibição não muda; altere a fórmula ou o formato e clique em **Salvar**. Todos os componentes que usam a medida refazem a consulta.
- **Excluir** pede confirmação. Uma medida ainda em uso não pode ser excluída: **Não é possível excluir** lista os componentes (**Visuais**) e as outras **Medidas calculadas** que a usam, inclusive por meio da fórmula de outra medida. Retire-a deles primeiro.

As medidas calculadas do próprio modelo não têm **…**; altere-as no modelador.

## Relatório, modelo ou coluna calculada

| Nível | Alcance | Como é avaliada |
| --- | --- | --- |
| Medida calculada do relatório | Este relatório, nos componentes do mesmo modelo | Em MDX, na hora da consulta, sobre o resultado agregado |
| [Medida calculada do modelo](/documentation/Model/Measures-and-Calculated-Measures/) | Todos os relatórios do modelo | Em MDX, na hora da consulta, sobre o resultado agregado |
| [Coluna calculada](/documentation/Model/Calculated-Field/) | Todos os relatórios do modelo | No SQL da fonte de dados, linha a linha, antes da agregação |

Para cálculos prontos, como a comparação ano a ano ou a porcentagem do total, veja [Medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/).
