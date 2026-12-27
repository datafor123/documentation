---
source: 394bd1026f
title: Monitoramento e limites
description: Para administradores. Veja o que requer a sua atenção, gerencie as assinaturas e os alertas de todos, transfira-os para outra pessoa, consulte cada execução e defina limites, orçamentos de IA, retenção e modelos.
---

# Monitoramento e limites

Esta página é para administradores. **Configurações › Notificações › Assinaturas e alertas** reúne as assinaturas de painéis, os alertas de métricas e as assinaturas de relatórios paginados de todos os usuários. São cinco abas: **Visão geral**, **Assinaturas**, **Alertas**, **Histórico** e **Configurações**. A aba faz parte do endereço (`#/settings/notify-ops?tab=alerts`); por isso, ao recarregar a página ou usar o botão Voltar do navegador, você continua nela.

Nesta tela, o proprietário de uma assinatura ou de um alerta aparece como **Criador**. Não confunda com o tipo de usuário Criador.

## Aba Visão geral

![Visão geral: Os serviços estão funcionando normalmente, com os orçamentos do dia de resumos de IA e de atribuição; Requer atenção com uma assinatura cuja página não terminou de carregar, com Executar agora e Ver execuções; e Hoje com o número de execuções concluídas, parciais e com falha](./images/ops-overview.png)

### Linha de status

Com tudo no ar, ela mostra **Os serviços estão funcionando normalmente**, e **Detalhes** traz o **Serviço de renderização** (fila e percentil 95 do tempo de renderização), os **Links temporários** e o **Agendador**. Um item com falha aparece à parte, em vermelho, com o que fazer, por exemplo *O agendador não está a funcionar: assinaturas e alertas agendados não serão executados. Verifique o datafor.log e reinicie o servidor.*

**Orçamento de IA (hoje)** e **Orçamento de atribuição (hoje)** mostram o consumo do dia, como *3 / 200*. Ficam laranja em 80%, vermelhos quando se esgotam e mostram **Desativado** quando o orçamento é 0.

### Requer atenção

O número ao lado do título conta só o que cabe a um administrador resolver. Uma assinatura ou um alerta entra na lista quando a última execução falhou ou terminou como **Parcial** por um motivo que o proprietário não pode corrigir:

| Motivo | O que o item oferece |
| --- | --- |
| Serviço de renderização inacessível, renderização da página expirada ou com falha, página que não terminou de carregar, execução expirada ou interrompida | **Executar agora**, depois de corrigir a causa |
| Falha na entrega pelo canal, canal inexistente, limite de taxa do canal | **Ir para “Canais de entrega”** |
| Links temporários bloqueados | **Ir para “Endereço do site”**; veja [Links temporários](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links) |
| Falha no resumo de IA ou na atribuição | **Ir para “Serviço de IA”** |
| Destinatário sem e-mail | **Ir para “Usuários”** |
| Proprietário desativado ou que não existe mais, com a assinatura ou o alerta ainda ativo | **Transferir** para outra pessoa ou **Desativar** |

Os itens com o mesmo motivo ficam sob um só título, com o número de afetados: um serviço de renderização parado aparece uma vez, não uma vez por assinatura. Cada item mostra desde quando falha e quantas vezes seguidas, e **Ver execuções** abre o histórico dele. **Executar agora** pede confirmação e informa quantas pessoas e canais vão receber. **Avaliar agora**, em um alerta, não pede, porque só envia quando a condição é atendida.

As falhas que o proprietário pode corrigir não entram nessa conta: um destinatário sem acesso ao relatório, um componente ou uma consulta de alerta que falha depois de uma mudança no modelo, uma exportação grande demais. Ele já recebeu um e-mail sobre elas. Uma linha abaixo as resume, *Outros 2 não foram concluídos por motivos de negócio; os criadores foram avisados*, e **Ver** as lista com **Abrir relatório** e **Ver execuções**. Uma delas sobe para **Requer atenção** quando:

- falhou 5 vezes seguidas ou por 7 dias: *O criador não resolveu*, com **Transferir** e **Desativar**;
- o proprietário não tem e-mail: *O criador não tem e-mail e não recebe o aviso*;
- itens de 3 ou mais proprietários falharam pelo mesmo motivo em 24 horas: *Vários falharam ao mesmo tempo; possível causa comum*, em geral um problema na fonte de dados ou no modelo.

Um item sai da lista quando uma execução posterior dá certo. Assinaturas e alertas desativados nunca aparecem, e os que só rodam manualmente saem 7 dias depois da última execução. As execuções que terminaram como **Concluído** só com avisos, como um orçamento de IA esgotado, não são problemas; veja [Resultados das execuções](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-results).

### Hoje

