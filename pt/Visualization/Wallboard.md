---
source: ade1453900
title: Criar um painel de parede
description: Prepare um relatório para um monitor de parede, faça abas, dicas, tabelas, listas e textos passarem sozinhos e acrescente um relógio e uma lista rolante.
---

# Criar um painel de parede

Um painel de parede é um relatório feito para uma tela grande em que ninguém toca. Ele tem o tamanho da tela, atualiza os dados e percorre o próprio conteúdo sozinho. Qualquer relatório pode ser um; não existe um tipo de relatório à parte. Esta página trata de como montá-lo; [Modo TV e monitores de parede](/documentation/Visualization/TV-Mode/), de como mostrá-lo na tela.

## Preparar a página

Crie um relatório normalmente, clique em uma área vazia da tela e defina estas configurações da página. Veja [Configurações da página](/documentation/Visualization/Size-Display/).

| Configuração | Valor sugerido | Por quê |
| --- | --- | --- |
| **Tamanho da página** | Full HD 1920×1080 ou a resolução da tela | Textos e gráficos são montados no tamanho em que serão mostrados. |
| **Modo de exibição** | Ajustar à página | A página inteira preenche a tela, sem barras de rolagem. |
| **Atualização automática de página** | Ativado, a cada 60 segundos | Os números continuam atuais sem que ninguém recarregue a página. |

Ao [criar o link de compartilhamento](/documentation/Embedded/Share-link/) para a tela, marque **Abrir no modo TV**.

## Fazer o conteúdo passar sozinho

As abas, alguns gráficos, as tabelas, os textos e a Lista rolante podem percorrer o próprio conteúdo sozinhos. As configurações estão no grupo **Reprodução**, na aba **Ações** do componente.

