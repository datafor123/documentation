---
source: e9cf9b56bc
title: Registro de auditoria
description: Descubra quem fez o quê e quando, acompanhe o uso da plataforma nos painéis prontos, exporte registros e defina o que é registrado e por quanto tempo fica guardado.
---

# Registro de auditoria

O registro de auditoria mostra quem entrou no sistema, quem abriu, alterou, exportou ou excluiu o quê, e o que o servidor executou por agendamento. Os registros ficam em uma tabela do banco de dados. Por isso, podem ser pesquisados, filtrados e exportados, e são excluídos automaticamente quando passam do período de retenção.

Abra **Configurações › Operações › Registro de auditoria**. A página aparece quando o plugin `datafor-audit` está instalado, e só administradores podem abri-la. Cada locatário tem seus próprios registros e configurações; o administrador vê apenas os do locatário em que entrou.

A página tem três abas:

| Aba | Para que serve |
| --- | --- |
| **Visão geral** | Ver tendências de uso e de segurança em três painéis prontos |
| **Atividade** | Pesquisar registros, abrir os detalhes e exportá-los |
| **Configurações** | Ativar ou desativar o registro, escolher o que é registrado e definir a retenção |

## O que é registrado

As operações se dividem em três categorias. Na aba **Configurações**, cada uma tem o seu cartão.

| Categoria | O que contém | Chave |
| --- | --- | --- |
| **Entradas e alterações** | Logins, logouts e logins com falha; criação, edição, movimentação, exclusão e restauração de conteúdo; alterações em usuários, funções, permissões de acesso, segurança de dados, fontes de dados, tokens, serviços de IA e configurações do sistema; exportações de dados; alterações em assinaturas, alertas, plataformas de mensagens e backups | Não tem: tudo é registrado sempre que a auditoria está ativada. É possível desmarcar operações específicas. |
| **Visualizações** | **Abrir relatório**, **Abrir compartilhamento**, **Pergunta à IA**, **Ver estatísticas de auditoria** | Ativada por padrão. Em um sistema muito usado, são a maior parte dos registros. |
| **Tarefas agendadas** | **Executar assinatura**, **Executar alerta**, **Sincronizar contatos** | Ativada por padrão |

**Editar configurações de auditoria**, **Limpar registros de auditoria** e **Exportar registros de auditoria** são sempre registradas, mesmo com a auditoria desativada. Assim, desativar ou esvaziar o registro deixa rastro.

A lista completa, por grupo:

| Grupo | Operações |
| --- | --- |
| **Autenticação** | Login, Logout, Falha de login |
| **Usuários e funções** | Criar usuário, Editar usuário, Excluir usuário, Transferir conteúdo privado, Importar usuários, Redefinir senha, Alterar a própria senha, Criar função, Excluir função |
| **Relatórios** | Abrir relatório, Criar relatório, Editar relatório, Excluir relatório, Copiar relatório, Mover relatório, Restaurar relatório, Excluir relatório permanentemente, Restaurar versão do relatório |
| **Compartilhamento** | Abrir compartilhamento, Criar compartilhamento, Editar compartilhamento, Excluir compartilhamento |
| **Pastas** | Criar pasta, Editar pasta, Excluir pasta, Copiar pasta, Mover pasta, Restaurar pasta, Excluir pasta permanentemente |
| **Dados** | Exportar dados |
| **Modelos** | Criar modelo, Editar modelo, Excluir modelo, Restaurar versão do modelo |
| **Fontes de dados** | Criar fonte de dados, Editar fonte de dados, Excluir fonte de dados |
| **Segurança de dados** | Criar, Editar e Excluir segurança de linhas; Criar, Editar e Excluir segurança de objetos; Alterar permissões de acesso |
| **Dicionários** | Criar dicionário, Editar dicionário, Excluir dicionário |
| **Parâmetros** | Criar parâmetro, Editar parâmetro, Excluir parâmetro |
| **Tokens** | Criar token, Editar token, Excluir token, Emitir token pessoal, Revogar token pessoal |
| **IA** | Criar serviço de IA, Editar serviço de IA, Excluir serviço de IA, Pergunta à IA |
| **Sistema** | Editar configurações do sistema, Editar configurações de auditoria, Limpar registros de auditoria, Exportar registros de auditoria, Ver estatísticas de auditoria, Alterar as configurações do Git, Fazer commit no Git, Atualizar a partir do Git, Exportar um pacote de implantação, Implantar a partir do Git, Reverter uma implantação |
| **Assinaturas e alertas** | Criar, Editar, Excluir, Ativar ou desativar, Transferir e Executar assinatura; as mesmas para alerta, mais Silenciar alerta; Parar de receber, Retomar recebimento; Criar, Editar, Excluir e Testar canal de entrega; Editar configurações de assinaturas e alertas; Rotacionar token do sistema de notificações |
| **Plataformas de IM** | Criar aplicativo de IM, Editar aplicativo de IM, Excluir aplicativo de IM, Vincular usuário de IM, Desvincular usuário de IM, Sincronizar contatos, Editar configurações de IM, Rotacionar token do sistema de IM |
| **Backup e restauração** | Executar backup, Restaurar backup, Enviar backup, Baixar backup, Excluir backup, Editar configurações de backup |

