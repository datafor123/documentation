---
source: 57f08c10db
title: Ver a linhagem de um item
description: Abra o painel lateral de linhagem de um relatório, modelo ou fonte de dados, entenda as seções dele, abra os objetos relacionados e passe ao gráfico para ver a cadeia inteira.
---

# Ver a linhagem de um item

**Ver linhagem do item** abre um painel lateral que lista, para um relatório, modelo ou fonte de dados, o que ele usa e o que o usa. Serve para encontrar o modelo e os dados por trás de um relatório ou, antes de alterar ou excluir um modelo ou uma conexão, os relatórios que deixariam de funcionar. **Gráfico**, no alto do painel, desenha a cadeia inteira.

## Abrir o painel

| Ponto de partida | Onde |
| --- | --- |
| Um relatório em uma pasta | Menu de ações do arquivo (**⋮**) › **Ver linhagem do item**. As pastas não têm essa opção. |
| Um relatório que você está vendo ou editando | **Ver linhagem do item**, na barra de ferramentas do relatório. Fica desativado até que um relatório novo seja salvo e não aparece para quem abre um link de compartilhamento. |
| Um modelo de análise | **Modelos** › menu de ações do modelo › **Ver linhagem do item** |
| Uma conexão | **Fontes de dados › Fontes de banco de dados** › menu de ações da conexão › **Ver linhagem do item** |
| Um conjunto de dados de arquivo | **Fontes de dados › Conjuntos de dados de arquivo** › menu de ações do conjunto › **Ver linhagem do item** |

Só um painel fica aberto por vez: abrir a linhagem de outro item troca o conteúdo. Feche-o com **×**.

## O painel lateral

![Ver linhagem do item no relatório Larkwood - Sales Overview: Fonte de dados lista a conexão Larkwood Retail Demo (PostgreSQL) e o conjunto de dados Larkwood Retail Demo, com 7 tabelas; Modelos lista Larkwood Retail Sales; Leva a lista um relatório Excluído; e Vindo de lista Larkwood - Store Performance, em Público / Samples / Drill-through Pages](./images/lineage-panel-report.png)

As seções dependem do que você abriu. Uma seção só aparece quando tem itens, com exceção das duas que avisam quando estão vazias (*Nenhuma fonte de dados encontrada*, *Nenhum relatório o usa ainda*).

| Aberto em | Seções |
| --- | --- |
| **Relatório** | **Fonte de dados**: as conexões e os conjuntos de dados enviados por trás dos modelos do relatório, e as conexões que os conjuntos de dados SQL de um relatório paginado consultam diretamente. **Modelos**: os modelos que ele consulta. **Métricas usadas**: as métricas da biblioteca vinculadas a medidas que este relatório de fato usa, não todas as métricas dos modelos dele. **Leva a**: os relatórios que ele abre por drill-through ou incorpora como página. **Vindo de**: os relatórios que fazem drill-through para ele ou o incorporam. |
| **Modelo** | **Fonte de dados**: a conexão dele. **Métricas vinculadas**: as métricas vinculadas às medidas dele. **Relatórios que o usam**. |
| **Conexão** ou **conjunto de dados de arquivo** | **Fonte de dados**: em uma conexão, os conjuntos de dados enviados para ela. **Modelos que a usam**. **Relatórios que o usam**: por meio dos modelos e, no caso dos paginados, diretamente; cada relatório aparece uma vez. |

Cada linha mostra o nome do objeto e, abaixo dele, a pasta de um relatório, a fonte de dados de um modelo, o tipo de banco de dados de uma conexão ou a quantidade de tabelas de um conjunto de dados. As linhas marcadas com **Excluído** ou **Sem permissão** vêm primeiro; as demais ficam em ordem alfabética.

