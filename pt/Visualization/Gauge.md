---
source: c166f26fb6
title: Medidor
description: Mostre um valor em uma escala, com ou sem meta. Trata de como o intervalo é escolhido, de como a meta é desenhada, do formato dos números, das marcas e da dica.
---

# Medidor

O medidor mostra um valor em uma escala, com ou sem uma meta. Ele é útil quando a escala tem um intervalo que faz sentido para o negócio, como a utilização da capacidade. Para comparar várias categorias, um [gráfico bullet](/documentation/Visualization/Bullet-Chart/) costuma aproveitar melhor o espaço.

## Montar um medidor de desempenho

1. Adicione **Componentes › Gráficos › Cartões e KPI › Medidor** (o medidor novo mede 320 × 240 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha em **Medida** a métrica com o valor real.
3. Defina a escala e a meta, com medidas ou com números fixos (veja abaixo).
4. Só use **Séries** se precisar de um medidor por categoria, por exemplo Region.
5. Aplique **Filtros** para que o valor real, os limites e a meta se refiram à mesma população e ao mesmo período.

| Caixa | O que recebe |
| --- | --- |
| **Séries** | Dimensão opcional: um medidor por membro. |
| **Medida** | O valor real (ponteiro e valor central). |
| **Valor mínimo**, **Valor máximo**, **Meta** | Medidas opcionais para as extremidades da escala e para a meta, por exemplo uma medida de capacidade. O título automático não as cita. |
| **Eixo de tempo** | Campo de data opcional, para um filtro **Data** da página que filtre pelo eixo de tempo. |
| **Filtros** | Filtros do componente. |

A meta e o máximo da escala são coisas diferentes: a meta pode ser 80, e a escala de capacidade ir até 100. Em medidas de porcentagem, use em tudo a unidade em que o valor é guardado, por exemplo 0.8 e 1 para uma taxa guardada como decimal.

## Definir a escala e a meta

Os números fixos ficam na aba **Estilo**: **Eixo de escala › Valor mínimo** e **Valor máximo** e **Valor alvo › Meta**. Cada valor vem da primeira fonte disponível:

| Valor | 1ª | 2ª | 3ª |
| --- | --- | --- | --- |
| Mínimo e máximo (cada extremidade em separado) | Medida em **Dados** | Número em **Estilo › Eixo de escala** | Automático |
| Meta | Medida em **Dados › Meta** | Número em **Estilo › Valor alvo › Meta** | Nenhuma |

Você pode fixar uma extremidade e deixar a outra automática. As extremidades são arredondadas: com duas casas decimais quando o intervalo é menor que 1, com uma casa quando é menor que 5 e, acima disso, para números inteiros. Um 0 salvo continua 0.

Se você definir um mínimo ou um máximo (como número ou medida) e o máximo não for maior que o mínimo, o medidor não é desenhado, e o componente mostra *O valor máximo deve ser maior que o valor mínimo.* Um intervalo automático nunca mostra essa mensagem.

### Intervalo automático

A extremidade que você não define é calculada uma só vez para todos os medidores do componente:

| Dados | Intervalo |
| --- | --- |
| Valores positivos | De 0 ao maior entre (maior valor real × 2) e (maior meta × 1,1), arredondado para cima até 1; 1,2; 1,5; 2; 2,5; 3; 4; 5; 6; 8 ou 10 × uma potência de dez. Um valor real de 707.090 sem meta dá 0–1.500.000. |
| Medida de porcentagem, com todos os valores e metas entre 0 e 1 | 0–100% |
| Valores negativos | Mínimo = −(2 × o módulo do menor valor), arredondado; máximo como acima, ou 0 se nenhum valor for positivo. |
| Todos os valores são 0, ou não há números | 0–1 |

Como as metas entram na conta, a meta sempre cai dentro do arco. Sem meta e sem máximo, o ponteiro costuma ficar perto do meio do arco. Defina **Valor máximo** quando a escala tiver um significado para o negócio, e dê o mesmo intervalo a vários medidores quando os leitores forem compará-los: em escalas diferentes, o ângulo do ponteiro não serve de comparação. Um valor fora de um intervalo fixo é motivo para conferir os dados e a escala escolhida, não para aumentar automaticamente o máximo.

## Como a meta é desenhada

- Um traço curto cruza o arco na posição da meta, na cor definida em **Valor alvo › Fonte**.
- O valor da meta fica escrito logo fora do arco, no ângulo da meta. Se faltar espaço, todos os medidores encolhem até 15%; se ainda não bastar, o rótulo passa para dentro do arco.
- Uma meta fora do intervalo é desenhada na extremidade do arco como um traço esmaecido, e o rótulo ganha › (acima do máximo) ou ‹ (abaixo do mínimo).

![Medidor no modo de visualização: Gross Margin Rate de 40.85% em uma escala fixa de 0 a 60%, com o traço da meta de 45% e o rótulo fora do arco](../images/current/gauge-target.jpg)
- Uma meta digitada é escrita no formato do valor principal: ao lado de 40.97%, uma meta de 0.3 aparece como 30.00%.
- Sempre que há meta, o rótulo aparece.

## Formatar o medidor

| Grupo do Estilo | Opções | Padrões |
| --- | --- | --- |
| **Tema** | **Tema padrão**, **Tema básico**, **Tema A**. O semicírculo do Tema padrão fica centralizado na vertical na área de cada medidor. É o estilo de desenho do medidor, separado do [tema do relatório](/documentation/Visualization/Report-Themes/). | **Tema padrão** |
| **Posição e tamanho** | Deslocamento **Horizontal** e **Vertical** (−30 a 50%), **Escala** (90–300%). | 0, 0, 100% |
| **Nome da série** | **Mostrar** o nome da série, **Fonte**. | – |
| **Valor da métrica** | **Mostrar**, **Cor do ponteiro**, **Fonte**. | – |
| **Valor alvo** | **Meta** (número fixo), **Fonte** (também define a cor do traço da meta). | – |
| **Eixo de escala** | **Valor mínimo**, **Valor máximo**, **Cor do eixo**, **Marcas principais**, **Marcas secundárias**, **Rótulos das marcas**, **Fonte**, **Unidades de exibição**, **Casas decimais**. | **Marcas principais** e **Marcas secundárias** desativadas; **Rótulos das marcas** ativados nos medidores novos e desativados nos relatórios mais antigos |

### Formato dos números

O valor central e a meta são formatados na caixa de diálogo de formato de dados: em **Dados**, clique em ⋮ na medida de **Medida** (ou de **Meta**) e escolha **Formato**. Os medidores novos começam com a unidade **Automático** e 2 casas decimais, e assim 11.086.000 aparece como *11.09M*; com **Automático**, todos os medidores do componente usam a mesma unidade, escolhida pelo maior valor. Uma meta digitada em **Estilo** é escrita no formato do valor. Veja [Formato de dados](/documentation/Visualization/Display-Units/#data-format).

**Eixo de escala › Unidades de exibição** e **Casas decimais** formatam só os rótulos das marcas. Com **Automático**, as marcas usam uma única unidade, escolhida pelo intervalo, ou mantêm a unidade do formato de dados, se houver uma. Porcentagens nunca são abreviadas.

Um medidor de uma versão anterior mantém as unidades de exibição e as casas decimais que tinha na aba Estilo; a caixa de diálogo **Formato** já abre com elas preenchidas.

Em uma medida de porcentagem, os rótulos das marcas mostram 20%, 40%… Quando os rótulos vizinhos se sobreporiam no tamanho atual, a escala usa menos segmentos (10, depois 5, 4, 2 ou 1). Em medidores muito pequenos, os rótulos ainda podem encostar no valor central ou em um rótulo de meta que passou para dentro do arco.

## Dica

Com o mouse sobre um medidor, a dica mostra a medida e depois:

| Linha | Conteúdo |
| --- | --- |
| **Meta** | A meta digitada ou vinda de uma medida, com “(fora do intervalo)” quando está fora da escala. |
| **Taxa de atingimento** | Valor real ÷ meta, em porcentagem com uma casa decimal. Não aparece quando a meta é 0. |
| **Diferença** | Valor real − meta, com sinal + ou −, no formato da meta. |

As medidas de **Valor mínimo** e **Valor máximo**, se houver, também aparecem. Veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/).

## Falta de dados

Quando nenhum medidor tem um número, por exemplo porque os filtros excluem tudo, o componente mostra a mensagem de falta de dados em vez de um medidor vazio de 0 a 1. Um medidor com valor 0 é desenhado normalmente. Veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os medidores sem intervalo definido usam o novo intervalo automático, e por isso a posição do ponteiro e o preenchimento mudam.
- A meta agora é desenhada como um traço que cruza o arco, com o rótulo do lado de fora.
:::
