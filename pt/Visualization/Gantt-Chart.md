---
source: ffc2db6c44
title: Gantt
description: Desenhe cada tarefa como uma barra da data de início à data de fim, para planos de projeto e programações de produção e de turnos. Trata das caixas de campos, da leitura das datas e do progresso, dos marcos, dos grupos, da escala de tempo e do zoom.
---

# Gantt

No gráfico de Gantt, cada tarefa ocupa uma linha, com uma barra que vai da data de início à data de fim sobre um eixo de tempo. Use-o para planos de projeto, programações de produção e de turnos, janelas de manutenção e tudo o mais que tenha início e fim. Uma tarefa que acontece várias vezes, como uma máquina que processa vários pedidos, tem várias barras na mesma linha.

O gráfico está em **Componentes › Gráficos › Outros**. Um gráfico novo mede 720 × 360 px.

![Gráfico de Gantt com a programação de produção de uma fábrica de biscoitos de 1 a 13 de setembro de 2025: uma linha por máquina, em grupos Line A - Sandwich, Line B - Crackers e Packing, uma barra por dia de produção colorida por produto e fins de semana sombreados; a dica da barra de Oil Sprayer em 4 de setembro mostra Início, Fim, Duração de 1 dia, Line e Product](./images/gantt-production-schedule.png)

## Montar o gráfico

1. Adicione **Gráfico de Gantt** à página.
2. Preencha as caixas da aba **Dados**: arraste campos do painel **Modelo de análise** ou clique no **+** embaixo de uma caixa e escolha um campo. O gráfico é desenhado assim que **Tarefa** e **Início** estão preenchidos.
3. Adicione um filtro para o período que você quer ver. Cada linha da consulta é uma barra; sem filtro, um gráfico de vários anos pode ficar lento e difícil de ler.

