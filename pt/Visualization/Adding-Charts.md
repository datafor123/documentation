---
source: 0b2b1cd428
title: Adicionar componentes
description: Adicione componentes pelo painel Visualizações, preencha-os com campos do painel Modelo de análise arrastando ou clicando, escolha e troque o modelo, mova campos entre caixas e mude o tipo do gráfico.
---

# Adicionar componentes

Tudo o que há em uma página de relatório é um componente: gráficos e tabelas, elementos auxiliares como texto e imagens, filtros e componentes de painel de parede. Você pega o componente na biblioteca, ou deixa o editor criar um a partir de um campo, e depois preenche as caixas da aba **Dados** com campos do painel **Modelo de análise**. As partes do editor estão descritas em [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/).

## A biblioteca de componentes

![A aba Componentes do painel Página, com o campo Pesquisar componentes e a seção Gráficos aberta; o bloco Coluna agrupada mostra a dica: Comparar valores entre categorias com colunas lado a lado](./images/visualizations-pane.png)

Clique em uma parte vazia da tela e abra **Componentes** no painel Visualizações (**Alt+1**). A biblioteca tem quatro seções, **Gráficos**, **Assistentes**, **Filtros** e **Painel de parede**, e só uma fica aberta por vez. Passe o mouse sobre um bloco para ver o nome do componente e para que ele serve. **Pesquisar componentes** procura no nome e também nessa descrição: `map`, por exemplo, lista os quatro mapas.

| Grupo de gráficos | Componentes |
| --- | --- |
| Tabelas | Tabela dinâmica, Tabela, Tabela hierárquica, Tabela Pai-Filho |
| Cartões e KPI | Cartão de medida, Cartão de tendência KPI, Campo de dimensão, Medidor, Bullet, Indicador circular |
| Colunas e barras | Coluna agrupada, Coluna empilhada, Coluna empilhada 100%, Barra agrupada, Barra empilhada, Barra empilhada 100%, Gráfico de barras contrapostas, Coluna de intervalo, Gráfico de cascata |
| Linhas e áreas | Linha, Combinado, Gráfico de área, Gráfico de área empilhada, Gráfico de área 100% empilhada |
| Proporção | Pizza, Donuts agrupados, Treemap, Explosão solar |
| Distribuição e correlação | Gráfico de dispersão, Diagrama de caixa, Histograma, Matriz de calor, Gráfico de calendário |
| Fluxo e decomposição | Funil, Sankey, Árvore de decomposição |
| Mapas | Mapa coroplético, Mapa de imagem, Mapa de marcadores, Mapa de calor |
| Outros | Radar, Nuvem de palavras, Imagem dinâmica, Gráfico de Gantt |

