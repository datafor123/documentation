---
source: 56ada00fc8
title: Temas de relatório
description: Dê ao relatório inteiro uma aparência uniforme com um dos nove temas, entenda o que o tema define e o que ele não altera e faça um componente voltar a seguir o tema.
---

# Temas de relatório

O tema é a aparência padrão do relatório inteiro: o fundo da página, a paleta dos gráficos e as cores de fundo, borda, título e texto dos componentes. Em vez de formatar gráfico por gráfico, escolha um tema e depois mude só os componentes que precisarem.

## Escolher um tema

1. Clique em uma área vazia da tela para que o painel mostre **Página**.
2. Abra **Estilo › Tema** e clique no botão do tema.
3. Escolha um tema. A página e os componentes mudam na hora; **Desfazer** reverte a mudança inteira de uma vez.

![Lista de temas com Clássico, Simples, Negócios, Verde-azulado, Quente e Suave no grupo claro e Escuro, Azul tech e Grafite no escuro](./images/theme-picker.png)

O mesmo relatório em quatro temas:

![Um relatório de varejo nos temas Clássico, Negócios, Simples e Azul tech](./images/theme-examples.png)

| Tema | Aparência |
| --- | --- |
| **Clássico** | Página branca e componentes sem cartão, esquema de cores **Padrão**. É o tema dos relatórios de versões anteriores. |
| **Simples** | Página cinza-claro, cartões brancos com borda fina e cantos arredondados, títulos em negrito, esquema de cores **Padrão**, tabelas sem adornos. |
| **Negócios** | Página cinza-azulada, cartões brancos com faixa de título azul-escura e título em branco, títulos à esquerda, tabelas com cabeçalho destacado, paleta puxada para o azul-marinho. |
| **Verde-azulado** | Página verde-azulada bem clara, cartões arredondados sem borda e com sombra, tabelas com linhas alternadas, paleta puxada para o verde-azulado. |
| **Quente** | Página creme, cartões com borda bege fina, tabelas de três linhas, paleta de tons terrosos. |
| **Suave** | Página cinza quente, cartões sem borda com cantos bem arredondados, paleta suave e acinzentada. |
| **Escuro** | Página azul-escura quase preta, componentes sem cartão, paleta Tableau 10, tabelas escuras. |
| **Azul tech** | Página azul-marinho profundo, cartões com borda azul, valores e séries em ciano, para monitores de parede. |
| **Grafite** | Página cor de carvão, cartões cinza-escuros, valores e séries em âmbar. |

## O que o tema define

| Onde se aplica | O que todos os temas definem, exceto o Clássico |
| --- | --- |
| Página | Cor de fundo, paleta dos gráficos, estilo de tabela |
| Gráficos, tabelas, cartões e filtros | Fundo, borda, raio dos cantos e sombra do cartão; tamanho, cor, peso e alinhamento do título; cor do subtítulo e do texto; cor do valor principal dos cartões de medida |
| Texto, imagens, ícones, formas e botões | Só a cor do título e do texto. Eles não recebem cartão; por isso, uma forma mantém o preenchimento. |

Os temas escuros também dão cor aos eixos, às linhas de grade, às legendas, aos rótulos de dados, às cores de alta e de queda, aos menus suspensos, aos campos de busca, às abas, aos relógios e ao fundo dos mapas, para que tudo continue legível na página escura.

O Clássico não define nada: todos os componentes usam a aparência padrão do produto, como nas versões anteriores.

O tema não muda as fontes escolhidas em **Fonte padrão do relatório**, o tamanho da página, a posição dos componentes, as cores condicionais nem as opções que mostram ou ocultam uma parte de um componente.

## Que valor prevalece

O tema fornece valores padrão. O que você define à mão tem prioridade:

- Na página, um fundo, uma paleta ou uma cor de dica definidos por você prevalecem sobre os do tema, até você escolher um tema de novo.
- Em um componente, cada cor, fonte, borda ou raio que você muda na aba **Estilo** prevalece sobre o tema só nesse componente.

Ao trocar de tema, o **Fundo da página**, as cores da **Paleta do gráfico**, as da **Dica de ferramenta** e o estilo de tabela próprios da página voltam aos valores do novo tema. As configurações alteradas em componentes isolados são mantidas.

Quando um relatório deixa o **Clássico** pela primeira vez, as configurações dos componentes que ainda estão com o valor padrão passam a seguir o tema. Assim, um gráfico que você nunca formatou assume a nova aparência.

## Fazer um componente voltar ao tema

Selecione o componente e abra **Estilo**. O primeiro grupo começa com **Estilo do tema** e um botão **Redefinir**. **Redefinir** apaga as cores, fontes, bordas, fundo e raio dos cantos próprios do componente, e ele volta a seguir o tema do relatório. Não muda o que está visível ou oculto, a posição, a formatação condicional nem as cores de membros.

**Redefinir** só aparece nos componentes cuja aparência o tema controla e não aparece em relatórios somente leitura.

## Padrões dos relatórios novos

Os relatórios novos começam com o tema de **Configurações › Geral › Configuração do sistema › Relatórios › Tema padrão dos relatórios**, que é o **Clássico**, a menos que um administrador o tenha mudado. Veja [Configuração do sistema](/documentation/System/System-Configuration/). Mudar essa configuração não altera os relatórios existentes.

Se o administrador também definiu ali um **Esquema de cores padrão** ou um **Estilo padrão da dica**, um relatório novo começa com essa paleta ou essa dica, e não com as do tema. Escolher um tema na página as substitui pelos valores do tema.

Os gráficos que o Agente de IA acrescenta a uma página de relatório usam o tema dessa página.

Veja também: [Configurações da página](/documentation/Visualization/Size-Display/) · [Cores e esquemas de cores](/documentation/Visualization/Colors/) · [Modo TV e monitores de parede](/documentation/Visualization/TV-Mode/)
