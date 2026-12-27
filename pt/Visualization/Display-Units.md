---
source: b3169d3aed
title: Unidades de exibição e casas decimais
description: Formate uma medida em um componente pela janela de formato de dados (unidade, casas decimais, prefixo, sufixo) e use as unidades de exibição da aba Estilo para compactar rótulos de dados, eixos e linhas de referência.
---

# Unidades de exibição e casas decimais

Duas configurações decidem como um componente escreve um número como 1.037.979,98:

| Configuração | Onde fica | O que formata |
| --- | --- | --- |
| Formato de dados | Aba **Dados** › ⋮ na medida › **Formato** | Os valores da medida em todo o componente: células de tabela, valores de cartões e medidores, dicas e o ponto de partida dos rótulos |
| **Unidades de exibição**, **Casas decimais** | Aba **Estilo**, no grupo do elemento | Um elemento de um gráfico: rótulos de dados, um eixo, o rótulo de uma linha de referência, as marcas de um medidor, a legenda de cores de um mapa |

As duas valem só para um componente. O formato da medida no modelo e nos outros componentes não muda. Para dar a uma medida um padrão válido em todos os relatórios, defina a escala de exibição no modelo; veja [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/).

## Formato de dados

Selecione o componente, abra **Dados**, clique em ⋮ na medida e escolha **Formato**. A janela abre com o formato em vigor: o que está salvo neste componente ou, se não houver, o que a medida recebe do modelo.

![Janela Formato de Net Sales em um cartão de medida: Número, Unidade Automático, 1 casa decimal, prefixo $ e pré-visualização $11.1M](./images/data-format-dialog.png)

| Tipo | Configurações |
| --- | --- |
| **Número** | **Unidade**, **Casas decimais** (0–8), **Separador de milhar**, **Prefixo**, **Sufixo**. Com uma unidade diferente de **Automático** e de **Nenhum**, **Mostrar símbolo da unidade** decide se K, M ou B aparece depois do número. |
| **Porcentagem** | **Casas decimais**. O valor é multiplicado por 100; assim, 0,185 aparece como 18,5%. |
| **Personalizado** | **Formato personalizado**: um texto de formato na sintaxe do modelo, por exemplo `#,##0.00;(#,##0.00)` para escrever os valores negativos entre parênteses. |

**Unidade** oferece **Nenhum**, **Milhares (K)**, **Milhões (M)** e **Bilhões (B)**; as interfaces em chinês e em japonês acrescentam as próprias unidades. Cartões de medida e medidores têm também **Automático**, que escolhe K, M ou B pelo tamanho do valor. Com **Automático**, **Casas decimais** vale para o número já abreviado: 11.086.000 com 2 casas decimais é *11.09M*; com 1 casa, *11.1M*.

A **Pré-visualização** mostra o valor atual da medida no componente, escrito no formato escolhido, ou um número de exemplo se o componente ainda não tem valor.

Clicar em **OK** sem mudar nada não salva nada, e a medida continua seguindo o modelo. **Restaurar padrão** aparece quando as configurações diferem do formato do modelo; clique nele e depois em **OK** para remover o formato próprio do componente.

### Cartões de medida, KPI e medidores

Em um cartão de medida, a janela formata o valor principal e cada comparação: abra-a na medida de **Medida**, **Comparação #1** ou **Comparação #2**. Uma comparação sem formato próprio é escrita como o valor principal. Os percentuais de crescimento sempre usam um formato de porcentagem.

Em um medidor, a janela formata o valor e a meta. A aba **Estilo** desses componentes não tem unidade nem casas decimais para esses valores; só o **Eixo de escala** do medidor tem **Unidades de exibição** próprias, para os rótulos das marcas.

Cartões de medida e medidores novos começam com **Automático** e duas casas decimais; por isso, 11.086.000 aparece como *11.09M*. Os que vêm de um relatório antigo mantêm a unidade e as casas decimais que tinham na aba Estilo, e a janela abre com elas preenchidas.