| Caixa | O que pôr | O que faz |
| --- | --- | --- |
| **Tarefa** | Uma dimensão, como Task, Order ou Machine | Uma linha por membro. As linhas de dados com a mesma tarefa (e os mesmos grupos) ficam em uma só linha do gráfico, com uma barra por período. |
| **Início** | Um campo de data | Onde cada barra começa. Obrigatório. |
| **Fim** | Um campo de data | Onde cada barra termina. Sem ele, todas as tarefas são desenhadas como marcos. |
| **Grupo** | Até duas dimensões, como Project e Phase | As tarefas aparecem abaixo do seu grupo, cuja linha pode ser recolhida. |
| **Progresso** | Uma medida | A parte concluída de cada barra, em tom mais escuro. Veja [Progresso](#progress). |
| **Cor** | Uma dimensão, como Status ou Owner | Colore as barras por membro e acrescenta uma legenda acima do gráfico. Sem ela, todas as barras usam a primeira cor da paleta. |
| **Colunas extras** | Dimensões, como Owner ou Status | Aparecem como colunas à direita do nome da tarefa. |
| **Dicas** | Campos | São acrescentados à dica de cada barra. |
| **Eixo de tempo** | Um campo de data | Opcional. Permite que um filtro **Data** da página definido como **Eixo temporal** filtre o gráfico; veja [Data](/documentation/Visualization/Datepicker/). Não é desenhado. |
| **Filtros** | Campos | Limitam os dados deste gráfico. Veja [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/). |

![Aba Dados do gráfico de Gantt da programação de produção: Tarefa é Machine, Início e Fim são o campo Date, Grupo é Line, Cor é Product, e Filtros contém Date](./images/gantt-data-tab.png)

## Como as datas são lidas

O início e o fim são lidos como dias do calendário. O fuso horário não desloca a data: uma tarefa que começa em 3 de março começa em 3 de março para todos os leitores.

| O campo contém | Início | Fim |
| --- | --- | --- |
| Dias | Aquele dia | Aquele dia; a barra o inclui |
| Meses, trimestres ou anos | O primeiro dia do período | O último dia do período |
| Texto em forma de data: `2025-03-01`, `2025/3/1`, `20250301`, `2025-03`, `2025 Q1`, `2025` | Como acima | Como acima |

- Uma linha cujo início não pode ser lido, como um valor vazio, *TBD* ou 30 de fevereiro, não é desenhada. Se faltarem barras, confira o número de linhas em uma tabela.
- Uma linha cujo fim está vazio ou não pode ser lido é desenhada como marco no dia de início.
- Um fim anterior ao início troca de lugar com ele.
- Uma tarefa que começa e termina no mesmo dia tem a largura de um dia. A **Duração**, na dica, conta o primeiro e o último dia: de 1 a 3 de março são 3 dias.

Ponha os campos que você tem em **Início** e **Fim** como estão. Se o modelo só tiver a data de início e uma duração em dias, crie antes, no modelo, uma coluna de data para o fim: as caixas aceitam campos de data, não medidas.

## Marcos

Um marco é desenhado como um losango no seu dia. Para mostrar marcos e tarefas juntos, deixe vazia a data de fim nas linhas dos marcos: cada linha sem fim vira um losango, e as outras continuam como barras. Para desenhar só marcos, deixe **Fim** vazio.

## Progresso

Ponha uma medida como *% Complete* em **Progresso**. A parte clara da barra é o tempo planejado; a parte mais escura, a partir da esquerda, é o que já foi feito, e a porcentagem vem escrita depois da barra.

A leitura do valor depende do formato da medida:

| Formato da medida | O valor 0,6 é | O valor 60 é |
| --- | --- | --- |
| Porcentagem (mostra *60%*) | 60% | 6000%, desenhado como 100% |
| Qualquer outro | 0,6% | 60% |

Valores abaixo de 0 são desenhados como 0%, e os acima de 100%, como 100%. Se todas as barras parecerem cheias ou vazias, confira o formato da medida em **Formato**, no menu dela. As linhas de grupo não mostram progresso.

## Eixo de tempo

**Estilo › Gráfico de Gantt › Escala de tempo** define como as datas se distribuem:

| Escala de tempo | Comportamento |
| --- | --- |
| **Automática** (padrão) | O período inteiro cabe na largura do gráfico. O cabeçalho mostra dias, semanas, meses, trimestres ou anos, o que couber, com os meses ou os anos acima. |
| **Dia**, **Semana**, **Mês**, **Trimestre**, **Ano** | Todas as células têm a mesma largura. Se o período não couber, a área de tempo rola na horizontal e se abre no dia de hoje, quando ele está no período. |

- Mantenha **Ctrl** pressionado e gire a roda do mouse sobre a área de tempo para ampliar ou reduzir. Um clique duplo no cabeçalho de tempo volta a mostrar o período inteiro. O zoom não é salvo.
- As semanas começam na segunda-feira. Quando o cabeçalho mostra dias, os fins de semana ficam sombreados.
- A **Linha de hoje** é uma linha vermelha tracejada na data de hoje do computador do leitor. Ela só aparece quando hoje está no período do gráfico.
- Com muitas linhas, o gráfico rola na vertical, e o cabeçalho e as colunas das tarefas ficam no lugar.

## Linhas, grupos e colunas

- As tarefas são ordenadas pela data de início, e os grupos, pelo início mais cedo entre as suas tarefas. Para listar as tarefas pelo nome, escolha **Ordenar › Ascendente** ou **Descendente** no menu do campo **Tarefa**.
- A linha de um grupo mostra o nome em negrito e um traço cinza fino, do início mais cedo ao fim mais tardio do grupo. Clique no nome para recolher ou expandir o grupo. Ele continua recolhido até a página ser recarregada.
- A coluna das tarefas e as colunas extras têm a largura do texto mais longo de cada uma, somando no máximo 40% da largura do gráfico. O texto que passa disso é cortado com reticências; passe o mouse sobre ele para lê-lo inteiro.

## Configurações de estilo

Em **Estilo › Gráfico de Gantt**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Escala de tempo** | Veja [Eixo de tempo](#time-axis). | **Automática** |
| **Linha de hoje** | Linha vermelha tracejada no dia de hoje. | Ativado |
| **Rótulos de dados** | Porcentagem de progresso depois de cada barra. Sem um campo em **Progresso**, nada aparece. | Ativado |
| **Altura da linha** | Altura de cada linha, 16–80 px. As barras ocupam 60% dela. | 28 |
| **Fonte** | Fonte, tamanho e cor dos nomes das tarefas, das colunas e do cabeçalho de tempo. | 12 px |

O título, o fundo, a borda e a barra do componente se configuram como nos outros gráficos.

## Interação

- **Dica**: passe o mouse sobre uma barra para ver a tarefa, o início, o fim, a duração e o progresso e, depois, os campos de grupo e de cor e os de **Dicas**. Quando **Início** e **Fim** usam campos de mesmo nome, como no exemplo, as linhas da dica se chamam *Início* e *Fim*. Um marco não tem fim nem duração.
- **Clique em uma barra** para filtrar os outros componentes da página por aquela tarefa e aquele período; as outras barras ficam esmaecidas. Clique de novo na mesma barra para retirar o filtro. Com **Ctrl** pressionado, você seleciona várias barras. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).
- **Exportar**, no menu do componente, salva o gráfico como imagem ou os dados em Excel.

## Limites

- Cada combinação de tarefa e período é uma linha da consulta, e a consulta é cortada em **Máx. registros de consulta** da página. Veja [Configurações da página](/documentation/Visualization/Size-Display/).
- O gráfico de Gantt não está em **Alternar gráfico**, e os outros gráficos não podem ser convertidos nele.
- Não há setas de dependência nem caminho crítico, e não dá para arrastar as barras para mudar as datas: o gráfico mostra os dados como estão na origem.

Veja também: [Escolher um gráfico](/documentation/Visualization/Choose-a-Chart/) · [Lista rolante](/documentation/Visualization/Wallboard/#scroll-list) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
