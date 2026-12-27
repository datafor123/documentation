---
source: c06b702d99
title: Dicas de ferramenta
description: Controle as dicas de dados dos gráficos (ordem, total, participação, campos a mais) e o estilo das dicas da página inteira.
---

# Dicas de ferramenta

A dica de dados aparece quando o leitor deixa o cursor parado por meio segundo sobre uma barra, um ponto, uma fatia ou uma região. Ela mostra a categoria, a série e os valores formatados.

![Dica de um gráfico de colunas ordenada por valor, com participações e total](./images/tooltip-total-share.png)

## Configurações do componente

Selecione o gráfico e abra **Estilo › Dica de ferramenta**.

![Configurações da dica em um gráfico de colunas agrupadas](./images/tooltip-panel.png)

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Mostrar dica de ferramenta** | Ativado | Ativa ou desativa a dica de dados. |
| **Ordenação** | Ordem das séries | **Valor, do maior para o menor** lista por valor as séries da categoria que está sob o cursor. |
| **Mostrar total** | Desativado | Acrescenta uma linha *Total* da categoria. |
| **Mostrar percentual** | Desativado | Acrescenta a participação de cada série no total da categoria. |
| **Destacar a série sob o cursor** | Ativado | Põe em negrito a série sob o cursor quando todas estão na lista. |

**Ordenação**, **Mostrar total**, **Mostrar percentual** e **Destacar a série sob o cursor** existem em Coluna agrupada, Barra agrupada, Coluna empilhada, Barra empilhada, Linha, Gráfico de área e Gráfico de área empilhada. O total e a participação exigem séries que sejam membros de uma mesma medida, ou seja, um campo em **Legenda**. Quando uma dessas opções está ativada, as dicas de colunas e barras listam todas as séries da categoria, até 12 linhas. Nas participações, os valores negativos contam pelo valor absoluto.

O medidor, o indicador circular e a nuvem de palavras não têm a chave **Mostrar dica de ferramenta**. Na tabela e na tabela dinâmica, o grupo Dica de ferramenta tem em seu lugar **Mostrar texto completo ao passar o cursor**, que exibe o texto inteiro de uma célula cortada.

### Acrescentar campos à dica

Ponha campos em **Dados › Dicas** para listá-los abaixo dos valores, por exemplo *Order Count* e *Gross Margin Rate* em um gráfico de vendas. Eles entram em todas as dicas do gráfico. No celular, a dica só aparece quando o leitor toca em um ponto de dados; por isso, deixe no próprio gráfico o que precisa ser visto.

## Alternar as dicas automaticamente

Em um monitor de parede, um gráfico pode mostrar as dicas por conta própria. Abra **Ações › Reprodução**:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Alternar dicas de ferramenta** | Desativado | Com o relatório em exibição, destaca os pontos de dados um a um e mostra a dica de cada um, recomeçando depois do último: por categoria nos gráficos de linhas e de área, um ponto por vez nos de colunas, de barras e combinados, por fatia na pizza e por região no mapa coroplético. |
| **Intervalo (s)** | 3 | Segundos de destaque de cada ponto, no mínimo 1. |
| **Filtrar ao alternar** | Desativado | Cada ponto filtra os componentes vinculados como se tivesse sido clicado. Eles refazem a consulta a cada passo, e por isso o intervalo é de pelo menos 10 segundos. |

As opções existem em Coluna agrupada, Coluna empilhada, Barra agrupada, Barra empilhada, Linha, Combinado, Gráfico de área, Gráfico de área empilhada, Gráfico de área 100% empilhada, Pizza e [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/). As linhas de referência, os pontos vazios e as séries desativadas na legenda são pulados. A alternância faz uma pausa enquanto o cursor está sobre o gráfico e por 30 segundos depois que um leitor clica em um ponto de dados. Ela não funciona no editor; use **Visualizar** para vê-la. Consulte [Criar um painel de parede](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Estilo das dicas da página

A aparência de todas as dicas de dados da página é definida em **Página › Estilo › Dica de ferramenta**:

| Configuração | Opções |
| --- | --- |
| **Estilo** | **Escuro** (padrão), **Claro** ou **Personalizado**, quando você muda uma cor |
| **Fundo**, **Texto dos rótulos**, **Texto dos valores** | Cores da caixa, dos nomes dos campos e dos valores |
| **Tamanho da fonte** | 10–16 px, padrão 12 |

As dicas usam a fonte padrão do relatório e têm cantos arredondados e sombra; o estilo Claro acrescenta uma borda fina. Os relatórios novos começam com o estilo definido em **Configuração do sistema › Relatórios › Estilo padrão da dica**.

Veja também: [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/) · [Legendas](/documentation/Visualization/Legends/) · [Configurações da página](/documentation/Visualization/Size-Display/)
