---
source: e8a8d02a03
title: Linhas de referência nos gráficos
description: Adicione linhas de meta, linhas estatísticas e faixas a um gráfico na aba Análise e ajuste os rótulos.
---
# Linhas de referência nos gráficos

Linhas e faixas de referência marcam metas, limites e estatísticas em um gráfico; quem lê compara cada ponto de dados com elas de relance. Você as adiciona e edita na aba **Análise** do painel de propriedades.

## Adicionar uma linha de meta

1. Selecione o gráfico e abra **Análise**.
2. Clique em **+ Linha** e escolha **Valor fixo** no menu. Uma linha chamada **Meta** é adicionada, com o cursor já na caixa **Valor**.
3. Digite a meta, por exemplo *600K*, e pressione **Enter** ou saia da caixa. A caixa aceita números simples (*600000*), separadores de milhar (*1,200*) e os sufixos K, M e B (*600K*, *1.2M*). No lado direito dela aparece o valor no formato da medida, por exemplo *= $600K* em uma medida de moeda.
4. A linha recebe no gráfico um rótulo com o nome e o valor, *Meta $600K*. Para ocultá-lo, desligue a chave no cabeçalho do grupo **Rótulo**. Salve o relatório.

![Colunas agrupadas de Net Sales por mês em 2025, com uma linha de meta vermelha em $600K e uma linha de média cinza tracejada em $493.74K; a aba Análise lista a meta com o resumo Valor fixo · $600K e a média com Média · $493.74K e mostra as configurações de Dados da linha de média selecionada](../Visualization/images/current/analytics-line.png)

## A aba Análise

Os gráficos que não aceitam linhas de referência (matriz de calor, bullet, cartão de tendência de KPI, gráficos de pizza e outros) não têm a aba **Análise**. Ela também não aparece no editor do layout para celular, porque as linhas são as mesmas do layout de desktop.

- **+ Linha** abre um menu: **Valor fixo**, **Média**, **Mediana**, **Mínimo**, **Máximo** e **Percentil**. A linha é criada com essa origem de valor e um nome de acordo com ela (*Meta* para um valor fixo, *Média*, *Mediana* e assim por diante). Nos gráficos sem linhas estatísticas (empilhados 100%, diagrama de caixa, cascata), **+ Linha** adiciona direto uma linha de valor fixo.
- **+ Faixa** adiciona uma faixa; **+ Diagonal** (só em gráficos de dispersão) adiciona a linha y = x.
- A lista tem uma entrada por linha ou faixa: o nome e, abaixo dele, a origem do valor e o valor no formato da medida, como *Valor fixo · $600K*, *Média · $493.74K* ou *P90 · $1.8M*. Um traço no lugar do valor indica que ele não pode ser calculado, por exemplo porque o gráfico não tem dados.
- Uma linha ou faixa de valor fixo ainda sem valor aparece na lista como **Sem valor**, com a caixa de valor destacada. Nada é desenhado até você informar um valor.
- Passe o mouse sobre uma entrada para mostrar, ocultar ou excluir a linha. Clique no nome para renomeá-la. Passe o mouse sobre uma linha no gráfico para ver o valor.
- As configurações da linha selecionada ficam abaixo da lista, em grupos que você pode recolher (**Dados**, **Linha**, **Rótulo**, **Sombreamento**); as chaves do rótulo e do sombreamento estão no cabeçalho do grupo. As mudanças valem na hora. **Desfazer** as reverte e seleciona a linha restaurada.

## Linhas de referência

O valor de uma linha de referência vem de **Valor de**:

| Valor de | Valor |
| --- | --- |
| Valor fixo | Um número que você digita, como uma meta de vendas |
| Média, Mediana, Mínimo, Máximo | Calculado a partir dos pontos de dados que o gráfico mostra, para a medida escolhida |
| Percentil | O percentil P (1–99) dos pontos de dados, para a medida escolhida |

Sobre os valores calculados:

- Valores vazios são ignorados. O grupo “Outros”, criado por um limite de linhas, também.
- O valor é recalculado depois de filtrar, de usar o filtro cruzado e de detalhar.
- **Calcular sobre** aparece quando o gráfico tem legenda ou séries empilhadas:
  - **Todos os pontos**: uma linha para todos os pontos (padrão nos gráficos não empilhados).
  - **Totais por categoria**: soma primeiro cada categoria (padrão nos gráficos empilhados).
  - **Cada série**: uma linha por série, na cor da série.
