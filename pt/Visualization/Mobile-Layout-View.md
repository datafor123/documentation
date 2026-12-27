---
source: e13f630918
title: Layout para celular
description: Monte um layout de celular para um relatório, formate-o para telas pequenas e leve-o aos celulares.
---

# Layout para celular

Além da página de desktop, um relatório pode ter um layout para celular. Ele usa os mesmos componentes, com os mesmos dados, filtros e interações. Você decide quais aparecem no celular, onde ficam e que tamanho têm, e pode mudar a formatação deles só para o celular. Nada do que você faz no layout para celular altera a página de desktop.

Um relatório sem layout para celular ganha um automaticamente: o celular mostra os componentes empilhados na ordem de leitura, e o designer do layout para celular abre com esse arranjo já na tela. Veja [Layout automático para celular](#automatic-mobile-layout).

## Abrir o designer do layout para celular

1. Abra o relatório no modo de edição.
2. Na barra de ferramentas, clique em **Layout mobile** (ícone de telefone).

As alterações não salvas vão junto: você pode alternar entre a página de desktop e o layout para celular quantas vezes quiser e salvar uma vez só, de qualquer um dos lados. A exceção é o relatório que nunca foi salvo: **Layout mobile** abre primeiro a janela de salvamento, e o designer só abre depois que você salva. (No caso raro em que as alterações não podem ser levadas, por exemplo porque o navegador bloqueia o armazenamento local, o editor pede que você salve antes.)

O designer tem três áreas:

| Área | Para que serve |
|---|---|
| Tela do celular (à esquerda) | A página do celular. Ela rola na vertical e não tem altura fixa. |
| **Componentes** | Todos os componentes que ainda não estão no celular, cada um em um cartão de prévia. Os que ficam dentro de um contêiner Abas na página de desktop mostram **Posição na área de trabalho: *abas / página***. **Layout automático**, no cabeçalho, refaz o layout para celular a partir da página de desktop. |
| Painel de formatação (à direita) | As configurações de estilo do componente selecionado, aplicadas só ao layout para celular. |

Na barra de ferramentas, **Layout web** volta ao editor da página de desktop, **Limpar tudo** retira todos os componentes da tela do celular, o botão de QR code abre um link de visualização no celular, e **Salvar** salva o relatório.

![Designer do layout para celular de Retail Chain Performance: na tela do celular, o título, quatro cartões de medida, dois por linha, e dois gráficos, com o cartão Net Sales selecionado e as seções de Estilo dele no painel de formatação; Componentes lista o cartão Return Rate, que foi retirado do celular](./images/mobile-layout-designer.png)

## Montar o layout

- **Adicionar**: aponte para um cartão em **Componentes** e clique em **+**. O componente entra abaixo do último da tela, com a largura inteira, e fica selecionado. Se você não o vir, role a tela para baixo.
- **Mover**: arraste o componente. Ele não sai da largura da tela.
- **Redimensionar**: arraste o canto inferior direito. A maioria dos gráficos se lê melhor na largura inteira.
- **Retirar**: selecione o componente e clique em **×** ou pressione **Delete**. Ele volta para **Componentes**; nada é excluído do relatório. Os componentes que estavam abaixo sobem para ocupar o espaço dele; os outros espaços vazios ficam como você os deixou.
- **Recomeçar**: **Limpar tudo** devolve todos os componentes a **Componentes**, depois de pedir confirmação. Já **Layout automático** refaz o layout inteiro a partir da página de desktop.

As posições e os tamanhos são guardados em proporção à largura da tela; por isso, o mesmo layout serve para qualquer celular. O componente mantém as proporções: em uma tela mais larga, ele também fica mais alto.

## Layout automático para celular

Um relatório que nunca teve layout para celular funciona no celular sem ele. O Datafor arruma os componentes a partir da página de desktop:

- Os componentes seguem a ordem de leitura da página de desktop: as linhas de cima para baixo e, em cada linha, da esquerda para a direita. Uma coluna de componentes à esquerda, como uma coluna de cartões ao lado de uma grade de gráficos, vem antes do resto.
- Os componentes que estão sobre a mesma forma de fundo ficam juntos; assim, um cartão não perde o título nem a legenda.
- Os filtros e controles de parâmetro sobem, com o rótulo deles, para logo depois do título da página, antes do primeiro gráfico ou tabela. Filtros e cartões pequenos, como cartões de KPI e medidores, ficam dois por linha.
- Gráficos, tabelas, mapas e textos usam a largura inteira. Tabelas e mapas recebem altura suficiente para rolar ou mover o conteúdo; os gráficos ficam com uma altura de 0,6 a 1 vez a largura.
- As imagens mantêm o tamanho e ficam centralizadas.
- Um contêiner Abas usa a largura inteira, e os componentes de cada aba vão para a mesma aba no celular.
- As formas com texto viram rótulos de texto; rótulos curtos que estão lado a lado na página de desktop continuam lado a lado.
- Ficam de fora as formas sem texto, os ícones de um só caractere, as linhas, os textos de cor muito clara (que só eram legíveis sobre uma forma escura) e as Abas dentro de outro contêiner Abas.

É nesse layout que o celular abre um relatório assim. Ele é calculado a cada abertura; por isso, acompanha as mudanças na página de desktop, e nada fica salvo no relatório. O designer do layout para celular abre com o layout gerado já na tela e avisa que ele foi gerado. Ajuste-o se quiser e salve para que passe a ser o layout para celular do relatório. Daí em diante, um componente acrescentado à página de desktop só aparece no celular depois que você o adiciona no designer.

Para refazer o layout a partir da página de desktop a qualquer momento, clique em **Layout automático** no cabeçalho de **Componentes**. Se a tela já tem componentes, o designer pergunta antes, porque o layout atual será substituído. Clique em **Salvar** para manter o resultado.

### Mostrar a página de desktop no celular

Se o relatório se lê melhor como página de desktop, retire todos os componentes da tela do celular, por exemplo com **Limpar tudo**, e salve. A tela passa a dizer que os telefones mostrarão a página de desktop, e o celular abre o relatório como no computador. Para voltar atrás, clique em **Layout automático** na tela vazia, ou adicione componentes a ela, e salve.

## Formatar para o celular

Selecione um componente na tela. O painel de formatação mostra as configurações de **Estilo** dele, sem as abas **Dados**, **Análise** e **Ações**. Cada mudança é salva como um valor próprio do celular; se você voltar ao valor do desktop, esse valor próprio deixa de existir.

As configurações que definem conteúdo ou comportamento são herdadas da página de desktop e aparecem somente para leitura, por exemplo:

- Texto do título e títulos dos eixos
- Mínimo e máximo dos eixos
- Formatos numéricos dos rótulos de dados
- Cores condicionais, cores por campo e cores das séries
- Campos da dica, opções da barra de ferramentas e de interação, controles de zoom dos eixos

Mude-as no editor da página de desktop. No celular, o que se costuma ajustar são os tamanhos de fonte, o alinhamento do título, a posição da legenda, os rótulos de dados, os espaçamentos e as bordas.

## Abas no celular

Adicione à tela o próprio contêiner Abas e depois preencha cada aba separadamente para o celular:

1. Clique duas vezes na área de conteúdo do contêiner ou clique em **Editar conteúdo da aba**. Aparece uma barra com **Editando “*nome da aba*” | Concluir**.
2. Clique no nome de uma aba para escolher a que você vai preencher.
3. Clique em **+** em um cartão de **Componentes**. O componente entra na aba atual com a largura inteira dela. Mova-o e redimensione-o ali dentro.
4. Para terminar, clique em **Concluir**, pressione **Esc** ou clique fora do celular.

No celular, os nomes das abas ficam sempre em cima e rolam para o lado quando não cabem. O layout para celular não aceita Abas dentro de Abas. Ao retirar um contêiner Abas da tela, os componentes que estão nele também voltam para **Componentes**.

## Visualizar e compartilhar

- **QR code**: leia o código com um celular para abrir o relatório no layout para celular. O link é temporário e deixa de funcionar quando você fecha a janela. O celular precisa alcançar o servidor: se você abriu o Datafor por `localhost`, o código também aponta para `localhost`; abra o Datafor pelo endereço de rede antes de gerar o código.
- **Ver no computador**: abra o relatório no modo de visualização e clique no ícone de telefone da barra de ferramentas. O layout para celular aparece na moldura de um celular; **Layout web** volta à página de desktop.
- **Links para quem usa o celular**: o celular abre sozinho o layout para celular, o salvo ou o [automático](#automatic-mobile-layout). Para forçar esse layout em qualquer navegador, acrescente `__device=mobile` à URL do relatório ou do compartilhamento, por exemplo `.../api/open/<report>?__device=mobile`. O link do QR code já traz essa opção.

O celular só mostra os componentes que estão no layout para celular. Um relatório cujo autor esvaziou a tela do celular, ou que só tem formas e linhas, abre como página de desktop. Com `__device=mobile`, o link desse relatório mostra uma mensagem que avisa que ele é exibido como página de desktop nos telefones.

Os tablets (iPad, tablets Android) sempre abrem a página de desktop. Para ver o layout para celular em um tablet, use um link com `__device=mobile`.

## Como o relatório se comporta no celular

- Deslize o dedo para rolar a página. Tabelas, árvores de decomposição largas e a barra de abas rolam dentro da própria área.
- Toque em uma barra, fatia ou ponto para ver a dica e filtrar os outros componentes; toque de novo para limpar. Os filtros funcionam como no desktop.
- Toque em um componente para ver a barra de ferramentas dele e, por exemplo, ativar o drill-through, ampliar o componente ou abrir **Mais**.
- Quando o celular gira, a página é rearrumada para a nova largura.

## Dicas para uma página fácil de ler no celular

- Use a largura inteira para gráficos e tabelas. Deixe a meia largura para cartões, KPIs e filtros pequenos.
- Dê aos gráficos uma altura de cerca de 0,6–0,8 da largura e limite as categorias para que os rótulos continuem legíveis.
- Em um grupo de botões com muitas opções, ajuste **Estilo › Layout › Botões por linha** para que o texto caiba em cada botão.
- Não deixe um mapa ou uma tabela longa ocupar a tela inteira. Reserve espaço acima ou abaixo para que se possa continuar rolando a página.

Veja também: [Abas](/documentation/Visualization/Multi-Tabbed-Page/)
