---
source: fef3fed5d6
title: Cascata
description: Mostre como etapas com sinal formam um acumulado. Trata da ordem do campo, da barra de total, das cores, das linhas de conexão, da legenda, dos rótulos e da dica.
---

# Cascata

O gráfico de cascata mostra como uma sequência de variações com sinal forma um acumulado. Use-o para explicar o que levou a receita de um valor a outro, os movimentos de estoque ou a composição de um custo. As etapas positivas aumentam o acumulado; as negativas o reduzem.

## Usar variações somáveis

1. Adicione **Componentes › Gráficos › Colunas e barras › Gráfico de cascata** (o gráfico novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha a dimensão das etapas, já ordenada, em **Campo** e o valor com sinal em **Métrica**.
3. Ordene o campo por etapa do processo ou por tempo: passe o mouse sobre ele, clique em **⋮** e use **Ordenar**. Os valores se acumulam na ordem dos membros.
4. Em **Filtros**, defina um período e um escopo coerentes.

Em um exemplo ilustrativo, um saldo inicial de 100, vendas novas de +40 e devoluções de −15 terminam em 125. Use as variações com sinal; não informe 100, 140 e 125 como se fossem variações separadas, porque esses valores se acumulariam de novo.

![Cascata ilustrativa: etapas com sinal e um total no fim](../images/current/waterfall-concept.svg)

Cada barra vai do acumulado antes da etapa ao acumulado depois dela. Assim, as etapas negativas, as que cruzam o zero e um total negativo aparecem na posição verdadeira. O eixo de valores sempre cobre o 0 e as duas pontas de todas as barras.

Com **Mostrar itens sem dados** no campo, um membro sem valor não desenha barra e não altera o acumulado; já o 0 é uma etapa de verdade. Veja [Mostrar itens sem dados](/documentation/Analysis/Show-Items-with-No-Data/).

## Mostrar o total e o movimento

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Barra › Espaçamento das barras (%)** | Espaço entre as barras, em porcentagem da largura da categoria. | 20 |
| **Barra › Cantos arredondados** | Arredonda os cantos das barras. | |
| **Barra › Linhas de conexão** | Linhas finas do fim de cada etapa ao começo da seguinte. Pulam os membros vazios. | Desativado |
| **Valor acumulado › Exibir o valor acumulado** | Acrescenta uma barra de total no fim. | Desativado |
| **Valor acumulado › Rótulo do total** | Nome da barra de total. | *Acumulado* |
| **Valor acumulado › Cor do acumulado** | Cor da barra de total. | #096DD9 |
| **Cores dos dados › Cor positiva**, **Cor negativa** | Cores dos aumentos e das reduções. | Cores 1 e 2 da paleta |
| **Legenda › Mostrar** | Lista *Aumento*, *Redução* e o total (com o nome de **Rótulo do total**), só os tipos presentes no gráfico. Os itens não podem ser clicados para ocultar barras. | Desativado |
| **Rótulos de dados › Mostrar**, **Fonte** | Rótulos com os valores nas barras. | Ativado |
| **Rótulos de dados › Posição** | **Superior**, **Interno superior**, **Centro** ou **Interno inferior**. Com **Superior**, o rótulo de uma redução fica na ponta de baixo, para não encostar no anterior. | Superior |
| **Rótulos de dados › Números compactos** | K, M, B ou T, conforme o maior valor do gráfico. As porcentagens não são convertidas; a dica mantém o valor completo. | Desativado |
| **Rótulos de dados › Contraste automático dos rótulos** | Nos rótulos dentro das barras, texto escuro ou claro conforme o contraste com a barra, com um contorno na cor dela. | Ativado nos gráficos novos; desativado nos relatórios de versões anteriores |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse; veja abaixo. | Ativado |

A cascata não tem **Unidades de exibição**; use **Números compactos**. Os rótulos das barras mais altas não são cortados no alto.

A barra de total mostra o **valor agregado do modelo** para a medida, não o acumulado das etapas. Em uma medida somável (um valor, uma quantidade, uma variação), os dois são iguais; em uma razão ou uma média, diferem. Para uma cascata comum, use uma medida somável.

![Cascata no modo de visualização: Net Sales acumulado por Category L2, com Números compactos, linhas de conexão, a barra de total e a dica dela](../images/current/waterfall-category-total.jpg)

## A dica e as contas

Passe o mouse sobre uma barra para conferir as contas:

- Uma etapa mostra **Antes**, o valor da etapa e **Depois** (o acumulado de um lado e do outro da etapa).
- A barra de total mostra o valor dela como *‹medida› (total do modelo)*. Quando o total do modelo difere da soma das etapas, há mais uma linha, **Soma das etapas**.

Os acumulados são calculados no navegador e formatados como os valores das etapas (prefixo, sufixo, casas decimais, separadores de milhar, porcentagem).

- Sequência errada: ordene por etapa do negócio ou por tempo, não pelo tamanho da variação.
- Total final inesperado: verifique se a medida é somável e se um saldo inicial ou final também não entrou como variação.
- Sinal errado: confira como as reduções são representadas na origem.

A aba **Análise** acrescenta linhas de valor fixo, faixas e linhas verticais em uma categoria; não há linhas estatísticas. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- As etapas negativas, as que cruzam o zero e as de total negativo são redesenhadas na posição verdadeira, e os membros vazios não fazem mais o acumulado recomeçar do 0.
- Com a interface em inglês, uma barra de total cujo rótulo nunca foi salvo agora se chama *Total*, em vez de *Accumulated value*. Um rótulo que você digitou é mantido.
- As cores positiva e negativa salvas são mantidas quando o relatório é reaberto.
:::

Para uma série de saldos finais, use um [gráfico de linhas](/documentation/Visualization/Line-Chart/); para contribuições que não precisam de uma sequência acumulada, um de [colunas empilhadas](/documentation/Visualization/Stacked-Column-Chart/).
