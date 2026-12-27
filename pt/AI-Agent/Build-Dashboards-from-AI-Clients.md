---
source: bfb62f7c6c
title: Montar painéis no Claude e no ChatGPT
description: Descreva um painel no Claude, no ChatGPT ou em outro cliente MCP e receba um relatório do Datafor montado com consultas governadas. Você vê a prévia na conversa, pede as mudanças e, ao salvar no Datafor, fica com um relatório de dados sempre atuais.
---

# Montar painéis no Claude e no ChatGPT

Descreva um painel no Claude, no ChatGPT ou em outro aplicativo de IA conectado ao Datafor e receba de volta um relatório do Datafor. Você diz para quem ele é e o que deve mostrar. O aplicativo faz as perguntas ao Datafor, monta a página e mostra uma imagem dela na conversa. Você pede as mudanças com as suas palavras e, quando estiver bom, abre o painel no Datafor, ajusta o que quiser e salva.

O resultado é um relatório comum do Datafor, não uma imagem nem uma cópia de números:

- **Todo número vem do Datafor.** O aplicativo só pode colocar na página resultados de perguntas que o Datafor respondeu na sua conta. Ele não consegue digitar números por conta própria.
- **O relatório continua ligado aos dados.** Cada componente executa a própria consulta governada sempre que o relatório é aberto. Assim, cada leitor vê os dados atuais, de acordo com as permissões e as políticas de linha dele.
- **Nada é salvo antes de você salvar.** O aplicativo gera um rascunho que só você consegue abrir. Ele só vira um relatório na sua pasta quando você clica em **Salvar** no Datafor.

![Você descreve o painel no aplicativo de IA; ele faz ao Datafor uma pergunta por agrupamento e período e depois monta a página; o Datafor guarda um rascunho privado e desenha a imagem; você abre o link no editor de relatórios, ajusta e salva, e daí em diante o relatório consulta os dados a cada abertura](./images/dashboard-from-ai-client-flow.svg)

Isso funciona em qualquer cliente que tenha as ferramentas do Datafor: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor e outros clientes MCP. Para conectar um deles, veja [Experimentar o Datafor no Claude e no ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/). No Claude Desktop, use a extensão do Datafor 1.3.0 ou posterior, que traz as cinco ferramentas do Datafor.

## 1. Um exemplo

A página abaixo foi montada em uma única conversa, com o modelo de exemplo *Larkwood Retail Sales*.

### O pedido

> Com o Datafor e o modelo Larkwood Retail Sales, monte uma página com o balanço de vendas de 2025 para os gerentes regionais: os números principais, a tendência mensal e as vendas por região e por categoria. Inclua botões para alternar os gráficos entre Net Sales e Gross Profit, e faça com que um clique em uma região filtre os outros gráficos.

O pedido já diz quem lê a página, o que ela mostra e como se comporta; por isso, o aplicativo a montou sem perguntar nada. Um pedido mais curto, como *Faça um painel com estes resultados*, costuma levar a uma ou duas perguntas antes: quem vai ler, o que é mais importante, que aparência deve ter.

### O que o aplicativo perguntou ao Datafor

O aplicativo dividiu a página em quatro perguntas, uma para cada agrupamento e período, e fez uma de cada vez:

| Pergunta | Resultado | Usado em |
| --- | --- | --- |
| Vendas líquidas, % de margem bruta e número de pedidos em 2025 | Uma linha: 5.924.861,35, 40,9%, 14.509 | Cartões de KPI |
| Vendas líquidas e lucro bruto por mês em 2025 | 12 linhas | Tendência mensal |
| Vendas líquidas e lucro bruto por região em 2025 | 4 linhas | Gráfico por região |
| Vendas líquidas e lucro bruto por categoria em 2025 | 6 linhas | Gráfico por categoria |

