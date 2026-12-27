---
source: 8e4d04b6a7
title: Backup e restauração
description: Faça backup do Datafor manualmente ou por agendamento, envie e baixe pacotes de backup, restaure um backup e defina por quanto tempo eles são guardados.
---

# Backup e restauração

Vá a **Configurações › Operações › Backup e restauração**. A página tem uma barra de situação na parte de cima e dois painéis: **Histórico de backups** (todos os backups, manuais, agendados e enviados, e também o período de retenção) e **Agendamentos** (backups automáticos).

As horas da página aparecem no formato `YYYY-MM-DD HH:mm`, no fuso horário do seu navegador. Passe o mouse sobre uma hora para ver os segundos e a diferença em relação ao UTC.

<div align="left"><img src="./images/settings-backup-panels.png" alt="Página Backup e restauração com o painel Histórico de backups e o cabeçalho do painel Agendamentos" width="80%" /></div>

## 1. Conteúdo do backup

Cada backup contém uma ou mais destas partes:

| Conteúdo do backup | O que inclui |
| --- | --- |
| **Conteúdo e configurações** | Relatórios, modelos, usuários e configurações do sistema: os cinco bancos do repositório no PostgreSQL incluído na instalação (`hibernate`, `quartz`, `jackrabbit`, `datafor`, `upload`), exportados com `pg_dump`. A exportação é um retrato consistente, e o Datafor continua funcionando enquanto ela é feita. O Agente de IA guarda os dados nos mesmos bancos; portanto, entram também o histórico das conversas com a IA, os perfis de LLM e as chaves de API deles, criptografadas. |
| **Arquivos de dados enviados** | Arquivos de dados enviados ao Datafor, como conjuntos de dados do Excel e CSV. |
| **Arquivos do programa** | Só o programa do Datafor, os plugins e os drivers JDBC. O programa do Agente de IA não está incluído. |

Quando **Conteúdo e configurações** não está selecionado, a janela do backup avisa: “Este backup não inclui relatórios, modelos e usuários.”