As execuções do dia por resultado, para assinaturas, alertas e relatórios paginados. Clique em um número para abrir o **Histórico** já filtrado por ele.

## Abas Assinaturas e Alertas

![Aba Assinaturas: filtros por tipo, proprietário e relatório, a pesquisa por nome e uma lista com nome, relatório e proprietário, destinatários, agendamento com a próxima execução, último resultado, a chave Ativa, Executar agora e o menu ⋯; uma das linhas é uma assinatura de relatório paginado](./images/ops-subscriptions.png)

**Assinaturas** mostra juntas as assinaturas de painéis e as de relatórios paginados, estas marcadas como **Paginado** abaixo do nome. Filtre por tipo, proprietário e relatório ou pesquise pelo nome. **Alertas** tem a mesma organização, com um filtro de modelo, a métrica e a condição e o **Estado** de cada alerta. Quando a última avaliação falhou, o estado fica esmaecido, com o aviso de que pode estar desatualizado.

**Destinatários** resume quem recebe, como *2 pessoas · 1 canal*; nos relatórios paginados, *Lista de 12 itens* ou *Lista SQL*; ou então *Somente salvo em pasta*. Passe o mouse para ver os nomes. Quem [parou de receber](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) é contado à parte: *3 pessoas*, com a indicação de que 1 parou de receber entre parênteses.

Ações de cada linha:

| Ação | O que faz |
| --- | --- |
| **Ativa** | Pausa ou retoma o item |
| **Executar agora** / **Avaliar agora** | Executa na hora; nas assinaturas, depois de uma confirmação |
| **⋯ › Execuções** | O histórico de execuções do item |
| **⋯ › Abrir relatório** | Abre o relatório (é ali, no visualizador, que se editam as assinaturas de relatórios paginados) |
| **⋯ › Editar** | Abre o editor. Ao salvar, o relatório ou o modelo é verificado com as permissões do proprietário, não com as suas, e os destinatários que não poderiam ver os dados são listados como sempre. Quando o proprietário é um Leitor, **Enviar para** fica fixo nele, e não é possível adicionar canais. |
| **⋯ › Transferir** | Passa o item para outro usuário; veja abaixo |
| **⋯ › Excluir** | Exclui o item e o histórico de execuções dele, depois de uma confirmação que cita o proprietário |

Marque várias linhas para **Desativar** ou **Transferir** todas de uma vez.

### Transferir para outro proprietário

Use a transferência quando alguém sai ou muda de função: filtre pelo proprietário, marque tudo, clique em **Transferir** e escolha o novo. A partir daí, é ele que gerencia o item, que passa a ser executado com as permissões dele: as mensagens de canal e os alertas mostram os dados que ele vê.

- O novo proprietário precisa poder ler o relatório (nos alertas, usar o modelo) e não pode já ter um item com o mesmo nome. Usuários Leitores não podem assumir. O que não pode ser transferido continua na janela com o motivo, para você escolher outra pessoa.
- As cotas não são verificadas.
- O proprietário anterior e o novo são avisados, e a transferência fica no [Registro de auditoria](/documentation/System/Audit-Log/).

## Aba Histórico

Todas as execuções dos três tipos em uma lista, da mais recente para a mais antiga: tipo, **Agendamento** ou **Manual**, nome, relatório e proprietário, o resultado (por exemplo, *Concluído · 3 entregue(s)* ou *Não enviado · Ainda em alarme*) e a hora. Filtre por tipo, status, data, objeto ou proprietário. Clique em um nome para ver só as execuções daquele item, com os detalhes explicados em [Histórico de execuções](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-history). As execuções são guardadas pelo período de retenção descrito abaixo.

## Aba Configurações

![Aba Configurações: Configurações básicas com Entrega padrão Só e-mail, Retenção de 90 dias e os links para canais de entrega e plataformas de mensagens, e depois Limites para criadores, leitores e destinatários](./images/ops-settings.png)

As configurações valem sem reiniciar. Uma barra no rodapé conta as alterações e oferece **Descartar** e **Salvar**, que salva a aba inteira. Se você muda de aba com alterações não salvas, o Datafor pergunta se quer continuar editando, descartá-las ou salvar antes.

