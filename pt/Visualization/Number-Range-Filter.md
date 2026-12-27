---
source: 3b62683457
title: Controle deslizante numérico
description: Filtre por um intervalo de um campo numérico ou controle um parâmetro numérico em uma análise de cenários.
---

# Controle deslizante numérico

O **Controle deslizante numérico** tem duas funções, escolhidas em **Dados › Origem dos dados**:

| Origem dos dados | Função | Cursores | Filtra componentes vinculados |
| --- | --- | --- | --- |
| **Campo do modelo** | Filtrar por um intervalo de um campo numérico, como o valor do pedido. (Nas versões anteriores, era o *Range filter*.) | Dois, ou um para ≤ / ≥ | Sim |
| **Parâmetro** | Mudar um valor numérico que as fórmulas leem, como uma taxa de crescimento. | Um | Não |

## Filtrar por um campo numérico

1. Adicione **Componentes › Filtros › Controle deslizante numérico**.
2. Em **Dados**, mantenha **Origem dos dados › Campo do modelo** e escolha o **Modelo de análise** e um **Campo numérico**.
3. Em **Estilo › Opções › Tipo de filtro**, escolha **Intervalo**, **Menor ou igual** ou **Maior ou igual**.
4. Em **Ações › Interações**, marque os **Componentes vinculados**.

A lista **Campo numérico** só contém os campos de dimensão que o modelo define como numéricos (quantitativos). Medidas, como valores em dinheiro, não podem ser filtradas por intervalo aqui; se o modelo não tem nenhum campo desse tipo, a lista mostra **Vazio**. Para filtrar pelo valor de uma medida, use um [filtro do componente](/documentation/Analysis/Component-Level-Filtering/) com uma condição.

**Menor ou igual** e **Maior ou igual** filtram só pela ponta escolhida. Os valores fora do intervalo que os dados tinham quando você definiu o filtro, por exemplo pedidos maiores carregados depois, são incluídos.

O passo é calculado a partir do intervalo dos dados, e os campos de entrada mostram separadores de milhar. Quem lê pode arrastar os cursores ou digitar um valor, que é aplicado com Enter ou ao sair do campo. **Limpar seleções**, na barra de ferramentas, volta ao intervalo completo.

## Controlar um parâmetro

Escolha **Origem dos dados › Parâmetro** e um parâmetro **Numérico** com **Qualquer valor**, por exemplo `GrowthRate` com o padrão `0.1`; as regras de vinculação estão em [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/). Depois defina **Valor mínimo**, **Valor máximo** e **Passo**, por exemplo `-0.2`, `0.2` e `0.01`.

![Controle deslizante numérico vinculado ao parâmetro de relatório GrowthRate, com mínimo -0.2, máximo 0.2 e passo 0.01](./images/numeric-slider-growthrate.png)

Se você deixar o intervalo vazio, ele é calculado a partir do valor padrão do parâmetro: um valor positivo *v* dá um intervalo de 0 a 2*v*; um negativo, de 2*v* a 0; e 0, de 0 a 20. O passo segue as casas decimais do padrão (0,1 → 0,1; 0,05 → 0,01; um inteiro → 1).

Um valor digitado fora do intervalo passa para a ponta mais próxima: em um controle de 0 a 2,4, 5 vira 2,4 e −3 vira 0. (Quando o controle usa um campo do modelo, o valor digitado fora do intervalo dos dados é mantido e filtra assim mesmo.)

Para um exemplo completo, veja [Análise de cenários (what-if)](/documentation/Analysis/What-if-Analysis/).

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/)