Os backups são guardados como arquivos `.zip` na pasta `backup/` do diretório de instalação do Datafor (o que contém `tomcat` e `pentaho-solutions`) ou na pasta definida em [Configurações de backup](#_6-backup-settings). Cada pacote contém:

- `db/<database>.dump`: uma exportação `pg_dump` por banco do repositório (quando **Conteúdo e configurações** está incluído);
- as pastas das outras partes, com os caminhos que têm no diretório de instalação;
- `manifest.properties`: a versão do Datafor, as partes, a hora em que o backup foi feito (com o fuso horário) e o tamanho e a soma de verificação SHA-256 de cada exportação de banco. O Datafor confere esses dados antes de restaurar o pacote.

Os backups feitos por versões anteriores não têm manifesto e trazem a pasta de dados do PostgreSQL em vez de `db/`. Eles ainda podem ser restaurados, mas os dados podem não estar consistentes: a pasta foi copiada com o banco em funcionamento.

### Quando o repositório está no seu próprio servidor PostgreSQL

Se você seguiu [Mover o repositório para o seu PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/) e pelo menos um dos cinco bancos em `repository.conf` (até a 11.00, `tomcat/conf/server.xml`) não está no PostgreSQL incluído, o Datafor não faz mais backup nem restauração de **Conteúdo e configurações**. Faça o backup desses bancos com as ferramentas do seu servidor de banco de dados.

A página avisa isso na parte de cima, **Conteúdo e configurações** não pode ser selecionado em **Fazer backup agora** nem na janela do agendamento, e os agendamentos existentes que o incluem pulam essa parte (“Conteúdo e configurações ignorados (repositório externo)” abaixo do status). **Arquivos do programa** e **Arquivos de dados enviados** continuam entrando no backup.

### O que os backups não incluem

Nenhum backup inclui a pasta `ai-agent/`, nem, em particular, o arquivo `ai-agent/instance-secrets.env`. Nele está a `MODEL_PROFILE_ENCRYPTION_KEY`, a chave que criptografa as chaves de API dos LLMs guardadas no banco de dados.

- Restaurar no **mesmo** servidor: não é preciso fazer mais nada; o arquivo da chave continua lá.
- Restaurar em um servidor **novo**: copie também `ai-agent/instance-secrets.env` do servidor antigo para o novo. Sem a chave original, as chaves de API dos LLMs não podem ser descriptografadas, e será preciso digitar todas de novo.
- Guarde uma cópia de `instance-secrets.env` em lugar seguro, junto com os backups que você baixar.

### Barra de situação

Só um backup com **Conteúdo e configurações** pode trazer de volta relatórios, modelos e usuários. Por isso, a barra na parte de cima da página acompanha o mais recente deles que foi concluído:

| Barra | Significado |
| --- | --- |
| Verde | O último backup concluído com conteúdo e configurações tem menos de 7 dias. A barra mostra há quanto tempo e quando ele foi feito. |
| Amarela | O último tem mais de 7 dias. Verifique se o agendamento de backup está em execução. |
| Vermelha | “Ainda não há backup que permita restaurar relatórios, modelos e usuários”. Ou não há nenhum backup concluído, ou nenhum deles inclui conteúdo e configurações. Clique em **Criar um agendamento de backup diário** para abrir a janela de agendamento com **Conteúdo e configurações** já selecionado, todos os dias às 02:00. |

Os backups cujo arquivo não está mais no disco não contam.

Depois de uma restauração, uma segunda barra mostra o resultado por 7 dias: “Última restauração concluída” ou “A última restauração falhou”, com o motivo e se tudo voltou ao estado anterior.

## 2. Fazer backup agora

1. Em **Histórico de backups**, clique em **Fazer backup agora**.
2. Na janela **Novo backup**, selecione o **Conteúdo do backup**. **Conteúdo e configurações** já vem selecionado.
3. Clique em **OK**. Aparece “A tarefa de backup foi criada com sucesso.”, e o backup entra na lista.

**Histórico de backups** tem estas colunas:

| Coluna | O que mostra |
| --- | --- |
| **Hora do backup** | Quando o backup foi feito e, abaixo, o tamanho do pacote depois que ele termina. |
| **Conteúdo do backup** | As partes incluídas. **Conteúdo e configurações** aparece destacado em azul. |
| **Origem** | O nome do agendamento, nos backups agendados; **Manual**, **Enviado** ou **Automático, antes de uma restauração**. Os backups feitos por versões anteriores mostram **Manual ou enviado**. Abaixo aparece o usuário que criou o backup. |
| **Duração** | Quanto tempo o backup levou. Mostra “—” enquanto está em andamento. |
| **Status** | **Concluído**, **Falhou**, **Em andamento** ou **Arquivo ausente**, quando o registro existe, mas o pacote não está mais na pasta `backup/`. Em um backup que falhou, o erro aparece abaixo do status; passe o mouse sobre ele para ler o texto completo. |
| **Ações** | Veja abaixo. |

A lista é atualizada a cada 5 segundos enquanto há um backup em andamento e para quando todos terminam. Use **Atualizar** para recarregá-la e o campo de busca para encontrar backups por hora, origem, criador, status ou conteúdo.

## 3. Enviar um pacote de backup

Clique em **Enviar backup** e selecione um pacote de backup (`.zip`), por exemplo um que você baixou de outro servidor do Datafor. O envio começa assim que você escolhe o arquivo. Em seguida, o Datafor lê o pacote inteiro para verificá-lo:

- Um pacote danificado, ou com arquivos fora das pastas que um backup pode conter, é marcado como **Falhou**, com o motivo, e o arquivo dele é removido.
- Um pacote feito por uma versão mais nova do Datafor é recusado.
- Um pacote feito por uma versão anterior (sem manifesto) é aceito e aparece na lista como **Formato antigo**.
- Um pacote em ordem é salvo na pasta de backup atual, aparece em **Histórico de backups** e pode ser restaurado. Se já houver um backup com o mesmo nome, aparece “O arquivo já existe”, e nada é substituído.

## 4. Ações da linha: restaurar, baixar, excluir

Cada backup concluído mostra **Restaurar** na coluna **Ações**. As outras ações ficam no menu **⋯**, ao lado:

| Ação | O que faz |
| --- | --- |
| **Restaurar** | Restaura o sistema a partir deste backup. Disponível só para backups concluídos cujo arquivo existe. Veja abaixo. |
| **Baixar** (em **⋯**) | Baixa o pacote de backup. Disponível só para backups concluídos cujo arquivo existe. |
| **Excluir** (em **⋯**) | Exclui definitivamente o backup e o arquivo dele. Se o arquivo estiver em uso e não puder ser excluído, o registro é mantido, e uma mensagem informa isso. |

Um backup ainda em andamento não tem ações. Para excluir vários de uma vez, marque as caixas de seleção e clique em **Excluir** no cabeçalho do painel.

### Restaurar um backup

1. Clique em **Restaurar** na linha do backup. O título da janela é “Restaurar o backup de”, seguido da hora do backup.
2. Confira o que a restauração vai fazer:
   - **Substitui** lista as partes que estão neste backup. Elas são trocadas pelas versões do backup.
   - **Não altera** lista as partes que não estão neste backup. Elas ficam como estão agora.
   - Se o backup só tem **Arquivos do programa** ou **Arquivos de dados enviados**, sem **Conteúdo e configurações**, aparece um aviso amarelo. Restaurar um backup assim devolve o programa à versão do backup, mas os dados continuam na versão atual; alguns recursos podem não funcionar, ou o servidor pode não iniciar. Quando as versões são diferentes, o aviso mostra as duas. Mesmo assim, é possível restaurar.
   - Em um backup feito por uma versão anterior, um aviso informa que os dados podem não estar consistentes.
3. Deixe **Fazer backup do estado atual antes de restaurar** marcado, a menos que você tenha certeza de que não vai precisar mais do estado atual.
4. Digite `RESTORE` no campo. **Restaurar e reiniciar** fica desativado até você fazer isso.
5. Clique em **Restaurar e reiniciar**.

Antes de parar qualquer coisa, o Datafor verifica se o registro e o arquivo do backup existem, se o backup foi concluído, se não há outro backup em andamento, se o pacote passa nas verificações e se o script de restauração está no diretório de instalação. Se alguma dessas verificações falhar, a janela diz qual, e o Datafor continua funcionando.

Em seguida, o Datafor para, restaura o backup e inicia de novo. A página mostra “Restaurando e reiniciando” com o tempo decorrido e se recarrega sozinha quando o servidor volta. Em geral, é preciso entrar de novo. Se o servidor não tiver parado depois de cerca de 90 segundos, a página avisa que a restauração pode não ter começado; verifique no servidor a saída do script de restauração. Se ele ainda não tiver voltado depois de 20 minutos, a página informa isso, mas continua esperando.

Enquanto o Datafor está parado, o programa de restauração:

1. verifica o pacote de novo e se há espaço livre suficiente em disco;
2. faz backup das partes que vai substituir (se você deixou a opção marcada). Depois de reiniciar, esse backup aparece em **Histórico de backups** com a origem **Automático, antes de uma restauração** e segue o período de retenção;
3. renomeia os bancos de dados e as pastas atuais, em vez de excluí-los, e restaura os do backup. Para isso, o PostgreSQL incluído é iniciado e depois parado de novo;
4. limpa `pentaho-solutions/system/jackrabbit/repository` quando restaurou **Conteúdo e configurações**; por isso, a primeira inicialização demora mais, enquanto o índice de pesquisa é reconstruído;
5. só exclui as cópias renomeadas quando tudo dá certo. Se alguma etapa falhar, ele devolve os bancos e as pastas renomeados ao lugar, e o Datafor inicia como estava antes da restauração.

As etapas são gravadas em `backup/restore-<date>-<time>.log`, no servidor, e o resultado aparece no alto da página depois de reiniciar.

::: warning
A restauração sobrescreve tudo o que mudou nas partes substituídas depois que o backup foi feito.
:::

### Registros de auditoria e restaurações

Backups, restaurações, envios, downloads, exclusões e mudanças nos agendamentos, na retenção e nas configurações de backup ficam no [registro de auditoria](/documentation/System/Audit-Log/), em **Backup e restauração**. Um backup agendado é registrado com a origem **Sistema**; o que foi iniciado com **Executar agora** em um agendamento é registrado em nome do proprietário do agendamento.

Os registros de auditoria ficam em um banco de dados que **Conteúdo e configurações** restaura. Por isso, depois de uma restauração assim:

- o registro termina na hora em que o backup foi feito. O que foi gravado depois sai do registro e só sobrevive no backup automático feito antes da restauração. Se você precisar desses dados, [exporte-os](/documentation/System/Audit-Log/#export) antes de restaurar;
- a própria restauração é registrada quando o Datafor volta a iniciar, em nome do usuário que a iniciou.

## 5. Agendamentos

O painel **Agendamentos** lista os backups automáticos com **Nome do agendamento**, **Conteúdo do backup**, **Frequência** (por exemplo, “Cada dia útil · 02:00” ou “Executar uma vez” com a data e a hora), **Última execução**, **Próxima execução** e **Status**:

- **Ativo**: o agendamento será executado de novo.
- **Encerrado**: não há próxima execução. É o caso, por exemplo, de um agendamento **Executar uma vez** que já foi executado ou de um repetido que passou da data final.
- **Pausado**: o agendamento está em pausa e não é executado até você retomá-lo.

Cada linha tem estas ações:

| Ação | O que faz |
| --- | --- |
| **Executar agora** | Executa o agendamento uma vez, na hora. O backup aparece em **Histórico de backups** quando começa. Não disponível em um agendamento encerrado. |
| **Pausar** / **Retomar** | Pausa ou retoma o agendamento. Um agendamento pausado continua pausado quando é editado. Não aparece em um agendamento encerrado. |
| **Editar** | Abre a janela do agendamento. |
| **Excluir** | Exclui o agendamento. Os backups que ele já fez continuam em **Histórico de backups**. |

Para adicionar um agendamento:

1. Clique em **Novo agendamento**.
2. Informe um **Nome do agendamento** e selecione o **Conteúdo do backup**.
3. Em **Repetir**, escolha **Executar uma vez**, **Diário**, **Semanal**, **Mensal**, **Anual** ou **Cron** (nesse caso, informe a **String cron**).
4. Defina a **Hora de início** (exceto em **Cron**) e a **Data de início**. Nos agendamentos repetidos, escolha **Sem data final** ou **Encerramento**, com uma data final.
5. Clique em **Salvar**.

Os backups criados por um agendamento aparecem em **Histórico de backups**.

### Período de retenção

O período de retenção é definido na barra de ferramentas de **Histórico de backups**: “Excluir backups e seus arquivos após N dias (0 = manter para sempre)”. Digite um número e pressione Enter ou clique em outro lugar para salvar. Aparece “Salvo”; se não for possível salvar, aparece o motivo.

- `0` mantém todos os backups.
- Um valor acima de 0 exclui os backups com mais dias do que isso, junto com os arquivos. Vale para todos os que estão em **Histórico de backups**, não só os criados por agendamentos, e inclui os que falharam.
- Seja qual for o valor, os 3 últimos backups concluídos com **Conteúdo e configurações** cujos arquivos ainda existem são sempre mantidos. Assim, um agendamento parado por um tempo não faz perder todos os backups capazes de trazer de volta relatórios, modelos e usuários. Quando o repositório está no seu próprio servidor PostgreSQL, são mantidos os 3 últimos backups concluídos.
- A primeira limpeza ocorre cerca de um minuto depois de salvar e, a partir daí, uma vez por dia. Se o novo valor for excluir backups que já estão na lista, uma confirmação mostra quantos antes de salvar qualquer coisa.

## 6. Configurações de backup

Clique no botão de engrenagem no cabeçalho de **Histórico de backups** para abrir **Configurações de backup**.

### Pasta de backups

Por padrão, os backups ficam na pasta `backup/` do diretório de instalação, no mesmo disco do Datafor. Para guardá-los em outro lugar, de preferência em outro disco ou em um NAS montado, informe um caminho completo, por exemplo `D:\datafor-backup` ou `/mnt/nas/datafor-backup`. Para voltar ao padrão, deixe o campo vazio.

- A pasta precisa ser um caminho completo que o Datafor possa criar e em que possa gravar. Ela não pode ficar dentro de `tomcat`, de `pentaho-solutions` nem da pasta do banco de dados, porque uma restauração substitui essas pastas inteiras.
- A janela mostra a pasta atual e o espaço livre nela, e avisa quando ela está no mesmo disco do Datafor.
- A mudança só vale para os backups novos. Os existentes ficam onde estão e ainda podem ser baixados e restaurados.
- A configuração fica em `backup/settings.properties`, no diretório de instalação. As atualizações do Datafor não a sobrescrevem.

### Avisar quando um backup ou restauração falhar

Informe os nomes de usuário das pessoas a avisar. Quando falha um backup manual ou agendado, ou uma restauração, o Datafor envia uma mensagem a cada uma por **Assinaturas e alertas**, pelo meio que a pessoa escolheu ali (e-mail ou aplicativo de mensagens). Se **Assinaturas e alertas** não estiver instalado, a janela informa isso, e nenhuma mensagem é enviada.

## 7. Guardar uma cópia fora do servidor

A menos que você defina uma pasta de backup em outro disco ou em um NAS, os backups ficam no mesmo servidor do Datafor. Baixe os importantes e guarde-os fora dele, para que sobrevivam a uma falha do disco ou do servidor.
