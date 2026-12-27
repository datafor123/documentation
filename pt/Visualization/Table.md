---
source: b332d0db8a
title: Tabela
description: Monte uma tabela de dimensões e medidas, configure colunas, totais e layout, destaque valores com cores, barras de dados e ícones e faça uma tabela longa rolar sozinha em um monitor de parede.
---

# Tabela

Uma **Tabela** mostra como colunas os campos colocados em **Campos**, com uma linha para cada combinação de membros das dimensões. Quando uma dimensão também precisa ocupar as colunas, use uma [Tabela dinâmica](/documentation/Visualization/Pivot-Table/); quando as linhas devem se abrir nível a nível, uma [Tabela hierárquica](/documentation/Visualization/Hierarchy-Table/).

![Tabela com barras de dados em Net Sales, ícones em Gross Margin Rate e destaque na linha inteira onde Order Count passa de 3.000](./images/table-cell-elements.png)

## Montar uma tabela

1. Em **Componentes › Gráficos › Tabelas**, clique em **Tabela** e depois na tela. Uma tabela nova mede 480 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**.
3. Coloque os campos em **Campos**, na ordem em que as colunas devem aparecer, por exemplo *Region, Net Sales, Gross Margin Rate, Order Count*. Dimensões e medidas podem se misturar.
4. Se a tabela deve mostrar só parte dos dados, acrescente **Filtros**.

As linhas são agregadas: cada uma é uma combinação de membros das dimensões, e cada medida usa a própria agregação. A tabela só lista registros individuais se as dimensões dela os identificam.

O título padrão é *{measures} por {dimensions}* e acompanha as mudanças de campos até você editá-lo.

## Menu do campo

Passe o mouse sobre um campo em **Campos** e clique em **⋮**. Uma medida oferece:

![Menu do campo de uma medida em uma Tabela](./images/field-menu-measure.png)

| Item | O que faz |
| --- | --- |
| **Renomear** | Muda o cabeçalho da coluna. |
| **Top/Bottom N** | Mantém as N primeiras ou as N últimas linhas segundo uma medida. Em uma dimensão, **Agrupar o resto como «Outros»** acrescenta uma linha para os membros restantes. |
| **Ordenar** | Ordena pela coluna. Quem lê também pode clicar no cabeçalho. |
| **Mostrar total** | **Exibido** ou **Oculto**: se a medida aparece na linha de total. |
| **Agregação** | Muda a agregação, por exemplo *Média* em vez de *Soma*. |
| **Valores vazios como** | Mostra um marcador, como `-`, nas células vazias. Um 0 de verdade não é vazio. |
| **Formato** | Define o formato numérico da coluna. |
| **Cor da fonte**, **Cor de fundo**, **Barras de dados**, **Ícones** | Formatação condicional. Veja [Formatação condicional](/documentation/Visualization/Conditional-Colors/). |
| **Drill through** | Abre outro relatório ou uma URL a partir de uma célula. |

Um ícone de controles deslizantes no campo indica que ele tem configurações de dados, como uma agregação alterada, um limite de linhas ou **Valores vazios como**; passe o mouse sobre o ícone para vê-las.

## Estilo

A aba **Estilo** começa com **Estilo da tabela**, que define a aparência inteira com um clique. Veja [Estilos de tabela](/documentation/Visualization/Table-Styles/). Os outros grupos mudam partes isoladas:

| Grupo | Principais configurações |
| --- | --- |
| **Grade** | **Direção das linhas de grade** (Todas, Só horizontais, Só verticais, Nenhuma), **Linhas superior e inferior**, fundo das linhas ímpares e pares, cor ao passar o mouse, **Altura da linha**, **Largura padrão da coluna**, **Ajustar colunas à largura** |
| **Cabeçalho** | **Alinhamento do cabeçalho**, fundo, fonte, **Linha abaixo do cabeçalho**, **Quebra de texto** |
| **Conteúdo** | Fonte, **Quebra de texto**, **Alinhamento da coluna**, **Números de linha**, **Congelar colunas** |
| **Total geral** | **Total geral** ativado ou desativado, **Nome do total geral** (padrão *Total geral*), fundo, fonte, **Linha acima do total** |
| **Dados vazios** | A mensagem que aparece quando a consulta não retorna linhas |
| **Dica de ferramenta** | **Mostrar texto completo ao passar o cursor**: mostra o texto inteiro da célula quando ele está cortado |

