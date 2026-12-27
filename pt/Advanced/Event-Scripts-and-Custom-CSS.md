---
source: 35faf3615b
title: Scripts de eventos e CSS personalizado
description: Execute o seu próprio JavaScript quando alguém clica em um gráfico ou muda um filtro e altere o visual de uma página com CSS. Traz todos os eventos com a função de cada um, os valores que um clique passa e exemplos testados.
---

# Scripts de eventos e CSS personalizado

Um relatório pode executar pequenas funções JavaScript em certos momentos, por exemplo quando alguém clica em uma barra, e pode ter o próprio CSS. Os dois recursos são para quem escreve JavaScript ou CSS e precisa de algo que os painéis do editor não oferecem.

Procure primeiro uma configuração pronta: ela continua funcionando depois de uma atualização, e qualquer pessoa consegue mantê-la.

| O que você quer | O que usar |
| --- | --- |
| Abrir outro relatório ou um endereço web com um clique | [Drill-through](/documentation/Analysis/Drill-through/), que coloca os valores clicados no endereço |
| Filtrar outros componentes com um clique | [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) |
| Definir cores, bordas e fontes do relatório inteiro | [Temas de relatório](/documentation/Visualization/Report-Themes/) |
| Filtrar um relatório incorporado a partir da página que o recebe | [Mensagens XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) |

## Adicionar um script

1. Selecione o componente, abra **Ações › Eventos** e clique em **…** ao lado do evento.
2. Escreva uma única função. O editor já mostra a função com os argumentos; mantenha essa forma e preencha o corpo.
3. Clique em **Salvar** na janela e depois salve o relatório.

![Editor de script do evento Clique na área de plotagem, com uma função que envia a região clicada à página que recebe o relatório](./images/event-script-editor.png)

Para um script que roda uma vez, quando a página abre, clique em uma área vazia da tela e abra **Configurações › Evento de página › Evento de carregamento completo da página**.

O script roda no navegador de todos os que abrem o relatório, com o login de cada um. Não coloque senhas nem tokens nele. Só quem é de confiança deve poder editar relatórios que outras pessoas abrem.

## Eventos

Os eventos disponíveis dependem do tipo do componente.

| Evento | Onde | Função | Quando roda e o que faz o valor de retorno |
| --- | --- | --- | --- |
| **Clique na área de plotagem** | Gráficos, cartões, mapas, imagens | `clickPlotArea(params, event, measureName, xName, seriesName)` | Ao clicar em um ponto de dados. `return false` impede o que o clique faria normalmente: filtrar, detalhar, abrir o drill-through. |
| **Evento de clique na célula** | Tabela, Tabela dinâmica | `clickPlotArea(params, event)` | Ao clicar em uma célula. `return false` tem o mesmo efeito. |
| **Valor alterado** | Menu suspenso, Caixa de lista | `changedEvent(value, old)` | Depois que a seleção muda. |
| **Antes da alteração** | Alguns filtros | `preChange(value)` | Antes de o valor selecionado mudar. |
| **Ação de parâmetro › Resposta** | Alguns filtros | `preLink(value, selected, requestor, parameterName)` | Quando outro componente lê o filtro como parâmetro. O valor de retorno é passado no lugar de `value`. |
| **Antes da alteração** | Página web | `preChange(value)` | Antes de a página carregar. `value` traz os parâmetros da URL; retorne o objeto alterado. |
| **Evento de pré-execução** | A maioria dos componentes de dados | `shouldExecute(require, options)` | Antes de o componente se atualizar. `return false` cancela a atualização. |
| **Evento de pré-busca** | A maioria dos componentes de dados | `shouldFetch(query)` | Antes do envio da consulta. Precisa retornar a consulta. |
| **Evento pós-consulta** | Alguns componentes de dados | `fetched(data)` | Quando os dados chegaram, mas ainda não foram desenhados. Retorne `data`. |
| **Evento de carregamento completo da página** | Página | `contentLoaded(components)` | Quando o arquivo do relatório está carregado. `components` lista os componentes da página; nada foi desenhado ainda, e não há dados. |

Nos eventos de busca, a consulta e os dados têm uma estrutura interna que pode mudar de uma versão para outra. Prefira os eventos de clique e de alteração.

## O que um clique passa

Em um gráfico:

| Valor | Exemplo | Significado |
| --- | --- | --- |
| `xName` | `"West"` | A categoria clicada |
| `seriesName`, `measureName` | `"Net Sales"` | A série e a medida |
| `params.value`, `params.formatted` | `3979481.73`, `"$3,979,482"` | O número e o número como aparece na tela |
| `params.message.levels` | `[{ levelCaption: "Region", value: "West", … }]` | Todos os membros de dimensão por trás do ponto |
| `params.message.measures` | `[{ caption: "Net Sales", value: 3979481.73, … }]` | As medidas do ponto |

Em uma célula de tabela, `params.message.levels` lista os membros da linha clicada na ordem das colunas, e `params.message.value` e `params.message.formatted` trazem a célula clicada. O valor bruto chega como texto, por exemplo `"725181.49"`.

**Valor alterado** passa arrays com nomes de membros: `value` é `["[Store].[region].[West]"]` depois que alguém escolhe West, e `old` é `[]` se antes não havia nada selecionado.

Para ver tudo o que um evento passa, coloque `console.log(params)` na função e abra o console do navegador (F12).

## Exemplos

### Avisar à página que recebe o relatório o que foi clicado

O relatório está incorporado em um portal, e o portal deve reagir a um clique no gráfico de regiões. Em **Clique na área de plotagem**:

```js
function clickPlotArea(params, event, measureName, xName, seriesName) {
  window.parent.postMessage(
    { type: "region-clicked", region: xName, value: params.value },
    "https://portal.example.com"
  );
  return false;
}
```

O segundo argumento é o endereço do portal; assim, nenhum outro site recebe a mensagem. No portal:

```js
window.addEventListener("message", function (e) {
  if (e.origin !== "https://datafor.example.com") return;
  if (e.data && e.data.type === "region-clicked") {
    showRegion(e.data.region);
  }
});
```

`return false` evita que o gráfico também filtre ou detalhe. Se as duas coisas devem acontecer, deixe essa linha de fora.

### Desligar o drill-through em algumas linhas

Uma tabela tem um drill-through em Net Sales, mas não existe relatório de detalhe para as lojas do formato Flagship. A segunda coluna da tabela é Store Format. Em **Evento de clique na célula**:

```js
function clickPlotArea(params, event) {
  var format = params.message.levels[1].value;
  if (format === "Flagship") {
    return false;
  }
}
```

Clicar em uma linha Flagship não faz nada; todas as outras abrem o drill-through como antes.

## CSS personalizado

Clique em uma área vazia da tela, abra **Estilo › CSS personalizado** e clique em **…** ao lado de **Estilo personalizado**. O CSS vale só para esta página, no layout de desktop e no de celular. Para removê-lo, apague o texto.

| Seletor | A que se aplica |
| --- | --- |
| `.c-node` | A moldura de todos os componentes, inclusive a das abas, que contêm outros componentes |
| `.c-node[data-key="UUID-…"]` | Um componente |
| `.c-node .panel-heading` | A barra de título de um componente |

Para descobrir o `data-key` de um componente, abra o relatório, clique no componente com o botão direito, escolha **Inspecionar** e procure o elemento em volta que tem a classe `c-node`. Um componente copiado recebe uma chave própria.

O Datafor grava os estilos definidos no painel de propriedades diretamente no elemento. Por isso, a maioria das regras precisa de `!important`. Esta coloca uma borda colorida em um único cartão:

```css
.c-node[data-key="UUID-DB424C75-4CFC-4862-A477-499BD457AA01"] {
  border-left: 6px solid #e0a03a !important;
}
```

Os gráficos são desenhados em um canvas: o CSS muda a moldura em volta do gráfico, não as barras, as linhas nem os rótulos.

## Quando algo dá errado

- **O componente mostra *Falha ao carregar os dados*, ou o clique não faz nada.** Abra o console do navegador. Um erro de sintaxe aparece ali como `[Customize script]`, com o nome do evento.
- **Confira os scripts e o CSS depois de uma atualização.** Nomes de classes e estruturas de dados não são uma interface fixa. Anote quais relatórios têm scripts e abra-os após cada atualização.
- Para desligar um script, apague o texto, salve a janela e salve o relatório.

Veja também: [Configurações da página](/documentation/Visualization/Size-Display/) · [Incorporar relatórios com XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) · [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/)