Com cada resposta vieram as ressalvas do Datafor, que o aplicativo repassou. Neste caso, o Datafor avisou que a medida *Net Sales* do modelo é contada antes das devoluções, ao contrário da definição certificada na biblioteca de métricas. É bom saber disso antes que um gerente regional compare a página com os números do financeiro, e a informação acabou virando uma nota no gráfico (veja a revisão mais adiante).

A alternância só é possível porque as duas métricas foram pedidas na mesma pergunta: um gráfico só alterna entre métricas que estão no próprio resultado.

### A primeira imagem

O aplicativo montou a página e pediu ao Datafor uma prévia, que apareceu na conversa:

![Primeira prévia: o título Larkwood 2025 Sales Review, três cartões de KPI (Net Sales $5.92M preenchido com a cor de destaque, Gross Margin % 40.9%, Orders 14.51K), um grupo de botões Show com Net Sales selecionado, um gráfico de linhas por mês, um de colunas por região e um de barras por categoria](./images/dashboard-from-ai-client-preview.png)

Quem desenha a imagem é o serviço de renderização do Datafor, a partir do rascunho e com dados reais, exatamente como o editor vai montar a página. No aplicativo do Claude para computador, ela aparece na conversa como **Report draft**, com o botão **Open in Datafor**. Outros aplicativos mostram a imagem se conseguem exibir imagens e sempre devolvem o link.

![O aplicativo do Claude para computador: o pedido de um painel de 2025 com vendas líquidas, lucro bruto, % de margem bruta e pedidos, a tendência mensal, vendas por região e um ranking de lojas; depois de sete chamadas ao Datafor, a resposta mostra um Report draft com o botão Open in Datafor, com quatro cartões de KPI e um gráfico combinado de vendas líquidas e margem bruta por mês](./images/dashboard-from-ai-client-claude-desktop.png)

Nessa segunda conversa, o Claude escolheu um gráfico combinado, com vendas líquidas e margem bruta em eixos separados, e incluiu um ranking de lojas em tabela, com barras de dados e a margem bruta abaixo de 35% em vermelho. Ele também conferiu a própria primeira prévia, viu que os nomes das lojas estavam cortados, alargou as colunas e a desenhou de novo antes de entregar o link.

### Pedir mudanças

> Transforme a tendência em um gráfico de área, com uma linha na média mensal. Abaixo da tendência, escreva que Net Sales é antes das devoluções. Abaixo do gráfico por região, diga que um clique filtra os outros gráficos. Use o nosso verde-azulado, #0F766E. Mostre a imagem com Gross Profit selecionado.

O aplicativo substituiu o mesmo rascunho, de modo que o link não mudou, e pediu a imagem com os botões em **Gross Profit**:

![Prévia revisada com Gross Profit selecionado: a cor de destaque é o verde-azulado, o gráfico mensal é de área, com uma linha tracejada de média em $201.89K e a nota de que Net Sales ali é antes das devoluções, e o gráfico por região traz a nota para clicar em uma região e filtrar os outros gráficos; todos os gráficos mostram o lucro bruto](./images/dashboard-from-ai-client-revised.png)

A linha de média acompanha a escolha: com Gross Profit selecionado, ela mostra a média mensal do lucro bruto. Você pode pedir várias opções de uma vez (até quatro imagens), por exemplo *Mostre com cada métrica selecionada*.

## 2. O que você pode pedir

Peça com as suas palavras; o aplicativo converte o pedido na descrição de página com que o Datafor monta o relatório.

