---
source: 87e2136f7c
title: Configurações da página
description: Defina o tema, o tamanho da página, o modo de exibição, a fonte padrão, o esquema de cores, o estilo da dica, a mensagem de falta de dados, os filtros da página, o limite de linhas, as interações e a atualização automática dos dados de uma página de relatório.
---

# Configurações da página

Estas configurações valem para a página inteira do relatório. Clique em uma área vazia da tela: o título do painel passa a ser **Página**, com três abas: **Componentes**, **Estilo** e **Configurações**.

## Aba Estilo

![Aba Estilo da página com os grupos Tema, Paleta do gráfico e Dica de ferramenta abertos](./images/page-style-palette-tooltip.png)

| Grupo | Configurações | Observações |
| --- | --- | --- |
| **Tema** | Um dos nove temas de relatório | Define a aparência padrão da página e dos componentes. Veja [Temas de relatório](/documentation/Visualization/Report-Themes/). |
| **Tamanho da página** | **Personalizado**, **Tamanho** (Telefone, Tablet, Tela (4:3), Tela (16:9), Full HD 1920×1080, 4K 3840×2160, Dupla Full HD 3840×1080), largura e altura | Veja [Tamanho da página](#page-size), abaixo. |
| **Fonte padrão do relatório** | **Padrão do sistema** ou uma fonte da lista | Usada em todos os elementos dos gráficos sem fonte própria, inclusive as dicas. |
| **Fundo da página** | **Cor de fundo**, **Imagem** | O tema define uma cor de fundo padrão. |
| **Paleta do gráfico** | **Esquema de cores**, **Cores**, **Cores de membros consistentes** | Veja [Cores e esquemas de cores](/documentation/Visualization/Colors/). |
| **Dica de ferramenta** | **Estilo** (Escuro, Claro, Personalizado), **Fundo**, **Texto dos rótulos**, **Texto dos valores**, **Tamanho da fonte** (10–16 px, padrão 12) | Vale para as dicas de dados de todos os gráficos da página. Veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). |
| **Dados vazios** | **Mostrar mensagem**, **Texto de dados vazios**, **Fonte** | O padrão de todos os componentes; cada um pode ter a própria configuração. Veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). |
| **CSS personalizado** | CSS da página | Veja [CSS personalizado](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#custom-css). |

Os relatórios novos recebem o tema, a fonte, o esquema de cores e o estilo da dica de **Configurações › Geral › Configuração do sistema › Relatórios**; mudar essas opções não altera os relatórios existentes. Com a mensagem de falta de dados definida ali é diferente: todo relatório sem texto próprio a segue ao ser aberto.

Ao trocar de tema, o **Fundo da página**, as cores da **Paleta do gráfico**, as da **Dica de ferramenta** e o estilo de tabela próprios da página voltam aos valores do novo tema.

## Aba Configurações

![Aba Configurações da página com um filtro da página em Store Format e Máx. registros de consulta em 20000](./images/page-settings-tab.png)

| Grupo | Configuração | Padrão | O que faz |
| --- | --- | --- | --- |
| **Filtros** | Uma caixa de campos por modelo de análise | Vazio | Condições que valem para todos os componentes da página. Veja [Filtros da página](#page-filters). |
| **Barra de ferramentas do gráfico** | **Mostrar** | Ativado | Mostra nos componentes a barra de ferramentas (ampliar, exportar, condições…). |
| **Desempenho** | **Máx. registros de consulta** | 20.000 | O máximo de linhas que a consulta de um componente retorna. De 100 a 200.000. Veja [Limite de linhas](#row-limit). |
| **Interação** | **Interações de gráfico** | Ativado | Faz um clique em um gráfico filtrar os outros. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/). |
| **Atualização de página** | **Atualização automática de página**, **Intervalo (s)** | Desativado, 60 | Refaz a consulta dos componentes da página a cada intervalo, enquanto o relatório está aberto. **Intervalo (s)** aparece quando a atualização automática está ativada. Veja [Atualização de dados](#data-refresh). |
| **Evento de página** | **Evento de carregamento completo da página** | Vazio | Um script que roda quando o arquivo do relatório está carregado. Nesse momento, os dados dos componentes ainda podem estar carregando. Veja [Scripts de eventos e CSS personalizado](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#events). |

## Filtros da página

Um filtro da página restringe todos os componentes dela, por exemplo para deixar um formato de loja fora do relatório inteiro. Quem lê vê o efeito, mas não pode mudá-lo. Se a escolha deve ser de quem lê, use um [componente de filtro](/documentation/Visualization/Filters/).

1. Clique em uma área vazia da tela e abra **Configurações**.
2. Em **Filtros**, clique em **+** e escolha um campo.
3. Defina a condição como na caixa de filtros de um componente, por exemplo uma lista de membros com **Exclusão**, e clique em **Aplicar**.

O grupo **Filtros** aparece quando algum componente da página usa um modelo de análise. Com um só modelo, há uma caixa de campos. Com componentes de vários modelos, há uma caixa por modelo, identificada pelo nome dele.

Como as condições se combinam com o resto do relatório:

- O filtro da página se soma (E) aos filtros do próprio componente, aos componentes de filtro e às condições definidas por filtro cruzado ou por links.
- Uma condição definida na caixa de um modelo também vale para os componentes de outros modelos que têm um campo com o mesmo nome. Os componentes sem esse campo a ignoram.
- Os componentes de filtro só listam os valores que o filtro da página deixa passar.
- Na barra de ferramentas de um gráfico, a lista **Condições** mostra os filtros da página em **Página**:

![Lista Condições de um gráfico de colunas, com o filtro da página Store Format não é Outlet em Página](./images/page-filter-conditions.png)

## Limite de linhas

**Máx. registros de consulta** limita as linhas que a consulta de cada componente retorna. A página começa com o **Limite padrão de linhas das consultas de gráficos** da [Configuração do sistema](/documentation/System/System-Configuration/), que é 20.000 se nenhum administrador o mudou. Para usar outro limite neste relatório, informe um valor na página.

Uma tabela, um gráfico de linhas ou um gráfico de colunas que chega ao limite mostra as primeiras linhas com um ícone de aviso; outros gráficos podem mostrar um erro no lugar. Veja [Resultados cortados](/documentation/Visualization/Empty-Data-and-Errors/#truncated-results).

## Tamanho da página

1. Abra **Estilo › Tamanho da página**.
2. Escolha um **Tamanho** ou ative **Personalizado** e informe a largura e a altura.
3. Confira o resultado em **Visualizar**.

![Tamanho da página](./images/current/page-size.jpg)

Na barra de ferramentas, **W(px)** e **H(px)** mostram o tamanho do que está selecionado: o componente ou, sem nada selecionado, a página.

Os relatórios novos começam com 1440 × 810, uma página 16:9 que cabe nas telas comuns de notebook. Os relatórios salvos sem tamanho de página mantêm os 1366 × 765 que tinham.

Para um monitor de parede, escolha a resolução dele. **Full HD 1920×1080** e **4K 3840×2160** servem para a maioria das TVs. **Dupla Full HD 3840×1080** é para duas telas Full HD lado a lado. Veja [Modo TV e monitores de parede](/documentation/Visualization/TV-Mode/).

## Atualização de dados

Ative **Configurações › Atualização de página › Atualização automática de página** para consultar a página de novo a um intervalo fixo enquanto ela está aberta, por exemplo em um [monitor de parede](/documentation/Visualization/TV-Mode/). Todos os componentes que mostram dados seguem o **Intervalo (s)** da página, 60 segundos por padrão. Textos, imagens, formas e outros componentes sem dados não são atualizados. A atualização só acontece com o relatório em visualização, não durante a edição, e não mostra indicador de carregamento.

Um componente pode ter um comportamento diferente do da página. Selecione-o e abra **Ações › Atualização de dados › Atualização periódica**:

| Opção | Resultado |
| --- | --- |
| **Seguir a página** | O padrão. O componente é atualizado com a página e não faz nada enquanto a atualização da página está desativada. |
| **Intervalo personalizado** | O componente tem o próprio **Intervalo de atualização (s)**, 10 por padrão, com a atualização da página ativada ou não. No editor, ele mostra a etiqueta *Atualização periódica · 10s*. |
| **Desativado** | O componente não é atualizado sozinho. |

Os filtros só oferecem **Intervalo personalizado** e **Desativado** e começam em **Desativado**. Nos relatórios de versões anteriores, um componente que tinha a atualização automática ativada mostra **Intervalo personalizado** com o mesmo intervalo. Todos os outros seguem a página, cuja atualização começa desativada; por isso, esses relatórios se comportam como antes.

Como as atualizações são distribuídas:

- Nenhum intervalo é menor que o **Intervalo mínimo de atualização automática** da [Configuração do sistema](/documentation/System/System-Configuration/), 2 segundos por padrão.
- Os componentes que seguem a página acrescentam até 10% ao intervalo, para que não consultem todos no mesmo instante.
- Enquanto a aba do navegador está em segundo plano, os componentes que seguem a página esperam e são atualizados uma vez quando ela volta a ser exibida. Os que estão em uma aba do relatório que não está à mostra são atualizados quando você passa para ela.
- Enquanto alguém está com o mouse sobre um componente que segue a página, abriu o menu do ponto de dados dele ou o vê ampliado, a atualização desse componente espera. A espera dura no máximo um intervalo da página ou 30 segundos, o que for maior.
- Os filtros cujo padrão é **Período mais recente** procuram o período mais novo uma vez por intervalo da página. Um período escolhido por quem lê é mantido.

## Modo de exibição

A lista na barra de ferramentas do editor, com **Ajustar à página** por padrão, define como a página se ajusta à janela de quem lê. Ela é salva com o relatório.

| Modo | Resultado |
| --- | --- |
| **Ajustar à página** | A página inteira cabe na janela. |
| **Ajustar à largura** | A página usa a largura da janela; páginas altas têm rolagem. |
| **Esticar** | A página preenche a janela; as proporções podem mudar. |
| **Tamanho real** | A página aparece no tamanho em que foi projetada. |

![Modos de exibição](./images/current/display-mode.jpg)

Os controles de zoom no canto inferior direito da tela só mudam a forma como você vê a página durante a edição. A porcentagem é relativa ao tamanho real, e os três botões ao lado ajustam à página, ajustam à largura ou mostram em 1:1. Eles não mudam o modo de exibição salvo.

Para celulares, monte um [layout para celular](/documentation/Visualization/Mobile-Layout-View/) separado.

Veja também: [Adicionar componentes](/documentation/Visualization/Adding-Charts/) · [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/)
