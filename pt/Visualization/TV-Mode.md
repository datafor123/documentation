---
source: 37a1b59810
title: Modo TV e monitores de parede
description: Mostre um relatório em uma TV ou em um monitor de parede. Trata do modo TV, de como abrir um link direto nele, de como manter os dados atualizados, do que acontece quando uma atualização falha e de como preparar o navegador do monitor.
---

# Modo TV e monitores de parede

O modo TV é para um relatório que fica em uma TV, um monitor de parede ou uma tela de sala de controle. O relatório ocupa a tela inteira, a barra de ferramentas e os menus dos componentes ficam ocultos, e ninguém precisa tocar na tela para que ele continue rodando. Qualquer painel pode ser mostrado assim, sem nenhuma configuração especial no relatório. Para montar um relatório próprio para o monitor de parede, com relógio e conteúdo que passa sozinho, veja [Criar um painel de parede](/documentation/Visualization/Wallboard/).

## Entrar e sair

| Para | Faça isto |
| --- | --- |
| Entrar a partir do relatório | Abra o relatório em uma página só dele: **Abrir em uma nova janela**, no menu **⋮** do relatório em uma página de conteúdo; **Abrir**, ao lado dele em **Trabalho recente**, na página inicial; ou um link de compartilhamento. Depois clique em **Modo TV** na barra de ferramentas do relatório. O navegador também passa para tela cheia. Um relatório aberto dentro do console não tem o botão **Modo TV**, porque os menus do console continuariam na tela. |
| Abrir um link no modo TV | Acrescente `__kiosk=true` à URL do relatório ou marque **Abrir no modo TV** ao criar um [link de compartilhamento](/documentation/Embedded/Share-link/#create-a-share-link). |
| Sair | Pressione **Esc** ou leve o ponteiro até a borda superior da tela e clique em **Sair do modo TV**. Em uma tela sensível ao toque, toque na borda superior. Se você entrou pelo botão, sair da tela cheia também sai do modo TV. |

Os navegadores não deixam uma página passar para tela cheia sozinha. Por isso, um link com `__kiosk=true` abre no modo TV dentro da janela do navegador. Pressione **F11** para a tela cheia ou inicie o navegador em modo quiosque (veja [Preparar o monitor](#set-up-the-display)).

## O que muda no modo TV

- Ficam ocultas a barra de ferramentas do relatório, as barras dos componentes que aparecem ao passar o mouse e a área de notificações. Filtros, cliques e detalhamentos continuam funcionando, se alguém os usar.
- O ponteiro some depois de 3 segundos parado.
- Se a página não preenche a tela em **Ajustar à página**, as margens ficam com a cor de fundo da página.
- Em sites HTTPS, o Datafor pede ao navegador que mantenha a tela ligada.
- A página é recarregada uma vez por dia, às 04:00 no horário local do monitor; assim, uma tela que fica ligada por semanas começa cada dia limpa.
- Se uma atualização falha por um motivo que pode ser passageiro, o componente mantém a última imagem. Veja [Quando uma atualização falha](#when-a-refresh-fails).

Quando você sai, tudo isso é desfeito, e o relatório volta à aparência de antes.

## Manter os dados atualizados

O modo TV, sozinho, não atualiza nada. Ative **Atualização automática de página** na aba **Configurações** da página. A partir daí, todos os componentes que mostram dados são atualizados no intervalo da página, e cada um pode ter o próprio intervalo. Veja [Atualização de dados](/documentation/Visualization/Size-Display/#data-refresh).

- Os filtros cujo padrão é **Período mais recente** procuram o período mais novo uma vez por intervalo da página. A tela passa sozinha para o novo dia ou mês.
- Deixe **Expiração do cache** em `0` nos modelos usados em um monitor de parede. Se um modelo guarda resultados em cache, uma atualização automática pode continuar mostrando os dados do cache até alguém clicar em **Atualizar**. Veja [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/).

## Quando uma atualização falha

No modo TV, um componente cuja atualização automática falha continua mostrando a última imagem, e não um erro, desde que o erro possa ser passageiro. É o caso de um tempo limite excedido, de uma conexão de rede perdida ou de um erro temporário do servidor. Um pontinho âmbar aparece no canto superior direito do componente; passe o mouse sobre ele para ver o motivo. O componente tenta de novo na próxima atualização, e o pontinho some quando uma consulta dá certo.

Depois de três falhas seguidas, o pontinho vira uma etiqueta como *Dados de 09:36*, com a hora da última atualização bem-sucedida. Quem está diante da tela percebe então que os dados são antigos.

Os erros que não se resolvem com uma nova tentativa aparecem como sempre. São eles, por exemplo, a falta de permissão para os dados, um link de compartilhamento vencido ou desativado e um modelo ou campo que não existe mais. Fora do modo TV, os erros de atualização são mostrados como antes.

## Recarga diária

| Opção na URL | Resultado |
| --- | --- |
| nenhuma | A página é recarregada todos os dias às 04:00, no horário local do monitor. |
| `__kioskReload=HH:MM` | A recarga acontece nesse horário, no formato de 24 horas, por exemplo `__kioskReload=05:30`. |
| `__kioskReload=off` | A página nunca é recarregada. |

Antes de recarregar, a página verifica se o servidor responde. Se não responde, a imagem atual fica na tela, e a página verifica de novo a cada 5 minutos.

## Preparar o monitor

1. Crie um [link de compartilhamento](/documentation/Embedded/Share-link/) para o relatório: **Somente leitura**, um **Expira em** adequado ao monitor e **Abrir no modo TV** marcado. O link de compartilhamento não exige login; por isso, o monitor continua funcionando depois que o servidor reinicia ou que uma sessão termina.

   Tudo o que é aberto por um link de compartilhamento roda em nome de quem o criou. Para uma tela em local público, crie o link com uma conta que só possa ver o que a tela mostra.

2. Na aba **Estilo** da página, defina em **Tamanho da página** a resolução da tela: **Full HD 1920×1080**, **4K 3840×2160** ou **Dupla Full HD 3840×1080**, para duas telas Full HD lado a lado. Veja [Tamanho da página](/documentation/Visualization/Size-Display/#page-size).

3. No computador do monitor, inicie o navegador em modo quiosque com o link. O modo quiosque abre a página em tela cheia, sem barra de endereço; para fechá-la, use **Alt+F4**.

   | Navegador | Comando |
   | --- | --- |
   | Chrome no Windows | `chrome.exe --kiosk "<link>"` |
   | Edge no Windows | `msedge.exe --kiosk "<link>" --edge-kiosk-type=fullscreen` |
   | Chrome no macOS | `open -a "Google Chrome" --args --kiosk "<link>"` |
   | Chromium no Linux | `chromium --kiosk "<link>"` |

   Para abrir o relatório quando o computador liga, coloque o comando em um atalho na pasta de inicialização do sistema ou nas configurações de início automático. As smart TVs e os players de sinalização digital costumam ter um navegador próprio de quiosque ou de sinalização; informe o link nele.

4. Desative a suspensão e a proteção de tela no computador do monitor.

Veja também: [Criar um painel de parede](/documentation/Visualization/Wallboard/) · [Configurações da página](/documentation/Visualization/Size-Display/) · [Link de compartilhamento](/documentation/Embedded/Share-link/) · [Abas](/documentation/Visualization/Multi-Tabbed-Page/)
