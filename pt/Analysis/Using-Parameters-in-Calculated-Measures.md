---
source: 75a2b0e21e
title: Usar parâmetros em medidas calculadas
description: Leia um parâmetro em uma medida calculada MDX com ParamRef() ou com a substituição de texto ${name}.
---

# Usar parâmetros em medidas calculadas

Em uma medida calculada MDX, use `ParamRef()` para ler o valor de um parâmetro na hora da consulta:

```mdx
ParamRef("ParameterName")
```

O nome do parâmetro precisa ser um texto constante entre aspas, idêntico ao da definição, inclusive em maiúsculas, minúsculas e espaços. `ParamRef()` retorna o valor atual; se não há um, usa o **Valor padrão** do parâmetro.

## Exemplo

Para um parâmetro numérico chamado `GrowthRate`, que guarda uma taxa decimal (`0.1` equivale a 10%):

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

Se ele guarda pontos percentuais (`10` equivale a 10%), divida por `100`:

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate") / 100)
```

## Substituição de texto com `${name}`

Uma fórmula também pode conter `${name}`. Antes de interpretar a fórmula, o Datafor o substitui pelo valor do parâmetro (o do filtro vinculado ou, sem ele, o padrão). Como se trata de uma simples substituição de texto, as aspas em volta de um valor de texto ficam por sua conta:

```mdx
IIf([Store].CurrentMember.Name = "${Region}", [Measures].[Net Sales], NULL)
```

```mdx
[Measures].[Net Sales] * (1 + ${GrowthRate})
```

Use `ParamRef()` quando o valor é um número que entra no cálculo e `${name}` quando você precisa do valor dentro de um texto ou de uma expressão MDX.

## Trocar a medida com um grupo de botões

Para que quem lê escolha *qual* medida um gráfico mostra, crie um parâmetro de texto `Metric` com os valores de lista `Net sales`, `Orders` e `Avg rating`, vincule a ele um **Grupo de botões** e coloque no gráfico uma única medida calculada, que escolhe a coluna:

```mdx
IIf(ParamRef("Metric") = "Orders", [Measures].[Orders],
  IIf(ParamRef("Metric") = "Avg rating", [Measures].[Avg Rating], [Measures].[Net Sales]))
```

As três medidas precisam de formatos diferentes. Desde a versão 10.03, o **Formato** da medida também pode ser uma expressão MDX, avaliada em cada célula:

```mdx
IIf(ParamRef("Metric") = "Orders", "#,##0", IIf(ParamRef("Metric") = "Avg rating", "0.0", "$#,##0"))
```

Com *Orders* escolhido, o gráfico mostra 4,916, e não $4,916; as dicas, os eixos e as exportações para o Excel seguem o mesmo formato. `Case` também funciona no lugar de `IIf`. Um **Formato** que não é nem uma string de formato válida nem uma chamada de função MDX não é aplicado, e os valores aparecem sem formatação.

Para trocar o *campo* que agrupa um gráfico, use um [parâmetro de campo](/documentation/Analysis/Field-Parameters/).

## Criar a medida

Crie uma medida do relatório com **Nova medida › Nova medida** na lista de medidas do componente; **Inserir parâmetro** acrescenta um `ParamRef()` com o parâmetro escolhido. O passo a passo está em [Medidas calculadas](/documentation/Analysis/Calculated-Measures/), e [Análise de cenários (what-if)](/documentation/Analysis/What-if-Analysis/) traz um exemplo completo com um controle deslizante. Um nome que não corresponde a nenhum parâmetro gera *Unknown parameter* quando o componente faz a consulta.

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/)
