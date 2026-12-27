---
source: 83efd3dabe
title: Exportação
description: Exporte uma página de relatório para PDF, os dados de um componente para Excel ou CSV ou a imagem dele para um arquivo; o que cada formato preserva.
---

# Exportação

| Para obter | Use | Onde |
| --- | --- | --- |
| A página inteira, como ela aparece | **Exportar PDF** | Barra de ferramentas do relatório (ícone de PDF), em **Visualizar** ou no relatório salvo |
| Os dados de um componente, com a formatação da tabela | **Exportar como Excel** | No componente, **⋮ › Exportar** |
| Os dados de um componente, sem formatação | **Exportar como CSV** | No componente, **⋮ › Exportar** |
| A imagem de um componente | **Salvar como arquivo de imagem** | No componente, **⋮ › Exportar** |

![Submenu Exportar de uma tabela dinâmica](./images/export-component-menu.png)

Para ver o menu, passe o mouse sobre o componente; o **⋮** aparece no canto superior direito. Em gráficos, cartões, **Tabela hierárquica** e **Tabela Pai-Filho**, o mesmo menu tem também **Prévia dos dados**, que lista o resultado da consulta com os valores formatados; **Tabela** e **Tabela dinâmica** não têm essa opção. Os itens do menu dependem do componente e das configurações em **Estilo › Barra de ferramentas**.

Para um documento com cara de papel, com cabeçalho, rodapé e número de página, ou para enviar PDF ou Excel por agendamento, use um [relatório paginado](/documentation/Paginated-Reports/Understanding-Paginated-Reports/).

As exportações usam os filtros e parâmetros atuais. As de Excel e CSV refazem a consulta no servidor e trazem todas as linhas, não só as que estão carregadas na tela.

## Exportar tabelas para Excel

Em **Tabela**, **Tabela dinâmica**, **Tabela hierárquica** e **Tabela Pai-Filho**, **Exportar como Excel** leva a aparência da tabela para a pasta de trabalho:

| O que se mantém no Excel | Observações |
| --- | --- |
| Estilo da tabela e as suas mudanças nele | Preenchimento e fonte do cabeçalho, das linhas, dos subtotais e dos totais; linhas alternadas, linhas de grade, divisórias e as linhas superior e inferior. Os estilos escuros continuam escuros no Excel. |
| Altura das linhas, largura das colunas, alinhamento | As colunas que você redimensionou mantêm a largura; as outras se ajustam ao conteúdo. |
| Painéis congelados | As linhas de cabeçalho e, além delas, as colunas definidas em **Congelar colunas** (Tabela), as dos campos de linha (Tabela dinâmica) ou a da árvore (Tabela hierárquica). |
| Formatos numéricos | Como na página. |
| Cores condicionais de fonte e de fundo | Gravadas como cores fixas; não mudam se você editar os números no Excel. |
| Barras de dados | Como barras de dados do Excel, quando **Baseado em** é a própria medida. A cor da barra negativa, o eixo e a direção da direita para a esquerda não são exportados. |
| Estrutura da árvore | As tabelas hierárquicas exportam uma coluna de árvore com recuo e grupos de estrutura de tópicos do Excel. |

Não são exportados: os ícones, os textos de **Valores vazios como** (as células ficam vazias), os destaques do mouse e da seleção e as células de linha mescladas (o Excel repete o valor em cada linha). As tabelas pai-filho exportam as linhas da consulta, não a árvore.

Os nomes de subtotais e totais aparecem uma vez, na primeira célula de dimensão da linha.

A exportação para Excel com estilo também exige os componentes de servidor da versão 10.00; veja [Antes de atualizar](/release/10.00/#upgrade-notes).

## CSV

O CSV contém só os valores, sem estilos. Os nomes de subtotais e totais aparecem uma vez, na primeira célula de dimensão.

## Arquivos de imagem

**Salvar como arquivo de imagem** salva o componente como ele aparece na tela, sem a moldura de seleção, a barra de ferramentas nem as alças de redimensionamento, inclusive no editor de relatórios.

Veja também: [Tabela](/documentation/Visualization/Table/) · [Formatação condicional](/documentation/Visualization/Conditional-Colors/) · [Estilos de tabela](/documentation/Visualization/Table-Styles/)