| Você pode pedir | Por exemplo |
| --- | --- |
| **Layout** | “KPIs no alto, a tendência na largura inteira, região e categoria lado a lado.” A página é uma grade de 24 colunas; o que você não posiciona vai para baixo. “Faça caber em uma tela” ajusta a página inteira à janela. |
| **Cartões de KPI** | “Destaque as vendas líquidas em azul-escuro”, que dá a esse cartão um fundo próprio. “Compare com o ano passado”, quando o mesmo resultado tem a coluna do período anterior. |
| **Tipos de gráfico** | Colunas, barras, linhas, área, combinado, empilhado e empilhado 100%, pizza, donut, funil, cascata, dispersão, matriz de calor, treemap, explosão solar, Sankey, radar, medidor, bullet, diagrama de caixa, calendário, nuvem de palavras, mapas coroplético e de bolhas, cartões de tendência de KPI e tabelas simples, dinâmica, hierárquica e pai-filho. Um gráfico que não serve para o resultado é recusado com o motivo, por exemplo uma pizza com mais de 12 fatias, e o aplicativo escolhe outro. |
| **Alternância de métricas** | “Botões para alternar entre vendas líquidas, lucro bruto e pedidos” (de 2 a 8 métricas, em botões ou em um menu suspenso). |
| **Clicar para filtrar** | “Um clique em uma região filtra os outros gráficos.” Cliques e filtros funcionam dentro de um mesmo modelo de análise. |
| **Filtros** | “Um filtro de região para a página inteira”, “um intervalo de datas que abra nos últimos 12 meses”. Um período móvel acompanha o calendário a cada vez que o relatório é aberto. |
| **Texto com números dinâmicos** | “Uma frase no alto com o total de vendas e a melhor região.” Os números e nomes do texto são tirados dos resultados e recalculados quando o relatório roda; por isso, acompanham os dados e os filtros. |
| **Cálculos** | “Acrescente a participação de cada região no total”, “mostre o crescimento em relação ao mês anterior”. O Datafor recalcula tudo sempre que o relatório roda; com uma simulação, o aplicativo pode mostrar os valores antes. |
| **Exibição dos números** | Ordenação, rótulos de valor, unidades (“em milhões”), linhas de referência (um valor ou a média), cores por regra em uma tabela dinâmica (“crescimento negativo em vermelho, com uma seta para baixo”). |
| **Tema** | Um dos temas de relatório, pelo nome ou pela descrição: Simples, Negócios, Verde-azulado, Quente, Suave, Escuro, Azul tech ou Grafite (“use o tema escuro”, “faixas de título azul-marinho, como nos nossos relatórios de negócios”). Um relatório novo recebe o tema Simples, a menos que você peça outro; a mudança em um relatório salvo mantém o tema dele. Para seguir a aparência de um relatório existente, diga o nome (“no tema do nosso Monthly Store Review”): o aplicativo consegue ler o tema de um relatório. |
| **Aparência** | Uma cor de destaque e uma paleta por cima do tema, cores para membros específicos (“West sempre em azul”), fontes e tamanhos, fundo, bordas e cantos dos cartões, fundo da página, um logotipo ou outra imagem que você passar ao aplicativo. |
| **Várias páginas** | “Uma página para o resumo e uma por região.” Até 8 páginas com até 24 itens cada, com títulos de seção; um filtro posto acima das páginas vale para todas. |

Para conferir uma página maior antes que algo seja criado, peça *Mostre o plano primeiro*. O aplicativo faz então uma simulação: o Datafor devolve o que cada item vai desenhar e o valor de cada cálculo, e nada é guardado.

## 3. Abrir, ajustar e salvar

1. Clique em **Open in Datafor** ou abra o link que o aplicativo der (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). Se o navegador pedir, entre no Datafor antes.
2. O editor de relatórios monta a página a partir do rascunho. Tudo nela é componente comum: mova, troque o tipo de um gráfico, acrescente um componente seu.

   ![O rascunho Larkwood 2025 Sales Review aberto no editor de relatórios, ainda não salvo: os cartões de KPI em verde-azulado, os botões Show e o gráfico de área By month com a nota e a linha de média em $493.74K, com o painel Componentes à direita e Salvar na barra de ferramentas](./images/dashboard-from-ai-client-editor.png)

3. Clique em **Salvar**. O nome do arquivo já vem preenchido com o título. Você precisa da permissão de sempre para salvar relatórios na pasta escolhida.

