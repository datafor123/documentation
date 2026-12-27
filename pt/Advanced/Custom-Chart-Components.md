---
source: 71d23093f5
title: Componentes de gráfico personalizados
description: Como criar um tipo de gráfico que o Datafor não tem, com um assistente de programação ou à mão, conferir no seu computador, enviar, testar em um relatório e publicar para todos.
---

# Componentes de gráfico personalizados

Quando nenhum dos gráficos prontos mostra o que você precisa, dá para acrescentar um tipo de gráfico próprio. Ele aparece na biblioteca de componentes, recebe campos do painel **Modelo de análise** e tem as opções na aba **Estilo**. A consulta, as permissões, os filtros e o formato dos números ficam por conta do Datafor; o componente só desenha.

Não é preciso saber programar. O kit de desenvolvimento traz instruções para assistentes de programação com IA, como Claude Code, Codex, Cursor ou GitHub Copilot: você descreve o gráfico e o assistente escreve o componente. Para escrever o código por conta própria, leia também [Desenvolver um componente personalizado](/documentation/Advanced/Writing-a-Custom-Component/).

Esta página mostra como criar um componente do começo ao fim: um **gráfico de halteres**, que apresenta duas medidas por categoria e a distância entre elas.

![Relatório com o gráfico de halteres pronto, comparando Cost of Goods e Net Sales por Category. Home Decor foi clicada: as outras linhas estão esmaecidas, a dica mostra os valores dela e o gráfico Net Sales by Region, ao lado, está filtrado](./images/component-in-view.png)

