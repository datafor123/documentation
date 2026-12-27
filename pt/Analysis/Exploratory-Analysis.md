---
source: e31099d527
title: Análise exploratória
description: "O que quem lê pode fazer com um gráfico: filtrar outros gráficos, detalhar, abrir as linhas de detalhe, ver as condições por trás de um número e ir para outros relatórios."
---

# Análise exploratória

Quem lê explora um relatório pelos próprios componentes: com cliques, com o botão direito e com a barra de ferramentas de cada um.

## Botão direito em um ponto de dados

![Menu do ponto de dados](./images/data-point-menu.png)

| Item | Quando aparece | O que faz |
| --- | --- | --- |
| **Filtrar outros gráficos** | O gráfico tem componentes vinculados | Filtra-os por este ponto, como um clique. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/). |
| **Detalhar para “{level}”** | O campo tem um nível abaixo na hierarquia | Desce para esse nível. Veja [Detalhamento](/documentation/Analysis/Drill-down/). |
| **Subir um nível** | O gráfico está detalhado | Volta um nível. |
| **Ver detalhes** | O autor ativou o item | Abre as linhas de detalhe deste ponto. |
| **Ir para** | Há um drill-through configurado | Abre o relatório ou a URL de destino. Veja [Drill-through](/documentation/Analysis/Drill-through/). |
| **Copiar valor** | Sempre | Copia o valor como aparece. |

O menu existe nos gráficos do relatório e do editor, mas não em mapas GIS nem em celulares. O item *Outros* de um limite de linhas oferece só **Copiar valor**; um [grupo de membros](/documentation/Analysis/Member-Groups/) oferece as mesmas opções que qualquer outro membro. Tabelas e tabelas dinâmicas têm o próprio menu de célula, descrito abaixo.

### Ver detalhes

**Ver detalhes** mostra uma tabela do ponto clicado, aberta até o nível mais detalhado de cada hierarquia do gráfico, com os mesmos filtros e vínculos.

![Detalhes de South China até o nível de loja](./images/view-details-dialog.png)

Em uma **tabela** ou **tabela dinâmica**, clique em uma célula com o botão direito e escolha **Ver detalhes**. Os detalhes são os dos membros de linha e de coluna da célula. Em uma tabela dinâmica com Category nas linhas e Year nas colunas, por exemplo, a célula *Furniture* × *2025* lista Furniture em 2025 até o nível mais detalhado das duas hierarquias. As células de total e subtotal e a linha *Outros* de um limite de linhas não têm esse item.

A opção que ativa o item é **Ações › Interações › Ver detalhes**. Desde a versão 10.03, ela vem ativada em gráficos, tabelas e tabelas dinâmicas novos. Componentes criados antes mantêm a configuração que tinham: ative-a onde quem lê precisa dos detalhes e desative-a nos componentes cujos detalhes não devem ser consultados. As linhas são agregadas no nível mais detalhado do modelo, não são as linhas brutas da tabela fato. As permissões de dados se aplicam, e a tabela para no **Máx. registros de consulta** da página.

## A barra de ferramentas do componente

Passe o mouse sobre um componente (em uma tela sensível ao toque, toque nele) para ver a barra:

| Botão | O que faz |
| --- | --- |
| **Subir um nível**, detalhamento, drill-through | Botões para detalhar, nos gráficos que permitem isso. O detalhamento e o drill-through não ficam ativos ao mesmo tempo; com os dois desligados, o clique filtra outros gráficos. |
| **Condições** (funil com um número) | Lista todas as condições por trás dos números: **Vínculo**, **Filtro**, **Recebido**, **Página**, **Próprio**. Fica azul quando um clique em outro gráfico filtra este. |
| **Ampliar** | Abre o componente em tamanho grande. |
| **⋮** | **Exportar**, **Prévia dos dados**, **Custo de execução**. |

![Condições aplicadas a um componente](../Visualization/Filters/images/conditions-popover.png)

O autor define quando a barra aparece em **Estilo › Barra de ferramentas › Modo de exibição**: **Mostrar ao passar o mouse** (padrão), **Sempre visível** ou **Oculto**.

## Escolher a ferramenta certa

| Necessidade | O que usar |
| --- | --- |
| Restringir um único gráfico, sempre | [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/) |
| Deixar quem lê escolher valores | [Componentes de filtro](/documentation/Visualization/Filters/) |
| Concentrar os outros gráficos em um membro clicado | [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) |
| Ver o próximo nível de detalhe | [Detalhamento](/documentation/Analysis/Drill-down/) |
| Abrir outro relatório para o membro clicado | [Drill-through](/documentation/Analysis/Drill-through/) |
| Manter os N primeiros ou os N últimos | [Limite de linhas](/documentation/Analysis/Top-Bottom-N/) |
| Mostrar vários membros como um item só | [Grupos de membros](/documentation/Analysis/Member-Groups/) |
| Comparar com uma meta | [Linhas de referência](/documentation/Analysis/Chart-Reference-Lines/) |
| Testar uma hipótese | [Análise de cenários (what-if)](/documentation/Analysis/What-if-Analysis/) |

Antes de interpretar um número inesperado, abra **Condições**: filtros salvos, componentes de filtro, cliques e valores da URL restringem os dados. [Como filtros, cliques, detalhamento e parâmetros se combinam](/documentation/Analysis/How-Conditions-Combine/) explica o que acontece quando há mais de um e o que **Atualizar**, **Redefinir filtros** e **Limpar filtros** desfazem.
