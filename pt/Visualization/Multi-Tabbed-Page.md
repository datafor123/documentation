---
source: 3fac3f5ef3
title: Abas
description: Agrupe o conteúdo em abas, coloque componentes em cada uma, escolha a que abre por padrão ou por regras de usuário, função ou parâmetro e defina o estilo da barra de abas.
---

# Abas

O componente **Abas** reúne várias páginas de conteúdo em uma mesma área do relatório. Quem lê passa de uma a outra pela barra de abas ou pelos botões e regras que você configurar.

![Abas à esquerda, no estilo Pílula, com ícones](./images/rn-tabs.png)

## Criar as abas

1. Em **Componentes › Assistentes**, clique em **Abas** e depois na tela. Redimensione o componente para a área que ele deve ocupar.
2. Em **Dados › Abas**, clique em **Adicionar aba** para cada aba. As novas recebem os nomes *Aba 2*, *Aba 3*…
3. Clique em um nome para mudá-lo; **Enter** confirma, **Esc** cancela.
4. Arraste uma linha pela alça para mudar a ordem.
5. Para a aba selecionada, defina em **Aba atual** um **Ícone**, uma **Dica** ou **Ocultar esta aba**.

![Lista de abas com Aba padrão e as configurações da aba atual](./images/tabs-data.png)

Passe o mouse sobre uma linha para ver os botões de olho (ocultar) e de lixeira (excluir). O componente precisa ter pelo menos uma aba, e pelo menos uma visível. Ao excluir uma aba que contém componentes, o editor pede confirmação e informa quantos serão excluídos com ela.

Selecionar uma linha mostra a aba na tela, e clicar em uma aba na tela seleciona a linha dela.

## Colocar componentes em uma aba

| Para | Faça isto |
| --- | --- |
| Adicionar um componente novo a uma aba | Deixe a aba à mostra, escolha o componente na biblioteca e clique na área de conteúdo da aba. |
| Mover um componente para uma aba | Arraste-o sobre a área de conteúdo até aparecer *Soltar em “{tab}”* e solte. Para mudar de aba enquanto arrasta, pare um instante sobre o nome dela. |
| Tirá-lo da aba | Arraste-o para além da borda da aba até aparecer *Mover para a página*. |
| Mover sem arrastar | Clique com o botão direito no componente e escolha **Mover para aba** e uma aba, ou **Mover para a página**. Se houver vários componentes selecionados, eles se movem juntos. |
| Colocá-lo por cima das abas, sem entrar nelas | Mantenha **Alt** pressionado ao clicar ou soltar. |
| Colar em uma aba | Selecione o componente Abas e cole: a cópia vai para a aba atual. |

Enquanto você trabalha dentro de uma aba, aparece acima do componente uma barra *Editando “{tab}”* com o botão **Concluir**. Para voltar à página, clique em **Concluir**, clique fora ou pressione **Esc**. Desfazer devolve um componente movido ao lugar de antes.

Uma aba pode conter outro componente Abas.

## Que aba abre

Quando o relatório é aberto, vale a primeira condição que se aplica:

