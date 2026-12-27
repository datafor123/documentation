---
source: 10ed8638c1
title: Mensagens de erro e de falta de dados
description: O que um componente mostra quando a consulta não retorna nada, falha ou é cortada, e como definir a mensagem de falta de dados.
---

# Mensagens de erro e de falta de dados

Um componente que não tem nada para desenhar diz o motivo, em texto cinza, no meio dele.

## Resultados vazios

| Mensagem | Causa |
| --- | --- |
| *Sem dados com os filtros atuais* | Um filtro, um parâmetro ou um valor passado na URL não deixa nenhuma linha. |
| *Sem dados com as condições de vínculo atuais* | Um clique em outro gráfico (filtro cruzado) não deixa nenhuma linha. |
| *Sem dados* (ou o texto que você definiu) | A consulta não retorna linhas, mesmo sem nenhuma condição. |

A mensagem não tem botões. Passe o mouse sobre o componente: a barra de ferramentas aparece como sempre, e **Condições** lista todas as condições aplicadas, com **Limpar** em cada vínculo e **Limpar todos os vínculos**. Se **Estilo › Barra de ferramentas › Modo de exibição** está em **Oculto** (o padrão dos cartões), o componente não tem barra, e quem lê não consegue abrir a lista; para permitir isso, mude para **Mostrar ao passar o mouse**.

![Resultado vazio com a barra de ferramentas e o botão Condições ao passar o mouse](./images/conditions-empty.png)

Alguns gráficos têm um estado vazio próprio: uma pizza cujos valores são todos 0 mostra um anel cinza com *Todos os valores são 0*; um medidor ou um indicador circular sem dados mostra a mensagem em vez de uma escala vazia.

## Definir a mensagem de falta de dados

| Nível | Onde | Vale para |
| --- | --- | --- |
| Componente | Estilo › **Dados vazios** | Este componente |
| Página | Página › Estilo › **Dados vazios** | Os componentes que não têm configuração própria |
| Sistema | Configurações › Geral › Configuração do sistema › Relatórios › **Mensagem sem dados** | Todos os relatórios e componentes sem configuração própria, a partir da próxima vez que o relatório abrir |

![Configurações de Dados vazios da página](./images/page-empty-data.png)

- **Mostrar mensagem**: desativado, o componente fica em branco para quem lê (os autores ainda veem uma mensagem discreta).
- **Texto de dados vazios**: deixe em branco para usar o texto do sistema, que aparece na caixa como exemplo, ou *Sem dados*, no idioma de quem lê, se o sistema não tem um. Depois que o sistema passa a ter um texto, um relatório só volta a mostrar *Sem dados* se você digitar isso.
- **Fonte**: tamanho e cor da mensagem.

Os relatórios salvos entre as versões 10.00 e 10.02 enquanto a mensagem do sistema estava personalizada guardam esse texto no próprio relatório e continuam com ele; para voltar a seguir a configuração do sistema, limpe o **Texto de dados vazios** da página.

Um Cartão de medida pode mostrar outro texto no lugar do valor: Estilo › Dados vazios › **Valor vazio como**.

## Erros

| Mensagem | Causa | O que fazer |
| --- | --- | --- |
| *A consulta excedeu o tempo limite. Reduza os filtros e tente novamente* | A consulta demorou mais que o tempo limite do mecanismo de consulta. | Use filtros mais restritivos ou peça a um administrador que verifique o modelo ou o tempo limite. |
| *Não tem permissão para ver estes dados* | O usuário não pode ler o modelo ou os dados dele. | Peça acesso. |
| *Não foi possível carregar o modelo de análise usado por este componente. Peça ao administrador para verificar o modelo* | O próprio modelo está com defeito para todos, por exemplo porque uma tabela ou view SQL que ele usa não existe mais ou não retorna uma coluna-chave. Antes da versão 10.02, aparecia um erro de permissão ou de *modelo danificado*. | Um administrador abre o modelo; o log do servidor tem uma linha *Analysis model: name failed to load: reason*. |
| *Um campo usado por este componente já não existe* | Um campo ou membro foi renomeado no modelo ou removido dele. | Substitua o campo na aba Dados. |
| *Falha ao carregar os dados* | Qualquer outro erro. | Clique em **Tentar novamente**. |

**Tentar novamente** aparece quando o tempo se esgota e em outros erros, mas não quando o modelo não carrega. Os autores têm também **Detalhes**, com o texto de erro do servidor; quem lê nunca o vê.

## Resultados cortados

Quando uma consulta retorna mais linhas que o **Máx. registros de consulta** da página (Página › Configurações › Desempenho; 20.000 por padrão), o componente desenha as primeiras e mostra um ícone de aviso no canto inferior direito. Passe o mouse sobre o ícone para ler *Mostrando apenas as primeiras {shown} de {total} linhas*. Os autores veem também o que fazer: adicionar um filtro ou um limite de linhas ou aumentar **Máx. registros de consulta** nas [configurações da página](/documentation/Visualization/Size-Display/#row-limit). A quem lê, a mensagem sugere adicionar um filtro.

![Gráfico de linhas cortado em 1.000 linhas, com o ícone de aviso e a mensagem](./images/truncated-results-notice.png)

As linhas entram na ordem da consulta. Por isso, uma série temporal cortada termina antes da hora, como no gráfico acima, que para em setembro de 2024.

Mesmo assim, um gráfico pode se recusar a desenhar quando tem mais pontos de dados que o limite, porque uma linha pode produzir vários pontos. Um gráfico com duas ou mais medidas desenha um ponto por medida em cada linha: 15.000 linhas com duas medidas dão 30.000 pontos. Os gráficos de linhas e de colunas só contam os pontos que têm valor; as lacunas preenchidas para combinações inexistentes de legenda e categoria não entram na conta. O gráfico que passa do limite mostra *Os pontos de dados ({count}) excedem o limite. Adicione um filtro ou aumente "Máx. registros de consulta" nas configurações da página.*

## De qual configuração eu preciso?

| Situação | Configuração |
| --- | --- |
| O resultado inteiro está vazio | A mensagem de falta de dados (esta página) |
| Algumas células estão vazias | **Valores vazios como**, na medida; veja [Tabela](/documentation/Visualization/Table/) |
| Membros sem dados devem aparecer mesmo assim | [Mostrar itens sem dados](/documentation/Analysis/Show-Items-with-No-Data/) |

Veja também: [Configurações da página](/documentation/Visualization/Size-Display/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
