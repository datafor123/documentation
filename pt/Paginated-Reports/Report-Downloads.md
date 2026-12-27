---
source: 5ba2641ae5
title: Downloads de relatórios
description: As exportações e impressões de relatórios paginados são executadas como tarefas em segundo plano. Veja onde ficam os arquivos, quais são os limites por usuário e por tarefa e o que significam as mensagens de falha.
---

# Downloads de relatórios

Toda exportação ou impressão de um relatório paginado é uma **tarefa** executada no servidor. As de relatórios pequenos terminam em poucos segundos e o arquivo é baixado na hora, sem que você perceba. As maiores continuam depois que o visualizador avisa: *O relatório é grande e está sendo gerado em segundo plano*. Quando o arquivo fica pronto, aparece uma notificação com o botão **Baixar**, e ele fica à sua espera em **Downloads de relatórios**.

Os arquivos gerados por uma [assinatura](/documentation/Paginated-Reports/Subscriptions/) também são tarefas, que pertencem a quem criou a assinatura.

## Onde encontrar os arquivos

- **No visualizador:** **Downloads de relatórios**, na barra de ferramentas, abre um painel lateral só com as tarefas deste relatório. Com o visualizador aberto dentro do console, **Ver tudo em Minha conta**, no alto do painel, leva à página do console descrita abaixo. Na visualização do designer, o botão fica esmaecido enquanto o relatório não tiver sido salvo nenhuma vez.
- **No console:** **Minha conta › Downloads de relatórios** lista as tarefas de todos os seus relatórios, com filtros por relatório e status. A página só aparece quando o plugin de relatórios paginados está instalado.

![Painel lateral Downloads de relatórios no visualizador, com os arquivos PDF e Excel (plano) deste relatório e os parâmetros, o status, a hora de envio, a duração e o tamanho de cada um](./images/viewer-report-downloads.png)

![Minha conta › Downloads de relatórios com os arquivos de vários relatórios e os filtros de relatório e status](./images/report-downloads-my-account.png)

Cada linha mostra o resumo dos parâmetros (o mesmo texto do marcador `{_filters}`, sem os parâmetros ocultos), o formato, o status, quando a tarefa foi enviada, quanto tempo levou e o tamanho do arquivo. Em Minha conta, também aparece o nome do relatório. Ações:

| Ação | Disponível quando |
| --- | --- |
| **Baixar** / **Abrir** | A tarefa foi concluída. Os PDFs se abrem no navegador; os outros formatos são baixados. |
| **Cancelar** | A tarefa está na fila ou em execução. Cancelar uma tarefa em execução interrompe a geração; uma consulta que já está rodando no banco de dados pode demorar um pouco para parar. |
| **Excluir** | A tarefa terminou, com qualquer resultado. Exclui o registro e o arquivo. |
| **Motivo** | A tarefa falhou. Mostra a mensagem explicada abaixo. |

As listas se atualizam sozinhas a cada poucos segundos enquanto houver uma tarefa sua em execução. Você só vê as suas próprias tarefas.

## Limites

| Limite | Padrão | Configuração no `settings.xml` |
| --- | --- | --- |
| Tarefas na fila e em execução, por usuário | 5 | `task-max-queued-per-user` |
| Duração de cada tarefa | 30 minutos | `task-timeout-minutes` |
| Tempo de guarda dos arquivos | 90 dias | `task-retention-days` |
| Tarefas simultâneas (conjuntos de dados SQL) | 2 | `task-concurrency` |
| Tarefas simultâneas (conjuntos de dados de modelo) | 1 | `model-task-concurrency` |
| Linhas exportadas, conjunto SQL | 200.000 | `export-max-rows` |
| Linhas exportadas, conjunto de modelo | 100.000 | `model-export-max-rows` |
| Seções exportadas | 1.000 | `list-max-sections` |

Os conjuntos de modelo são calculados pelo mesmo mecanismo de análise dos painéis e ficam na memória como um único resultado; por isso rodam um de cada vez e têm um limite de linhas menor. Os arquivos ficam no servidor, em `pentaho-solutions/system/datafor-pagereport-output/<user>/` ou na pasta indicada em `output-dir`, e continuam lá depois de uma atualização do plugin.

## Mensagens de falha

| Mensagem | O que aconteceu | O que fazer |
| --- | --- | --- |
| *Os dados excedem o limite de exportação. Use parâmetros para restringir o intervalo.* | Um conjunto SQL devolveu mais linhas do que `export-max-rows`. | Acrescente parâmetros, restrinja os que já existem ou divida o relatório. |
| *Os dados do modelo excedem o limite de exportação…* | Um conjunto de modelo devolveu mais linhas do que `model-export-max-rows`. | Restrinja o intervalo; para listagens de detalhes, use um conjunto SQL. |
| *Seções demais para exportar.* | O relatório teria mais seções do que `list-max-sections`. | Restrinja-o com parâmetros ou deixe que uma [assinatura](/documentation/Paginated-Reports/Subscriptions/) gere um arquivo por valor de parâmetro. |
| *O resultado da consulta excede o limite do mecanismo de análise.* | O mecanismo de análise recusou a consulta (mais de 500.000 linhas de resultado). | Restrinja o intervalo ou use um conjunto de dados SQL. |
| *A consulta excedeu o tempo limite.* | O banco de dados ou o mecanismo de análise não respondeu dentro do tempo limite da consulta. | Restrinja o intervalo ou peça a um administrador que aumente `query-timeout-seconds`. |
| *A tarefa excedeu o tempo máximo e foi interrompida.* | A tarefa passou de `task-timeout-minutes`. | Restrinja o intervalo ou escolha uma exportação de dados, mais rápida que o PDF. |
| *Você já tem várias tarefas na fila ou em execução.* | Você chegou a `task-max-queued-per-user`. | Espere uma tarefa terminar ou cancele uma. |
| *O servidor foi reiniciado e a tarefa foi interrompida.* | As tarefas não sobrevivem a um reinício do servidor. | Envie-a de novo. |
| *O servidor ficou sem memória.* | A geração precisou de mais memória do que o servidor tinha. | Restrinja o intervalo ou use uma exportação de dados; se acontecer de novo, avise um administrador. |
| *A definição do relatório tem erros.* | O relatório foi salvo com problemas ou deixou de ser válido depois de uma mudança no modelo. | Abra-o no designer, corrija os erros da lista e salve. |

## Abrir uma URL de exportação diretamente

O visualizador usa tarefas, mas o endereço de exportação também pode ser chamado diretamente, por exemplo de um script: `GET /datafor/plugin/datafor-pagereport/api/render/export?path=<report path>&format=pdf&p_<name>=<value>`. Essa chamada gera o arquivo de forma síncrona e devolve **413** quando o limite de linhas é ultrapassado. Use-a para relatórios pequenos ou quando precisar do arquivo na própria resposta HTTP; para arquivos agendados, use uma assinatura.

## Veja também

- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Minha conta](/documentation/Console/My-Account/)