1. As [regras da aba padrão](#default-tab-rules) (por usuário, função ou parâmetro), em **Ações › Regras da aba padrão**.
2. **Dados › Aba padrão**: uma aba específica ou **A mesma de quando foi salvo**.
3. A aba que estava à mostra quando o relatório foi salvo (as ocultas são ignoradas).
4. A primeira aba visível.

## Regras da aba padrão

Uma regra da aba padrão abre uma aba conforme o usuário conectado, a função ou o valor de um parâmetro do relatório ou global.

1. Em **Dados**, adicione as abas e dê nome a elas.
2. Abra **Ações › Regras da aba padrão** e clique no botão de reticências ao lado de **Configurações**. A janela **Regras da aba padrão** se abre.
3. Escolha **Tipo de parâmetro › Parâmetros do sistema** (**Usuário** ou **Função**) ou **Parâmetros personalizados**.
4. Selecione o parâmetro em **Parâmetros**.
5. Para cada aba, informe os **Valores de parâmetro** e clique em **OK**.
6. Teste no modo de visualização com o usuário ou o valor previsto e salve o relatório.

![Regras da aba padrão: o parâmetro de relatório View associado às abas Overview e Details](./images/current/default-tab-rules-view.png)

Como os valores são comparados:

| Parâmetro | A aba que abre |
| --- | --- |
| **Usuário** | A aba cujos valores contêm o nome de login do usuário conectado. |
| **Função** | A primeira aba cujos valores contêm uma das funções do usuário. |
| Parâmetro personalizado | A aba cujos valores contêm o valor do filtro vinculado a esse parâmetro; sem nada selecionado, vale o **Valor padrão** do parâmetro. Quando quem lê muda o filtro, o relatório passa para a aba correspondente. |

Se um filtro vinculado ao parâmetro aceita seleção múltipla, só o primeiro valor selecionado é comparado. Para navegar, use um parâmetro de texto com uma lista como *Overview* e *Details*, vincule a ele um menu suspenso ou uma caixa de lista de seleção única e dê a cada aba valores diferentes.

As regras e a opção **Ocultar barra de abas** só controlam a navegação. Para controlar quem pode ver os dados, use as permissões dos recursos.

## Estilo

**Estilo › Aba** controla a barra de abas:

![Estilo → Aba](./images/tabs-style-tab.png)

| Configuração | Opções e padrões |
| --- | --- |
| **Estilo** | **Sublinhado** (padrão), **Cartão**, **Pílula**, **Grupo de botões**, **Só texto** |
| **Posição** | Em cima (padrão), embaixo, à esquerda ou à direita. À esquerda e à direita, as abas ficam empilhadas; **Largura na vertical** (0 = ajusta-se ao nome mais longo, até 40% do componente). |
| **Tamanho** | **Pequeno**, **Médio** (padrão), **Grande**, **Personalizado**. **Altura da aba** (padrão: 40) e **Espaçamento lateral** (padrão: 15); mudar qualquer um dos dois passa o tamanho para Personalizado. |
| **Alinhamento** | À esquerda, ao centro ou à direita |
| **Largura da aba** | **Automático** (com **Largura mínima**), **Preencher igualmente**, **Fixo** (com **Largura fixa**; nomes longos são cortados) |
| **Espaçamento entre abas** | Vazio = o padrão do estilo |
| **Quando as abas não cabem** | **Rolar** (setas e roda do mouse) ou **Quebrar linha** |
| **Posição do ícone**, **Somente ícones** | Ícone à esquerda do nome ou acima dele; **Somente ícones** oculta o nome das abas que têm ícone e o mostra em uma dica. |
| **Ocultar barra de abas** | Oculta a barra no relatório. No editor, ela continua visível, semitransparente, com a marca *Oculto na visualização*. |

![Estilos de abas](./images/tabs-style-types.png)

**Cores** define a fonte, a **Cor principal**, as cores da aba ativa e ao passar o mouse, os fundos das abas e da barra, a **Linha da barra**, a **Espessura do indicador** e o **Raio dos cantos**. Com **Cor do texto ativo automática** ativado, os estilos Pílula e Grupo de botões escolhem texto branco ou escuro conforme a cor principal. **Área de conteúdo** define o fundo e o espaçamento do conteúdo; **Borda do componente** contorna o componente inteiro, com a barra de abas.

::: details Relatórios criados antes da versão 10.00
- As abas mantêm a aparência: o antigo tema *White* passa a ser **Cartão**, e *Blue transparent* e *Red transparent* passam a ser **Sublinhado** em azul ou vermelho.
:::

## Alternar abas

Em um monitor de parede, as abas podem se alternar sozinhas. Abra **Ações › Reprodução**:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Alternar abas** | Desativado | Com o relatório em visualização, abre a próxima aba visível a cada intervalo e recomeça depois da última. |
| **Intervalo (s)** | 5 | Segundos que cada aba fica na tela, no mínimo 2. |
| **Mostrar progresso** | Desativado | Desenha sob a aba atual uma linha fina que se preenche até a próxima aba abrir. |

A alternância pausa enquanto o ponteiro está sobre as abas, e clicar em uma aba reinicia a contagem a partir dela. No editor, ela não funciona; use **Visualizar** para vê-la. Veja [Fazer o conteúdo passar sozinho](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Trocar de aba sem a barra de abas

Com **Ocultar barra de abas** ativado, quem lê precisa de outra forma de mudar de aba:

- um [Botão de ação](/documentation/Visualization/Action-Button/), uma Imagem, um Ícone ou uma Forma com a ação de clique **Trocar aba**;
- [regras da aba padrão](#default-tab-rules) comandadas por um parâmetro que quem lê muda com um filtro.

No relatório, também dá para usar o teclado na barra de abas: as setas, **Home** e **End**.

## Layout para celular

No celular, a barra de abas fica sempre em cima, só valem o tipo de estilo e as cores, e não é possível pôr Abas dentro de Abas. Veja [Layout para celular](/documentation/Visualization/Mobile-Layout-View/).

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/) · [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/)