- A média é a média simples dos pontos do gráfico. Em uma medida de razão, como uma taxa de margem, ela não é igual à taxa geral.
- Com [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/), todas as linhas e faixas são desenhadas em cada gráfico pequeno, e um valor calculado usa só os dados desse gráfico.

**Direção**: uma linha de valor fixo também pode cruzar o eixo de categorias, por exemplo em um mês ou em uma categoria de produto. Em um eixo de datas contínuo, você escolhe uma data; em um gráfico de dispersão, um valor da medida X.

**Incluir no intervalo do eixo**: estende o eixo de valores para que uma linha de valor fixo fora do intervalo dos dados continue visível. Vem ativado nas linhas novas.

**Eixo** (só em gráficos combinados): define se uma linha ou faixa de valor fixo pertence ao eixo das colunas ou ao das linhas. As linhas calculadas a partir de uma medida seguem o eixo dessa medida.

## Faixas

Uma faixa sombreia a área entre um limite inferior e um superior. Cada limite é um valor fixo ou uma estatística de uma medida, por exemplo de **Percentil 25** a **Percentil 75** para a metade central dos dados. Por padrão, as faixas ficam atrás dos dados.

## Estilo e rótulos

| Grupo | Configurações |
| --- | --- |
| Linha | Cor, opacidade, estilo (contínua, tracejada, pontilhada), espessura, na frente ou atrás dos dados |
| Rótulo | Mostrar rótulo; conteúdo (nome, valor, nome e valor ou texto personalizado com `{name}` e `{value}`); posição horizontal (esquerda, centro, direita) e vertical (acima, abaixo); tamanho da fonte; cor do texto; unidades de exibição; casas decimais; fundo |
| Sombreamento | Nenhum, acima da linha ou abaixo dela; cor e opacidade |

As linhas novas escrevem o valor do rótulo com **Unidades de exibição › Automático** (por exemplo, *600K*); as de relatórios mais antigos mantêm **Seguir formato da medida**. As unidades de exibição e as casas decimais valem para linhas, não para faixas, e não valem em gráficos 100%. Passe o mouse sobre uma linha ou faixa para ver o nome e o valor; nas linhas calculadas, a dica também informa em quantos pontos o valor se baseia.

## Gráficos compatíveis

| Gráfico | Valor fixo | Estatísticas | No eixo de categorias | Faixa |
| --- | --- | --- | --- | --- |
| Colunas, barras (agrupadas e empilhadas) | Sim | Sim | Sim | Sim |
| Linhas, área, área empilhada | Sim | Sim | Sim | Sim |
| Combinado | Sim | Sim | Sim | Sim |
| Colunas, barras e área empilhadas 100% | Sim (0–100) | Não | Sim | Sim |
| Dispersão | Sim | Sim (medida X ou Y) | Sim (valor de X) | Sim |
| Diagrama de caixa | Sim | Não | Não | Sim |
| Cascata | Sim | Não | Sim | Sim |
| Coluna de intervalo | Sim | Sim (medida de mínimo ou de máximo) | Sim | Sim |
| Histograma | Sim (contagem ou porcentagem) | Sim (valores da amostra, estimados) | Sim (valor da amostra) | Sim (valores da amostra) |

Os gráficos de dispersão também podem mostrar uma **diagonal** (y = x).

**Coluna de intervalo**: as estatísticas usam as medidas originais de mínimo e máximo, sobre todos os pontos de dados.

**Histograma**: as linhas horizontais marcam uma contagem (ou porcentagem). As linhas que cruzam o eixo X, as estatísticas e as faixas usam valores da amostra. O histograma recebe só a contagem de cada intervalo; por isso, a média, a mediana e os percentis são estimados a partir dos intervalos e aparecem com “≈”. O erro é de no máximo meia largura de intervalo. O mínimo e o máximo vêm dos dados.

Ao trocar entre tipos de gráfico que aceitam linhas de referência, elas são mantidas. As que um tipo não consegue desenhar ficam ocultas e reaparecem quando você volta ao tipo anterior.

::: details Ao abrir relatórios feitos antes da versão 10.00
- O antigo menu do componente **⋮ › Análise** (linhas de constante, média, mediana e proporção) não existe mais. As linhas que já existiam aparecem sozinhas na aba **Análise**; a linha de proporção agora é a **Diagonal**.
- A mediana agora é a mediana verdadeira. Antes da versão 10.00, era o ponto médio entre o mínimo e o máximo; por isso, linhas de mediana antigas podem mudar de lugar.
- As médias ignoram os valores vazios; por isso, linhas de média antigas podem mudar um pouco de lugar.
- As linhas não aparecem mais na dica dos dados; passe o mouse sobre a própria linha.
:::