Os três últimos grupos só aparecem quando os respectivos plugins estão instalados.

### O que cada registro contém

Todo registro traz a hora, o usuário (nome de login e nome de exibição), a operação, o objeto (tipo, nome, caminho e ID), o resultado com o motivo da falha, a duração, o endereço IP e a origem: **Web** para o navegador, **Token** para as chamadas autenticadas com um token e **Sistema** para o que o servidor fez por conta própria. Os detalhes acrescentam o agente do usuário do navegador, a sessão, o nó do servidor e os valores próprios de cada operação.

As operações que mudam configurações guardam o valor anterior e o novo de cada campo: **Editar usuário** (inclusive funções, tipo de usuário e se a conta está ativada), **Alterar permissões de acesso** (uma linha por usuário ou função cuja permissão mudou, mais o proprietário e a herança), **Editar configurações do sistema** e **Editar configurações de auditoria**. Senhas, tokens e códigos de verificação nunca são gravados; de uma senha alterada, só consta que ela mudou.

**Excluir usuário** e **Transferir conteúdo privado** registram o destino dos arquivos privados do usuário: se foram transferidos ou excluídos, o destinatário, a quantidade de arquivos e a pasta para onde foram, por exemplo `/home/admin/From demo3`. Veja [Excluir usuários e transferir o conteúdo privado](/documentation/System/Users/#_9-deleting-users-and-handing-over-their-private-content).

### Comportamentos que convém conhecer

- **Falha de login** registra o motivo: usuário ou senha incorretos (um nome de usuário desconhecido também entra aqui), código de verificação incorreto, conta bloqueada, desativada ou expirada, ou token inválido. Para que um ataque de adivinhação de senhas não inunde o registro, são gravadas por minuto no máximo 20 falhas de um mesmo IP e nome de usuário e 100 de um mesmo IP; a quantidade omitida consta do registro seguinte.
- **Logout** registra se o usuário saiu, se a sessão expirou ou se o servidor foi encerrado, e quanto durou a sessão.
- **Compartilhamentos**: o objeto é o relatório compartilhado, não o ID do compartilhamento. Quem abre um link sem entrar aparece como **Visitante anônimo**.
- **Exportar dados** é registrada quando alguém exporta os dados de um componente para Excel ou CSV, ou exporta um relatório paginado. O objeto é o relatório, com o caminho dele, e os detalhes trazem o formato e o título do componente. Os arquivos do Excel anexados por uma assinatura também são registrados, com a indicação de que foram gerados pelo serviço de renderização.
- **Alterar permissões de acesso** só é registrada quando algo mudou. Salvar a janela de permissões sem alterações não deixa registro. Alterações em lote geram um registro por arquivo.
- **Executar assinatura** é registrada uma vez por execução, quando ela termina. As execuções agendadas ficam em nome do proprietário, com a origem **Sistema**; as de **Executar agora**, em nome de quem clicou. Uma execução que só chegou a alguns destinatários consta como **Sucesso**, e os detalhes informam quantos receberam e quantos não.
- **Executar alerta**: as verificações agendadas só são registradas quando enviaram uma notificação ou falharam, porque a maioria não encontra nada. **Avaliar agora** é sempre registrada. **Enviar um teste para mim** e **Verificar agora**, nos editores, não são.
- **Restaurar backup** é registrada quando o Datafor volta a iniciar, depois da restauração. Como a restauração repõe o banco de dados que guarda a auditoria, os registros gravados depois do backup deixam de existir. Veja [Backup e restauração](/documentation/System/backup/#audit-records-and-restores).
- **Ver estatísticas de auditoria** é registrada no lugar de **Abrir relatório** quando alguém abre os painéis de auditoria, para que eles não entrem nas estatísticas de uso.

**O que não é registrado**: copiar, mover, restaurar ou excluir definitivamente arquivos chamando a API REST da própria plataforma (`/api/repo/files/...`) em vez de usar as páginas e as APIs do Datafor; cada envio de assinaturas e alertas (consulte o [histórico de execuções](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-history)); as consultas feitas pelos relatórios; e as alterações feitas diretamente no banco de dados ou nos arquivos de configuração.

## Aba Visão geral

![Aba Visão geral do registro de auditoria: a seleção entre Visão geral do uso da plataforma, Uso do conteúdo e Segurança e anomalias, a hora da atualização em Asia/Shanghai com Abrir em nova janela, e o painel de visão geral do uso com usuários ativos, aberturas, exportações e perguntas à IA e suas tendências diárias](./images/audit-overview.png)

A aba mostra um de três painéis, que você escolhe na parte de cima. **Abrir em nova janela** abre o painel escolhido no visualizador de relatórios.

| Painel | O que mostra |
| --- | --- |
| **Visão geral do uso da plataforma** | Usuários ativos, aberturas de relatórios, exportações e perguntas à IA em comparação com o período anterior; tendências diárias; usuários ativos por departamento; os usuários mais ativos |
| **Uso do conteúdo** | Os relatórios mais abertos e os mais lentos; aberturas por pasta; relatórios que ninguém abre há muito tempo |
| **Segurança e anomalias** | Logins com falha por dia e por nome de usuário; operações com falha; os usuários que mais exportam; alterações recentes em segurança de dados, fontes de dados, tokens, usuários, backups e configurações do sistema |

Para ler os números:

- Eles vêm de um resumo diário dos registros, contados por dia no [fuso horário](/documentation/System/System-Configuration/#time-zone) do locatário. **Atualizado em** mostra quando o resumo foi feito pela última vez. **Atualizando (N dias restantes)** aparece enquanto ele se põe em dia, por exemplo depois de uma mudança de fuso horário, que refaz a contagem de todos os dias, só daquele locatário.
- O que o servidor faz por conta própria (origem **Sistema**) fica fora dos números: as execuções e sincronizações agendadas, e também os logins e as aberturas de relatório do serviço de renderização, quando ele abre um painel em nome de cada destinatário de uma assinatura ou de um alerta. Assim, uma assinatura enviada a 200 pessoas não soma 200 aberturas de relatório nem 200 logins, e não tira da lista de relatórios *sem abrir há mais tempo* um relatório que ninguém usa.
- **Visitante anônimo** (links de compartilhamento abertos sem login e links das mensagens de alerta para silenciar o alerta) não conta como usuário ativo. As estatísticas resumidas antes dessa regra são recontadas uma vez depois da atualização.
- Se uma operação de que o painel precisa não está sendo registrada, um aviso informa isso, por exemplo *Abrir relatório não é registrado; os gráficos relacionados ficam vazios*, com o botão **Ativar**.
- Quando os registros de visualização são guardados por menos tempo que os demais, uma nota informa que período os gráficos de visualizações cobrem.
- Clicar em um usuário ou em um relatório no painel abre a aba **Atividade** filtrada por ele, em uma nova janela.
- Os painéis são mantidos pelo Datafor e substituídos a cada atualização. Para modificar um deles, salve uma cópia na sua própria pasta. O modelo em que eles se baseiam só pode ser usado por administradores e não abre no editor de modelos, e os painéis dele não podem ser compartilhados por link.

## Aba Atividade

![Aba Atividade com a seleção entre Tudo, Entradas e alterações, Visualizações e Tarefas agendadas, o período Últimos 7 dias, os filtros de usuário, operação, resultado e palavra-chave, e registros como Executar alerta, Abrir relatório, Ver estatísticas de auditoria, Criar alerta e Login, com objeto, duração, endereço IP e resultado](./images/audit-activity.png)

Os filtros se somam:

- **Tudo**, **Entradas e alterações**, **Visualizações**, **Tarefas agendadas**: escolha *Entradas e alterações* para ver o que mudou sem o volume, muito maior, das aberturas de relatórios.
- Período: **Hoje**, **Últimos 7 dias** (padrão), **Últimos 30 dias**, **Últimos 90 dias** ou **Personalizado**, de até 366 dias.
- **Usuários**, **Operações** (um grupo ou operações específicas), **Resultado** e **Nome ou caminho do objeto**.

As horas aparecem no fuso horário do seu navegador. Clique no nome de um usuário para manter só os registros dele. Clique em um relatório ou em uma pasta para abrir o item, mesmo que ele tenha sido renomeado ou movido depois; os objetos excluídos mostram *Excluído ou inacessível*. Passe o mouse sobre um resultado com falha para ler o motivo.

A lista permite percorrer os primeiros 10.000 registros que atendem aos filtros. Acima disso, reduza o período ou adicione filtros.

Clique em uma linha para ver os detalhes:

![Detalhes de um registro Editar configurações do sistema: hora, usuário, operação, resultado, objeto, endereço IP, origem, agente do usuário, sessão, nó do servidor e ID do registro, e a tabela Alterações com time-zone mudando de Asia/Tokyo para Asia/Shanghai](./images/audit-event-drawer.png)

Na parte de baixo, **Todas as operações deste usuário** e **Todas as operações neste objeto** filtram a lista por aquele usuário ou objeto.

### Exportar

**Exportar** baixa em um arquivo CSV (UTF-8, abre no Excel) os registros que atendem aos filtros, com o nome `audit-<from>-<to>.csv`. A coluna de hora usa o fuso horário do seu navegador e o indica no cabeçalho. As outras colunas são usuário, nome de exibição, operação, grupo, tipo de objeto, objeto, caminho, ID do objeto, resultado, duração em milissegundos, IP, origem, erro e os detalhes em JSON. Uma exportação comporta até 100.000 registros. Cada exportação também fica registrada, como **Exportar registros de auditoria**, com os filtros usados e o número de linhas.

### Abrir o registro a partir de outras páginas

Os administradores podem ir direto aos registros que interessam:

| Onde | Item de menu | O que mostra |
| --- | --- | --- |
| **Usuários**, menu da linha de um usuário | **Ver a atividade deste usuário** | O que o usuário fez, últimos 30 dias |
| | **Ver alterações nesta conta** | O que foi feito com a conta, últimos 90 dias |
| Listas de conteúdo, menu da linha de um relatório ou de uma pasta | **Ver atividade** | As operações sobre o item, últimos 90 dias |
| **Modelos** e listas de fontes de dados, menu da linha | **Ver atividade** | As operações sobre o item, últimos 90 dias |

## Aba Configurações

![Aba Configurações com a chave Registrar auditoria, os três cartões de categoria com o número de registros dos últimos 7 dias, os dois campos de retenção e o painel Visão geral com o número de registros, o registro mais antigo, o armazenamento estimado e o status de gravação](./images/audit-settings.png)

**Status › Registrar auditoria** ativa ou desativa o registro. Enquanto está desativado, nada é registrado, exceto as mudanças nestas configurações e as exportações e limpezas do próprio registro, e os painéis da Visão geral deixam de ser atualizados.

**O que registrar** tem um cartão por categoria, com o número de registros dela nos últimos 7 dias. **Ver o que inclui** lista as operações; desmarque uma para deixar de registrar só ela. Desativar **Visualizações** ou **Tarefas agendadas** interrompe todas as operações daquele tipo, inclusive as que plugins acrescentarem depois. Quando há operações de entrada ou alteração desmarcadas, um aviso informa quantas são, com **Registrá-las** para marcá-las de novo.

**Retenção**:

- **Manter entradas e alterações por** *N* dias: 180 por padrão, de 30 a 3650.
- **Manter visualizações e tarefas agendadas por**: **Igual ao acima**, ou marque **Definir separadamente** para um período mais curto. As visualizações são a maior parte do volume, então é aqui que se economiza mais espaço. Você pode, por exemplo, guardar as alterações por dois anos e as aberturas de relatórios por 180 dias.

Os registros que passam da retenção são excluídos todos os dias por volta das 03:30, no horário do servidor. Não há um botão de limpeza: para excluir registros agora, encurte a retenção.

Antes de aplicar a mudança, **Salvar** lista os efeitos e pede confirmação ao desativar a auditoria, ao desativar **Visualizações** (os painéis que dependem delas ficarão vazios) e ao encurtar uma retenção, caso em que informa quantos registros serão excluídos. A exclusão ocorre em segundo plano e, ao terminar, aparece em **Atividade** como **Limpar registros de auditoria**. Registros excluídos não podem ser recuperados.

O painel **Visão geral**, à direita, mostra o status, o número de registros, o registro mais antigo, **Armazenamento atual (est.)**, **Com retenção completa (est.)**, **Status de gravação**, a última limpeza e quem alterou as configurações por último.

## Armazenamento e capacidade

Os registros ficam no banco de configuração do Datafor, o mesmo dos usuários e das configurações: a conexão `datafor_modeler_auth`, se existir; se não, o banco de repositório do Hibernate. Com o PostgreSQL incluído na instalação, eles entram nos [backups](/documentation/System/backup/) que têm **Conteúdo e configurações**.

Cada registro ocupa cerca de 1 KB, com os índices, e o painel estima o armazenamento a partir dos últimos 7 dias. Quase tudo vem da abertura de relatórios e de links compartilhados:

| Uso | Registros por dia | Guardando por 180 dias |
| --- | --- | --- |
| 1.000 usuários ativos, cada um com 20 aberturas de relatórios e 5 outras operações por dia | 25.000 | Cerca de 4,5 GB |
| 5.000 usuários ativos, cada um com 50 aberturas de relatórios e 5 outras operações por dia | 275.000 | Cerca de 50 GB |
| 1.000 usuários ativos, sem registrar visualizações | 5.000 | Cerca de 1 GB |

Relatórios incorporados em um portal ou abertos por links compartilhados podem gerar muito mais aberturas do que os seus próprios usuários.

Se a gravação no banco de dados falhar, os registros ficam em `pentaho-solutions/system/logs/audit/pending-<node>-<date>.jsonl` e são gravados depois; **Status de gravação** mostra quantos estão esperando. Os arquivos que ainda não puderem ser gravados depois de 30 dias são renomeados para `.failed`.

### Configurações do servidor

O arquivo `pentaho-solutions/system/applicationContext-datafor-audit.xml` contém os limites que valem para o servidor inteiro. Depois de mudá-los, reinicie o servidor.

| Propriedade | Padrão | Significado |
| --- | --- | --- |
| `defaultRetentionDays` | 180 | Retenção dos locatários que nunca salvaram as configurações de auditoria |
| `minRetentionDays`, `maxRetentionDays` | 30, 3650 | Faixa de retenção permitida. Aumente o mínimo se alguma norma exigir um período maior, por exemplo 180 |
| `cleanupTime` | 03:30 | Horário da limpeza diária |
| `queryMaxDays` | 366 | Maior período de uma pesquisa |
| `exportMaxRows` | 100000 | Máximo de registros em uma exportação |
| `capacityWarnGb` | 20 | Armazenamento estimado a partir do qual os administradores recebem um aviso |
| `trustedProxies` | `127.0.0.1,::1` | Proxies cujo cabeçalho `X-Forwarded-For` é aceito para obter o IP do cliente. Adicione o seu proxy reverso; sem isso, todos os registros mostram o endereço dele |
| `loginFailedPerMinute`, `loginFailedPerIpPerMinute` | 20, 100 | Logins com falha registrados por minuto, como explicado acima |
| `auditDatasource` | vazio | Nome de uma conexão de fonte de dados, para manter as tabelas de auditoria em um banco separado, e não no banco de configuração |
| `mirrorToFile` | false | Grava também cada registro como uma linha JSON em `pentaho-solutions/system/logs/audit/audit-<node>-<date>.jsonl`, para coletores de log como o Filebeat |

## Atualizar a partir de versões anteriores

- Onde as configurações de auditoria nunca foram salvas, a auditoria fica **ativada** depois da atualização, com 180 dias de retenção. As configurações salvas em uma versão anterior são mantidas.
- As versões anteriores gravavam no arquivo de texto `PentahoAuditLog.log`, e a limpeza delas não funcionava. Esse arquivo não recebe mais as operações do Datafor e não é importado.
- Uma tabela `pro_audit` criada à mão no banco do Hibernate não é mais usada e pode ser removida.

## Veja também

- [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/)
- [Configuração do sistema](/documentation/System/System-Configuration/)
- [Backup e restauração](/documentation/System/backup/)
- [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/), sobre as execuções de assinaturas e alertas