| Componente | Configuração | Padrão | O que faz |
| --- | --- | --- | --- |
| [Abas](/documentation/Visualization/Multi-Tabbed-Page/#rotate-tabs) | **Alternar abas** | Desativado | Abre a próxima aba visível a cada intervalo e recomeça depois da última. |
| | **Intervalo (s)** | 5 | No mínimo 2. |
| | **Mostrar progresso** | Desativado | Uma linha fina sob a aba atual se preenche até a próxima aba abrir. |
| Gráficos | **Alternar dicas de ferramenta** | Desativado | Destaca os pontos de dados um a um e mostra as dicas deles. Veja [Alternar as dicas automaticamente](/documentation/Visualization/Tooltips-for-Chart-Components/#cycle-tooltips). |
| | **Intervalo (s)** | 3 | No mínimo 1; no mínimo 10 com **Filtrar ao alternar**. |
| | **Filtrar ao alternar** | Desativado | Cada ponto filtra os componentes vinculados como se tivesse sido clicado. |
| [Tabela](/documentation/Visualization/Table/#auto-scroll), Tabela dinâmica | **Rolagem automática** | Desativado | Rola para baixo quando as linhas não cabem e recomeça do início. |
| | **Intervalo (s)** | 3 | No mínimo 1. |
| | **Rolar por** | Linha | **Linha** avança uma linha por vez; **Página**, uma tela inteira. |
| [Texto](/documentation/Visualization/Text/#scrolling-text) | **Texto rolante** | Desativado | Faz o texto passar sem parar, por exemplo um aviso. |
| | **Direção**, **Velocidade** | Para a esquerda, Média | **Para a esquerda** serve para uma linha; **Para cima**, para várias linhas que não cabem; **Lenta**, **Média** ou **Rápida**. |
| [Lista rolante](#scroll-list) | **Rolagem automática** | Ativado | Move a lista para cima e volta ao início. |
| | **Intervalo (s)** | 3 | No mínimo 1. |
| | **Rolar por** | Linha | **Linha** avança uma linha por vez; **Página**, uma tela inteira. |

A reprodução funciona no relatório aberto por quem lê, em **Visualizar** e no modo TV. Não funciona durante a edição, no layout para celular nem em imagens exportadas e assinaturas. Ela pausa, e depois continua de onde parou, enquanto:

- o ponteiro está sobre o componente. Um ponteiro parado há 10 segundos não conta; assim, um mouse esquecido em cima de um monitor de parede não interrompe a reprodução;
- o componente está em uma aba que não está aberta, ou a aba do navegador está oculta;
- há uma caixa de diálogo aberta, por exemplo a de compartilhamento;
- alguém acabou de usar o componente: 30 segundos depois de clicar em um ponto de dados ou em uma linha ou de rolar uma tabela. Clicar em uma aba reinicia a alternância a partir dela.

### Tabela ou Lista rolante?

Use a [Lista rolante](#scroll-list) para um ranking com poucos valores: ela mostra a posição e uma barra de progresso, e nela cabe um número fixo de linhas. Use uma Tabela com **Rolagem automática** quando são necessárias várias colunas, formatação condicional ou uma linha de total.

## Relógio

O **Relógio** mostra a data e a hora atuais e se atualiza a cada segundo. Ele não precisa de dados.

| Configuração | Padrão | Opções |
| --- | --- | --- |
| **Formato** | `23:04:05` | `23:04:05`, `2026-12-11 23:04:05`, a data e a hora completas no idioma da interface (por exemplo *sexta-feira, 11 de dezembro de 2026 às 23:04*) ou **Personalizado** |
| **Padrão** | | O formato escrito por você; aparece quando **Formato** é **Personalizado**. Veja a tabela abaixo. |
| **Fuso horário** | **Dispositivo de exibição** | Qualquer fuso horário, por exemplo o de uma matriz em outro país |
| **Fonte** | 32 px | Fonte, tamanho e cor |
| **Alinhamento** | Ao centro | À esquerda, ao centro ou à direita |

A hora vem do relógio do computador ou da TV que mostra o relatório, não do servidor. Se esse relógio estiver errado, a hora mostrada também estará; por isso, deixe o dispositivo acertar o relógio automaticamente.

| Em um formato personalizado | Escreve |
| --- | --- |
| `YYYY`, `YY` | Ano: `2026`, `26` |
| `MM`, `M` | Mês: `03`, `3` |
| `DD`, `D` | Dia: `09`, `9` |
| `HH`, `H` | Hora, relógio de 24 horas: `08`, `8` |
| `hh`, `h` | Hora, relógio de 12 horas: `08`, `8` |
| `mm`, `ss` | Minutos, segundos: `05` |
| `A` | AM ou PM, no idioma da interface |
| `dddd`, `ddd` | Dia da semana, no idioma da interface: *sexta-feira*, *sex* |
| `LLLL` | A data e a hora completas, no idioma da interface |
| `[text]` | O texto entre colchetes, como está |

Por exemplo, `dddd, MM/DD/YYYY [at] h:mm A` escreve, com a interface em inglês, *Friday, 12/11/2026 at 11:04 PM*.

## Lista rolante

A **Lista rolante** mostra um ranking ou uma lista que sobe sozinha, por exemplo os pedidos mais recentes ou as lojas que mais vendem. Cada linha traz a posição, um nome, uma barra de progresso e os valores.

**Dados**

| Caixa | O que colocar |
| --- | --- |
| **Nome** | Uma dimensão, o nome mostrado em cada linha. |
| **Valores** | Uma ou mais medidas. A barra de progresso usa a primeira. Ordene e limite as linhas (N primeiros) pelo menu **⋮** do campo. |
| **Dicas** | Opcional. Outros campos, mostrados quando o ponteiro para sobre uma linha. |
| **Cor** | Opcional. Colore as barras de progresso, por exemplo com formatação condicional. |

**Estilo › Lista**

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Linhas** | 5 | Quantas linhas cabem no componente (1–50). A altura dele é dividida igualmente entre elas. |
| **Cabeçalho** | Ativado | Mostra os nomes dos campos acima da lista. |
| **Linhas alternadas** | Desativado | Sombreia uma linha sim, outra não. |
| **Fonte** | 16 px | Fonte, tamanho e cor da lista. |
| **Mostrar posição** | Ativado | Uma posição no início de cada linha, na ordem do resultado da consulta. Os três primeiros lugares têm cores próprias. |
| **Mostrar barra de progresso** | Ativado | Desenha o primeiro valor de cada linha como proporção do maior deles, na **Cor** definida aqui ou nas cores do campo da caixa **Cor**. |

Clicar em uma linha filtra os outros componentes da página, como um clique em um gráfico. A lista não rola sozinha quando todas as linhas cabem. Nesse caso, e no editor, dá para rolá-la à mão. Depois de uma atualização automática dos dados, ela continua da linha que estava mostrando.

Veja também: [Modo TV e monitores de parede](/documentation/Visualization/TV-Mode/) · [Configurações da página](/documentation/Visualization/Size-Display/) · [Abas](/documentation/Visualization/Multi-Tabbed-Page/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)
