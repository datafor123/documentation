---
source: 4308203d07
title: "Limite de linhas: os N primeiros e os N últimos"
description: Mantenha os N primeiros ou os N últimos membros segundo uma medida e agrupe os demais em um único item “Outros”.
---

# Limite de linhas: os N primeiros e os N últimos

O limite de linhas (**Top/Bottom N**, no menu do campo) mantém os membros com os maiores ou os menores valores de uma medida, por exemplo as 5 primeiras províncias por Net Sales. Em uma dimensão, ele também pode acrescentar um item **Outros** com todo o resto, e assim os totais e as participações continuam completos.

## Definir um limite de linhas

1. Selecione o componente e abra **Dados**.
2. Passe o mouse sobre a dimensão (por exemplo, *Province*) e escolha **⋮ › Top/Bottom N**. O limite também pode ser definido em uma medida; nesse caso, **Ordenar medida** já vem com ela.
3. Ative **Top/Bottom N**.
4. Escolha o **Tipo** (**Superior N** ou **Inferior N**), a medida em **Ordenar medida** e o número de linhas em **Top/Bottom N**, por exemplo 5.
5. Para manter o resto, ative **Agrupar o resto como «Outros»** e, se quiser, mude o **Nome de «Outros»** (até 50 caracteres).
6. Clique em **OK**.

![Limite de linhas em Province: as 5 primeiras por Net Sales e o resto agrupado como Outros](./images/row-limit-others-dialog.png)

Um campo com limite de linhas tem uma marca de seleção ao lado de **Top/Bottom N** no menu e um ícone de controles deslizantes no próprio campo, na aba **Dados**.

## Como “Outros” se comporta

- É um item a mais, sempre no fim e em cinza, seja qual for a ordenação.
- O valor é recalculado com a agregação da própria medida; uma média ou uma razão fica, portanto, correta para o grupo, e não é uma soma de médias.
- Entra nos totais e nas participações percentuais, que somam 100%.
- Com vários campos no eixo, o campo limitado precisa ser o último, e cada grupo externo ganha o próprio “Outros”. Em outra posição, nenhum item “Outros” é acrescentado.
- Não filtra outros gráficos, não detalha e não faz drill-through; o botão direito oferece só **Copiar valor**. As estatísticas das linhas de referência o deixam de fora.
- Não está disponível em gráficos de funil e de Sankey, mapas, gráfico de calendário e componentes de filtro, nem no limite de linhas de uma medida.

“Outros” precisa do mecanismo de consulta da versão 10.00 no servidor. Com um servidor mais antigo, a opção é ignorada e só aparecem os N primeiros.

## Classificação e filtros

A classificação acompanha os filtros, os vínculos e o nível de detalhamento atuais; por isso, pode mudar quando quem lê aplica um filtro. Para uma tabela que deve mostrar a lista inteira e só destacar os primeiros itens, use a [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

Veja também: [Grupos de membros](/documentation/Analysis/Member-Groups/) · [Ordenação](/documentation/Analysis/Sorting/) · [Medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/)