**Configurações básicas**: **Entrega padrão** (veja [Padrões para todos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#defaults-for-everyone)) e **Retenção (dias)**: por quanto tempo ficam guardados as execuções e os arquivos gerados, 90 dias por padrão. A limpeza roda todo dia às 03:00.

**Limites** e **Limites diários de IA**:

| Configuração | Padrão | Observações |
| --- | --- | --- |
| **Assinaturas por criador** | 20 | Os administradores não têm limite |
| **Alertas por criador** | 20 | Os administradores não têm limite |
| **Assinaturas por leitor** | 5 | Os Leitores só podem assinar para si mesmos |
| **Alertas restritos por leitor** | 5 | 0 desliga os alertas restritos |
| **Destinatários por assinatura** | 50 | Pessoas, depois de expandir as funções |
| **Resumos de IA por dia** | 200 | Por locatário. 0 desliga os resumos e tira a opção do editor. Quando o orçamento se esgota, as execuções restantes do dia saem sem resumo. |
| **Atribuições diárias** | 50 | Análises de IA dos alertas por dia, em cada locatário; 0 as desliga |

O resumo de IA e a análise dos alertas não contam para a cota pessoal de IA de ninguém; o que os limita são esses dois orçamentos. Veja também [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/).

**Modelos de mensagem**: veja [Modelos de mensagem](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates).

**Avançado** (recolhido):

| Configuração ou ação | Efeito |
| --- | --- |
| **Permitir imagens e arquivos em mensagens de IM**, **Validade do link (dias)** | Links temporários para robôs do DingTalk e do Feishu e para webhooks; veja [Links temporários](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links) |
| **Limpar agora** | Exclui na hora as execuções e os arquivos mais antigos que o período de retenção |
| **Renovar o segredo do token do sistema** | Gera de novo a chave que o plugin usa para abrir os relatórios como cada destinatário. Execuções em andamento podem falhar; faça isso quando nada estiver rodando. |

O fuso horário dos agendamentos é definido em [Configuração do sistema](/documentation/System/System-Configuration/#time-zone), por locatário. As contagens de *hoje* nesta página usam o fuso do locatário; um administrador da plataforma que vê todos os locatários as vê no fuso da plataforma.

## Outros limites

Os demais limites ficam no `settings.xml` do plugin, em `pentaho-solutions/system/datafor-notify/`. Mudanças nele exigem reiniciar.

| Chave | Padrão | Significado |
| --- | --- | --- |
| `run-concurrency` | 2 | Assinaturas em execução ao mesmo tempo |
| `run-timeout-minutes` | 10 | Duração máxima de uma execução, com todos os destinatários |
| `render-concurrency` | 2 | Páginas enviadas ao mesmo tempo ao serviço de renderização |
| `render-timeout-seconds` | 120 | Tempo máximo para renderizar uma página |
| `insight-timeout-seconds` | 150 | Tempo extra permitido para o resumo de IA |
| `merge-renders` | true | Destinatários com as mesmas permissões compartilham uma renderização; relatórios cujos dados dependem de quem está conectado continuam sendo renderizados por pessoa. Com `false`, há uma renderização por destinatário. |
| `mail-attachment-max-mb` | 25 | Acima disso, os e-mails levam links em vez de anexos |
| `im-file-max-mb` | 20 | Maior arquivo enviado a um aplicativo de mensagens |
| `asset-link-max-days` | 30 | Maior **Validade do link** que um administrador pode definir |
| `alert-eval-concurrency` | 2 | Alertas avaliados ao mesmo tempo |
| `alert-query-timeout-seconds` | 60 | Tempo máximo de uma consulta de alerta |
| `alert-max-members` | 200 | Membros verificados por **Verificar separadamente** |
| `attribution-timeout-seconds` | 180 | Quanto um alerta espera pela análise de IA |
| `webhook-timeout-seconds` | 10 | Tempo limite das chamadas a robôs e webhooks |
| `channel-rate-per-minute` | 18 | Mensagens por minuto por robô |
| `render-url` | `http://127.0.0.1:38082` | Endereço do serviço de renderização |
| `public-base-url` | vazio | Prefixo dos links nas mensagens; vazio usa o **Endereço do site** |
| `output-dir` | vazio | Onde ficam as definições, as execuções e os arquivos; vazio usa `pentaho-solutions/system/datafor-notify-output` |

As definições de assinaturas e alertas, as execuções e os arquivos gerados são arquivos comuns na pasta de saída, com uma pasta por locatário. Verifique se os backups do servidor incluem essa pasta.

## Registro de auditoria

Ficam no [Registro de auditoria](/documentation/System/Audit-Log/), em **Assinaturas e alertas**: mudanças em assinaturas, alertas, canais de entrega e nestas configurações, transferências, pessoas que param ou voltam a receber, silenciamentos e a renovação do token. **Executar assinatura** e **Executar alerta** são registradas uma vez por execução, quando ela termina, como tarefas agendadas: todas as execuções de assinaturas e as verificações de alertas que enviaram algo ou falharam. O registro traz o número da execução, o resultado e quantos destinatários foram alcançados. Quem recebeu o quê, e por qual meio, fica no histórico de execuções.

## Veja também

- [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
