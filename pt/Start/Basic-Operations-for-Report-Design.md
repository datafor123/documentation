---
source: 1861947109
title: Conhecer o editor de relatórios
description: As partes do editor de relatórios e como abrir painéis, selecionar, posicionar, organizar e copiar componentes, formatar vários de uma vez, usar o zoom, desfazer, visualizar e salvar.
---

# Conhecer o editor de relatórios

O editor de relatórios se abre quando você clica em **Criar relatório** na página inicial ou em **Editar** em um relatório. Durante a edição, o menu lateral do console fica oculto para dar mais largura à tela.

![O editor de relatórios com o relatório Retail Chain Performance: barra de ferramentas (1), tela (2), zoom (3) e os painéis Camadas (4), Visualizações (5) e Modelo de análise (6), abertos pela barra de painéis (7)](./images/editor-overview.png)

A tela é a página do relatório. O resto fica em volta dela: a barra de ferramentas em cima, o controle de zoom no canto inferior direito e até quatro painéis do lado direito, que se abrem pela barra estreita na borda direita da janela.

## Painéis

| Painel | Atalho | O que contém |
| --- | --- | --- |
| **Visualizações** | Alt+1 | Sem nada selecionado, o painel **Página**: a biblioteca de componentes em **Componentes**, além de **Estilo** e **Configurações** da página. Com um componente selecionado, as abas dele, como **Dados**, **Estilo**, **Análise** e **Ações**. O título do painel diz o que está selecionado. |
| **Modelo de análise** | Alt+2 | Os campos, as medidas e os parâmetros de um modelo, para arrastar ou clicar e levar aos componentes. Veja [Adicionar componentes](/documentation/Visualization/Adding-Charts/#the-analysis-model-pane). |
| **AI Agent** | Alt+3 | A conversa com o Agente de IA sobre este relatório. Veja [Agente de IA](/documentation/AI-Agent/AI-Chat/). |
| **Camadas** | Alt+4 | Os componentes da página, na ordem de empilhamento. Veja [Camadas](#layers). |

Para abrir ou recolher um painel, clique no ícone dele na barra ou use o atalho; o botão **>|** no cabeçalho do painel também o recolhe. Vários painéis podem ficar abertos lado a lado. **Ctrl+\\** (o último ícone da barra, **Recolher todos os painéis**) recolhe todos os que estão abertos; pressionado de novo (**Restaurar painéis**), traz de volta os mesmos.

Para mudar a largura de um painel, arraste a borda esquerda. Um clique duplo na borda restaura a largura padrão. O editor sempre reserva pelo menos 600 px para a tela. Se abrir mais um painel deixar menos que isso, o editor oculta outros temporariamente, começando por Camadas e deixando Visualizações por último. O ícone de cada painel oculto ganha um pontinho na barra, e ele volta quando há espaço de novo, por exemplo depois que você recolhe um painel ou alarga a janela. Um painel que você mesmo recolheu continua recolhido.

O painel AI Agent flutua sobre o lado direito da tela, em vez de empurrá-la, quando fixá-lo deixaria a tela com menos de 900 px de largura. O botão no cabeçalho dele alterna entre **Flutuar sobre a tela** e **Fixar ao lado da tela**, e o editor guarda a sua escolha.

Quais painéis estão abertos, a largura deles e a posição do AI Agent ficam guardados neste navegador, não no relatório. Camadas e AI Agent sempre começam recolhidos. Se a janela tiver menos de 1440 px de largura, só o painel Visualizações aparece aberto na primeira vez em que você usa o editor.

## A barra de ferramentas

![A barra de ferramentas do editor com um gráfico selecionado: atualizar, Grade, Desfazer, Refazer, a lista de exibição da página, W(px) e H(px), Excluir, Criar cópia, Pincel de formatação, Mover camada, alinhar, distribuir e Alternar gráfico; à direita, Compartilhar, Layout mobile, Gerenciar parâmetros, Ver linhagem do item, Salvar como, Salvar e Visualizar](./images/editor-toolbar.png)

Da esquerda para a direita:

- **Atualizar** recarrega os dados de todos os componentes. Antes disso, salva sem perguntar as alterações ainda não salvas. **Grade** liga ou desliga uma grade de alinhamento e define o tamanho dela.
- **Desfazer** (Ctrl+Z) e **Refazer** (Ctrl+Y).
- A lista de exibição da página (**Ajustar à página**, **Ajustar à largura**, **Esticar**, **Tamanho real**) define como a página aparece na janela de quem lê o relatório e é salva com ele; veja [Configurações da página](/documentation/Visualization/Size-Display/#display-mode). Ela não muda o zoom com que você edita.
- **W(px)** e **H(px)** mostram e alteram a largura e a altura do que está selecionado ou, sem seleção, da página. Pressione **Enter** depois de digitar o valor.
- Botões que agem sobre a seleção: **Excluir**, **Criar cópia**, **Pincel de formatação**, **Mover camada**, alinhar, distribuir e **Alternar gráfico**.
- À direita, os botões que valem para o relatório inteiro: **Compartilhar**, **Layout mobile**, **Gerenciar parâmetros**, **Ver linhagem do item** e [**Histórico de versões**](/documentation/Console/Version-History/); depois, **Salvar como**, **Salvar** e **Visualizar**.

Passe o mouse sobre um botão para ver o nome e o atalho, por exemplo *Desfazer (Ctrl+Z)*. Um botão esmaecido diz por que não está disponível, por exemplo *Selecione primeiro um componente*, *Selecione 2 ou mais componentes para alinhar* ou *Nada para desfazer*. Se a janela for estreita demais para todos os botões, os que não couberem vão para **…**.

## Selecionar, posicionar e dimensionar

- Clique em um componente para selecioná-lo. Com **Ctrl** pressionado, cada clique acrescenta um componente à seleção; **Ctrl+A** seleciona todos os componentes da página. **Esc** desfaz a seleção.
- No editor, clicar em um gráfico também filtra os outros gráficos, como no relatório pronto, e assim você testa as interações sem sair da edição. Para selecionar um gráfico sem filtrar, clique na área do título ou na linha dele em [Camadas](#layers).
- Arraste um componente selecionado para movê-lo ou use as setas do teclado. Para redimensioná-lo, arraste uma alça ou digite **W(px)** e **H(px)**.
- Para adicionar um componente, arraste o bloco dele de **Componentes** até a tela, ou arraste um campo do painel Modelo de análise até uma área vazia. Veja [Adicionar componentes](/documentation/Visualization/Adding-Charts/).

Uma página vazia indica por onde começar: *Escolha um modelo de análise à direita e depois arraste campos para cá ou escolha um visual*, enquanto o relatório não tem modelo, e *Arraste campos do modelo de análise para cá ou escolha um visual*, quando já tem.

## Camadas

![O painel Camadas do exemplo Larkwood Sales Overview: um componente Abas com seus componentes listados em Page 1 · Overview, Page 2 · Products e Page 3 · Customers & Promotions; com o mouse sobre Net sales by region, o gráfico fica contornado na tela e aparece o botão de bloqueio](./images/layers-pane.png)

**Camadas** (Alt+4) lista os componentes da página de frente para trás: a primeira linha é o componente que está na frente. Os que ficam dentro de um componente Abas aparecem sob a aba em que estão, por exemplo *Page 2 · Products*. Um componente sem título é identificado pelo tipo, com um número quando há vários.

- Clique em uma linha para selecionar o componente, mesmo que ele esteja coberto por outros ou em uma aba que não está à mostra; nesse caso, o editor muda para a aba dele. Com **Ctrl** pressionado, você seleciona vários.
- Passe o mouse sobre uma linha para ver o contorno do componente na tela.
- Arraste as linhas para mudar a ordem de empilhamento. Uma linha só se move entre os componentes do mesmo nível, isto é, da página ou de uma mesma aba. As linhas selecionadas no mesmo nível são arrastadas juntas.
- Clique no cadeado da linha para bloquear ou desbloquear a posição do componente, como faz **Bloquear posição** na barra do próprio componente. Um componente bloqueado não pode ser arrastado para outro lugar.
- Um clique duplo em uma linha equivale a um clique duplo no componente: em um componente Abas, por exemplo, abre a edição dele.

## Organizar

| Botão da barra | Para que serve |
| --- | --- |
| **Excluir**, **Criar cópia** | Remover (também com a tecla **Delete**) ou duplicar a seleção. A cópia mantém modelo, campos, filtros e estilo. |
| **Mover camada** | **Mover para cima**, **Mover para o topo**, **Mover para baixo**, **Mover para o final**; serve, por exemplo, para pôr uma forma atrás dos gráficos. |
| Alinhar | Alinhar dois ou mais componentes selecionados por uma borda ou pelo centro. |
| Distribuir | Espaçar três ou mais componentes por igual. |
| **Alternar gráfico** | Mudar o tipo do gráfico selecionado. Veja [Adicionar componentes](/documentation/Visualization/Adding-Charts/#change-the-chart-type). |

## Copiar e colar

**Ctrl+C**, **Ctrl+X** e **Ctrl+V** copiam, recortam e colam os componentes selecionados pela área de transferência do sistema. Por isso dá para colar em outro relatório, inclusive em outra aba do navegador. Se você copiar um texto em outro programa, ele toma o lugar dos componentes na área de transferência, e **Ctrl+V** não terá o que colar.

- Depois de colar ou de usar **Criar cópia**, só as cópias ficam selecionadas. As setas do teclado ou a tecla **Delete** agem sobre elas, não sobre os originais.
- Com um componente Abas selecionado, as cópias vão para a aba atual dele.
- Ao colar em outro relatório, vão junto as medidas calculadas e os parâmetros de relatório que os componentes usam. Se o relatório de destino já tiver um com o mesmo nome, fica valendo o dele.
- As cópias não entram no [layout para celular](/documentation/Visualization/Mobile-Layout-View/); adicione-as lá você mesmo.

## Pincel de formatação

O **Pincel de formatação** copia as configurações da aba Estilo de um componente para outros.

1. Selecione o componente que servirá de modelo.
2. Clique em **Pincel de formatação** para aplicar o estilo uma vez ou clique duas vezes para continuar aplicando.
3. Clique nos componentes que devem mudar. Também vale clicar nas linhas deles em Camadas.
4. Depois de um clique simples, o pincel para no primeiro componente. Depois de um clique duplo, clique de novo em **Pincel de formatação** ou pressione **Esc** para parar.

Um componente do mesmo tipo recebe o estilo inteiro: o que não está definido na origem é apagado no destino, e os dois ficam iguais. Um componente de outro tipo recebe só as configurações que os dois têm em comum e mantém as demais. Nunca são copiados os textos (títulos, nomes dos eixos, texto de botão), as configurações ligadas a dados (formatação condicional, cores de membros, mínimo e máximo dos eixos, metas, ordenação), nem o tamanho e a posição. Se os dois componentes não tiverem nenhuma configuração de estilo em comum, uma mensagem avisa e nada muda.

## Alterar vários componentes de uma vez

![Três cartões de medida selecionados: o título do painel indica 3 componentes selecionados, a aba Estilo está aberta e as três linhas estão destacadas em Camadas](./images/multi-select-style.png)

Selecione vários componentes, por exemplo clicando com **Ctrl** pressionado. O título do painel mostra *{count} componentes selecionados*, e a aba **Estilo** é a do último componente em que você clicou. O que você alterar ali vale para todos os selecionados e se desfaz com um único **Desfazer**. Só a configuração alterada é copiada; as outras continuam como estão em cada componente.

Componentes do mesmo tipo podem compartilhar todas as configurações de Estilo. Os de tipos diferentes compartilham só as que ambos têm; se não houver nenhuma, a aba avisa. As abas **Dados**, **Análise** e **Ações** funcionam com um componente por vez. Nada disso vale no layout para celular, em que cada componente é formatado separadamente.

## Zoom

O controle no canto inferior direito da tela define o zoom com que você edita. A porcentagem é a escala real da página. **Reduzir**, **Ampliar** e o controle deslizante mudam o zoom; **Ajustar à página** mostra a página inteira, **Ajustar à largura** preenche a largura da tela e **Tamanho real (100%)** (1:1) mostra a página no tamanho verdadeiro.

Esse zoom só afeta o editor. O que define como os leitores veem a página é a lista de exibição da página, na barra de ferramentas.

## A barra do componente

Passe o mouse sobre um componente para ver a barra dele, no canto superior direito: **Bloquear posição** (no editor), botões de detalhamento nos gráficos que o aceitam, **Condições** quando há filtros aplicados, **Ampliar** e **⋮**, com **Exportar**, **Custo de execução** e **Excluir**. Em gráficos, cartões, Tabela hierárquica e Tabela Pai-Filho há também **Prévia dos dados**, que não existe em Tabela nem em Tabela dinâmica.

## Desfazer, visualizar e salvar

- **Desfazer** e **Refazer** guardam as últimas 100 etapas. O histórico é apagado quando você salva ou sai do editor.
- **Visualizar** mostra o relatório como os leitores o veem; **Editar** volta ao editor.
- **Salvar** (o botão em destaque) grava o relatório; na primeira vez, pede uma pasta e um nome. **Salvar como** grava uma cópia separada e deixa o original como está.
- Toda caixa de diálogo do editor tem um **×** no canto superior direito, que faz o mesmo que **Cancelar**.
- Se você for para outra página do console sem salvar, aparece o aviso **Alterações não salvas**, com **Continuar editando** e **Descartar alterações**.
- Vale o último salvamento: se duas pessoas, ou duas abas do navegador, editam o mesmo relatório, o que for salvo depois substitui o que foi salvo antes.

Para um exemplo completo, siga [Criar o primeiro relatório de análise](/documentation/Start/Create-Your-First-Analysis-Report/).
