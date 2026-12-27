---
source: c4b9e0cc04
title: Calendário
description: Mostre uma medida diária em uma grade de calendário. Trata dos campos de data, do layout, do intervalo exibido, da escala de cores por valor e de como aparecem os dias vazios e o zero.
---

# Calendário

O gráfico de calendário mostra uma medida dia a dia e deixa ver padrões por dia da semana, períodos de maior movimento e lacunas. É útil para vendas diárias, incidentes ou presença. Se o que importa é a variação exata entre datas, use um gráfico de linhas.

## Preencher com dados diários

1. Adicione **Componentes › Gráficos › Distribuição e correlação › Gráfico de calendário** (o calendário novo mede 800 × 260 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha em **Data** um campo de data no nível de dia e, em **Medida**, a métrica diária.
3. Em **Filtros**, defina o período a exibir. Se precisar, acrescente valores de apoio em **Dicas**.
4. Deixe **Cor** vazia quando a cor deve representar a medida.

**Data** lista só os campos no nível de dia que têm um formato de data no modelo. Campos no nível de mês ou de segundo não são oferecidos. Se o modelo não tiver nenhum campo assim, o seletor mostra *Não há campo de data válido no modelo de análise*. Quando vários campos têm o mesmo nome, a lista acrescenta a hierarquia, por exemplo *Day › Day* e *Date hierarchy › Day*. Se houver vários registros no mesmo dia, vale a agregação da medida. Confira se o campo de data e o tratamento de fuso horário na origem seguem o dia como a empresa o conta.

![Gráfico de calendário no modo de visualização: Net Sales diário de 2025 com Colorir por valor e a escala de cores do dia mais baixo ao mais alto](../images/current/calendar-daily-sales.jpg)

## Layout e intervalo

Tudo em **Estilo › Área de plotagem**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Layout** | **Automático** usa, entre **Horizontal** e **Vertical**, o que der células maiores. Na vertical, os anos ficam lado a lado. | Automático nos calendários novos; Horizontal nos relatórios de versões anteriores |
| **Intervalo exibido** | **Ano inteiro** desenha cada ano completo. **Intervalo dos dados** desenha do primeiro ao último dia com dados: um único calendário se o período for de um ano ou menos (mesmo na virada do ano); caso contrário, uma linha por ano. | Intervalo dos dados nos calendários novos; Ano inteiro nos relatórios de versões anteriores |
| **Separador dos meses** | Linha entre os meses. | 1 px, cinza, contínua |
| **Borda da célula** | Borda da célula de cada dia. | 1 px, cinza-claro, contínua |
| **Cor de fundo da célula** | Cor dos dias sem valor. | Transparente nos calendários novos; branca nos relatórios de versões anteriores |
| **Colorir por valor** | Colore as células conforme a medida e mostra uma escala de cores; veja abaixo. Desativado: todos os dias com valor têm a mesma cor. | Ativado nos calendários novos; desativado nos relatórios de versões anteriores |

As células são sempre quadradas: o lado é a menor das duas medidas possíveis, em pixels inteiros, com no máximo 40 px. O calendário fica centralizado na horizontal e alinhado ao alto do componente. Se as células ficarem pequenas demais, reduza o período ou aumente o componente.

Os grupos **Ano**, **Mês** e **Dia da semana** têm, cada um, **Mostrar** e **Fonte**. Em células pequenas, os rótulos dos meses passam a aparecer de dois em dois, depois só no começo dos trimestres (janeiro, abril, julho e outubro) e por fim somem; os dos dias da semana ficam só na segunda, na quarta e na sexta e depois somem. Eles voltam quando você aumenta o componente. Com vários calendários e os rótulos de ano desativados, o primeiro rótulo de mês de cada calendário traz o ano, por exemplo *Jan 2025*.

## Cores

Com **Colorir por valor** ativado e sem campo em **Cor**:

| Dados | Escala |
| --- | --- |
| Valores positivos | Da primeira cor da paleta do relatório (maiores valores) até essa cor misturada com 85% de branco (menores). |
| Valores negativos e positivos | Divergente e simétrica em torno de 0: vermelho para os negativos, cinza-claro no 0 e a cor da paleta para os positivos. As extremidades trazem ±máx. |
| Todos os valores ≤ 0 | Quanto mais negativo, mais forte o vermelho. |
| Nenhum valor, ou todos iguais | Uma única cor. |

Se um dia dominar as cores, examine o valor dele antes de tratar as outras células, mais claras, como sem importância.

A escala de cores embaixo do gráfico tem rótulos no formato da medida, por exemplo *24K* ou *5,686.77*, e um marcador mostra o valor sob o mouse. Em um componente estreito, a barra da escala encolhe e perde os rótulos das extremidades; uma legenda por segmentos perde itens a partir do fim e mostra *+N*. Para mudar a paleta, veja [Cores e esquemas de cores](/documentation/Visualization/Colors/). Não há configurações separadas para a cor mínima e a máxima.

Quando há um campo em **Cor**, valem as cores dele, e **Colorir por valor** não tem efeito, mesmo que continue ativado. A legenda explica as cores, mas não pode ser clicada:

- com uma medida: uma barra em gradiente, com o nome do campo no lado dos valores baixos;
- com regras de cor: as cores das regras em uso e *Outros valores*;
- com uma dimensão: os membros e as cores deles.

## Dias vazios, zero e dicas

Um dia com valor 0 é uma célula colorida. Um dia sem valor, porque a consulta não devolve nada para ele ou devolve nulo, mostra o fundo da célula. Antes de ler um fim de semana em branco como queda, verifique se o modelo devolve zero para o dia e se os filtros não o excluíram.

A dica mostra a data com o dia da semana, por exemplo *2025-03-26 qua.*, e o valor. Em um dia sem valor, mostra *‹data› ‹dia da semana›* e *‹medida› Sem dados*. **Estilo › Dica de ferramenta › Mostrar dica de ferramenta** (ativado por padrão) permite desativar as dicas.

Um clique em um dia filtra os outros componentes da página; o dia selecionado ganha um contorno escuro de 2 px até a seleção ser desfeita. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- As células agora são quadradas. Os calendários com células esticadas (por exemplo, 18,4 × 28 px) mudam de aparência.
- Os dias com valor 0 são coloridos, em vez de ficar em branco.
:::