O cartão de tendência de KPI é diferente: o valor dele é formatado por **Unidade** e **Casas decimais** em **Estilo › Valor de marcação**. Veja [Cartão de tendência de KPI](/documentation/Visualization/KPI-Trend-Card/).

## Unidades de exibição na aba Estilo

![Rótulos de dados com Unidades de exibição em Automático: 1.04M, 0.58M](./images/display-units-labels.png)

| Elemento | Caminho |
| --- | --- |
| Rótulos de dados de gráficos de colunas, barras, linhas, área, combinado, pizza, donuts agrupados, funil, treemap, Sankey e matriz de calor | Estilo › **Rótulos de dados** |
| Dicas do diagrama de caixa | Estilo › **Valores atípicos** |
| Rótulos das marcas do medidor | Estilo › **Eixo de escala** |
| Mapa coroplético | Estilo › **Seletor de dados** |
| Rótulos das linhas de referência | **Análise** › selecione a linha › **Rótulo** |
| Eixos de valores | Estilo › **Eixo Y › Escala**; veja [Unidades dos eixos de valores](#value-axis-units) |

Os gráficos 100%, de cascata, de dispersão e de coluna de intervalo, o histograma, o bullet, o radar e as tabelas não têm **Unidades de exibição**; neles, use o formato de dados.

![Opções de Unidades de exibição](./images/display-units-list.png)

| Unidades de exibição | Resultado |
| --- | --- |
| **Seguir formato da medida** | Escreve o valor exatamente como o formato de dados. |
| **Automático** | Mantém a unidade e as casas decimais do formato de dados quando ele tem uma unidade (por exemplo, M da escala de exibição do modelo ou K definido na janela). Se não tem, escolhe K a partir de 1.000, M a partir de 1.000.000 ou B a partir de 1.000.000.000, conforme o maior valor. |
| **Nenhum** | Números completos, sem unidade. |
| **Milhares (K)**, **Milhões (M)**, **Bilhões (B)** | Sempre essa unidade. |

**Casas decimais**: **Automático** ou 0–4. Com **Automático** e uma unidade escolhida pelo tamanho do valor, os rótulos têm cerca de três algarismos significativos (*1.04M*, *0.58M*, *12.5K*). Sem unidade, **Automático** usa as casas decimais do formato de dados. A unidade ou o número de casas decimais que você escolher aqui substitui, neste elemento, o do formato de dados.

Um formato de dados do tipo **Número** com unidade **Nenhum** não impede que **Automático** acrescente uma unidade aos rótulos. Para mostrar números completos nos rótulos, defina **Unidades de exibição** como **Nenhum** ou **Seguir formato da medida**.

As porcentagens nunca mudam de escala. Os rótulos de dados usam uma unidade por medida; assim, em um gráfico combinado, tanto uma quantidade de 35 como vendas de 2,5M ficam legíveis.

Gráficos, mapas coropléticos e linhas de referência novos começam com **Automático**; os Donuts agrupados novos, com **Seguir formato da medida**. Os componentes de relatórios criados antes da versão 10.00 ficam com **Seguir formato da medida** e, por isso, não mudam de aparência.

## Unidades dos eixos de valores

Os eixos têm uma configuração à parte: Estilo › **Eixo Y › Escala** (nos gráficos de barras, **Eixo X › Escala**; nos combinados, **Unidade do eixo esquerdo** e **Unidade do eixo direito**). Opções: **Automático** (padrão), **K**, **M**, **B**, **T**, **%**.

Com **Automático**, a unidade segue o intervalo entre as marcas: um eixo de 0 a 2 milhões em passos de 500K mostra *0, 0.5M, 1.0M, 1.5M, 2.0M*. Com uma unidade fixa, todas as marcas têm o mesmo número de casas decimais. O eixo só fica em porcentagem quando todas as medidas dele são porcentagens.

Veja também: [Configurações da página](/documentation/Visualization/Size-Display/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/)
