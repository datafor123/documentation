---
source: 38917d6b16
title: Cores e esquemas de cores
description: Escolha o esquema de cores do relatório, edite a paleta, mantenha cada membro com a mesma cor em todos os gráficos, dê cor própria a um membro e pinte os pontos de dados conforme uma medida.
---

# Cores e esquemas de cores

As cores dos gráficos vêm da paleta da página: **Página › Estilo › Paleta do gráfico**. O gráfico usa as cores da paleta em ordem, a menos que tenha cores próprias de membros ou de medidas, uma medida na caixa **Cor** ou cores condicionais.

O [tema do relatório](/documentation/Visualization/Report-Themes/) define a paleta inicial. **Clássico** e **Simples** usam o esquema **Padrão**, descrito abaixo; os outros temas têm paletas próprias. Ao trocar de tema, a paleta dele substitui a atual.

![Paleta do gráfico com a lista Esquema de cores](./images/color-scheme-list.png)

## Esquema de cores

| Esquema | Cores | Quando usar |
| --- | --- | --- |
| **Padrão** | 20 | A paleta padrão do Datafor. |
| **Clássico** | 10 | Tons conhecidos e equilibrados. |
| **Adequado a daltônicos** | 8 | Cores que pessoas com daltonismo continuam distinguindo. |
| **Pastel** | 12 | Páginas claras, de baixo contraste. |
| **Em pares** | 12 | Pares de tom claro e tom escuro, para séries relacionadas. |
| **Escuro** | 8 | Cores saturadas. Não escurece a página; para isso, use um [tema](/documentation/Visualization/Report-Themes/) escuro. |
| **Personalizado** | – | Aparece quando você edita as cores à mão. |

A escolha de um esquema preenche a paleta **Cores**, que tem 20 amostras; os esquemas menores são completados com tons mais claros. Depois disso, você ainda pode mudar uma amostra ou outra.

![Um gráfico com o esquema Adequado a daltônicos](./images/color-scheme-chart.png) ![A paleta preenchida pelo esquema](./images/color-scheme-palette.png)

Relatórios novos começam com o tema definido em **Configurações › Geral › Configuração do sistema › Relatórios › Tema padrão dos relatórios**. Se um administrador também definiu ali um **Esquema de cores padrão**, os relatórios novos começam com esse esquema, e não com a paleta do tema, até o autor escolher um tema.

## Cores de membros consistentes

Com **Cores de membros consistentes** ativado, um membro tem a mesma cor em todos os gráficos da página, inclusive depois de filtrar e ordenar: *Online* é do mesmo azul no gráfico de colunas, na pizza e no gráfico de linhas.

- A opção vem ativada nos relatórios novos e desativada nos criados antes da versão 10.00.
- As cores são registradas durante a edição, na ordem em que os membros aparecem pela primeira vez, até 50 membros por campo. Os que passam desse número recebem uma cor fixa, calculada a partir do nome, que também não muda com os filtros.
- Se você muda o esquema ou uma amostra, os membros já registrados passam para a nova cor da mesma posição.
- As cores definidas no próprio componente e as cores condicionais têm prioridade.

## Dar cor própria a um membro

Para que um membro tenha uma cor só dele em um gráfico, por exemplo *Referral* em laranja:

1. Selecione o gráfico e abra **Dados**.
2. Clique em ⋮ no campo de **Legenda** e escolha **Cor**. Nos gráficos sem legenda, a opção **Cor** está no campo de categoria: pizza, treemap, nuvem de palavras e gráficos de colunas ou barras com uma só medida.
3. A janela lista os membros com as cores que o gráfico mostra agora. Clique em uma amostra para mudá-la e depois em **OK**.

![Janela Cor com os cinco canais de aquisição e as cores atuais](./images/member-colors-dialog.png)

Só ficam salvos os membros que você mudou e os que já tinham cor definida. Eles prevalecem sobre as cores de membros consistentes da página apenas neste gráfico; os outros membros continuam seguindo a paleta.

## Cores das medidas

Em um gráfico com várias medidas, cada medida é uma série. Para mudar a cor de uma delas, clique em ⋮ na medida e escolha **Cor**. Clicar em **OK** sem mudar nenhuma cor não salva nada, e a série continua seguindo a paleta e o tema.

## Colorir por uma medida

A caixa **Cor**, na aba **Dados**, recebe uma medida. Em um gráfico com uma só medida, ela pinta cada ponto de dados em um gradiente, conforme o valor da medida de cor. As barras de vendas por região podem, por exemplo, ficar mais claras ou mais escuras conforme a margem.

- O gradiente padrão vai de um tom claro da primeira cor da paleta até a cor cheia. Ele acompanha as mudanças de paleta ou de tema até você editá-lo na janela **Cor** da medida.
- A dica mostra o valor da medida de cor em uma linha a mais.
- Para colorir membro a membro, use o menu **Cor** do campo, descrito acima, e não esta caixa.

Relatórios de versões anteriores que têm uma dimensão na caixa **Cor** continuam com ela e com as cores por membro. Você pode retirá-la, mas não dá para colocar uma dimensão ali de novo. Os gradientes salvos nesses relatórios não acompanham as mudanças de tema.

## Gradientes predefinidos

As janelas de cor condicional têm uma lista **Predefinição** para gradientes: Azuis, Verdes, Laranjas e Roxos e, nas tabelas e tabelas dinâmicas, mais quatro divergentes. Veja [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

Veja também: [Temas de relatório](/documentation/Visualization/Report-Themes/) · [Configurações da página](/documentation/Visualization/Size-Display/) · [Legendas](/documentation/Visualization/Legends/)