Antes, veja se não há um gráfico pronto que sirva ([Adicionar componentes](/documentation/Visualization/Adding-Charts/#the-component-library)). Os gráficos prontos ganham opções a cada versão; a manutenção de um componente personalizado fica por sua conta.

## Requisitos

| | |
| --- | --- |
| Datafor | Uma versão posterior à 11.00 e uma conta de administrador, para baixar o kit e enviar o componente. Se houver vários locatários, o administrador de cada um cuida dos componentes do próprio locatário. |
| No seu computador | Um navegador e um assistente de IA que consiga trabalhar com os arquivos de uma pasta. Para escrever o código à mão, um editor de texto. |
| Opcional | Node.js, para rodar a verificação do kit na linha de comando. |

Nada é instalado no servidor do Datafor, e ele não precisa ser reiniciado.

## 1. Baixar o kit de desenvolvimento

1. Abra **Configurações › Geral › Componentes de extensão** e clique em **Baixar kit de desenvolvimento**.
2. Descompacte `datafor-open-component-kit.zip` em uma pasta sua.

| No kit | Para que serve |
| --- | --- |
| `AGENTS.md` | As instruções para o assistente de IA, qualquer que seja ele. `CLAUDE.md` só encaminha o Claude Code para esse arquivo. |
| `components/` | Três exemplos para tomar como base; o seu componente também fica aqui |
| `preview.html` | Mostra o componente no navegador com dados de exemplo |
| `types/datafor-component.d.ts` | Tudo o que um componente pode usar, para quem escreve o código |
| `tools/check.js` | A verificação pela linha de comando |

## 2. Decidir o que o gráfico precisa

Responda a estas quatro perguntas antes de pedir qualquer código. Das respostas saem as caixas e as opções que os autores de relatórios vão ver.

| Pergunta | Gráfico de halteres |
| --- | --- |
| Quais campos ele recebe? Quantos de cada tipo, e quais são obrigatórios? | Uma dimensão, **Category**, e duas medidas, **From** e **To**; todas obrigatórias |
| O que o autor poderá mudar? | A ordem das linhas, a exibição dos valores e a cor do segundo ponto |
| O que acontece com um clique? | A linha filtra os outros gráficos |
| Como ele se chama? | Tipo `contoso.dumbbell`, nome *Dumbbell chart* |

O **tipo** é formado pelo nome curto da empresa, um ponto e o nome do gráfico, tudo em minúsculas. Não use `acme`, que já é dos exemplos do kit. Escolha com cuidado: é pelo tipo que os relatórios encontram o componente, e não dá mais para mudar o tipo depois que algum relatório passa a usar o componente.

Uma caixa de medida recebe uma única medida. Se o gráfico precisa de três medidas, planeje três caixas.

## 3. Pedir o componente à IA

Abra a pasta descompactada no assistente e descreva o gráfico; pode ser em português. O gráfico de halteres foi descrito assim:

```text
Read AGENTS.md first, then build a component in this kit.

Type: contoso.dumbbell, name "Dumbbell chart".
Fields: one dimension "Category", two measures "From" and "To", all required.
Drawing: one row per category. A dot for From and a dot for To on a shared scale,
joined by a grey line. Category names on the left, the values beside the dots.
A legend at the top with the names of the two measures.
Options: order (largest difference first / as queried), show values, color of the To dot.
Clicking a row filters the other charts. Hovering shows the tooltip.
Add sample data for four regions, run the checks and fix what they report.
```

Um esboço ou uma captura de tela de um gráfico parecido ajuda mais do que uma descrição longa. No fim, o kit tem uma pasta nova:

```text
components/contoso.dumbbell/
  index.js     the component
  sample.js    sample data for the preview
```

`index.js` é o componente, e `sample.js` traz os dados de exemplo da prévia.

Se você não tem um assistente à mão e quer acompanhar o resto da página, copie o [código completo](/documentation/Advanced/Writing-a-Custom-Component/#the-complete-example) para esses dois arquivos e acrescente `"contoso.dumbbell"` à lista em `components/list.js`.

## 4. Conferir no seu computador

Clique duas vezes em `preview.html` e escolha o componente em **Component**. A página de prévia existe só em inglês.

![Página de prévia com contoso.dumbbell: à esquerda, as configurações e as verificações; à direita, o gráfico com dados de exemplo, North selecionado e a dica de South](./images/component-preview.png)

1. Clique em **Run contract checks**. Todas as verificações precisam ficar com a marca verde. As duas últimas linhas lembram o que testar no item 4 desta lista. As verificações desenham o componente sem dados, com células vazias, em um espaço muito pequeno, com 40 vezes o número de linhas do exemplo, com tema escuro e como captura de tela.
2. Mude cada opção em **Settings** e veja se o gráfico acompanha.
3. Arraste o canto da moldura para diminuir e aumentar o gráfico.
4. Clique em um ponto de dados: em **Events**, no fim da coluna da esquerda, aparece `select`, e os outros pontos ficam esmaecidos. Um clique no fundo desfaz a seleção. Passe o mouse sobre um ponto de dados para ver a dica de ferramenta.
5. Mude **Theme** para *Dark* e leia os rótulos de novo.

Diga ao assistente o que está errado, com as suas palavras, por exemplo *os nomes das categorias ficam cortados quando o gráfico é estreito*, e recarregue a página a cada mudança.

## 5. Enviar o componente

1. Compacte a **pasta do componente**, não os arquivos soltos. No Windows, clique com o botão direito em `contoso.dumbbell` e escolha a opção de compactar em arquivo ZIP (no Windows 10, **Enviar para › Pasta compactada**). O zip pode ter até 5 MB e leva um só componente.
2. Em **Configurações › Geral › Componentes de extensão**, clique em **Enviar componente** e escolha o zip.
3. O Datafor verifica o pacote e, se achar algum problema, não salva nada. Clique em **Copiar tudo**, cole a lista no assistente, compacte a pasta de novo e escolha o arquivo novo.

   ![Janela de envio depois de uma verificação que falhou: um tipo diferente do nome da pasta e uma chamada fetch proibida, com o botão Copiar tudo](./images/component-upload-problems.png)

4. Quando a janela mostrar o nome e a versão do componente, clique em **Enviar**.

O código de um componente roda no navegador de todas as pessoas que abrem um relatório com esse componente e usa o login de cada uma. A verificação encontra erros, não más intenções: envie só componentes de origem conhecida e, se o código vier de fora, peça a alguém que o leia.

## 6. Testar em um relatório

O componente novo fica **Em teste**: na biblioteca de componentes, ele só aparece para o administrador que o enviou.

1. Crie um relatório. Clique em uma área vazia da tela, abra **Componentes › Personalizado** no painel **Visualizações** e arraste o bloco para a página. O tamanho padrão é um quadrado pequeno; para definir o tamanho desde o início, desenhe um retângulo na página em vez de arrastar o bloco até ela.

   <div align="left"><img src="./images/component-library-custom.png" alt="Grupo Personalizado da biblioteca de componentes, com o bloco Dumbbell chart e a descrição dele: compara duas medidas em cada categoria" width="360px" /></div>

2. Escolha o modelo e preencha as caixas da aba **Dados**. Na captura, o modelo é o de exemplo *Larkwood Retail Sales*, com **Category**, **Cost of Goods** e **Net Sales**.

   ![O gráfico de halteres no editor de relatórios, com Category, Cost of Goods e Net Sales nas três caixas](./images/component-in-report.png)

3. Defina as opções do próprio componente na aba **Estilo**, na seção que leva o nome dele. Título, fundo, borda, barra de ferramentas e o texto que aparece quando não há dados são iguais aos dos outros gráficos.

   <div align="left"><img src="./images/component-style-options.png" alt="Aba Estilo com a seção Dumbbell chart aberta: Order, Show values e Color of To" width="272px" /></div>

4. Adicione outro gráfico, clique em uma linha do componente e confira se o outro gráfico foi filtrado.
5. Salve o relatório. Se ele for lido no celular, abra-o em um aparelho ou confira o [layout para celular](/documentation/Visualization/Mobile-Layout-View/). Se for exportado para PDF, exporte-o uma vez para ver como fica.

Dados de exemplo são sempre comportados. Os reais têm nomes longos, valores negativos e centenas de categorias: teste com os campos que as pessoas vão usar de verdade.

As caixas **Dicas**, **Eixo de tempo** e **Filtros** da aba **Dados** vêm do Datafor e funcionam sem código nenhum: uma medida em **Dicas** aparece quando alguém passa o mouse sobre uma linha.

## 7. Publicar

Em **Componentes de extensão**, clique em **⋮** ao lado do componente e escolha **Publicar**. A partir daí, todos os autores de relatórios do locatário o encontram em **Personalizado**.

![Lista de componentes de extensão com Dumbbell chart 1.0.0 em teste e o menu Publicar, Baixar, Excluir](./images/component-uploaded.png)

Um relatório com um componente em teste pode ser aberto por qualquer pessoa que tenha acesso ao relatório. A fase de teste só faz com que o componente não apareça na biblioteca das outras pessoas.

## Alterar um componente já enviado

Peça a alteração ao assistente, com um número de `version` maior; depois confira, compacte e envie como da primeira vez. O Datafor reconhece o tipo e mostra **Atualizar componente** com as duas versões. O status continua o mesmo.

- **A atualização vale na hora para todos os relatórios que usam o componente.** Antes, baixe a versão atual: **⋮ › Baixar** devolve o zip que foi enviado. Para voltar à versão anterior, envie esse zip de novo.
- **Mantenha os ids das caixas e das opções.** É por eles que os relatórios guardam campos e configurações. Opções novas podem entrar a qualquer momento e começam com o valor padrão. Mas, se uma caixa muda de id, o campo dela some de todos os relatórios, e uma caixa obrigatória vazia deixa o gráfico em branco; se uma opção muda de id, ela volta ao valor padrão. Os nomes que aparecem na tela podem mudar à vontade. Diga ao assistente: *não renomeie nem remova os ids de slots e settings que já existem*.
- **Para testar uma versão nova sem mexer nos relatórios existentes**, envie-a como um segundo componente: copie a pasta, use `contoso.dumbbell-next` como nome da pasta e como `type`, e exclua-o quando terminar.

## Desativar ou excluir um componente

| Menu **⋮** | Biblioteca de componentes | Relatórios que o usam |
| --- | --- | --- |
| **Desativar** | Some para todos | No lugar dele aparece *Componente desativado*; o resto do relatório continua funcionando |
| **Ativar** | Volta a aparecer | O componente volta a ser desenhado, com os mesmos campos e opções |
| **Excluir** | Some, e não dá para desfazer: guarde o zip | No lugar dele aparece um aviso. Ao enviar de novo um componente do mesmo tipo, os campos e as opções voltam |

## Solução de problemas

| O que aparece | O que fazer |
| --- | --- |
| *Compacte a pasta do componente, não apenas os arquivos* | Suba um nível e compacte a pasta `contoso.dumbbell`. |
| *type (…) must match the component folder name (…)* | Use o mesmo nome na pasta e no `type` de `index.js`. |
| *O nome da pasta não pode ser usado como identificador* | Use letras minúsculas, algarismos e hifens, com um prefixo e um ponto, como `contoso.dumbbell`. |
| *Somente arquivos js, css, json e svg são permitidos* | Tire da pasta imagens, fontes e outros arquivos. Desenhos pequenos podem ser feitos em SVG no código. |
| *index.js:27: fetch() – components get their data from ctx.data only* | Um componente não pode carregar dados por conta própria. Inclua os dados no modelo e crie no componente uma caixa para eles. |
| *index.js:27: absolute URLs (CDNs, APIs)* | Coloque a biblioteca na pasta `lib` do componente. ECharts e D3 já vêm incluídos; veja [Bibliotecas](/documentation/Advanced/Writing-a-Custom-Component/#libraries). |
| O componente não está na lista da página de prévia | Acrescente o nome da pasta a `components/list.js`. |
| O componente não está na biblioteca | Ele está em teste e foi enviado por outra pessoa, ou está desativado. Se o editor de relatórios já estava aberto na hora do envio, recarregue a página. |
| O gráfico continua vazio no relatório | Preencha todas as caixas obrigatórias. Se o gráfico funcionava antes de uma atualização, provavelmente um id foi renomeado: envie de novo a versão anterior. |
| O clique não filtra os outros gráficos | Peça ao assistente que declare `events: ["select"]` e emita `select`; depois confira a configuração do [filtro cruzado](/documentation/Analysis/Cross-Filtering/) no relatório. |
