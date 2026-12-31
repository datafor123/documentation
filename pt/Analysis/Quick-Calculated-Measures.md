---
source: dce5184a7b
title: Medidas calculadas rápidas
description: Crie comparações de períodos, participações, totais acumulados, médias móveis e posições a partir de modelos prontos, sem escrever MDX.
---

# Medidas calculadas rápidas

Uma medida rápida é uma medida calculada feita a partir de um modelo pronto: escolha um cálculo e a medida, e o Datafor escreve a fórmula.

![Janela Nova medida rápida com o grupo Ao longo das linhas](./images/quick-measure-along-rows.png)

## Criar uma medida rápida

1. Comece por um destes dois lugares:
   - No painel **Modelo de análise**, passe o mouse sobre o grupo **Medida** e clique em **+ › Nova medida rápida**. Não é preciso selecionar um componente: a medida é criada para o modelo indicado no alto do painel e aparece em **Medidas calculadas**, pronta para ser arrastada para qualquer componente.
   - Em um componente selecionado, abra **Dados**, clique em **+** abaixo de uma caixa de medida e escolha **Nova medida ▾ › Nova medida rápida** no fim da lista. A nova medida também entra nessa caixa.
2. Escolha um modelo em um dos grupos ou pesquise pelo nome.
3. Informe um **Nome**, escolha a **Medida** e preencha as opções do modelo.
4. Confira o **Formato**. Os modelos de taxa e participação começam com `0.0%`; os outros, com `#,##0.00`. Um formato que você digitou é mantido ao trocar de modelo.
5. Clique em **Adicionar**. A medida é salva com o relatório e pode ser usada por todos os componentes dele que usam o mesmo modelo de análise.

As medidas rápidas são medidas calculadas do relatório e são editadas e excluídas como as outras; veja [Medidas calculadas](/documentation/Analysis/Calculated-Measures/#edit-or-delete).

## Grupos de modelos

| Grupo | Modelos |
| --- | --- |
| **Cálculo básico** | Adição, Subtração, Multiplicação, Divisão |
| **Valor do período comparável** | Valor do período comparável anual, trimestral, mensal, semanal e diário; Valor comparável sequencial |
| **Taxa de variação entre períodos** | YOY, QOQ, MOM, WOW, DOD; Taxa de variação entre períodos |
| **Valor da variação entre períodos** | ΔYOY, ΔQOQ, ΔMOM, ΔWOW, ΔDOD; Valor absoluto da variação entre períodos |
| **Acumulado** | YTD, QTD, MTD, WTD |
| **Agregado por categoria** | Agregado, Média, Soma, Máximo e Mínimo por categoria; Correlação por categoria; Covariância total e amostral |
| **Cálculo de porcentagem** | Porcentagem, Porcentagem por linha, Porcentagem por coluna |
| **Ao longo das linhas** | Total acumulado, Média móvel, Posição, Diferença da linha anterior, Variação da linha anterior (%) |

Os modelos de período precisam de uma hierarquia de tempo no modelo de análise; veja [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

### Dados por hora: os modelos de dia

**Valor do período comparável diário**, **DOD(Taxa de variação dia a dia)** e **ΔDOD(Valor da variação dia a dia)** só aparecem quando a hierarquia de tempo do modelo de análise chega a horas ou minutos (veja [Níveis de hora e minuto](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)). Eles comparam cada linha com o mesmo horário, tantos dias antes quantos indicar **Número de dias** (1 para ontem, 7 para o mesmo dia da semana anterior). Com horas nas linhas, 14:00 de 16 de dezembro é comparado com 14:00 de 15 de dezembro; com dias nas linhas, cada dia é comparado com o anterior. **Valor do período comparável diário** retorna o valor anterior, **DOD**, a variação em porcentagem, e **ΔDOD**, a diferença.

Em um modelo de análise sem horas, compare os dias com **Valor comparável sequencial** ou **Taxa de variação entre períodos**.

### Qual período entra na comparação

| Situação | Comparado com |
| --- | --- |
| Sem filtro de data | O período da própria linha, deslocado: com meses nas linhas, cada mês é comparado com o mesmo mês do ano anterior (YOY) ou com o mês anterior (MOM). |
| Um filtro de intervalo de datas e um nível de tempo mais fino nas linhas | A parte do intervalo que cabe a cada linha, deslocada. Antes da versão 10.00, todas as linhas eram comparadas com o total deslocado do intervalo inteiro. |
| Um filtro de intervalo de datas e nenhum nível de tempo nas linhas | O intervalo inteiro, deslocado. |
| Os modelos **Valor comparável sequencial**, **Taxa de variação entre períodos** e **Valor absoluto da variação entre períodos** | A janela imediatamente anterior à atual, com a mesma duração em períodos do calendário: abril a agosto é comparado com novembro a março. |
| Uma janela de meses inteiros | Meses inteiros: fevereiro é comparado com janeiro inteiro, e não com 1º a 28 de janeiro. |

Uma linha sem período comparável recebe um valor vazio. As funções por trás dos modelos estão em [Funções MDX](/documentation/Advanced/MDX-Functions/), na seção sobre comparações de períodos.

## Ao longo das linhas

Estes modelos trabalham com as linhas **na ordem em que aparecem**, depois da ordenação, dos filtros e dos limites de linhas:

| Modelo | Resultado | Opções |
| --- | --- | --- |
| **Total acumulado** | Soma a medida da primeira linha até a atual. | – |
| **Média móvel** | Média da linha atual e das anteriores. | **Períodos** (padrão: 3). As primeiras linhas, com menos períodos, ficam vazias. |
| **Posição** | Lugar da linha segundo a medida. Empates dividem a posição: 1, 2, 2, 4. | **Ordem**: Descendente (padrão) ou Ascendente |
| **Diferença da linha anterior** | Linha atual menos a linha de cima. | – |
| **Variação da linha anterior (%)** | Variação em relação à linha de cima, em porcentagem. Fica vazia quando a linha de cima está vazia ou é 0. | – |

![Total acumulado de Net Sales nas 5 primeiras províncias](./images/quick-measure-running-total.png)

- Quando o campo externo das linhas é outro campo, o cálculo recomeça em cada grupo externo.
- Com vários níveis da mesma hierarquia nas linhas, como o ano e o mês de uma data, o cálculo **não** recomeça no ano seguinte: o total acumulado de janeiro continua a partir de dezembro do ano anterior. Para que o acumulado recomece a cada ano, use **YTD**, que sempre conta a partir de 1º de janeiro.
- As linhas de total e subtotal ficam vazias nestas medidas.
- *Linha anterior* é a linha de cima na tela, não o período anterior do calendário. Para o crescimento de um mês para o outro, use os modelos de período.
- Para montar um gráfico de Pareto (80/20) a partir de um total acumulado, ordene por valor, do maior para o menor, e acrescente um modelo de participação.
- No **Formato** de Posição, use `#,##0`; do contrário, as posições aparecem como *1.00*.

Estes modelos precisam do mecanismo de consulta da versão 10.00 no servidor.

As medidas usadas em muitos relatórios devem ficar no modelo de análise; veja [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

Veja também: [Medidas calculadas](/documentation/Analysis/Calculated-Measures/) · [Limite de linhas](/documentation/Analysis/Top-Bottom-N/)