- **Clique em uma linha** para abrir o objeto em uma nova aba: um relatório no visualizador (o paginado, no visualizador dele), um modelo no modelador, uma métrica na biblioteca de métricas, uma conexão ou um conjunto de dados na página Fontes de dados. As linhas marcadas com **Excluído** ou **Sem permissão** não podem ser abertas.
- **Pesquisar por nome** aparece nas seções com mais de oito linhas e as filtra pelo nome e pelo caminho.
- **Excluído** marca um modelo ou relatório que não existe mais: o modelo de um relatório órfão ou o destino de um drill-through quebrado. **Sem permissão** marca um objeto que você não pode ler; ele continua na lista para que você saiba que a dependência existe.

Para os administradores, o painel conta os relatórios das pastas pessoais de todos os usuários. Os outros usuários veem os relatórios de Público e os da própria pasta, e o painel termina com *Com base nos relatórios que você pode ver*: um modelo pode estar em uso em mais relatórios do que os que eles veem.

O painel lista só as dependências diretas. Uma sequência de drill-throughs por vários relatórios e o índice de IA de um modelo aparecem no gráfico.

## O gráfico

**Gráfico** abre uma janela com o título **Linhagem** e o nome do objeto abaixo dele. O gráfico vai da esquerda para a direita, na ordem dos dados: **Conjunto de dados → Fonte de dados → Modelo → Relatório → Relatório vinculado**, com os nós **Métrica** e **Índice de IA** depois do modelo. O objeto de que você partiu tem a borda destacada, e a legenda, no canto inferior esquerdo, dá nome aos tipos de nó.

![Gráfico de linhagem do modelo Swiftline Global Network: o conjunto de dados e a fonte de dados Swiftline Global Demo à esquerda, o modelo no meio e os três relatórios dele à direita, um deles na pasta pessoal do admin; no alto, as caixas de seleção Conjuntos de dados, Métricas, Índices de IA e Incluir as pastas pessoais de outros usuários, Pesquisar nós e o botão de download; a legenda no canto inferior esquerdo e os botões de zoom no inferior direito](./images/lineage-graph-model.png)

- **Passe o mouse** sobre um nó para ver os detalhes: caminho e proprietário de um relatório, tipo de banco de dados de uma fonte de dados, tabelas e arquivos de um conjunto de dados, status e versão de uma métrica, vetores de um índice de IA. Um modelo mostra **Uso**, por exemplo *48 relatórios · 2 métricas · 7 membros não utilizados*; veja [Encontrar os campos que nenhum relatório usa](/documentation/Lineage/Usage-and-Impact-Analysis/#finding-fields-no-report-uses).
- **Clique duas vezes** em um nó para abri-lo, como no painel.
- **Grupos.** Quando um modelo tem muitos relatórios, a coluna mostra os primeiros e um bloco *Mais n relatórios, clique para expandir*; clique nele para abrir o grupo e em *Recolher n relatórios* para fechá-lo. **Expandir tudo** e **Recolher tudo** fazem isso em todos os grupos.
- **Anteriormente \<caminho\>** em um relatório vinculado quer dizer que o vínculo ainda aponta para o caminho antigo dele; isso se corrige quando o relatório de origem é salvo de novo.

Controles no alto e no canto inferior direito do gráfico:

| Controle | O que faz |
| --- | --- |
| **Conjuntos de dados**, **Métricas**, **Índices de IA** | Mostram ou ocultam esses tipos de nó. A escolha fica guardada no seu navegador. Aparecem quando o gráfico parte de um modelo, de uma conexão ou de um conjunto de dados; o gráfico de um relatório mostra só a cadeia dele. |
| **Incluir as pastas pessoais de outros usuários** | Só para administradores, ativado por padrão: inclui os relatórios das pastas pessoais de todos os usuários. A escolha também fica guardada. |
| **Pesquisar nós** | Destaca os nós cujo nome ou caminho contém o texto. |
| Botão de download | Salva o gráfico em um PNG com o nome do objeto. |
| **+**, **−**, ajustar | Zoom. O gráfico se ajusta à janela quando é aberto e quando ela muda de tamanho. |

## Veja também

- [Entender a linhagem](/documentation/Lineage/Understanding-Lineage/)
- [Verificação de linhagem](/documentation/Lineage/Lineage-Check/)
- [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Consultar a linhagem (API)](/api/Lineage/Get-lineage/)
