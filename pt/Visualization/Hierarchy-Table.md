---
source: 272fecabc0
title: Tabela hierárquica
description: Mostre medidas de uma hierarquia de níveis, como categoria → subcategoria → produto, em linhas que quem lê expande e recolhe.
---

# Tabela hierárquica

A **Tabela hierárquica** reúne os níveis de uma hierarquia em uma só coluna com recuo, que quem lê expande nível a nível, com medidas ou outros campos nas colunas ao lado. Cada nível só é consultado quando é expandido; por isso, hierarquias grandes continuam rápidas.

![Tabela hierárquica com Category L1 / Category L2 / Product e Net Sales, com dois níveis expandidos](./images/tree-table.png)

## Montar uma tabela hierárquica

1. Em **Componentes › Gráficos › Tabelas**, clique em **Tabela hierárquica** e depois na tela.
2. Escolha um modelo no alto do painel **Modelo de análise**.
3. Adicione os níveis a **Campos hierárquicos**, do mais amplo ao mais detalhado, por exemplo *Category L1*, *Category L2*, *Product*.
4. Adicione medidas ou outros campos a **Campos**.
5. Em **Estilo › Conteúdo › Níveis expandidos por padrão**, escolha quantos níveis ficam abertos quando o relatório carrega.

O cabeçalho da coluna da árvore lista os níveis, por exemplo *Category L1 / Category L2 / Product*.

## Estilo

As tabelas hierárquicas usam os mesmos [Estilos de tabela](/documentation/Visualization/Table-Styles/) e as mesmas configurações de **Grade**, **Cabeçalho** e **Total geral** da Tabela. **Ajustar colunas à largura** vem ativado nas tabelas hierárquicas novas. A maioria das mudanças de estilo mantém abertos os nós expandidos; as que refazem a consulta, como ativar **Total geral**, recolhem a árvore.

Não existem na Tabela hierárquica: **Cor da fonte**, **Cor de fundo**, **Barras de dados**, **Ícones** e **Valores vazios como** nas medidas, **Congelar colunas**, **Números de linha** e **Largura padrão da coluna**. Se você precisa deles, use uma [Tabela](/documentation/Visualization/Table/) ou uma [Tabela dinâmica](/documentation/Visualization/Pivot-Table/).

## Exportar

**Exportar como Excel** grava uma coluna de árvore com recuo e grupos de estrutura de tópicos do Excel, para que os níveis possam ser recolhidos também lá. Veja [Exportação](/documentation/Visualization/Export/).

## Tabela hierárquica ou tabela pai-filho

| Os seus dados | Use |
| --- | --- |
| Uma coluna para cada nível: categoria, subcategoria, produto | **Tabela hierárquica** |
| Uma coluna de ID e uma de ID do pai: funcionário e gerente, conta e conta superior | [Tabela pai-filho](/documentation/Visualization/Parent-Child-Table/) |

Em [Tabela hierárquica ou tabela pai-filho](/documentation/Visualization/Parent-Child-Table/#tree-table-or-parent-child-table) estão comparados os dois formatos de dados e a maneira como cada tabela mostra a linha de um pai.

Para que quem lê filtre outros componentes escolhendo nós de uma hierarquia, use o [Filtro de tabela hierárquica](/documentation/Visualization/Hierarchy-Table-Filter/).

Veja também: [Tabela](/documentation/Visualization/Table/) · [Criar hierarquias](/documentation/Model/Creating-Hierarchy/)
