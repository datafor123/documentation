---
source: d8f0f513e9
title: Matriz de calor
description: Cruze duas dimensões e compare uma medida pela cor das células. Trata dos esquemas de cores, do intervalo e do ponto médio, da normalização, das faixas, das células, dos rótulos, da ordem dos eixos e da legenda de cores.
---

# Matriz de calor

A matriz de calor cruza duas dimensões e usa a cor da célula para comparar uma medida. Com ela você encontra padrões entre região e produto, dia e hora ou equipe e categoria de indicador. É nova na versão 10.00.

## Montar as vendas por região e categoria

1. Em **Componentes › Gráficos › Distribuição e correlação**, adicione **Matriz de calor** e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Region em **Eixo X**, Category L1 em **Eixo Y** e Net Sales em **Medida**, ou os campos equivalentes do seu modelo.
3. Em **Filtros**, defina Year = 2025. Cada célula passa a ter as vendas de uma região em uma categoria.
4. Se precisar, acrescente campos em **Dicas**. Confira os valores antes de escolher a escala de cores.

![Matriz de calor com Region, Category L1 e Net Sales](../images/current/heat-matrix-data.jpg)

Cada caixa aceita um campo. Não há caixa **Cor**: a cor vem sempre da medida e da escala de cores. O eixo X aceita [detalhamento](/documentation/Analysis/Drill-down/); o eixo Y, não. Se for limitar as linhas, prefira o eixo X: no eixo Y, o limite guarda os primeiros itens de cada membro de X, e a matriz fica irregular.

A matriz nova mede 400 × 300 px, mostra o nome do eixo X e tem as **Unidades de exibição** dos rótulos de dados em **Automático**.

## Escolher o que as cores comparam

Abra **Estilo › Escala de cores › Normalizar**.

| Modo | O que quer dizer a célula mais escura |
| --- | --- |
| **Geral** (padrão) | Valor alto em relação a todas as células. Use para comparar valores absolutos. |
| **Por linha** | Valor alto dentro da própria linha. No exemplo, a região mais forte de cada categoria. |
| **Por coluna** | Valor alto dentro da própria coluna. No exemplo, a categoria mais forte de cada região. |

A normalização só muda as cores. Com **Por linha** ou **Por coluna**, duas células igualmente escuras não têm necessariamente o mesmo valor, a legenda de cores mostra **Baixo**–**Alto**, e a dica continua trazendo o valor original. Se uma célula escura tiver um valor surpreendentemente pequeno, veja qual é o modo de normalização antes de supor um erro de cálculo, e só troque de modo se quiser mesmo mudar a pergunta da comparação.

![Opções de normalização da matriz de calor](../images/current/heat-matrix-normalize.jpg)

Com **Por linha**, os mesmos dados mostram East China como a célula mais escura em todas as linhas de categoria, embora as vendas de Home Care sejam muito menores que as de Personal Care & Beauty:

![Matriz de calor normalizada por linha: cada linha de categoria vai da cor da região mais baixa à da mais alta dessa mesma linha](../images/current/heat-matrix-by-row.jpg)

## Configurações da escala de cores

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Esquema de cores** | **Azul sequencial**, **Verde sequencial**, **Laranja sequencial**, **Roxo sequencial**, **Divergente (azul–branco–vermelho)**, **Divergente (vermelho–amarelo–verde)** ou **Personalizado**. | Azul sequencial |
| **Cor mínima**, **Cor média**, **Cor máxima** | Aparecem com **Personalizado**. Com a cor média transparente, o gradiente fica com duas cores. | Azul-claro, transparente, azul-escuro |
| **Intervalo** | **Automático**: do mínimo ao máximo dos dados. **Fixo**: o **Mínimo** e o **Máximo** que você informar (trocados entre si se estiverem invertidos). Só aparece com **Normalizar › Geral**. | Automático |
| **Ponto médio** | Valor que recebe a cor média. Aparece nos esquemas divergentes (ou em Personalizado com uma cor média) com **Normalizar › Geral**; também vale com um intervalo fixo. Vazio = a metade do caminho entre o mínimo e o máximo dos dados. | Vazio |
| **Faixas** | **Contínuo** ou de 3 a 9 faixas de cor. Os limites automáticos das faixas são arredondados para números fáceis de ler (1, 1,5, 2, 2,5, 3, 4, 5, 6 ou 8 vezes uma potência de dez). | Contínuo |
| **Cor de célula vazia** | Fundo das células sem valor, desenhado com listras diagonais claras. | Branco |

Use **Fixo** para que as cores continuem comparáveis entre gráficos ou entre estados do filtro. Só use um esquema divergente quando os valores se espalham em torno de um ponto médio com significado, como uma variação zero. Não dependa só do vermelho e do verde para indicar a situação.

## Deixar as células legíveis

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Células › Espaçamento** | Espaço entre as células, 0–8 px. | 1 px |
| **Células › Raio do canto** | 0–8 px. | 0 px |
| **Rótulos de dados › Mostrar** | Valores nas células. Os rótulos que não cabem na célula não são desenhados. | Desativado |
| **Rótulos de dados › Tamanho da fonte** | 8–20 px. | 11 px |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos gráficos novos |
| **Rótulos de dados › Contraste automático** | Texto branco nas células escuras e escuro nas claras, de acordo com as cores das faixas. | Ativado |
| **Ordem do eixo X**, **Ordem do eixo Y** | **Ordem da consulta**, **Nome crescente**, **Nome decrescente**, **Total crescente**, **Total decrescente**. O total é a soma da linha ou da coluna e só serve para ordenar. | Ordem da consulta |
| **Legenda de cores › Mostrar legenda de cores** | Mostra a que valores as cores correspondem. | Ativado |
| **Legenda de cores › Posição** | **Direita** ou **Abaixo**. | Direita |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Ativa ou desativa a dica ao passar o mouse. | Ativado |

O eixo Y vai de cima para baixo. Os rótulos do eixo X que se sobreporiam ficam ocultos; se os nomes forem longos, use **Eixo X › Rotacionar rótulos**.

## Como a matriz se comporta

- A dica lista o membro de X, o membro de Y, o valor da medida e os campos de **Dicas**.
- As células sem valor mostram *(Em branco)* na dica e não podem ser clicadas. Não são o mesmo que um zero medido.
- Os eixos nunca têm barra de rolagem: com muitos membros, as células diminuem. O limite de pontos de dados conta células.
- Não há aba **Análise** e, portanto, nem linhas de referência.

Veja também: [Calendário](/documentation/Visualization/Calendar-Chart/) · [Limite de linhas: os N primeiros e os N últimos](/documentation/Analysis/Top-Bottom-N/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/)