O que vale saber sobre o layout:

- **Ajustar colunas à largura** (ativado nas tabelas novas) alarga as colunas que você não redimensionou até a tabela preencher o componente. As que você arrastou mantêm a largura. As tabelas mais largas que o componente não mudam.
- **Congelar colunas** (0–20) mantém as primeiras colunas no lugar durante a rolagem lateral. Se o número é maior que o de colunas que podem ser congeladas, ou se o componente é estreito demais, menos colunas são congeladas.
- **Alinhamento da coluna** lista cada coluna com o caminho completo do cabeçalho. As colunas ocultas pelo filtro atual guardam o alinhamento salvo.
- Quando as linhas não preenchem o componente, a linha de total fica logo abaixo da última; nos outros casos, permanece na base.
- As mudanças de estilo mantêm a posição da rolagem.
- O texto das células aparece como texto simples: o HTML contido nos dados não é interpretado.

## Rolagem automática

Diante de um monitor de parede, ninguém rola a tabela, e uma que tem mais linhas do que cabem esconde a parte de baixo. Ative **Ações › Reprodução › Rolagem automática**, e a tabela desce sozinha com o relatório em visualização. As [tabelas dinâmicas](/documentation/Visualization/Pivot-Table/) têm as mesmas configurações.

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Rolagem automática** | Desativado | Rola para baixo passo a passo. No fim, as últimas linhas ficam na tela por um intervalo, e a tabela recomeça do início. |
| **Intervalo (s)** | 3 | Tempo entre dois passos, no mínimo 1. |
| **Rolar por** | **Linha** | **Linha** avança uma linha por vez. **Página** avança uma tela inteira; uma linha cortada embaixo passa a ser a primeira da tela seguinte. |

<div align="left"><img src="./images/table-auto-scroll.png" alt="Aba Ações de uma tabela com o grupo Reprodução aberto: Rolagem automática ativada, Intervalo (s) 3, Rolar por Linha" width="280" /></div>

- Uma tabela cujas linhas cabem todas não se move.
- As linhas ainda não carregadas são buscadas pelo caminho; assim, a tabela percorre todas, até o limite de **Máx. registros de consulta** da página. Em um ranking, um **Top/Bottom N** no campo encurta a volta: com 60 linhas, 10 visíveis e rolagem por linha a cada 3 segundos, ela leva cerca de dois minutos e meio.
- A tabela pausa enquanto o ponteiro está sobre ela. Depois que alguém rola ou clica na tabela, ela espera 30 segundos e continua de onde está.
- No editor, a tabela não rola; use **Visualizar**. As situações em que a rolagem pausa ou não funciona são as mesmas de toda reprodução automática; veja [Criar um painel de parede](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Totais e limites

- **Totais.** Uma razão ou uma contagem distinta é recalculada para a linha de total e, por isso, não é igual à soma das linhas. Isso está correto; confira a definição da medida.
- **Resultados cortados.** Se o **Máx. registros de consulta** da página corta o resultado, um ícone de aviso no canto inferior direito mostra *Mostrando apenas as primeiras … de … linhas*. Acrescente um filtro ou um limite de linhas.
- **Formato numérico.** Defina o formato no campo ou no modelo; os marcadores de *Valores vazios como* não são exportados.

Veja também: [Estilos de tabela](/documentation/Visualization/Table-Styles/) · [Formatação condicional](/documentation/Visualization/Conditional-Colors/) · [Exportação](/documentation/Visualization/Export/)
