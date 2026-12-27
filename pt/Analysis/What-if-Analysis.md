---
source: 349d965391
title: Análise de cenários (what-if)
description: Monte um cenário de taxa de crescimento com um parâmetro do relatório, uma medida calculada que usa ParamRef e um controle deslizante numérico e depois confira os valores.
---

# Análise de cenários (what-if)

A análise de cenários recalcula uma medida existente a partir de uma hipótese explícita. O resultado é determinístico: é um cenário, não uma previsão.

Este exemplo compara **Net Sales** com um cenário que aplica a mesma taxa de crescimento a cada região. Use o modelo **Retail Chain Operations**, **Region** e **Net Sales**, com um filtro do componente **Year = 2025**. O cenário aumenta ou reduz o resultado existente na mesma proporção; não representa mudanças na demanda, nos custos nem no mix de produtos.

Comece com um gráfico **Coluna agrupada**: coloque **Region** no **Eixo X** e **Net Sales** em **Medidas**. Se você ainda não conhece o editor, siga antes [Criar o primeiro relatório de análise](/documentation/Start/Create-Your-First-Analysis-Report/).

## 1. Criar a entrada do cenário

Abra **Gerenciar parâmetros** na barra de ferramentas do relatório, clique em **+** e use estas configurações:

| Campo | Valor |
| --- | --- |
| **Nome** | `GrowthRate` |
| **Tipo** | **Numérico** |
| **Valores sugeridos** | **Qualquer valor** |
| **Valor padrão** | `0.1` |

O valor é uma taxa decimal: `0.1` é um aumento de 10%, e `-0.2`, uma queda de 20%. Salve o parâmetro e feche o gerenciador.

![Configuração do parâmetro do relatório](../Visualization/images/current/parameter-editor.jpg)

O processo completo está em [Criar parâmetros](/documentation/Analysis/Creating-Parameters/).

## 2. Criar a medida do cenário

Na lista de medidas do componente que vai mostrar o cenário, escolha **Nova medida › Nova medida**. Crie uma medida do relatório chamada `Scenario Net Sales` com esta fórmula MDX:

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

Em **Formato**, use **#,##0.00** e clique em **Adicionar**. Deixe **Net Sales** e **Scenario Net Sales** em **Medidas** no gráfico, para que quem lê possa compará-las.

![Fórmula da medida do cenário com GrowthRate](../Visualization/images/current/scenario-measure.jpg)

Parta de uma medida de negócio válida e já agregada. Não a troque por uma expressão como o preço unitário agregado multiplicado pela quantidade agregada: em geral, o resultado é diferente da soma das vendas de cada transação.

Se preferir guardar pontos percentuais, como `10`, divida o valor do parâmetro por `100` na fórmula.

## 3. Adicionar o controle e o resultado

1. Adicione o **Controle deslizante numérico**, em **Componentes › Filtros**.
2. Em **Dados**, escolha **Origem dos dados › Parâmetro** e selecione **GrowthRate**.
3. No mesmo painel, defina **Valor mínimo** como -0.2, **Valor máximo** como 0.2 e **Passo** como 0.01.
4. Em **Estilo › Título** do gráfico, digite `Sales Scenario (rate: ${GrowthRate})`.
5. Salve e clique em **Visualizar**. Mova o controle ou digite um valor na caixa dele e pressione **Enter**.

![Controle deslizante numérico vinculado a GrowthRate, com um intervalo decimal, ao lado do gráfico cujo título mostra a taxa](../Visualization/images/current/scenario-slider-growthrate.jpg)

## 4. Conferir o resultado

Use o valor original de **Net Sales** como controle:

| Valor do parâmetro | Resultado esperado |
| --- | --- |
| `-0.2` | `0.80 × Net Sales` |
| `0` | `1.00 × Net Sales` |
| `0.2` | `1.20 × Net Sales` |

Para comparar os valores exatos, use **⋮ › Prévia dos dados** no gráfico. Em Central China, por exemplo, com Net Sales original de **372,226.37**, os três resultados são **297,781.10**, **372,226.37** e **446,671.64**. Os seus valores podem ser diferentes se os dados de origem ou os filtros mudarem.

![Valores do cenário com taxa de crescimento de 0.2](../Visualization/images/current/scenario-data-preview.jpg)

Volte para `0.1` e confira se o título diz **Sales Scenario (rate: 0.1)**. Abra de novo o relatório salvo para verificar o estado inicial.

![Cenário de vendas salvo com taxa de crescimento de 0.1](../Visualization/images/current/scenario-result.jpg)

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| `Unknown parameter` aparece quando o componente faz a consulta. | Escreva o nome do parâmetro exatamente igual, inclusive em maiúsculas, minúsculas e espaços. |
| O parâmetro não aparece no Controle deslizante numérico. | Escolha **Origem dos dados › Parâmetro** e confira o tipo do parâmetro; este exemplo usa **Numérico / Qualquer valor**. |
| O resultado não muda. | Confira se o controle e o `ParamRef()` usam o mesmo parâmetro e se o componente usa `Scenario Net Sales`. |

As regras de `ParamRef()` estão em [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
