---
source: d5ec6f19a8
title: Área
description: Mostre uma tendência como área preenchida, empilhe partes somáveis com o total ou acompanhe a participação de cada série em 100% ao longo do tempo. Trata de valores ausentes e negativos, transparência, rótulos, eixos e dicas.
---

# Área

São três gráficos de linhas com a área abaixo da linha preenchida, todos em **Componentes › Gráficos › Linhas e áreas**:

- **Gráfico de área** destaca o volume ao longo do tempo. Se for preciso comparar com exatidão várias séries que se sobrepõem, use **Linha**.
- **Gráfico de área empilhada** mostra como as partes de um total, e o próprio total, mudam com o tempo. A borda de cima é o total; a espessura de cada camada é a contribuição da série.
- **Gráfico de área 100% empilhada** mostra como muda a participação de cada série. Todo período com dados é ajustado para 100%, e com isso as diferenças de volume total desaparecem. Nas versões anteriores, ele se chamava *Stacked ratio chart*.

## Escolher a variante

| | **Gráfico de área** | **Gráfico de área empilhada** | **Gráfico de área 100% empilhada** |
| --- | --- | --- | --- |
| Uma série não tem valor em um período | A área se interrompe. | Empilhado como 0: a camada continua com espessura zero. | Conta como 0. |
| Padrão de **Transparência da área** | 60% nos gráficos novos, 32% nos que nunca a definiram | 32% | 32% |
| Eixo de valores | Intervalo automático que inclui o 0, ou **Valor mínimo do eixo Y** / **Valor máximo do eixo Y**; **Escala** | Como no gráfico de área; cobre as somas positivas e negativas de cada período | Fixo em 0–100%, estendido abaixo de 0 se houver valores negativos; sem **Escala**, mínimo ou máximo |
| Rótulos de dados | O valor em cada ponto, em cinza; **Unidades de exibição** e **Casas decimais** | O valor de cada camada; quase branco nas camadas de baixo e cinza na de cima; **Unidades de exibição** e **Casas decimais** | A participação com uma casa decimal, por exemplo *10.7%*, dentro da própria camada; sem **Unidades de exibição** nem **Casas decimais** |
| Opções de **Dica de ferramenta** | **Mostrar dica de ferramenta**, **Ordenação**, **Mostrar total**, **Mostrar percentual**, **Destacar a série sob o cursor** | Como no gráfico de área; o total e o percentual exigem um campo em **Legenda** | Só **Mostrar dica de ferramenta** |
| **Análise** | Linhas de referência e faixas | Como no gráfico de área; o padrão de **Calcular sobre** é **Totais por categoria**, que coincidem com a borda de cima | Linhas de valor fixo (0–100), linhas verticais e faixas; sem média nem outras linhas estatísticas |

## Montar o gráfico

1. Em **Componentes › Gráficos › Linhas e áreas**, adicione **Gráfico de área**, **Gráfico de área empilhada** ou **Gráfico de área 100% empilhada** e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Month em **Eixo X** e Net Sales em **Medidas**.
3. No **Gráfico de área**, comece sem campo em **Legenda** e só acrescente Region se as áreas sobrepostas continuarem legíveis. Nas variantes empilhadas, ponha Region em **Legenda** para ter uma camada por região. Ao usar várias medidas, escolha unidades compatíveis; **Cor** só aceita uma medida enquanto **Medidas** tiver uma só.
4. Defina **Filtros**, por exemplo Year = 2025, e confira se os meses estão em ordem.
5. Acrescente contexto em **Dicas**, como o número de pedidos. Na área 100% empilhada, inclua os valores brutos, para que os leitores vejam o volume além da participação.

No **Gráfico de área**, **Múltiplos pequenos** divide o gráfico em um pequeno gráfico de área por membro, todos na mesma escala. É uma forma de manter várias regiões legíveis sem sobreposição. As duas variantes empilhadas não têm essa opção. Veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/).

Nas variantes empilhadas, cada série tem de ser uma parte distinta do todo. Não empilhe as vendas totais sobre as vendas por região. Taxas e médias em geral não servem, porque a soma delas não significa nada.

O gráfico novo mede 400 × 300 px. Nos gráficos novos de área e de área empilhada, as **Unidades de exibição** dos rótulos começam em **Automático**.