Até você salvar, o rascunho existe só no Agente de IA. Se você fechar a aba, nada fica nas suas pastas, mas o link continua funcionando e abre o rascunho de novo mais tarde.

Para mudar um relatório já salvo, peça na mesma conversa. O link passa a abrir o relatório salvo com a mudança aplicada, e uma mensagem diz o que mudou, por exemplo *Alterações da IA aplicadas a este relatório: 1 atualizadas, 1 adicionadas, 0 removidas. Salve o relatório para mantê-las.* Os componentes em que o aplicativo não mexeu conservam as suas edições, e os que você acrescentou permanecem. Salve de novo para manter a mudança.

## 4. Partir de um relatório que você já tem

O aplicativo consegue ler a estrutura de um relatório que você pode abrir e montar um novo parecido:

> Encontre o nosso relatório *Monthly Store Review* no Datafor e monte a mesma página para a região Northeast em 2025.

Ele procura o relatório pelo nome, pelo link ou pela pasta e recebe as abas, os componentes, as métricas, os agrupamentos, os valores dos filtros e o tema, mas não os dados. Depois, faz ao Datafor as perguntas de que a nova página precisa e monta um novo rascunho. O relatório existente nunca é alterado.

## 5. Dicas

- **Diga quem vai ler e o que importa.** “Para gerentes de loja, com foco na margem” rende uma página melhor que “um painel de vendas”.
- **Peça juntas as métricas que têm o mesmo agrupamento e período.** Uma só pergunta sobre vendas líquidas e lucro bruto por mês dá ao aplicativo um resultado em que o gráfico pode alternar as duas, e poupa consultas.
- **Leia as ressalvas.** Com cada resposta, o Datafor informa suposições, definições de métricas, associações de membros e resultados truncados. Ponha na página as que os leitores precisam conhecer, como nota de um gráfico ou uma linha de texto.
- **Não deixe números digitados no texto.** Peça que os números do texto sejam valores dinâmicos. Um número que o aplicativo escreve na frase continua igual quando os dados ou um filtro mudam.
- **Confira a imagem e depois abra.** Pedir as mudanças na conversa é mais rápido que editar muitos componentes à mão. Deixe o editor para os retoques finais.

## 6. Limites

- O aplicativo só pode usar resultados das perguntas que ele mesmo fez ao Datafor naquela conversa. Ele não tem acesso a SQL, a MDX nem ao banco de dados e não consegue salvar, compartilhar nem excluir relatórios.
- Um rascunho só abre para o usuário que o criou. Para outro usuário, ou se o rascunho foi substituído ou excluído, aparece *Não foi possível abrir este rascunho de relatório de IA: não existe, foi substituído ou você não tem acesso.* Se o administrador ativar a exclusão de registros expirados, os rascunhos sem alterações por 30 dias (o padrão) são excluídos; os relatórios salvos a partir deles permanecem. Veja [Retenção dos dados do agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- Os links usam o endereço definido em **Configurações › Acesso e integração › Endereço do site**. Se ele não foi definido, apontam para `127.0.0.1` ou para o nome de host do próprio servidor. Veja [Endereço do site](/documentation/System/Site-Address/).
- A prévia depende do serviço de renderização no servidor do Datafor. Se ele não estiver em execução, o rascunho é criado mesmo assim; abra o link sem a imagem.
- As imagens que você acrescenta precisam ser SVG desenhado pelo aplicativo ou arquivos que você passar a ele (PNG, JPEG, WebP, GIF, SVG), no máximo 12, de até 64 KB cada. Endereços da web são recusados. Uma imagem é só decoração: os números desenhados nela não acompanham os dados.

A referência das ferramentas e a solução de problemas estão em [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#build-a-report-from-the-conversation). Para criar um relatório a partir de uma conversa na página **Agente de IA** do próprio Datafor, veja [Criar um relatório a partir da conversa](/documentation/AI-Agent/AI-Chat/#make-a-report-from-the-conversation).
