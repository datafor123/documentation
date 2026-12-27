---
source: 1b81ca5fb3
title: Verificação de linhagem
description: Em Configurações › Operações › Verificação de linhagem, veja os relatórios com referências quebradas, os modelos que nenhum relatório usa e as métricas vinculadas a modelos excluídos, com o problema de cada um, mova para a Lixeira as linhas marcadas e reconstrua os dados de linhagem.
---

# Verificação de linhagem

**Configurações › Operações › Verificação de linhagem** é a lista de limpeza dos administradores: relatórios que vão falhar ou não levam a lugar nenhum porque algo que citam deixou de existir, modelos que nenhum relatório usa e métricas da biblioteca cujo modelo foi excluído. Ela substitui a barra de saúde e as listas da antiga página **Dados › Linhagem**. Para ver o que um objeto usa e o que depende dele, abra [Ver linhagem do item](/documentation/Lineage/Viewing-an-Items-Lineage/).

A verificação cobre sempre todas as pastas, inclusive as pastas pessoais de todos os usuários. Portanto, um modelo listado como sem uso não é usado por nenhum relatório do servidor.

![Verificação de linhagem com as abas Relatórios com problemas 51 e Modelos que nenhum relatório usa 16, a pesquisa por Larkwood e o botão Mais, e três cópias de Larkwood - Sales Overview em uma pasta pessoal, em Público / Gallery e em Público / Samples, todas com o problema O destino do link "Larkwood - Store Performance" não existe mais, o proprietário admin e as ações Abrir e Mover para a lixeira](./images/lineage-check-reports.png)

## As três listas

Uma lista só aparece quando tem linhas; o número na aba é a quantidade delas. Quando as três estão vazias, a página mostra **Nenhum problema encontrado** (*Todas as referências dos relatórios são válidas e cada modelo é usado por um relatório.*).

| Lista | O que entra nela | Colunas |
| --- | --- | --- |
| **Relatórios com problemas** | Um painel ou relatório paginado que consulta um modelo excluído, que faz drill-through para um relatório que não existe mais ou o incorpora, ou (nos paginados) que tem um conjunto de dados SQL em uma fonte de dados que não existe mais | **Relatório**, com a pasta, **Problema**, **Proprietário** |
| **Modelos que nenhum relatório usa** | Um modelo que nenhum relatório, em nenhuma pasta, consulta | **Modelo**, com a fonte de dados, **Modificado**, **Criado por** |
| **Métricas com vínculo quebrado** | Uma métrica da biblioteca vinculada a uma medida de um modelo que foi excluído | **Métrica**, **Problema**, **Proprietário** |

A coluna **Problema** diz qual é o objeto, uma linha para cada problema:

- *O modelo "Retail Sales" foi excluído*: o relatório abre com erros nos gráficos que usam esse modelo. Restaure o modelo pela Lixeira ou abra o relatório e aponte os componentes dele para outro modelo.
- *O destino do link "Store Performance" não existe mais*: um drill-through ou uma página incorporada aponta para um relatório que foi excluído, ou que foi movido e não foi encontrado no novo lugar. Abra o relatório, escolha o destino de novo e salve.
- *A fonte de dados "erp" não existe*: um conjunto de dados SQL de um relatório paginado usa uma conexão que foi excluída. Crie a conexão de novo com o mesmo nome ou edite o conjunto de dados.
- *O modelo vinculado "Retail Sales" foi excluído* (métricas): a métrica já não é calculada por esse modelo. Restaure o modelo ou vincule a métrica a uma medida de outro.

Os relatórios são ordenados por pasta. Os modelos vêm do alterado mais recentemente para o mais antigo: *Um modelo alterado recentemente pode só não ter relatórios ainda. Verifique antes de excluí-lo.* O modelo de sistema **Platform Audit**, usado pelos painéis de auditoria, nunca aparece como sem uso.

**Pesquisar nome ou local** filtra a lista atual pelo nome, pelo caminho e pela pasta (relatórios) ou pela fonte de dados (modelos). Listas com mais de 50 linhas são divididas em páginas.

## Fazer a limpeza

- **Abrir** abre em uma nova aba o relatório, o modelo (no modelador) ou a métrica (na biblioteca de métricas).
- **Mover para a lixeira** está em cada linha. Para várias de uma vez, marque-as e clique em **Mover para a lixeira** na barra que toma o lugar das abas (*n selecionados*, com **Limpar seleção**). Depois vem a confirmação de sempre. Quem excluiu os relatórios e modelos pode restaurá-los pela **Lixeira**. Se há métricas vinculadas ao modelo, a mensagem diz quantas vão deixar de funcionar.
- Métricas não podem ser marcadas nem excluídas aqui. Exclua-as ou vincule-as de novo na [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

Sem a permissão Excluir, um relatório é recusado com *Você não tem permissão para excluir este relatório*, e um modelo, com *Você não tem permissão para excluir este modelo*. A lista é atualizada depois de cada movimentação.

Antes de mover um modelo para a Lixeira, olhe **Modificado** e **Criado por**: um modelo feito na semana passada para um relatório que ainda está sendo montado parece igual a um abandonado. Pergunte antes a quem o criou.

## Reconstruir os dados de linhagem

**Mais (⋯) › Reconstruir dados de linhagem**, à direita do campo de busca, percorre todos os relatórios do servidor e grava, para cada um, os modelos que ele usa, os campos por trás dos gráficos e os relatórios para os quais aponta. Quando não há problemas, a mesma ação aparece como link abaixo de *Nenhum problema encontrado*. Execute-a:

- uma vez, depois de atualizar a partir de uma versão anterior à 10.01, para que os relatórios salvos por versões antigas ganhem um registro em nível de campo;
- quando uma lista de impacto diz que há relatórios que *não têm registros em nível de campo* ou quando a dica do modelo, no gráfico de linhagem, não mostra a contagem de membros não utilizados;
- quando a linhagem parece errada, por exemplo depois de restaurar arquivos de um backup.

![Janela Reconstruir dados de linhagem: Verifica todos os relatórios e identifica novamente, a partir do conteúdo, os modelos usados e os relatórios vinculados, com Fechar e Reconstruir](./images/lineage-rebuild-dialog.png)

Clique em **Reconstruir**. A tarefa roda em segundo plano e informa *n de m relatórios verificados*; você pode fechar a janela e abri-la de novo para acompanhar, e **Cancelar** interrompe a tarefa. Só uma reconstrução roda por vez: outro administrador que abra a janela vê a que está em andamento, com **Iniciado por**. No fim, a janela diz *n relatórios verificados, m atualizados.* Os que não puderam ser lidos ficam em **Relatórios não analisáveis**, e **Exportar lista** os salva em um arquivo. Os relatórios em si não são modificados, e as permissões não mudam.

## Veja também

- [Entender a linhagem](/documentation/Lineage/Understanding-Lineage/)
- [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/)