**Assistentes**: Texto, Texto formatado, Imagem, Ícone, Forma, Linha, Botão de ação, Página web, Insight de IA, Abas. **Filtros**: Menu suspenso, Caixa de lista, Grupo de botões, Rádio / Caixa de seleção, Filtro de tabela hierárquica, Data, Controle deslizante numérico, Paginação, Busca, Botão de filtros. **Painel de parede**: [Lista rolante](/documentation/Visualization/Wallboard/#scroll-list), [Relógio](/documentation/Visualization/Wallboard/#clock). Quando o administrador publica [componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/), aparece uma quinta seção, **Personalizado**.

### Colocar um componente na página

| Para colocar | Faça isto |
| --- | --- |
| No ponto que você quiser | Arraste o bloco até a tela. Um contorno tracejado, do tamanho padrão do componente, acompanha o ponteiro; solte para criá-lo ali. |
| Com o tamanho que você quiser | Clique no bloco e arraste um retângulo na tela. |
| Com o tamanho padrão | Clique no bloco e depois na tela. Para cancelar, clique de novo no bloco. |
| Na próxima posição livre | Clique duas vezes no bloco. |

Se você soltar o bloco sobre um componente que já existe, o novo fica por cima, no mesmo contêiner; nada é substituído. Sobre uma aba de um componente Abas, ele entra nessa aba. Fora da página, o ponteiro indica que não dá para soltar. Pelo teclado, **Tab** passa de um bloco a outro, e **Enter** ou **Espaço** seleciona.

Cada tipo tem um tamanho padrão, por exemplo 400 × 300 px na maioria dos gráficos, 480 × 300 px nas tabelas, 260 × 160 px no Cartão de medida e 240 × 60 px no Menu suspenso.

## O painel Modelo de análise

![O painel Modelo de análise de Retail Chain Operations com Date › Date Hierarchy expandida: Year tem um funil, porque é usado em um filtro, e o grupo Store, recolhido, indica 1 campo em uso pelo gráfico selecionado](./images/analysis-model-pane.png)

O **Modelo de análise** (**Alt+2**) lista os campos de um modelo: **Dimensão**, com as dimensões, hierarquias e níveis; **Medida**, com as medidas do modelo e as **Medidas calculadas**; e **Parâmetros**, quando o relatório tem parâmetros de campo. O ícone antes do nome indica o tipo do campo: texto (*abc*), número (*123*) ou data.

- **Pesquisar campos** filtra a árvore. As setas **para cima** e **para baixo** percorrem os resultados, **Enter** coloca o campo destacado, como um clique faria, e **Esc** limpa a pesquisa.
- Uma marca indica os campos que o componente selecionado usa; um funil, os que ele só usa em filtros. Um grupo recolhido mostra quantos dos campos dele o componente usa.
- Com vários componentes selecionados, dá para consultar os campos, mas não para colocá-los.

### Escolher e trocar o modelo

A linha no alto do painel mostra o modelo. Clique nela para abrir a lista: primeiro **Usados neste relatório** e depois todos os modelos, cada um no grupo em que o administrador o colocou (**Sem grupo** para os demais) ou, se não houver grupos, em **Todos os modelos**. O campo de busca filtra as duas partes. Se dois modelos têm o mesmo nome, o ID de cada um aparece em cinza. **Recarregar conexões**, no fim da lista, busca os modelos de novo, por exemplo depois que um modelo foi publicado.

![A lista de modelos com Retail Chain digitado no campo de busca: Retail Chain Operations em Usados neste relatório e de novo em Sem grupo](./images/model-picker-pane.png)

O efeito da escolha depende do que está selecionado:

- **Nada, ou um componente sem dados** (texto, imagem): o painel mostra esse modelo, e os componentes que você criar com os campos dele o usam. Nenhum componente existente muda.
- **Um componente sem modelo**: o componente recebe esse modelo.
- **Um componente com campos**: uma barra abaixo da linha do modelo pergunta o que fazer com eles. **Limpar e trocar** retira os campos e filtros do componente e troca o modelo. **Manter campos e trocar** troca o modelo e consulta nele os mesmos campos; use quando o novo modelo tem os mesmos campos, por exemplo uma cópia do antigo. **Cancelar** deixa tudo como está.

![A barra de troca: Trocar para "Larkwood Retail Sales": este visual tem 2 campos e 1 filtros. As configurações de medidas adicionais, como cores condicionais, serão apagadas; com Limpar e trocar, Manter campos e trocar e Cancelar](./images/model-switch-confirm.png)

Um relatório novo não tem modelo: o painel mostra **Escolher modelo**, e a página vazia pede que você escolha um. A aba Dados dos componentes não tem uma caixa de modelo; a escolha é sempre feita aqui.

## Preencher os campos

As caixas de um componente ficam na aba **Dados**. Em um gráfico Coluna agrupada, por exemplo, são **Eixo X**, **Legenda**, **Múltiplos pequenos**, **Medidas**, **Cor**, **Dicas**, **Eixo de tempo** e **Filtros**. As caixas obrigatórias têm contorno vermelho até serem preenchidas. Há quatro formas de preenchê-las.

**Clicar em um campo** no painel Modelo de análise com o componente selecionado. O campo vai para a primeira caixa que o aceita. Se ele já está em uma caixa, o clique o retira; quando o campo tem configurações próprias, como um formato, o editor pergunta antes. Um campo usado em várias caixas é retirado na aba Dados. Se ele só é usado em um filtro, o clique abre esse filtro. Quando nenhuma caixa livre serve, o menu **Onde colocar?** lista as caixas, por exemplo *Substituir Net Sales em Medida*. Sem nada selecionado, clicar em um campo cria um componente: uma Coluna agrupada para uma medida, uma Tabela para uma dimensão.

**Arrastar um campo** do painel:

- até uma caixa da aba Dados, ou até **Filtros**, o que abre a página de condição do filtro. Enquanto você arrasta, as caixas que aceitam o campo ficam contornadas;
- até um componente na tela: aparece a indicação *Adicionar a "Net Sales by Region"*, e o campo vai para a primeira caixa em que cabe, como no clique. Um componente sem modelo assume o modelo do campo. Um componente de outro modelo é apenas selecionado; um que não usa dados avisa isso;
- até uma área vazia da tela ou de uma aba: a indicação diz *Criar uma tabela aqui* para uma dimensão ou *Criar um gráfico de colunas aqui* para uma medida, e o componente novo surge onde você soltar. Parâmetros de campo não criam componentes.

**Clicar em + em uma caixa** para abrir uma janela com o nome da caixa no título. Ela tem um campo de busca próprio e lista só os campos que cabem ali; clique em um para adicioná-lo. Nas caixas de medidas, o **fx** da barra de título cria uma medida calculada.

![A janela Medidas, aberta pelo + da caixa Medidas: um campo Pesquisar e a árvore Medida com Sales, After-Sales, Capacity e Medidas calculadas; fx e × na barra de título](./images/field-popup-measures.png)

**Substituir um campo**: passe o mouse sobre o campo na aba Dados, clique em **⋮** e escolha **Substituir campo**. As outras opções do menu dependem do campo e do componente: mudar o nome de exibição, ordenação, limite de linhas, agregação, formato, cor, drill-through e outras.

Passe o mouse sobre um campo para ver o nome de exibição e o lugar dele no modelo, por exemplo *Region* e *Store › Region*. Para retirá-lo, clique em **×** ou arraste-o para fora da aba Dados, até a tela ou de volta ao painel Modelo de análise. Se você soltar o campo em um espaço vazio da própria aba Dados, ele volta ao lugar.

O título se preenche sozinho no formato *{measures} por {dimensions}* (nas imagens, com a interface em inglês, *Net Sales by Region*) e acompanha as mudanças de campos até você digitar um título. Campos renomeados aparecem nele com o novo nome.

### Mover um campo para outra caixa

Arraste o campo de uma caixa para outra. Entre caixas do mesmo tipo, por exemplo de **Eixo X** para **Legenda**, ou de **Linhas** para **Colunas** em uma tabela dinâmica, o campo mantém todas as configurações (formato, nome de exibição, ordenação, limite de linhas, formatação condicional). Entre caixas de tipos diferentes, por exemplo de **Legenda** para **Cor** ou de **Medidas** para **Dicas**, ele sai de uma e entra na outra; o nome de exibição, o formato numérico e a agregação vão junto quando a nova caixa os oferece. Ao soltar o campo em uma caixa de um só campo que já está preenchida, os dois trocam de lugar se ambos couberem; se não, o novo substitui o que estava ali. A mudança inteira conta como uma etapa para **Desfazer**.

### Criar medidas pelo painel

Passe o mouse sobre o grupo **Medida**, no painel Modelo de análise, e clique em **+** para criar uma medida sem selecionar um componente: **Nova medida rápida** ou **Nova medida**. Ela fica guardada no relatório e aparece em **Medidas calculadas**, sem entrar em nenhum componente. Para editá-la ou excluí-la, passe o mouse sobre ela e clique em **…**. Uma medida ainda usada por componentes ou por outras medidas não pode ser excluída; a mensagem lista onde ela está em uso. Veja [Medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) e [Medidas calculadas](/documentation/Analysis/Calculated-Measures/).

## Mudar o tipo do gráfico

Selecione um gráfico e abra **Alternar gráfico** na barra de ferramentas. O menu agrupa os tipos por família, na mesma ordem da biblioteca, e destaca o tipo atual.

![O menu Alternar gráfico com os grupos Tabelas, Cartões e KPI, Colunas e barras (Coluna agrupada destacada), Linhas e áreas, Proporção, Distribuição e correlação, Fluxo e decomposição, Mapas e Outros](./images/chart-switch-menu.png)

Os campos vão para as caixas do novo gráfico em que cabem, e o detalhamento configurado se mantém. Um gráfico de dados também pode virar um **Mapa coroplético**: a categoria passa a ser o campo de região, e a medida continua. Depois da troca, confira a aba **Dados**, por exemplo para escolher o mapa; algumas configurações só existem em um tipo de gráfico.

## Escolher um gráfico

| Pergunta | Comece por |
| --- | --- |
| Comparar categorias | Coluna agrupada ou Barra agrupada |
| Acompanhar uma tendência | Linha ou Gráfico de área |
| Mostrar uma composição | Gráficos empilhados ou empilhados 100%, Pizza, Treemap |
| Mostrar um único número | Cartão de medida ou Cartão de tendência KPI |
| Relacionar duas medidas | Gráfico de dispersão |
| Mostrar uma distribuição | Histograma ou Diagrama de caixa |
| Explicar um fluxo ou uma decomposição | Sankey, Funil ou Árvore de decomposição |
| Mostrar um cronograma | Gráfico de Gantt |

**O gráfico está em branco?** Escolha um modelo e preencha as caixas com contorno vermelho. **Os totais não são os esperados?** Confira os filtros e a agregação da medida antes de mexer na formatação.

Veja também: [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/) · [Configurações da página](/documentation/Visualization/Size-Display/) · [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
