---
source: 938234beb7
title: Seções e várias tabelas
description: Ponha várias tabelas e tabelas cruzadas em um relatório paginado ou repita um conjunto delas para cada loja, cliente ou pedido com seções; veja como funcionam o vínculo, a numeração das páginas, as planilhas exportadas e os limites.
---

# Seções e várias tabelas

A partir da versão 11.00, um relatório paginado pode ter mais de uma tabela ou tabela cruzada. Há duas formas de aproveitar isso:

| Você precisa de | Use |
| --- | --- |
| Um documento com vários blocos: números principais, um ranking, uma tabela cruzada | **Várias tabelas**, uma abaixo da outra |
| O mesmo conjunto de blocos repetido para cada loja, cliente ou pedido | **Seções** |

As duas podem ser combinadas, por exemplo com uma tabela de resumo na página 1 e, depois dela, uma seção por loja.

## Várias tabelas em um relatório

![Executive Sales Summary no visualizador: em uma página, uma tabela com os números principais, uma tabela por tipo de loja, as 10 maiores lojas e uma tabela cruzada por trimestre](./images/multi-table-viewer.png)

No designer, escolha **Inserir › Tabela**. Abre-se **Adicionar uma tabela**, o mesmo assistente que monta um relatório novo: escolha um conjunto de dados deste relatório ou **Novo conjunto de dados** e depois **Tabela de detalhes**, **Relatório agrupado**, **Tabela cruzada** ou **Hierarquia**. As tabelas cruzadas também são adicionadas por aqui; o menu não tem uma opção só para elas.

- Os blocos são impressos de cima para baixo e continuam na página seguinte quando não cabem. As setas do painel de propriedades sobem ou descem o bloco selecionado.
- Ponha um bloco de **Texto** com um título acima de cada tabela. Ele também dá nome à planilha nas exportações para Excel.
- **Espaço acima** define a distância até o bloco anterior; **Quebra de página antes** começa o bloco em uma página nova.
- Cada bloco pode ter o próprio conjunto de dados, ou vários podem usar o mesmo. Um parâmetro filtra todos os conjuntos de modelo que têm o campo dele; por isso, um único parâmetro *Region* restringe todos os blocos.

## Seções

Uma seção repete o conteúdo para cada valor de um campo e mostra só as linhas desse valor.

![O conjunto de dados das seções lista as lojas Chicago e Boston. O Vínculo com a seção compara o campo Store do conjunto da tabela com o Store da seção; assim, a seção de Chicago imprime duas linhas e um total de 300, e a de Boston, duas linhas e um total de 130](./images/report-sections.svg)

### Montar uma

Este exemplo imprime uma página por loja, com uma tabela por categoria e uma tabela cruzada por mês.

![Designer com o painel Seções: conjunto de dados das seções Larkwood Retail Sales, seccionar por Store, Nova página por seção marcada, Reiniciar numeração por seção; na tela, o título Seções por Store e os blocos dentro delas](./images/sections-designer.png)

1. Adicione um conjunto de dados com o **+** ao lado de **Conjuntos de dados**, se o relatório ainda não tiver nenhum. **Inserir › Seções** só aparece depois disso.
2. Escolha **Inserir › Seções**. No painel de propriedades, defina:
   - **Conjunto de dados das seções**: o conjunto que lista as seções.
   - **Seccionar por**: o campo que tem um valor por seção, aqui *Store*. Deixe em branco para ter uma seção por linha, por exemplo quando um conjunto SQL devolve uma linha por pedido.
   - **Nova página por seção**: marcada por padrão. Desmarque para imprimir seções curtas uma abaixo da outra.
3. Para dar um título a cada seção, selecione as seções na tela e escolha **Inserir › Texto** na barra de ferramentas. Depois abra **Inserir**, abaixo do texto no painel de propriedades, e escolha o campo em **Campo de seção**, aqui *Store*.
4. Selecione de novo as seções e escolha **Inserir › Tabela** para cada tabela ou tabela cruzada que deve ficar dentro delas.
5. Clique em **Visualizar**. A tela mostra juntas linhas de exemplo de todas as seções; só a visualização as mostra separadas.

![Primeira página do resultado: Store Performance Pack, Page 1 of 25, Chicago Michigan Avenue com as vendas por categoria e por mês](./images/sections-page.png)

### Vínculo com a seção

