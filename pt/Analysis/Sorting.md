---
source: 1e8a4eb66d
title: Ordenação
description: Ordene um gráfico ou uma tabela pela ordem própria de um campo de categoria ou por uma medida, saiba qual ordenação prevalece, ordene pelo cabeçalho das tabelas e coloque os meses na ordem do calendário.
---

# Ordenação

Ordene as categorias pela ordem própria delas ou classifique-as por uma medida.

1. Selecione o componente e abra **Dados**.
2. Passe o mouse sobre o campo e clique em **⋮**.
3. Escolha **Ordenar › Ascendente**, **Descendente** ou **Sem ordenação**.

![Menu de ordenação do campo](../Visualization/images/current/sort.jpg)

## Ordenar pelo campo ou por uma medida

| Ordenar por | Ordem | Exemplo |
| --- | --- | --- |
| Um campo de categoria | A ordem do campo no modelo: a coluna **Campo de ordenação** do atributo, se definida; se não, a chave. Não é o texto exibido. | Meses na ordem do calendário, regiões pelo código |
| Uma medida | As categorias classificadas pelo valor dessa medida | Províncias por Net Sales, do maior para o menor |

Só uma das duas decide a ordem do campo de categoria mais interno: ordenar por uma medida retira a ordenação desse campo e de todas as outras medidas, e ordenar esse campo retira a de todas as medidas. **Sem ordenação** devolve o campo à ordem do modelo.

## Nomes de meses e outras ordens de negócio

Um campo segue a ordem do modelo, não a alfabética. Se os meses aparecem como April, August, December…, a chave ou o **Campo de ordenação** do atributo é o texto do nome. No modelo de análise, abra o atributo do mês, defina **Avançado › Campo de ordenação** com uma coluna que tenha o número do mês e salve o modelo. Os relatórios passam a mostrar de janeiro a dezembro com **Ascendente** ou **Sem ordenação**. O mesmo serve para rótulos de prioridade (High, Medium, Low), com uma coluna de classificação. Veja [Criar hierarquias](/documentation/Model/Creating-Hierarchy/) para os níveis e [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/) para as tabelas de datas.

## Tabelas e tabelas dinâmicas

Os cabeçalhos das tabelas e das tabelas dinâmicas têm um ícone de ordenação. Cada clique passa para o estado seguinte: descendente, ascendente e sem ordenação. Uma coluna de medida pode ser ordenada quando não está dividida por um campo de coluna; a coluna de total de uma tabela dinâmica sempre pode.

No editor, clicar no cabeçalho define a mesma ordenação que **Ordenar** no menu do campo, e ela é salva com o relatório. Quem lê também pode ordenar assim em um relatório aberto, sem mudar o relatório salvo.

## Limites

- **Limite de linhas** com **Agrupar o resto como «Outros»**: **Outros** sempre fica por último, seja qual for a ordenação. Veja [Limite de linhas](/documentation/Analysis/Top-Bottom-N/).
- Em um eixo X de datas contínuo, as datas ficam em ordem cronológica: não é possível ordenar por medida, e **Descendente** no campo de data inverte o eixo. Veja [Tipo do eixo X](/documentation/Visualization/X-Axis-Type-Settings/).
- **Ordenar** não é oferecido em gráficos Treemap e Radar.
