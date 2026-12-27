---
source: cf5a3efe0a
title: Operação da IA e cotas
description: Acompanhe o uso do Agente de IA, defina a cota diária opcional de perguntas por usuário e decida por quanto tempo guardar perguntas, registros de diagnóstico e rascunhos de relatório.
---

# Operação da IA e cotas

O painel **Operações** do Agente de IA mostra as estatísticas de uso, e nele se define a cota diária de perguntas.

## 1. Abrir o painel Operações

1. Clique em **Agente de IA** no menu lateral, logo abaixo de **Início**.
2. Clique em **Operações** na barra de ferramentas. O botão só aparece para administradores.

O painel tem as abas **Uso** e **Cota**.

## 2. Acompanhar o uso

Escolha o período em **Hoje**, **Últimos 7 dias**, **Este mês** ou **Personalizado** e clique em **Atualizar**.

<div align="left"><img src="./images/ai-ops-usage-panel.png" alt="Painel Operações, aba Uso com Últimos 7 dias: Perguntas, Taxa de sucesso, Tempo de resposta com p95 e Total de tokens com entrada e saída" width="420px" /></div>

O resumo mostra:

- Perguntas
- Taxa de sucesso
- Tempo de resposta e p95
- Total de tokens de entrada e de saída

Com esses valores você percebe o crescimento do uso, falhas, mudanças no tempo de resposta e o consumo de tokens. São indicadores de operação: antes de atribuir uma causa a algo fora do normal, examine os detalhes da requisição e os logs do provedor.

Para monitorar a fila, configurar os workers e fazer um teste de capacidade que possa ser repetido, veja [Atender muitas perguntas ao mesmo tempo](/documentation/AI-Agent/Managing-High-Concurrency/). O cartão Tempo de resposta usa a duração registrada das execuções; para avaliar a espera na fila, meça à parte o tempo entre o envio da pergunta e a resposta.

## 3. Definir a cota diária de perguntas

Abra **Cota**.

<div align="left"><img src="./images/ai-ops-quota-panel.png" alt="Painel Operações, aba Cota: Ativar a cota diária de perguntas, Cota padrão, Isentar administradores, Exceções por função e tipo de usuário com Adicionar regra, e Salvar" width="420px" /></div>

| Opção | Para que serve |
| --- | --- |
| **Ativar a cota diária de perguntas** | Liga ou desliga o limite diário de perguntas por usuário. Vem desativada. |
| **Cota padrão** | Define quantas perguntas cada usuário pode fazer por dia, salvo exceção. |
| **Isentar administradores** | Deixa os administradores fora do limite diário. Vem ativada. |
| **Exceções por função e tipo de usuário** | Acrescenta cotas mais específicas. |

Quando várias regras se aplicam ao mesmo usuário, vale a maior cota. Depois de alterar a cota, clique em **Salvar**.

Como as perguntas são contadas:

- **O dia segue o fuso horário do servidor.** A contagem recomeça à meia-noite do servidor do Agente de IA, não à meia-noite de cada usuário.
- **Perguntas que falharam ou foram canceladas não contam.** Uma pergunta conta no dia em que foi feita, mesmo que termine depois da meia-noite.
- **Perguntas feitas no mesmo instante** podem passar todas pela verificação. Por isso, um usuário pode exceder o limite no número de perguntas que ainda estavam sendo enviadas.

Quem chegou ao limite vê:

> Você usou todas as perguntas de hoje (_cota_ por dia). Poderá perguntar novamente após _hora_. Contate o administrador se precisar de um limite maior.

_cota_ é a cota diária do usuário, e _hora_, a próxima meia-noite do servidor, mostrada no horário local do usuário. A pergunta não é iniciada.

A cota diária controla o uso ao longo de um dia. Ela não limita perguntas simultâneas nem aumenta a capacidade de processamento; para dimensionar os workers de análise, siga [Atender muitas perguntas ao mesmo tempo](/documentation/AI-Agent/Managing-High-Concurrency/).

## 4. Retenção dos dados do agente

O Agente de IA guarda um registro de cada pergunta que responde: a execução, com linhas de amostra do resultado, e os rastreamentos de diagnóstico. Guarda também os rascunhos de relatório criados com **Relatório a partir desta conversa** e pelos clientes de IA. Desde a versão 10.03, o administrador da plataforma decide por quanto tempo tudo isso é mantido, em **Configurações › Agente de IA › Configurações da plataforma**.

Só o administrador da plataforma vê essa página, ou seja, o administrador do locatário padrão, que gerencia os locatários. O que ele define vale para o servidor inteiro, com todos os locatários; os administradores de locatário não veem a página.

<div align="left"><img src="./images/ai-platform-settings-retention.png" alt="Configurações › Agente de IA › Configurações da plataforma: Retenção de dados com Excluir registros expirados desativado, execuções por 90 dias, diagnósticos por 14 e rascunhos de relatório por 30, o resultado de Ver o efeito e Última limpeza com Nenhuma limpeza ainda" width="100%" /></div>

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Excluir registros expirados** | Desativado | Liga a exclusão. Enquanto está desativado, nada é excluído e os outros valores não têm efeito. |
| **Manter execuções (dias)** | 90 | As perguntas mais antigas que isso são excluídas com os resultados e tudo o que foi registrado sobre elas. |
| **Manter diagnósticos (dias)** | 14 | Os rastreamentos de diagnóstico mais antigos que isso são excluídos. O prazo não pode ser maior que o das execuções. |
| **Manter rascunhos de relatório (dias)** | 30 | Os rascunhos sem alterações por esse tempo são excluídos, tenham sido salvos ou não. Um relatório salvo a partir de um rascunho está no Datafor e permanece. |

Os prazos são dias inteiros, de 1 a 3650. A única forma de guardar tudo para sempre é deixar a exclusão desativada.

1. Defina os prazos e clique em **Ver o efeito**: *Com estes períodos, a primeira limpeza excluiria 1647 execuções, 136599 diagnósticos e 0 rascunhos de relatório.* Essa verificação não exclui nada.
2. Ative **Excluir registros expirados** e salve. Se a alteração for excluir registros, o Datafor pergunta antes e mostra as quantidades: *Excluir registros expirados?* … *serão excluídos, sem recuperação.* Clique em **Salvar e excluir**.
3. A primeira limpeza roda em até um minuto, sem reinício; depois, a cada hora. **Última limpeza** mostra a hora e o que foi excluído, ou informa que a limpeza falhou e será repetida.

Cada valor indica de onde vem: **Definido aqui**, **Do .env** (as chaves `AGENT_VNEXT_RETENTION_ENABLED`, `AGENT_VNEXT_RETENTION_RUN_DAYS`, `AGENT_VNEXT_RETENTION_TRACE_DAYS` e `AGENT_VNEXT_RETENTION_REPORT_DRAFT_DAYS` em `ai-agent/.env`) ou sem indicação, quando é o padrão interno. O valor definido aqui prevalece sobre o do `.env`. **Voltar ao .env e aos padrões** remove na hora os valores definidos aqui.

- Uma execução que uma conversa ainda usa para perguntas de acompanhamento é mantida até deixar de ser necessária.
- O registro de auditoria não é afetado; ele tem retenção própria em **Configurações › Operações › Registro de auditoria**.
- Uma conversa do **Histórico** cujas execuções foram excluídas pode não mostrar mais as respostas.
- A limpeza roda em um processo próprio do Agente de IA, que por isso tem seis processos com os dois workers de análise padrão; com a exclusão desativada, esse processo fica ocioso.