Os mesmos dados de 2025 nas três variantes:

![Gráfico de área no modo de visualização: Net Sales total por mês em 2025, com preenchimento até o 0](../images/current/area-preview.jpg)

![Gráfico de área empilhada no modo de visualização: Net Sales por mês, com uma camada por Region; a borda de cima é o total](../images/current/stacked-area-preview.jpg)

![Gráfico de área 100% empilhada no modo de visualização: participação de cada Region em Net Sales por mês, preenchendo de 0 a 100%](../images/current/percent-stacked-area-preview.jpg)

## Configurações que fazem diferença

Todas ficam na aba **Estilo**. O que muda de uma variante para outra está em [Escolher a variante](#choose-the-variant).

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Área de plotagem › Largura da linha** | Espessura da linha no topo de cada área ou camada. | 2 px |
| **Área de plotagem › Gradiente** | Preenche a área com um gradiente em vez de uma cor única. | Desativado |
| **Área de plotagem › Transparência da área** | 0% é opaco; valores maiores deixam ver as séries ou camadas sobrepostas. Não vale quando **Gradiente** está ativado. | Veja as variantes |
| **Área de plotagem › Tipo de linha** | **Reta**, **Suave** ou **Degrau**. | Reta |
| **Rótulos de dados › Mostrar**, **Fonte** | Rótulos nos pontos; o conteúdo e a cor dependem da variante, como acima. No gráfico de área, eles ficam dentro da área de plotagem, e os que se sobreporiam são ocultados. A cor de fonte que você definir vale para todas as camadas. | Desativado |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Números compactos, como 1.2M (não na área 100% empilhada). Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos gráficos novos; nos demais, Seguir formato da medida |
| **Eixo Y › Valor mínimo do eixo Y**, **Valor máximo do eixo Y**, **Escala** | Limites fixos e unidade da escala (**Automático**, K, M, B, T, %); não na área 100% empilhada. Limites vazios = intervalo automático, que sempre inclui o 0. | Vazio, Automático |
| **Controle deslizante de zoom › Zoom** | Acrescenta um controle deslizante de zoom para séries longas. | Desativado |
| **Dica de ferramenta** | **Ordenação**, **Mostrar total**, **Mostrar percentual**, **Destacar a série sob o cursor** (na área 100% empilhada, só **Mostrar dica de ferramenta**). Veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ordem das séries, desativado, desativado, ativado |

Com várias medidas, o nome padrão do eixo Y as une com “e”, por exemplo *Net Sales e Cost*. As linhas de referência e as faixas são adicionadas na aba **Análise**; veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/). Em Rótulos de dados não há **Mostrar total** nem **Ocultar rótulos abaixo de (%)**: essas opções são dos gráficos de [colunas e barras empilhadas](/documentation/Visualization/Stacked-Column-Chart/).

## Como a área se comporta

- **Base no zero.** O intervalo automático do eixo Y começa em 0 com dados positivos (e termina em 0 com dados negativos), de modo que a área preenchida representa a grandeza. Para mudar isso, digite um mínimo ou um máximo.
- **Clique nos pontos.** Um clique a até cerca de 8 px de um ponto o seleciona para o [filtro cruzado](/documentation/Analysis/Cross-Filtering/), o [detalhamento](/documentation/Analysis/Drill-down/), o drill-through e o [menu do ponto de dados](/documentation/Analysis/Exploratory-Analysis/). Um clique longe de todos os pontos limpa a seleção.
- **Ponto único.** Quando os filtros deixam um só ponto, ele aparece como um círculo de 6 px.
- **Eixo X de categorias.** A área vai de uma borda à outra do gráfico. Veja [Tipo do eixo X](/documentation/Visualization/X-Axis-Type-Settings/).
- **Lacunas.** No **Gráfico de área**, um período sem valor interrompe a área. Antes de ler uma lacuna como queda, descubra se falta o dado ou se o valor é mesmo zero.
- **Sobreposição.** A transparência ajuda a enxergar, mas não faz com que áreas sobrepostas se somem. Se uma área esconde outra, reduza o número de séries ou mude para **Linha**.

## Como funciona o empilhamento

