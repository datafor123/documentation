---
source: a2807812b1
title: Filtros de data relativa
description: Filtre por períodos que acompanham a data de hoje ou um componente Data, no próprio componente Data, nos filtros de lista e nos filtros de componente, e monte regras relativas personalizadas.
---

# Filtros de data relativa

Um período relativo, como *Mês passado* ou *Ano até hoje*, é calculado a partir da data atual de quem lê, sempre que o relatório abre ou se atualiza. Ninguém precisa mudar a data do relatório à mão.

Você pode usar períodos relativos em três lugares:

| Onde | Configuração | Para que serve |
| --- | --- | --- |
| Componente **Data** | **Valor padrão › Relativo** | Um intervalo de datas ou período que quem lê ainda pode mudar. |
| **Menu suspenso**, **Caixa de lista**, **Grupo de botões**, **Rádio / Caixa de seleção** em um campo de ano, trimestre, mês, semana ou dia | **Valor padrão › Relativo** | Deixar pré-selecionado, em uma lista de membros, o período atual, o anterior ou o mais recente. |
| [Filtro do componente](/documentation/Analysis/Component-Level-Filtering/#relative-dates) | **Dados › Filtros › +** e depois **Tipo de filtro › Relativo** | Uma regra fixa em um gráfico, como *os últimos 12 meses*, contada a partir de hoje ou do período escolhido em um componente Data. Veja [Filtros relativos de componente](#relative-component-filters). |

## Períodos prontos

Cada nome corresponde a um intervalo exato:

| Grupo | Períodos prontos (seleção de intervalo) |
| --- | --- |
| Período atual | Hoje, Semana até hoje, Mês até hoje, Trimestre até hoje, Ano até hoje, Este ano até o mês passado |
| Recentes | Ontem, Últimos 7 dias, Últimos 15 dias, Últimos 30 dias, Mês passado, Últimos 2 meses, Últimos 6 meses, Últimos 365 dias |
| Meses e anos do calendário | Este mês, Este trimestre, Este ano até este mês, Últimos 2/3/6/12/24/36 meses do calendário, Este ano, Ano passado, Últimos 2/3/10 anos |

- **Os últimos N dias, meses ou anos** incluem hoje: em 9 de outubro de 2026, *Últimos 7 dias* vai de 3 a 9 de outubro, e *Últimos 365 dias*, de 10 de outubro de 2025 a 9 de outubro de 2026.
- **Os últimos N meses do calendário** são meses inteiros, enquanto *Últimos 365 dias* é uma janela móvel, e *Mês até hoje* é o mês atual até hoje. Confira o intervalo mostrado ao lado de cada opção.
- No componente Data, a lista mostra o intervalo que cada opção produz hoje; você pode conferi-lo antes de salvar.

![Em 9 de outubro de 2026: Últimos 7 dias é 3–9 out, Excluir hoje dá 2–8 out, Mês até hoje é 1º–9 out, Mês passado é setembro, Últimos 3 meses do calendário vai de julho a setembro, Últimos 365 dias começa em 10 out 2025, e os últimos 7 dias deslocados 1 ano para trás são 3–9 out 2025](./images/relative-date-windows.svg)

![Períodos relativos prontos com os intervalos calculados](../Visualization/Filters/images/date-relative-presets.png)

## Regras personalizadas

No fim de toda lista relativa, **Personalizado…** monta uma regra por partes:

- **Direção**: **Anteriores**, **Seguintes** ou **Atual** para um intervalo; **Atual**, **Para trás** ou **Para frente** para um único período.
- **Número e unidade**: 1–9999 dias, semanas, meses, trimestres ou anos; a unidade nunca é mais fina que o campo.
- **Móvel** (exatamente N unidades para trás a partir de hoje) ou **Calendário** (unidades inteiras). Não é oferecido para dias, que sempre contam para trás a partir de hoje. Para **Atual**, no intervalo: **Até hoje** ou **Período inteiro**.
- **Incluir hoje** / **Excluir hoje** (ou a semana, o mês… atual, em unidades de calendário).
- **Mais › Deslocar para trás**: move o intervalo inteiro para trás, por exemplo *os últimos 7 dias, um ano atrás*.

![Regra personalizada: Anteriores 7 dias, Incluir hoje, Deslocar para trás 1 ano](../Visualization/Filters/images/date-custom-shift-back.png)

Exemplos:

| Pergunta | Regra |
| --- | --- |
| Os últimos três meses completos | Anteriores · 3 · meses · Calendário · Excluir período atual |
| O mesmo mês do ano passado | Para trás · 12 · meses (período único) |
| Os últimos 7 dias, um ano atrás | Anteriores · 7 · dias · Incluir hoje · Deslocar para trás 1 ano |

## Filtros relativos de componente

Um filtro de componente **Relativo** (**Dados › Filtros › +** e depois **Tipo de filtro › Relativo**) mantém um período contado a partir de uma referência: hoje ou o período escolhido em um componente **Data** da mesma página. Escolha uma **Condição de tempo relativo** (**está no último**, **está neste**, **está no próximo**), um número e uma unidade e clique em **Aplicar**.

### Tempo de referência

![O Tempo de referência oferece a hora atual, todo o intervalo de um componente Data ou só o início ou o fim dele](./images/relative-filter-reference-time.png)

| Tempo de referência | A referência é |
| --- | --- |
| **(Hora atual)** | Hoje. Com a unidade hora, minuto ou segundo, a hora, o minuto ou o segundo atual. |
| Um componente **Data** de período único | O período selecionado nele: um dia ou uma semana, um mês, um trimestre ou um ano inteiro, conforme a granularidade do componente. |
| **Todo o intervalo de** um componente **Data** de intervalo | Todo o intervalo selecionado, por exemplo 1º–31 de agosto. É o padrão para um componente Data de intervalo. |
| **Início de** / **Fim de** um componente **Data** de intervalo | Só o primeiro ou o último período do intervalo. |

Quem lê muda o resultado ao mudar o componente Data; a regra do gráfico continua a mesma. Relatórios antigos que usavam um componente Data de intervalo sem escolher o início ou o fim mostram **Todo o intervalo de**.

### Como o período é contado

| Condição | Resultado |
| --- | --- |
| **está no último**, N unidades | As N unidades imediatamente antes da referência. |
| **está no último**, N unidades, **Incluir tempo de referência** | N unidades que terminam no fim da referência. |
| **está no próximo**, N unidades | As N unidades imediatamente depois da referência. |
| **está no próximo**, N unidades, **Incluir tempo de referência** | N unidades que começam no início da referência. |
| **está neste**, unidade | A semana, o mês, o trimestre ou o ano inteiro que contém a referência. |
| **está no último**, N unidades *do calendário* | N unidades inteiras antes da que contém a referência. Com **Incluir o período atual**: N unidades inteiras que terminam na atual, até o fim da referência. |
| **está no próximo**, N unidades *do calendário* | N unidades inteiras depois da que contém a referência. Com **Incluir o período atual**: do início da referência até o fim da (N−1)ª unidade depois dela. |

**Incluir tempo de referência** nunca acrescenta um período: a janela sempre tem N unidades e só se move para terminar ou começar com a referência. As unidades de calendário oferecem **Incluir o período atual** no lugar dessa opção.

![Com o componente Data em 1º–31 de agosto de 2025: último 1 mês é julho; com Incluir tempo de referência, é agosto; próximo 1 mês é setembro; últimos 3 meses do calendário com Incluir o período atual vai de junho a agosto; trimestre atual vai de julho a setembro; e próximo 1 mês a partir do início do componente Data vai de 2 de agosto a 1º de setembro](./images/relative-reference-period.svg)

Com **(Hora atual)** em 30 de outubro de 2026:

| Regra | Período |
| --- | --- |
| Últimos 7 dias | 23–29 de outubro |
| Últimos 7 dias, Incluir tempo de referência | 24–30 de outubro |
| Último 1 mês | 30 de setembro – 29 de outubro |
| Último 1 mês, Incluir tempo de referência | 1º–30 de outubro |
| Últimos 3 meses do calendário | Julho – setembro |
| Últimos 3 meses do calendário, Incluir o período atual | 1º de agosto – 30 de outubro |

- Um componente Data com granularidade **Mês** e agosto selecionado dá o mesmo resultado que um componente Data de intervalo por **Dia** em 1º–31 de agosto.
- As unidades oferecidas dependem do campo e nunca são mais finas que ele. Um campo de ano, trimestre, mês, semana ou dia oferece dias e unidades maiores; horas, minutos e segundos não aparecem, porque o campo não consegue restringir a menos de um dia inteiro. Um campo de hora oferece horas e unidades maiores (o padrão é horas), e um de minuto, minutos e unidades maiores (o padrão é minutos). Um campo de data e hora oferece todas as unidades.
- Os fins de mês são contados a partir do próprio dia, como nos períodos prontos: *próximo 1 mês* a partir de 29 de janeiro de 2024 é 30 de janeiro – 29 de fevereiro.
- O número de unidades é no mínimo 1.

![Últimos 3 meses do calendário com Incluir o período atual](./images/relative-filter-include-current-period.png)

### Horas e minutos

Em uma hierarquia de tempo que chega a horas ou minutos, um filtro relativo de componente no nível de hora ou minuto mantém uma janela móvel, como *as últimas 6 horas* ou *os últimos 30 minutos*. Com **(Hora atual)**, a referência é a hora ou o minuto atual: às 14:20, *está no último 6 horas* cobre 08:00–13:59 e, com **Incluir tempo de referência**, 09:00–14:59. O filtro é enviado ao banco de dados como um intervalo sobre a coluna de data e hora; por isso, o índice da coluna é usado.

Um componente Data com granularidade **Dia** também filtra os componentes cujo eixo de tempo é um nível de hora ou minuto: ao escolher 16 de dezembro, ficam as horas desse dia. Veja [Filtrar pelo eixo de tempo](/documentation/Visualization/Datepicker/#filter-by-time-axis).

## O que conferir

- **Ainda não há dados.** Um período relativo posterior à última data carregada não retorna dados. Em um filtro de lista, o período aparece em vermelho e riscado, mas continua aplicado; os gráficos dizem *Sem dados com os filtros atuais*, e o botão **Condições** do gráfico mostra o intervalo.
- **As semanas** começam no dia definido em **Configurações › Geral › Configuração do sistema › Modelagem › Primeiro dia da semana**.
- **Relatórios antigos**: *Últimos 7 dias* e os outros períodos *Últimos N* cobrem um dia a menos do que antes da versão 10.00, e *Ano passado*, *Mês passado*, *Trimestre passado*, *Este ano até o mês passado* e *Ano até hoje* foram corrigidos em casos extremos.
- **Filtros relativos de componente antigos** podem retornar um período um pouco diferente: *Incluir tempo de referência* agora cobre exatamente N unidades (um dia a menos que antes); uma unidade de calendário não é mais deslocada por uma opção de inclusão que ficava oculta nesse caso; uma contagem de 0 vale como 1; e *últimas N horas* em relação à hora atual termina na hora atual, e não à meia-noite.
- **Unidades de hora em campos de dia**, salvas em relatórios antigos, continuam funcionando, mas filtram dias inteiros, como sempre fizeram. Troque-as por dias.
- **Fusos horários**: as datas fixas de um componente Data são salvas como datas do calendário; quem lê em outro fuso vê as mesmas datas. As datas de relatórios salvos antes são convertidas quando o relatório abre; salve o relatório uma vez para gravá-las no novo formato.
- **O valor da URL prevalece**: um valor padrão passado na URL substitui o padrão relativo no primeiro carregamento.
- **Os filtros de lista** e os componentes **Data** de período único que filtram por um campo também oferecem **Período mais recente**, o último período que tem dados. Ele não acompanha a data de hoje; veja [Período mais recente nos filtros de lista](/documentation/Visualization/List-Box/#latest-period) e [no componente Data](/documentation/Visualization/Datepicker/#latest-period).

Veja também: [Data](/documentation/Visualization/Datepicker/) · [Menu suspenso, caixa de lista, botões e rádio](/documentation/Visualization/List-Box/) · [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
