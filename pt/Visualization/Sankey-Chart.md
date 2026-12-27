---
source: 4f7f711984
title: Sankey
description: Mostre como uma quantidade flui de categorias de origem para categorias de destino. Trata dos campos, dos rótulos de dados e do que acontece ao passar o mouse e ao clicar.
---

# Sankey

O gráfico de Sankey mostra como uma quantidade flui entre categorias. A largura de cada ligação representa a medida que vai de uma origem a um destino. Use-o para transições, alocações ou transferências; quando a relação é só de pai e filho, use um gráfico de hierarquia.

## Preparar a origem, o destino e o peso

1. Adicione **Componentes › Gráficos › Fluxo e decomposição › Sankey** (o Sankey novo mede 480 × 320 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha a dimensão de onde o fluxo sai em **Origem**, a dimensão aonde ele chega em **Destino** e a quantidade em **Medida**. Cada caixa aceita um campo.
3. Em **Filtros**, defina a população e o período desejados.
4. Antes de confiar no diagrama, examine uma tabela de origem e destino com a mesma medida.

Para inverter o sentido, arraste o campo de **Origem** para **Destino**: os dois campos trocam de lugar e mantêm suas configurações.

![Aba Dados do Sankey: Channel Type em Origem, Region em Destino e Net Sales em Medida](../images/current/sankey-data.png)

![Sankey no modo de visualização: Net Sales de 2025 fluindo dos tipos de canal Offline e Online para as cinco regiões](../images/current/sankey-channel-region.jpg)

Por exemplo, um conjunto de dados sobre mudança de canal poderia ter Previous Channel, Current Channel e Customer Count. Os nomes só ilustram o papel de cada campo; use os equivalentes do seu modelo. Cada par de origem e destino precisa de um peso com significado e não negativo.

Não trate porcentagens com denominadores diferentes como se fossem fluxos somáveis. Decida se um mesmo cliente pode contar em várias ligações: transições repetidas e contagem de clientes únicos respondem a perguntas diferentes.

## Deixar os caminhos legíveis

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Rótulos de dados › Mostrar** | Nomes dos nós. | Ativado |
| **Rótulos de dados › Fonte** | Fonte dos nomes dos nós. | |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Unidade e casas decimais dos valores; veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos gráficos novos; Seguir formato da medida nos relatórios de versões anteriores |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse, com o valor exato; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

Não há configurações para a largura dos nós, o espaço entre eles, a orientação ou as cores das ligações, e os nós não são reordenados para reduzir cruzamentos. Dê ao gráfico largura suficiente para as etapas e altura suficiente para o número de nós. Se rótulos e ligações se sobrepuserem, filtre os caminhos de valor baixo ou concentre-se em uma parte do processo.

Mantenha os nomes distinguíveis quando o mesmo rótulo pode aparecer em etapas diferentes. Uma Origem e um Destino chamados Other são difíceis de interpretar sem o contexto da etapa.

## Passar o mouse e clicar

- **Passe o mouse** sobre uma ligação ou um nó para destacar só ele; o resto do diagrama não esmaece.
- **Clique** em um nó para esmaecer todos os nós e ligações que não estão conectados a ele e filtrar por ele os outros componentes da página; veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Ler o fluxo

Siga alguns caminhos da esquerda para a direita e verifique se o sentido deles corresponde à definição do negócio.

As quantidades que entram e saem não precisam se igualar quando os dados cobrem só uma parte do processo ou usam populações diferentes. Investigue o escopo antes de chamar de perda o fluxo que falta. Se o diagrama não formar um fluxo útil, procure ligações de um nó para ele mesmo, ciclos, pontas ausentes e valores negativos; depois, simplifique o modelo ou use uma tabela.

::: details Ao abrir relatórios feitos antes da versão 10.00
- Passar o mouse não esmaece mais os outros fluxos, e o destaque não continua depois que o cursor sai do gráfico.
:::

Para comparar os totais de etapas em sequência, use um [funil](/documentation/Visualization/Funnel/); para uma hierarquia, a [explosão solar](/documentation/Visualization/Sunburst/); para decompor uma medida de forma interativa por várias dimensões, a [árvore de decomposição](/documentation/Visualization/Decomposition-Tree/).
