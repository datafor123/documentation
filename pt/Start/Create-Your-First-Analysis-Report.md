---
source: 4228473a75
title: Criar o primeiro relatório de análise
description: Monte um gráfico de vendas por região a partir de um modelo de análise, filtre um ano e salve seu primeiro relatório no Datafor.
---

# Criar o primeiro relatório de análise

Você vai montar um gráfico de colunas **Net Sales por Region**, filtrá-lo para **2025** e salvá-lo como **Regional Sales 2025**. Leva cerca de cinco minutos.

É preciso ter permissão para criar relatórios e acesso a um modelo de análise. O exemplo usa o **Retail Chain Operations**, que [Carregar os dados de exemplo](/documentation/Start/Set-Up-the-Sample-Data/) deixa pronto em poucos minutos. Com outro modelo, use a categoria, a medida de vendas e o campo de ano que ele tiver.

## 1. Escolher o modelo

1. Na página inicial, clique em **Criar relatório**. O editor se abre com uma página vazia, e o painel **Modelo de análise**, à direita, avisa: *Este relatório ainda não tem modelo de análise. Escolha um primeiro*.
2. Clique em **Escolher modelo**. Aparece a lista de modelos, separada por grupo, com um campo de busca.
3. Digite `Retail Chain` e clique em **Retail Chain Operations**.

![A lista de modelos em Modelo de análise, com Retail Chain digitado no campo de busca e Retail Chain Operations no grupo dos modelos sem grupo](./images/tutorial-choose-model.png)

O painel passa a listar os campos do modelo: **Dimensão**, com grupos como Channel, Date, Product e Store, e **Medida**, com Sales, After-Sales, Capacity e Medidas calculadas. Se o painel não estiver visível, pressione **Alt+2**.

## 2. Criar o gráfico com dois campos

1. No painel Modelo de análise, expanda **Medida › Sales** e clique em **Net Sales**. Quando nada está selecionado na página, um clique em uma medida cria um gráfico **Coluna agrupada** com ela, e o painel Visualizações, à esquerda do painel Modelo de análise, mostra a aba **Dados** do gráfico.
2. Em **Pesquisar campos**, no alto do painel, digite `Region` e clique em **Region**, em **Store › Store Hierarchy**. Como o gráfico continua selecionado, o campo vai para a primeira caixa que o aceita, **Eixo X**.

![Gráfico de colunas agrupadas com o título Net Sales by Region; na aba Dados, Region está no Eixo X e Net Sales em Medidas; no painel Modelo de análise, Region está marcado](./images/tutorial-net-sales-by-region.png)

O gráfico agora tem uma coluna por região, e o título se preenche sozinho: **Net Sales por Region** (nas imagens, com a interface em inglês, *Net Sales by Region*). No painel Modelo de análise, uma marca indica os campos que o gráfico selecionado usa. Em vez de clicar, você também pode arrastar um campo até o gráfico ou até uma caixa da aba Dados.

Clicar em um campo que já está no gráfico o retira. Para desfazer qualquer etapa, pressione **Ctrl+Z**.

## 3. Filtrar um ano

1. Em **Pesquisar campos**, digite `Year`.
2. Arraste **Year**, em **Date › Date Hierarchy**, até **Filtros**, no fim da aba Dados. Durante o movimento, as caixas que aceitam o campo ficam contornadas. A página **Novo filtro: Year** se abre.
3. Deixe **Tipo de filtro** em **Lista** e **Inclusão** e clique em **2025**.
4. Clique em **Aplicar** e depois em **Voltar**.

![A página Novo filtro: Year, com o tipo de filtro Lista, Inclusão e 2025 marcado acima do botão Aplicar](./images/tutorial-year-filter.png)

**Year** aparece em Filtros, os valores das colunas caem para os de 2025 e, no painel Modelo de análise, um funil ao lado de Year mostra que o campo está em um filtro. Essa condição é só deste gráfico, e quem lê o relatório não vê nenhum controle de filtro. Veja [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/).

## 4. Ajustar o tamanho do gráfico

1. Com o gráfico selecionado, digite `640` em **W(px)** e `400` em **H(px)**, na barra de ferramentas, e pressione **Enter** depois de cada valor. Também dá para arrastar as alças do gráfico.
2. Se quiser mudar o título, os rótulos de dados, os eixos e as cores, abra a aba **Estilo**.

## 5. Salvar

1. Clique em **Salvar**.
2. A caixa de diálogo se abre em **Pessoal**. Clique duas vezes em uma pasta para abri-la ou clique em **Nova pasta**. Se outras pessoas devem encontrar o relatório, e se você puder gravar lá, escolha **Público**.
3. Informe `Regional Sales 2025` em **Nome do arquivo** e clique em **Salvar**. O nome não pode conter `\ / : * ? " < > | [ ] + % # & = '`; a mensagem lista os caracteres que você precisa retirar.

![A caixa de diálogo Salvar em Pessoal / Docs / 11.0, com Regional Sales 2025 como nome do arquivo](./images/tutorial-save-dialog.png)

O editor recarrega com **Regional Sales 2025** na barra de título. Clique em **Visualizar** para ver o relatório como os leitores vão vê-lo, sem os painéis de edição, e em **Editar** para voltar. Em um relatório que nunca foi salvo, **Visualizar** abre antes a caixa de diálogo Salvar.

## Próximos passos

- Deixe os leitores escolherem o ano ou a região com um [componente de filtro](/documentation/Visualization/Filters/).
- Adicione um segundo gráfico e clique em uma coluna para aplicar o [filtro cruzado](/documentation/Analysis/Cross-Filtering/).
- Conheça as outras formas de adicionar componentes e campos em [Adicionar componentes](/documentation/Visualization/Adding-Charts/) e os painéis e atalhos do editor em [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/).
- Arrume o relatório para telas de celular no [layout para celular](/documentation/Visualization/Mobile-Layout-View/).
- Para que o relatório seja aberto sem login, use um [link de compartilhamento](/documentation/Embedded/Share-link/).
