---
source: 5de8528233
title: Filtros no nível do componente
description: Restrinja um gráfico ou uma tabela com filtros próprios; os tipos de filtro Lista, Numérico, Relativo e Avançado e o filtro por valor de medida.
---

# Filtros no nível do componente

Use um filtro de componente para restringir um único gráfico ou tabela sem acrescentar um controle à página. Quem lê o relatório não pode mudá-lo.

## Aplicar uma condição

1. Selecione o componente e abra **Dados**.
2. Clique em **+** na área **Filtros**, na parte de baixo, e localize e selecione a dimensão ou medida a filtrar. Você também pode arrastar o campo do painel **Modelo de análise** para a área **Filtros**.
3. Escolha o **Tipo de filtro** e configure a condição.
4. Clique em **Aplicar** e depois em **Voltar**. O campo aparece em **Filtros**.

![Filtro de inclusão que seleciona Year 2025](../Visualization/images/current/year-filter.jpg)

## Tipos de filtro

A lista **Tipo de filtro** depende do campo:

| Campo | Tipos de filtro |
| --- | --- |
| Dimensão de texto | **Lista**, **Avançado** |
| Dimensão numérica | **Lista**, **Avançado**, **Numérico** |
| Nível de data ou hora | **Lista**, **Relativo**, **Avançado** |
| Medida | Uma condição de valor (sem lista de tipos) |

**Lista** mostra os membros do campo. **Inclusão** mantém os membros selecionados e **Exclusão** os retira. A pesquisa reduz a lista de membros; **Selecionar tudo** e **Desmarcar tudo** ajudam quando a seleção é grande.

**Avançado**, em uma dimensão de texto ou numérica, compara o nome de exibição dos membros com uma regra: **Igual**, **Está em**, **contém**, **não contém**, **começa com** ou **termina com**, por exemplo *Product contém "Organic"*. Você pode acrescentar uma segunda condição, unida por *ou*. Use esse tipo quando os membros que devem passar mudam com o tempo e uma lista fixa ficaria desatualizada.

**Está em** aceita vários valores em uma só caixa, separados por vírgulas, pontos e vírgulas ou quebras de linha, por exemplo `Boston, Chicago; Denver`. Os espaços em volta de cada valor são ignorados. Antes da versão 11.00, uma lista de dois ou mais valores não encontrava nada; abra um filtro assim e clique em **Aplicar** de novo.

![Tipo de filtro Avançado em City, com a condição contém zhou](./images/advanced-filter-contains.png)

**Numérico** filtra uma dimensão numérica pelo valor: **é menor que**, **é menor ou igual a**, **é**, **não é**, **é maior ou igual a**, **é maior que**, um intervalo como **é maior ou igual a e menor que**, **está em branco** ou **não está em branco**.

**Relativo** mantém um período em relação a hoje ou a um componente Data; veja [Datas relativas](#relative-dates) abaixo.

**Avançado**, em um nível de data ou hora, compara as datas com **antes**, **antes ou igual a**, **igual a**, **depois** ou **depois ou igual a** e pode combinar condições com *e* ou *ou*, por exemplo depois de 2025-01-01 e antes de 2025-07-01. As datas são guardadas como dias do calendário: um autor em outro fuso horário que abre e aplica o filtro mantém as mesmas datas.

Na lista de membros, um membro sem nome aparece como **(Em branco)**.

## Datas relativas

**Relativo** mantém um período como este ano ou os últimos 3 meses, recalculado sempre que o relatório abre ou se atualiza. A contagem parte de hoje ou do período escolhido em um componente **Data** da página; nesse caso, quem lê muda o período ao mudar essa data. O tipo só é oferecido quando o formato de data do campo começa pelo ano (por exemplo, `yyyy-MM`). Um nível como o nome do mês, sem o ano, oferece apenas **Lista** e **Avançado**.

1. Selecione o gráfico e abra **Dados › Filtros › +**.
2. Selecione um campo de data ou um nível de tempo.
3. Defina **Tipo de filtro › Relativo**.
4. Escolha o **Tempo de referência**: **(Hora atual)**, um componente Data ou, para um componente Data de intervalo, **Todo o intervalo de**, **Início de** ou **Fim de**.
5. Escolha a **Condição de tempo relativo**, o número de períodos e a unidade, e **Incluir tempo de referência** (ou **Incluir o período atual**, em uma unidade de calendário).
6. Clique em **Aplicar**.

![O Tempo de referência oferece a hora atual, todo o intervalo de um componente Data ou só o início ou o fim dele](./images/relative-filter-reference-time.png)

Veja em [Filtros relativos de componente](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters) como cada condição conta os períodos, com exemplos.

## Filtrar pelo valor de uma medida

Ao selecionar uma medida em **Filtros**, você define uma condição de valor com os mesmos operadores de **Numérico**. Ficam as categorias em que o valor da medida atende à condição, por exemplo só as regiões com Net Sales maior que 1.000.000. O valor testado é o que o componente mostra para a categoria, com os outros filtros aplicados.

## Mudar ou remover um filtro

Para editar um filtro, clique no campo em **Filtros**. Para remover a condição, passe o mouse sobre o campo e use o controle de remoção.

Os filtros do próprio componente aparecem em **Próprio**, no botão **Condições** da barra de ferramentas dele, junto dos componentes de filtro, dos cliques em outros gráficos e dos valores da URL. Se um resultado vem vazio sem explicação, abra **Condições** primeiro: o componente vazio mostra *Sem dados com os filtros atuais*, e a barra dele continua aparecendo ao passar o mouse.

Para uma condição que quem lê possa mudar na tela, adicione um [componente de filtro](/documentation/Visualization/Filters/) e configure os componentes vinculados a ele. Para uma condição fixa que vale para todos os componentes da página, use um [filtro da página](/documentation/Visualization/Size-Display/#page-filters) em vez de repetir o mesmo filtro em cada um.
