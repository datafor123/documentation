---
source: b935c56c3b
title: Cartão de tendência de KPI
description: Mostre o valor mais recente de um indicador, a situação dele em relação a uma meta ou ao período anterior e a tendência por trás.
---

# Cartão de tendência de KPI

Este cartão reúne um valor atual, uma tendência e uma comparação que indica a situação. Use-o para um indicador acompanhado em períodos ordenados, como as vendas diárias ou o tempo de resposta mensal. O valor em destaque é o último valor real válido da sequência que a consulta devolve, não a soma da tendência.

## Montar um KPI mensal

1. Adicione **Componentes › Gráficos › Cartões e KPI › Cartão de tendência KPI** (o cartão novo mede 320 × 220 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha um campo de mês ou de data em **Dimensão de tendência** e o indicador em **Valor real**.
3. Se as metas mudam de um período para outro, ponha uma medida de meta em **Valor da meta**. Se a referência é sempre a mesma, informe uma **Meta fixa**.
4. Defina **Filtros** e mantenha a tendência em ordem cronológica. Inclua o ano no contexto do período.
5. Confira se o real e a meta usam a mesma unidade e a mesma granularidade de agregação.

| Caixa | O que contém |
| --- | --- |
| **Dimensão de tendência** | Os períodos (ou as categorias) da área de tendência. |
| **Valor real** | A medida. O título automático cita só ela, por exemplo *Net Sales por Month*. |
| **Valor da meta** | Medida de meta, opcional, lida no mesmo período do valor real em destaque. |
| **Meta fixa** | Número fixo, opcional, usado quando não há medida de meta. |
| **Filtros** | Filtros do componente. |

Em um exemplo de vendas, cada ponto deve representar as vendas de um mês e a meta daquele mês. A meta do ano inteiro não serve para comparar diretamente com o real de um mês só.

O exemplo de varejo usa **Month**, **Net Sales**, **Meta fixa = 300000** e **Year = 2025**. As vendas de dezembro são **310,129.32**, e por isso a segunda linha diz *Meta: 300,000.00 +3.38%*.

![Campos de um KPI mensal, com uma meta fixa](../images/current/kpi-trend-data.jpg)

## Escolher a regra da situação

Abra **Estilo › KPI**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Base de comparação** | **Automático**: a meta, se houver; se não, o valor real válido anterior. **Valor da meta**: o último real contra a meta. **Valor anterior**: a variação em relação ao real válido anterior. | **Automático** |
| **Direção** | **Seguir a medida** (a **Direção** da medida no modelo), **Maior é melhor**, **Menor é melhor**. | **Seguir a medida** nos cartões novos, **Maior é melhor** nos relatórios mais antigos |
| **Cor boa**, **Cor ruim**, **Cor neutra** | Cor do valor e do ícone de status quando a situação é boa, ruim ou neutra. A área de tendência usa sempre a **Cor neutra**. | Verde, vermelho, cinza |
| **Opacidade da área** | Opacidade da área de tendência, 0–100%. | 16% |

O ícone de status é ✓ (certo), ✕ (errado) ou • (neutro: valores iguais, sem base de comparação ou uma medida cuja direção no modelo é Neutro). O cartão em si não tem a opção Neutro e, com **Seguir a medida**, uma medida sem direção conta como **Maior é melhor**. Sobre a **Direção** no modelo, veja [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

No mesmo exemplo, **Valor anterior** compara dezembro com novembro, e a segunda linha diz *Período anterior: 343,807.18 -9.80%*. O real em destaque continua sendo **310,129.32**: mudar a base muda a comparação, não o valor real.

![Configurações de base de comparação e direção do KPI](../images/current/kpi-trend-status.jpg)

Um tempo de resposta mais baixo não pode ter a mesma direção favorável que vendas mais altas. E uma comparação que dá empate ou que não existe não deve ser lida como sucesso só porque há uma tendência na tela.

## Formatar o valor em destaque e a segunda linha

| Grupo | Opções | Padrões |
| --- | --- | --- |
| **Valor de marcação** | **Fonte**, **Alinhamento** (que também alinha a segunda linha e a data), **Unidade** (**Nenhuma**, **Mil**, **Milhão**, **Bilhão**, **Trilhão**; as interfaces em chinês e japonês têm também `万` e `亿`), **Casas decimais** (0–8), **Mostrar ícone de status**, **Tamanho do ícone de status** (10–120). | 52 px, centro, Nenhuma, 2, ativado, 44 |
| **Rótulo da meta** | **Mostrar**, **Texto do rótulo**, **Fonte**. | Ativado, *Meta*, 16 px |
| **Data** | **Mostrar data** (a data do último período devolvido), **Fonte**. | Ativado, 14 px |
| **Dica de ferramenta** | **Mostrar dica de ferramenta** na área de tendência: período, real e meta. | Ativado |
| **Preenchimento** | Espaço em volta da área de tendência. Sem ele, a área começa abaixo do valor, da segunda linha e da data, para que os picos não passem por trás do texto. | Automático |

A segunda linha tem duas formas, ambas com a **Unidade** e as **Casas decimais** do valor de marcação:

- *Meta: 317,333.60 -18.80%*: a meta e a distância até ela. O **Texto do rótulo** substitui a palavra *Meta*.
- *Período anterior: 268,883.46 -4.17%*: quando a base é o valor anterior. A variação é (último − anterior) ÷ \|anterior\|, com no máximo quatro casas decimais, e é omitida quando o valor anterior é 0; “-” quer dizer que não há valor anterior. O **Texto do rótulo** não vale para esta linha; **Mostrar** e **Fonte**, sim.

Ao contrário do cartão de medida e do medidor, o cartão de tendência de KPI só usa a unidade e as casas decimais de **Valor de marcação**. A janela **Formato** do campo de **Valor real** não muda o que o cartão mostra. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/).

## Interação

O cartão não reage a cliques: não aplica o filtro cruzado aos outros componentes, não detalha, não abre **Ver detalhes** e não tem menu do ponto de dados. Em **Ações** há só **Atualização de dados** e **Eventos** (pré-busca e pré-execução); não há configurações de **Interações**.

## Quando faltam dados do último período

Se o último período devolvido tiver meta, mas não tiver valor real, o cartão pode mostrar um real anterior e a meta dele com a data do último período. Confira a data e o valor real juntos em **Mais › Prévia dos dados**, no menu do componente. Filtre só os períodos encerrados ou use uma tabela para deixar claro que o valor falta; não trate o número em destaque como o resultado do último período. O mês corrente, ainda carregado em parte, também não se compara diretamente com um mês fechado, a não ser que a pergunta seja essa.

::: details Ao abrir relatórios feitos antes da versão 10.00
- As configurações de estilo salvas e a **Meta fixa** agora valem quando o relatório é aberto. As versões anteriores voltavam aos padrões na reabertura, e por isso esses cartões podem mudar de aparência.
- Um cartão que nunca salvou o próprio **Texto do rótulo** agora mostra *Meta*, em vez de *Rótulo da meta*.
:::

Para um agregado do período inteiro selecionado, use um [cartão de medida](/documentation/Visualization/Measure/). Quando os leitores precisam de um eixo completo e de examinar a tendência com exatidão, use um [gráfico de linhas](/documentation/Visualization/Line-Chart/).
