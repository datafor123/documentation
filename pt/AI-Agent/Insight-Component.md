---
source: 099cc87ff0
title: Componente Insight de IA
description: Adicione um botão de insight de IA a um relatório, escolha que componentes ele lê e leia, gere de novo ou repita o insight na janela Insight de IA.
---

# Componente Insight de IA

**Insight de IA** é um botão na página do relatório. Um clique envia ao Agente de IA os dados que a página, uma aba ou os componentes escolhidos já carregaram, e o agente escreve uma visão geral e os principais insights na janela **Insight de IA**. Antes da versão 11.00, essa janela se chamava *Dashboard Data Analysis* na interface em inglês.

## Adicionar o botão

1. No editor de relatórios, abra a aba **Componentes** do painel da página, digite *Insight de IA* em **Pesquisar componentes** ou procure em **Assistentes** e arraste o bloco **Insight de IA** até a tela. O novo botão tem 44 × 44 px e o mesmo ícone de IA da barra de ferramentas do visualizador.

   ![Botão de insight de IA no cabeçalho do relatório Larkwood Sales Overview, ao lado do filtro Year, com a dica Insight de IA](./images/ai-insight-button-tooltip.png)

2. Em **Ações › Escopo da análise**, escolha o que ele lê:

| Escopo da análise | O que lê |
| --- | --- |
| **Página inteira** (padrão) | Todos os componentes de dados da página |
| **Guia atual** | Os componentes da mesma aba do mesmo componente Abas; se o botão não está em uma aba, a página inteira |
| **Componentes escolhidos** | Os componentes selecionados em **Componentes**; se nenhum foi selecionado, a página inteira |

![Escopo da análise definido como Componentes escolhidos](../Visualization/Assists/images/ai-insight-scope.png)

3. Ajuste a aparência na aba **Estilo**: **Borda** (com fundo e efeitos), **Descrição da imagem**, **Imagem** (uma imagem sua no lugar do ícone de IA) e **Estilo de Hover**. Sem descrição da imagem, a dica que aparece ao passar o mouse é *Insight de IA*, e nada mais diz ao leitor o que o ícone faz. Em uma página cheia, escreva uma descrição curta, como *Explicar esta página*.
4. Se quiser, use **Ações › Visibilidade** para mostrar o botão só a alguns usuários, a algumas funções ou com certos valores de parâmetro.

O botão funciona em **Visualizar** e no modo de visualização. No editor, o clique só mostra uma mensagem que pede para visualizar o relatório.

## O que acontece no clique

O primeiro clique em uma página carrega o programa de IA e verifica o modelo, o que pode levar alguns segundos. Enquanto a janela não abre, novos cliques não fazem nada.

O insight analisa só os dados já carregados nos componentes do escopo e não executa consultas adicionais. São lidas no máximo 50 linhas por componente. Quando há mais linhas e o primeiro campo é um nível de tempo (dias, meses…) em ordem cronológica, vão as 50 mais recentes, e uma pergunta como *como foram as últimas semanas* ainda pode ser respondida; nos outros casos, vão as 50 primeiras. A resposta termina com uma nota de cobertura que cita os componentes cortados, por exemplo *“Net sales by day”: últimas 50 de 365 linhas*.

Ficam de fora o próprio componente Insight de IA, os componentes sem dados e os blocos de valor do Texto formatado; a linha de espera informa quantos são (*2 componente(s) sem dados não incluídos*). Filtros sem valor selecionado não são dados e não entram nessa contagem.

| Mensagem | Significado |
| --- | --- |
| *Este relatório não tem dados para analisar* | Nada no escopo da análise carregou dados. Verifique o escopo e os filtros. |
| *Não foi possível abrir o Insight de IA. Tente novamente mais tarde ou contate o administrador.* | O navegador não conseguiu carregar o programa de IA. Recarregue o relatório; se continuar acontecendo, o navegador não está alcançando o serviço do Agente de IA. |

## A janela Insight de IA

![Janela Insight de IA sobre o relatório Larkwood Sales Overview: nível de detalhe Padrão, a visão geral com vendas líquidas de US$ 11.091.257 e margem bruta de 40,9%, e os quatro primeiros insights com os números em negrito](./images/ai-insight-window.png)

Enquanto a IA trabalha, a janela mostra *Preparando insight* e o que está sendo lido, por exemplo *Lendo 10 gráfico(s): Net sales (USD) · after discounts, Gross margin · gross profit ÷ net sales, Orders e outros · 3 componente(s) sem dados não incluídos*. O **Nível de detalhe** fica abaixo do título:

| Nível | O que você recebe | Espera habitual |
| --- | --- | --- |
| **Padrão** (já selecionado) | Uma visão geral e até cinco insights principais, com as conclusões primeiro e poucos números, além do principal risco e da principal oportunidade, quando existem | De meio minuto a dois minutos, conforme o modelo e o número de gráficos |
| **Detalhado** | Até oito insights principais, cada um com uma frase sobre o que significa, e a seção **Gráfico a gráfico**, com um parágrafo para cada gráfico com mais de uma linha de dados | Mais longa que a do nível Padrão |

Os dois níveis leem os mesmos dados. O Detalhado não carrega mais linhas: ele trata de todos os gráficos, e não só das constatações mais importantes. O Datafor guarda o nível no navegador para o próximo insight. No fim de um resultado, **Gerar versão detalhada** ou **Mudar para a versão padrão** mostra o outro nível.

![Seção Gráfico a gráfico de um insight detalhado, com um parágrafo para cada gráfico: Net Sales by Month, by Store, Gross Profit by Product, Net Sales by Region e by Channel Type](./images/dashboard-insight-chart-by-chart.png)

**Fechar a janela não interrompe a análise.** Feche-a para ver os gráficos enquanto a IA trabalha; um clique no botão abre de novo a janela, no ponto em que a análise estiver ou já com o resultado. Enquanto o relatório continua aberto na aba do navegador, cada resultado fica guardado para aqueles dados, aquele nível de detalhe e aquele idioma. Se os dados não mudaram, reabrir a janela mostra o resultado na hora, e voltar a um nível já lido também não exige espera. Mudar um filtro muda os dados: o próximo clique faz uma nova análise, e a dos dados antigos é interrompida. Recarregar a página apaga os resultados.

Quando a análise falha, a janela mostra **Falha ao gerar análise**, o motivo e o botão **Tentar novamente**. *O serviço de IA está temporariamente indisponível. Tente novamente mais tarde.* indica que o navegador não teve resposta do serviço do Agente de IA. Se a sua cota diária de perguntas acabou, a mensagem diz isso e a partir de quando você pode perguntar de novo. Nesse caso não há **Tentar novamente**, porque até lá o pedido seria recusado outra vez (veja [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/)).

Os títulos das seções (**Visão geral**, **Principais insights**, **Principal risco**, **Principal oportunidade**, **Gráfico a gráfico**) e a nota de cobertura saem no idioma da interface: inglês, chinês (simplificado e tradicional), japonês, italiano, francês, alemão, espanhol ou português; nos demais idiomas, em inglês. Os números são lidos como a página os mostra: *26.930* em um relatório alemão ou italiano é 26930, e uma coluna de porcentagem é lida como porcentagem.

## Outras formas de abrir o mesmo insight

- Qualquer Imagem, Ícone, Forma ou Botão de ação pode abrir a janela: defina a ação de clique como **Abrir análise de IA** e escolha um **Escopo da análise**. Use um Botão de ação se quiser um botão com texto. Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).
- No painel **AI Agent** de um relatório, o botão principal do cartão de boas-vindas, **Analisar este painel**, e a ação rápida **Insights do painel** (ícone de raio) escrevem o mesmo insight na conversa, em vez de abrir a janela. O cartão mostra o que está sendo lido, por exemplo *Lendo 6 gráfico(s): Net Sales by Month, …*. Cada troca de nível acrescenta uma resposta; os insights do histórico da conversa não têm essa opção.

## Requisitos

- O Agente de IA precisa estar configurado, e o leitor precisa ter permissão para usá-lo. Veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/) e [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/).
- O insight lê os dados que o leitor pode ver, com os filtros do momento.
- Trate o texto como uma interpretação dos números da página, não como substituto das definições de métricas governadas.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| *O componente de análise de IA não está carregado; não é possível abrir a análise* | Um botão usa **Abrir análise de IA** em uma página em que a extensão de insight de IA não pôde ser carregada. Recarregue o relatório e verifique se o componente Insight de IA está instalado. |
| O insight ignora um gráfico | O gráfico não tinha dados ou está fora do **Escopo da análise** escolhido. |
| O insight só fala dos primeiros meses de um gráfico diário longo | O gráfico está ordenado por uma medida ou da data mais recente para a mais antiga; por isso, foram enviadas as 50 primeiras linhas. Ordene por data crescente ou use um nível de tempo menos detalhado. |
| O insight é curto demais | Mude para **Detalhado**. |