Estes pontos valem para o **Gráfico de área empilhada**; os de valores ausentes e de ordem valem também para o **Gráfico de área 100% empilhada**.

- **Valores ausentes entram como 0.** Se uma série não tem valor em um período, a camada continua com espessura zero, em vez de se interromper ou cair sobre a camada de baixo. Esses pontos preenchidos não têm rótulo nem linha na dica e não podem ser clicados. Confirme em uma tabela se o valor falta ou se é mesmo zero.
- **Valores negativos.** As séries são somadas na ordem em que estão, e por isso a borda de cima é o total líquido, o mesmo número do total da dica. Uma camada negativa se sobrepõe à de baixo. O eixo Y cobre as somas positivas e negativas de cada período.
- **Participações com valores negativos.** **Mostrar percentual** divide pela soma dos valores absolutos; as linhas negativas dizem, por exemplo, *-16.5% do total em valor absoluto*. A linha do total continua sendo o total líquido.
- **Medidas percentuais.** Uma medida formatada como porcentagem ganha um eixo em porcentagem, mas só se todas as medidas do eixo forem porcentagens.
- **Cor do rótulo depois de ocultar uma série.** Se você ocultar a série de cima pela legenda, os rótulos da nova camada de cima só ficam cinza quando o gráfico for redesenhado, por exemplo depois de mudar um filtro.
- **Ordem.** A dica e a legenda listam as séries na ordem delas, que é o inverso da pilha que se vê (a primeira série fica embaixo).
- **Leitura das camadas.** O valor da série é a espessura da camada, não a borda de cima. As camadas internas não partem da mesma base; para comparar valores próximos, use **Linha** ou um gráfico agrupado.

## Como são calculadas as participações em 100%

| Dados | Resultado |
| --- | --- |
| Valores positivos | Participação no total do período. |
| Valores negativos | Participação na soma dos valores absolutos. As camadas negativas são desenhadas abaixo de 0. A dica diz, por exemplo, *-33.3% do total em valor absoluto (-50)*. |
| Todos os valores de um período são 0 | A dica diz *Todos os valores são 0*. |
| Uma série não tem valor, as outras têm | O valor ausente conta como 0. Ele não tem rótulo nem linha na dica e não pode ser clicado. |
| O período inteiro está vazio | O período fica em branco, e as camadas são ligadas por cima dele. |

- Ocultar uma série pela legenda **não** ajusta as outras para 100%: as participações que restam continuam calculadas sobre todas as séries.
- Clique com o botão direito em um ponto e escolha **Copiar valor** para copiar a participação exibida, por exemplo *10.7%*. Veja o [menu do ponto de dados](/documentation/Analysis/Exploratory-Analysis/).
- Leia a espessura da camada como a participação naquele período. Uma região pode ganhar participação enquanto as vendas dela caem, se o total cair mais depressa. Ponha ao lado um gráfico das vendas totais ou deixe os valores brutos na dica.

Se o gráfico parecer errado, veja [Resolver problemas comuns com os dados](/documentation/Visualization/Choose-a-Chart/#resolve-common-data-problems).

::: details Ao abrir relatórios feitos antes da versão 10.00
- O intervalo automático do eixo Y dos gráficos de área e de área empilhada agora inclui o 0, e por isso gráficos existentes podem mudar de forma. Os gráficos de área em que a antiga opção de alinhamento ao zero estava desativada mantêm o intervalo.
- Área empilhada: as camadas que se interrompiam nos valores ausentes agora continuam como zero, e as pilhas que misturam valores positivos e negativos são desenhadas na ordem das séries, com o total líquido em cima.
- Área empilhada: com a cor de rótulo padrão, os rótulos da camada de cima ficam cinza.
- Área 100% empilhada: a unidade, o mínimo ou o máximo do eixo Y salvos no gráfico (inclusive uma unidade herdada na troca a partir do **Gráfico de área empilhada**) são ignorados; o eixo sempre vai de 0 a 100%. Os valores negativos agora são desenhados abaixo de 0, em vez de cortados em 0%.
:::

Veja também: [Linha](/documentation/Visualization/Line-Chart/) · [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Legendas](/documentation/Visualization/Legends/) · [Cores e esquemas de cores](/documentation/Visualization/Colors/)