<img src="./images/sections-link.png" alt="Aba Dados de uma tabela cruzada dentro de uma seção, com Vínculo com a seção: campo de seção Store e campo deste bloco Store" width="300" align="right" />

Cada tabela e tabela cruzada dentro das seções precisa saber quais das suas linhas são da seção atual. O **Vínculo com a seção**, na aba **Dados** do bloco, indica o par: **Campo de seção** e **Campo deste bloco**.

- Se o conjunto de dados é o mesmo das seções, o vínculo já vem preenchido.
- Se é outro, escolha o campo que contém o mesmo valor. O **+** acrescenta um segundo par, por exemplo loja e ano.
- Os valores precisam ser iguais. Números combinam com números guardados como texto (`7` e `'7'`). Uma data vinda de um modelo não combina com uma data vinda de SQL, porque o modelo devolve um texto como `2026-08`; nesse caso, vincule os conjuntos por um código.
- Um nível do modelo que tem nome de exibição devolve o nome. Vincule-o a um campo que contenha nomes, não códigos.

Sem vínculo, um bloco imprimiria todas as linhas em todas as seções; o designer aponta isso como problema.

<br clear="all" />

### Totais e textos

- Os subtotais e totais gerais de um bloco contam as linhas da seção em que ele está. **Calculado pelo modelo** também funciona: a margem do exemplo é a margem daquela loja, não uma média das categorias.
- Um texto colocado **depois** de uma tabela ou tabela cruzada pode usar `{=Sum(…)}` e os outros totais, que contam as linhas daquele bloco na seção.
- Se um bloco não tem linhas em uma seção, aparece nela a mensagem sem dados do bloco.

### Números de página

Os números de página ficam no cabeçalho ou no rodapé. **Reiniciar numeração por seção** recomeça em 1 a cada loja e usa como total o número de páginas daquela loja, e assim cada parte pode ser entregue como um documento separado. A opção exige **Nova página por seção** e só funciona quando todas as tabelas e tabelas cruzadas do relatório estão dentro das seções.

### O que não cabe em uma seção

- outra seção ou uma tabela pai-filho;
- quebras de página próprias: **Quebra de página após o grupo** e as quebras de página dos blocos de dentro não têm efeito; só vale **Nova página por seção**.

Cada relatório tem um só conjunto de seções.

## Totais no cabeçalho e no rodapé

Com uma tabela só, o cabeçalho pode imprimir um total como `{=Sum(amount)}`. Com várias tabelas ou com seções, não pode, porque não se sabe de qual tabela seria o total. Ponha o total em um texto no corpo, depois da tabela a que ele se refere. Pelo mesmo motivo, os grupos não podem reiniciar a numeração das páginas quando o relatório tem várias tabelas.

## Exportação

| Formato | Várias tabelas | Seções |
| --- | --- | --- |
| PDF, Word, impressão | Como no visualizador | Como no visualizador |
| Excel | Uma planilha por tabela, com o nome do texto que está acima dela | Uma planilha por seção |
| Excel (plano) | Uma planilha por tabela | Uma planilha por tabela |
| CSV | Não oferecido: um arquivo CSV contém uma só tabela | Não oferecido |

O mesmo vale para as [assinaturas](/documentation/Paginated-Reports/Subscriptions/).

## Limites

- A visualização no designer e o visualizador mostram as **50** primeiras seções. As exportações trazem todas, até **1.000**; acima disso, param com *Seções demais para exportar*. Restrinja o relatório com um parâmetro ou deixe que uma assinatura gere um arquivo por valor de parâmetro. Um administrador muda o limite em `list-max-sections`, no `settings.xml` do plugin.
- Cada conjunto de dados é consultado uma única vez para o relatório inteiro, e as linhas são então distribuídas entre as seções: 500 seções não são 500 consultas. Os [limites de linhas](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#preview-limits-and-truncation) contam as linhas de todas as seções juntas.

## Seções, grupos ou uma assinatura?

| Você quer | Use |
| --- | --- |
| Uma tabela dividida por região, com subtotais | Um [grupo](/documentation/Paginated-Reports/Tables-and-Crosstabs/#groups); acrescente **Quebra de página após o grupo** para ter uma página por região |
| Vários blocos diferentes por região, em um só documento | **Seções** |
| Um arquivo separado por região, enviado a pessoas diferentes | Uma [assinatura](/documentation/Paginated-Reports/Subscriptions/) com **Por valor de parâmetro** ou **Parâmetros por pessoa** |

## Veja também

- [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
