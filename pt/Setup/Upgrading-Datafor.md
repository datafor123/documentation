---
source: 4b6e80377a
title: Atualizar o Datafor
description: Faça backup, aplique o pacote de atualização, refaça as configurações que ele sobrescreve, conclua as etapas de cada versão que você pular e confira o resultado.
---

# Atualizar o Datafor

Uma instalação existente é atualizada no próprio lugar com um pacote de atualização, um arquivo `.jar` como `datafor-updater.jar`. O pacote substitui arquivos do programa e alguns arquivos de configuração. Por isso, reserve uma janela curta de manutenção: faça o backup, aplique o pacote, refaça as suas configurações e confira.

## 1. Antes de atualizar

1. **Leia as notas de atualização** da versão, por exemplo as [notas da versão 11.00](/release/11.00/#upgrade-notes). Elas listam as mudanças de comportamento e as etapas que só valem para aquela versão.
2. **Crie um backup** com **Conteúdo e configurações** selecionado e baixe-o para outro computador (veja [Backup e restauração](/documentation/System/backup/)). Se o repositório roda no seu próprio servidor PostgreSQL ([Mover o repositório para o seu PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/)), faça também o backup desses bancos com as suas ferramentas.
3. **Copie dois arquivos do Agente de IA** para um lugar seguro: `bi-server/ai-agent/instance-secrets.env` e `bi-server/ai-agent/.env`. Nenhum backup do Datafor os inclui. O `instance-secrets.env` guarda a chave que criptografa as chaves de API dos modelos de linguagem gravadas no banco de dados; sem ele, um sistema restaurado não consegue lê-las. O `.env` guarda as suas configurações do Agente de IA, como `DATABASE_URL`, as chaves `MCP_*` e `AI_AGENT_DISPATCH_WORKERS`.
4. **Anote o que você mudou nos arquivos que o pacote substitui** (seção 3): o heap Java no script de início, as portas e outras configurações do `server.xml` e qualquer outro arquivo de `pentaho-solutions/system` editado à mão.
5. **Se o repositório roda no seu próprio servidor PostgreSQL e você vai atualizar para a 11.00 ou uma versão anterior**, copie também os arquivos que guardam as conexões dele, listados em [Mover o repositório para o seu PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server). O pacote os substitui. As versões posteriores guardam as conexões no `repository.conf`, que nenhum pacote substitui.
6. **Tenha em mãos todos os componentes do pacote de atualização.** Instale-os juntos: vários recursos precisam que as partes do navegador e do servidor sejam da mesma versão, e um mecanismo antigo não funciona com um plugin mais novo.

## 2. Aplicar o pacote de atualização

O Datafor aplica os pacotes ao iniciar: antes de subir o servidor, o `start-server` executa cada arquivo `.jar` que está em `bi-server/update` e depois o renomeia com data e hora (por exemplo `datafor-updater_20260918171548`), para que não seja aplicado de novo.

**Linux** (instalação em `/opt/bi-server`):

1. Como `root`, instale as bibliotecas e as fontes do serviço de renderização. A partir da versão 10.02, o pacote de atualização instala esse serviço, e o Chromium que ele usa precisa delas no sistema. Sem elas a atualização termina, mas o serviço de renderização para logo depois de iniciar, e as assinaturas são enviadas só com o link do relatório; sem uma fonte CJK, os textos em chinês e japonês aparecem como quadradinhos. Pule esta etapa se `curl http://127.0.0.1:38082/health` já responde `"ok":true`.

   ```bash
   # RHEL / Rocky / AlmaLinux / openEuler
   yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
     glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
     google-noto-sans-cjk-ttc-fonts liberation-fonts
   ```

   ```bash
   # Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
   apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
     libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
     libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
     fonts-noto-cjk fonts-liberation
   ```

2. Copie o pacote para `/opt/bi-server/update` e passe-o para o usuário `biadmin`: `chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar`.
3. Mude para o usuário `biadmin` com `su - biadmin`. Pare o Datafor, o que também para o Agente de IA:

   ```bash
   cd /opt/bi-server && ./stop-server.sh
   ```

4. Inicie o Datafor com `./start-server.sh`, em `/opt/bi-server`. O script aplica o pacote e depois inicia o banco de dados, o Agente de IA e o servidor web.

**Windows:**

1. Copie o pacote para `bi-server\update`.
2. Execute `stop-server.bat`.
3. Execute `start-server.bat`. O script aplica o pacote e depois inicia o banco de dados, o Agente de IA e o servidor web.

Para aplicar o pacote sem iniciar o servidor, execute `update.bat`, em `bi-server`. Ele para no primeiro pacote que falha e mostra `Update failed, keeping "…\update" for inspection.`

**Docker:** baixar uma imagem mais nova não atualiza a instalação que você já tem: ela fica no volume, não na imagem. Copie o pacote para dentro do contêiner e reinicie-o:

```shell
docker cp datafor-updater.jar datafor-ee:/opt/bi-server/update/
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

Sobre o contêiner em si, veja [Implantar o Datafor com Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).

**Se a atualização parar com a mensagem "The repository connections of this installation do not agree"** (as conexões do repositório não coincidem entre si), nada foi alterado e a versão antiga volta a iniciar. Siga a seção [Atualizações de Mover o repositório para o seu PostgreSQL](/documentation/Setup/Repository-Separation-Deployment-Guide/#_6-upgrades).

## 3. Refazer as suas configurações

O pacote substitui os arquivos inteiros; não mescla as suas mudanças neles. Entre os substituídos estão os scripts `start-server.*`, `set-env.*`, `import-export.*` e `encr.*`, o `tomcat/conf/server.xml`, o `tomcat/webapps/datafor/WEB-INF/web.xml`, tudo o que está em `tomcat/webapps/datafor/WEB-INF/classes/` (inclusive o `log4j2.xml`) e arquivos de `pentaho-solutions/system`, como `pentaho.xml`, `applicationContext-spring-security*.xml` e as pastas dos plugins, com os respectivos `settings.xml` e `datafor/mondrian.properties`. Confira cada arquivo que você mudou à mão.

Os arquivos substituídos ficam em `bi-server/update/backup<time stamp>/`, na mesma estrutura de pastas de `bi-server`. O `change-list.md`, nessa pasta, lista os arquivos de configuração cujo conteúdo mudou. No Linux, o `start-server.sh` e o `stop-server.sh` são substituídos sem deixar cópia ali: se você os alterou, guarde a sua.

| O que você pode ter mudado | Arquivo | Depois da atualização |
| --- | --- | --- |
| Heap Java (`-Xms`/`-Xmx` em `CATALINA_OPTS`) | `start-server.sh` ou `start-server.bat` | Defina os valores de novo. |
| Conexões do repositório | Depois da 11.00: `repository.conf`. Até a 11.00: `tomcat/conf/server.xml` e [outros arquivos](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server) | No `repository.conf`, nada: o pacote não traz esse arquivo. Ao atualizar para a 11.00 ou uma versão anterior, coloque as suas conexões de volta nos arquivos novos antes que alguém entre; sem isso, o Datafor volta a usar o banco integrado. |
| Portas, `RemoteIpValve` | `tomcat/conf/server.xml` | Copie as suas configurações de `<Connector>` e `<Valve>` para o arquivo novo. Sem isso, uma [configuração com proxy](/documentation/Setup/Deploying-Datafor-Behind-Nginx/) deixa de tratar os cabeçalhos encaminhados. |
| Padrões do pool de conexões, propriedades do mecanismo | `pentaho-solutions/system/pentaho.xml`, `pentaho-solutions/system/datafor/mondrian.properties` | Defina os seus valores de novo. |
| Segredo compartilhado do Agente de IA, Agente de IA em outro servidor | `-Ddatafor.agent.secret` em `CATALINA_OPTS`, no `start-server.sh` ou `start-server.bat` | Acrescente a opção de novo ou passe o valor para a variável de ambiente `DATAFOR_AGENT_SECRET`, que as atualizações não alteram. Se o Agente de IA roda no mesmo servidor, não é preciso fazer nada: o Datafor lê o valor em `ai-agent/instance-secrets.env`. Desde a versão 10.01, o `<agent-secret>` do `settings.xml` do modelador é ignorado ([Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)). |
| Configurações do Agente de IA | `ai-agent/.env` | Desde a versão 10.03, o pacote não contém o `.env` e nunca substitui o seu; só atualiza o modelo de arquivo `ai-agent/.env.example`. Antes da versão 10.03, o pacote podia alterar o `.env` (nesse caso, ele aparecia no `change-list.md`): compare-o com a sua cópia e restaure as suas configurações. |

Pare o Datafor, copie os seus valores para os arquivos novos, em vez de trazer os antigos de volta (um arquivo novo pode ter entradas novas), e inicie o Datafor de novo.

## 4. Etapas para a versão 11.00

Ao atualizar para a versão 11.00, faça também o que segue. Se você vem de uma versão mais antiga, siga também as etapas para 10.03 (seção 5), 10.02 (seção 6), 10.01 (seção 7) e 10.00 (seção 8). A lista completa de mudanças está nas [notas da versão 11.00](/release/11.00/#upgrade-notes).

- **Instale juntos todos os plugins da versão 11.00.** O plugin do Datafor, o do modelador (`datafor-modeler`) e o de relatórios paginados (`datafor-pagereport`) precisam ser todos da versão 11.00. Não há suporte para um plugin de versão anterior ao lado dos da 11.00; instale todos os componentes do pacote de atualização de uma vez.
- **Log do servidor.** O log principal agora é `tomcat/logs/datafor.log`, com um arquivo por dia chamado `datafor.log.yyyy-MM-dd`. O nome vem de `WEB-INF/classes/log4j2.xml`, que o pacote substitui. Aponte para o nome novo o monitoramento, a coleta de logs e as rotinas de limpeza que leem `pentaho.log`. Os arquivos `pentaho.log` antigos ficam onde estão; exclua-os quando não precisar mais deles.
- **Arquivos substituídos.** São substituídos `tomcat/conf/server.xml`, `pentaho-solutions/system/applicationContext-spring-security.xml`, `tomcat/webapps/datafor/WEB-INF/web.xml`, `tomcat/webapps/datafor/WEB-INF/classes/log4j2.xml` e os scripts `import-export`, `encr` e `set-env`. Se você alterou algum deles, copie as mudanças da pasta de backup para os arquivos novos (seção 3). Um `log4j2.xml` seu que ainda grave em `pentaho.log` traria o nome antigo de volta.
- **Portal antigo.** Um servidor atualizado mantém o console de usuário antigo: `/datafor/Home` ainda o abre. Depois do login, os usuários chegam ao console do Datafor. As instalações novas não têm o portal antigo, e nelas `/Home` abre o console.
- **Totais do outro lado de junções.** As medidas do outro lado de um relacionamento um-para-muitos ou muitos-para-muitos eram multiplicadas e agora são contadas uma vez. No SQL Server e no Redshift, as médias de colunas de números inteiros agora mantêm as casas decimais. Compare os relatórios cujos números são conferidos com os de outros sistemas.
- **Mediana.** Não é mais oferecida no SQL Server, Doris, Vertica e Hive. Escolha outra agregação nos relatórios que a usam nesses bancos.
- **Conexões na nuvem.** Use **Testar** nas conexões Snowflake, BigQuery, Databricks e Azure SQL que já existem; o Datafor agora tem drivers próprios para elas.
- **Linhagem.** A página **Dados › Linhagem** não existe mais. Os administradores encontram os relatórios com referências quebradas e os modelos sem uso em **Configurações › Operações › Verificação de linhagem**, e qualquer pessoa abre **Ver linhagem do item** no menu de ações de um relatório, modelo ou fonte de dados. Veja [Verificação de linhagem](/documentation/Lineage/Lineage-Check/).
- **Modelo de linguagem para a Vinculação semântica.** O questionário de negócio e as medidas calculadas redigidas pela IA rodam na etapa **Vinculação semântica**. A atualização mantém as suas atribuições: em **Agente de IA › LLM › Atribuições**, defina para **Vinculação semântica** um perfil com raciocínio mais forte, por exemplo o que o **Roteamento do fluxo** usa, e clique em **Salvar**.
- **Agente de IA no Windows.** Os scripts de início do Agente de IA mudaram; se você os editou, copie as mudanças para os novos. As pastas `_MEI*` que versões antigas deixaram na pasta TEMP do Windows podem ser excluídas.

## 5. Etapas para a versão 10.03

Ao atualizar para a versão 10.03, faça também o que segue. Se você vem de uma versão mais antiga, siga também as etapas para 10.02 (seção 6), 10.01 (seção 7) e 10.00 (seção 8). A lista completa de mudanças está nas [notas da versão 10.03](/release/10.03/#upgrade-notes).

- **Jar de correção da plataforma.** O pacote de atualização faz backup de `WEB-INF/lib/datafor-pba-patch.jar`, `soap-2.3.jar` e `tomcat/lib/hsqldb-2.3.2.jar`, remove-os e instala os novos jars `pentaho-platform-*`. Se você copia os arquivos à mão, exclua o `datafor-pba-patch.jar`: se ficar no lugar, ele entra em conflito com os jars novos.
- **Scripts de início.** `start-server.sh`, `start-server.bat` e `service.bat` são substituídos; agora eles gravam um log de GC em `tomcat/logs/gc.log` (5 arquivos de 20 MB) e um heap dump (`tomcat/logs/java_pid*.hprof`) no primeiro erro de falta de memória. Se você alterou esses scripts, por exemplo as opções de memória ou `-Ddatafor.agent.secret`, copie as mudanças para os arquivos novos em vez de restaurar os antigos (seção 3).
- **O seu próprio `applicationContext-spring-security.xml`.** Exclua as duas regras anônimas cujo padrão contém `(require)(-js)?(-cfg)?.js` e reinicie. Elas deixam qualquer endereço terminado em `/require.js` pular a verificação de login. O arquivo do pacote não as tem mais.
- **As suas próprias integrações.** `/plugin/datafor/api/core/getSysteminfo`, `core/server/*` e `core/auth/*` exigem um usuário conectado, e as consultas são atendidas só em `/plugin/datafor/api/cube/query`. Os scripts que os chamavam sem login ou usavam outro endereço de consulta recebem 401 ou 404; faça o login deles (por exemplo com um [JWT](/documentation/System/JWT/)) e use o endereço de consulta acima.
- **Relatórios paginados.** Instale juntos o plugin do Datafor e o de relatórios paginados (`datafor-pagereport`) da versão 10.03: os links de compartilhamento de relatórios paginados precisam dos dois.
- **Drill-through.** As condições sem mapeamento agora são passadas para o campo de mesmo nome no destino. Se uma dessas condições não deve restringir o relatório de destino, mude a configuração de drill-through no relatório em que os leitores clicam: na versão 11.00, selecione o campo em **Passar filtros** e desmarque as caixas dele; na 10.03, escolha **Não passar** para ele. Veja [Drill-through](/documentation/Analysis/Drill-through/).
- **Relatórios com medidas de período anterior.** Os N primeiros, a ordenação e os filtros por condição em medidas de *ano anterior* e *variação anual* antes retornavam resultados errados. Compare os relatórios cujos números são conferidos com os de outros sistemas.
- **Locatários criados antes da versão 10.03** receberam cópias das pastas pessoais do template0, em `/home`. Se um usuário de um deles não consegue abrir a pasta pessoal, os itens recentes ou os favoritos, um administrador do locatário exclui a pasta desse usuário em `/home`, e o usuário entra de novo. Veja [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0).
- **Arquivos de modelo guardados fora do Datafor.** Um modelo em que uma tabela contém várias dimensões é recusado no envio. Corrija-o antes de enviar de novo; veja [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/#upload-and-download).
- **Configuração do Agente de IA.** O pacote não contém mais o `ai-agent/.env`; o seu arquivo fica como está. Toda configuração tem um padrão embutido, e as que são novas na versão 10.03 não precisam de linha no `.env`. O pacote acrescenta o `ai-agent/.env.example`, um modelo comentado das configurações comuns; em uma instalação nova, o `.env` é criado a partir dele na primeira inicialização. As linhas que pacotes antigos gravaram no `.env` (`ENV`, `AGENT_VNEXT_WORKER_BROKER_URL`, `AGENT_VNEXT_PUBLIC_URL` e as três linhas do MCP) são iguais aos padrões e podem ficar.
- **Linux.** O serviço de renderização precisa do glibc 2.17 ou posterior. O servidor MCP agora escuta por padrão na porta 38081, também nas instalações atualizadas a partir do pacote Linux da versão 10.02, em cujo `.env` faltava `MCP_SERVER_MODE=http`.
- **Endereço do site.** Defina em **Configurações › Acesso e integração › Endereço do site** o endereço que os usuários abrem. Os links de relatórios do Agente de IA e dos clientes de IA e a confirmação de login do MCP agora o usam; sem ele, recorrem a `DATAFOR_PUBLIC_URL` ou `DATAFOR_URL`, que muitas vezes é `127.0.0.1`. Veja [Endereço do site](/documentation/System/Site-Address/).
- **Retenção dos dados do Agente de IA.** Os registros de execução, os de diagnóstico e os rascunhos de relatório continuam guardados por tempo indeterminado depois da atualização. Para excluir os antigos, o administrador da plataforma ativa **Excluir registros expirados** em **Configurações › Agente de IA › Configurações da plataforma**; veja [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention). Os valores de retenção que você tinha em `ai-agent/.env` continuam valendo e aparecem como **Do .env**.
- **Clientes de IA.** `generate_sample_questions` foi removido, e `compose_report` e `describe_report` foram acrescentados. Quem usa o Claude Desktop desativa e ativa a extensão do Datafor uma vez; veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).

## 6. Etapas para a versão 10.02

Ao atualizar para a versão 10.02, faça também o que segue. Se você vem de uma versão mais antiga, siga também as etapas para 10.01 (seção 7) e 10.00 (seção 8). A lista completa de mudanças está nas [notas da versão 10.02](/release/10.02/#upgrade-notes).

- **Instale os plugins novos junto com os outros.** Os de assinaturas e alertas (`datafor-notify`) e de plataformas de mensagens (`datafor-im`) são novos; o de registro de auditoria (`datafor-audit`) foi refeito. Sem o `datafor-notify`, as assinaturas de relatórios paginados não enviam nada.
- **Serviço de renderização.** Se o Agente de IA que você está atualizando ainda não tem o serviço de renderização, copie do pacote novo o programa `ai-agent-render`, os scripts de início dele, os `render-runtime-*.properties` e a pasta `browsers` inteira. Sem eles, as assinaturas são enviadas sem capturas de tela nem PDF. No Linux, instale as bibliotecas e as fontes dele antes de aplicar o pacote (etapa 1 do Linux, na seção 2).
- **O seu próprio `applicationContext-spring-security.xml`.** Se é você quem mantém esse arquivo, troque `wecomFilter` por `imFilter` e acrescente as três regras anônimas listadas nas [notas de atualização](/release/10.02/#upgrade-notes); do contrário, o Datafor não inicia.
- **WeCom.** A integração antiga com o WeCom foi removida, e as configurações dela não são aproveitadas. Cadastre o aplicativo do WeCom de novo em **Configurações › Notificações › Plataformas de mensagens** e defina como página inicial dele o endereço mostrado ali. Veja [Plataformas de mensagens](/documentation/System/IM-Platforms/).
- **Registro de auditoria.** Onde as configurações de auditoria nunca foram salvas, a auditoria fica ativa depois da atualização, com 180 dias de retenção. Confira em **Configurações › Operações › Registro de auditoria**. Veja [Registro de auditoria](/documentation/System/Audit-Log/).
- **Fuso horário.** Se o fuso do servidor não é o do seu negócio, defina **Fuso horário da plataforma** em **Configurações › Geral › Configuração do sistema** do locatário padrão. Os agendamentos de assinaturas e alertas usam esse fuso, inclusive os das assinaturas de relatórios paginados que já existem. Os locatários de outros fusos podem definir o próprio **Fuso horário do sistema** na mesma página.
- **Locatários.** Em **Configurações › Operações › Multilocação**, execute **Reparar permissões** em cada locatário existente e no template0 e defina o **Limite de usuários de IA** de cada um com **Alterar cotas** (ele começa em 0, e por isso nenhum usuário novo pode receber o Agente de IA). Para incorporar em um locatário, é preciso ter uma configuração de token de incorporação nesse locatário; uma configuração do locatário padrão com `?tenantId=` não faz mais login nele. Veja [Multilocação](/documentation/Multi-tenancy/Multi-tenancy/#upgrading-tenants-to-10-02).
- **Tokens pessoais** deixam de funcionar depois de 90 dias sem uso, contados a partir do último uso já registrado. Quando o cliente de IA para de se conectar, o usuário cria um token novo ou clica em **Permitir** outra vez. Veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **Conjuntos de dados de arquivo.** Para ver os envios, os arquivos originais e a prévia das tabelas de um conjunto de dados de arquivo, agora é preciso ter a permissão **Editar** nele. Dê essa permissão a quem mantém os arquivos; com Leitura, as pessoas continuam podendo criar modelos e relatórios sobre ele.
- **Mapas do Mapbox.** Clique em **Limpar cache de geocodificação** no cartão do Mapbox, em **Configurações › Dados › Mapas**. Veja [Configurações de mapas](/documentation/Visualization/GIS-Map-Settings/#geocoding-and-its-cache).
- **Cookies.** Defina `session-expired-dialog` como `false` em `pentaho-solutions/system/pentaho.xml`, para que os cookies `session-expiry` e `server-time` deixem de ser enviados.
- **Identidade visual.** Se você personalizou a identidade visual, abra **Configurações › Geral › Marca**: as configurações que ainda usam os padrões da versão antiga aparecem marcadas, e **Revisar e atualizar** as leva para a aparência atual e para a cor da marca. Preencha **Nome do produto**, **Endereço da documentação** e **E-mail de suporte** se eles não devem dizer Datafor. Em uma instalação multilocatário, os locatários sem identidade visual própria agora mostram a do locatário padrão; veja [Identidade visual (white label)](/documentation/Console/Branding/#tenants).
- **Relatórios de exemplo na página inicial.** A página inicial mantém os exemplos que mostrava antes. Para ter os da versão 10.02, importe o pacote de exemplos: veja [Importar os relatórios de exemplo](/documentation/Setup/Importing-the-Sample-Reports/). Para listar os seus próprios relatórios, crie uma pasta em **Público**, com acesso somente leitura para os leitores, e escolha-a em **Configurações › Geral › Configuração do sistema › Página inicial**; as capas dos painéis dependem do serviço de renderização. Veja [Relatórios de exemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

## 7. Etapas para a versão 10.01

Ao atualizar para a versão 10.01, faça também o que segue. Se você vem de uma versão anterior à 10.00, siga também as etapas para 10.00 (seção 8). A lista completa de mudanças está nas [notas da versão 10.01](/release/10.01/#upgrade-notes).

- **Instale juntos o plugin do modelador e o Agente de IA.** A versão 10.01 tira o segredo compartilhado do Agente de IA do `settings.xml` do modelador, e um modelador da 10.00 com um Agente de IA da 10.01 (ou o contrário) o perde.
- **Agente de IA em outro servidor.** Se você definiu o `<agent-secret>` à mão no `settings.xml`, a versão 10.01 o ignora: defina o mesmo valor na variável de ambiente `DATAFOR_AGENT_SECRET` do servidor do Datafor e reinicie o Datafor. Se o Agente de IA roda no mesmo servidor, não é preciso fazer nada. Veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00).
- **Reconstruir os dados de linhagem.** Entre como administrador e execute **Reconstruir dados de linhagem** uma vez, para que os relatórios salvos antes da atualização apareçam nas listas de uso e nas listas de impacto das confirmações de exclusão e de mudança. Na versão 11.00, o comando fica em **Configurações › Operações › Verificação de linhagem › Mais (⋯)**. Veja [Verificação de linhagem](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).
- **Os relatórios paginados** são um plugin à parte (`datafor-pagereport`). Instale-o com os outros componentes se quiser ter **Novo › Relatório paginado**.
- **Relatórios com filtros relativos de componente.** Um filtro com **Incluir tempo de referência** agora cobre exatamente N unidades, um dia a menos que antes. Abra os relatórios cujos números são conferidos com os de outros sistemas e compare. Veja [Filtros de data relativa](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).
- **Componentes de data com datas padrão fixas** salvos em outro fuso horário agora abrem nas datas do autor. Salve o relatório uma vez para gravar as datas no formato novo.
- **Filtros de lista em um campo de tempo cujo padrão era Último** agora usam **Período mais recente**: o período mais recente que tem dados, e não mais o último membro da tabela de datas. Confira os relatórios que contavam com o comportamento antigo para mostrar um mês futuro.
- **Botões de ação vinculados a um campo do modelo** continuam funcionando como **Botão de dados (antigo)**. Não é preciso fazer nada; se quiser convertê-los, veja [Botão de ação](/documentation/Visualization/Action-Button/#data-button-legacy).

## 8. Etapas para a versão 10.00

Ao atualizar para a versão 10.00, faça também o que segue. A lista completa de mudanças está nas [notas da versão 10.00](/release/10.00/#upgrade-notes).

- **Segredo compartilhado do Agente de IA.** O Datafor só entrega ao Agente de IA as chaves de API dos modelos de linguagem quando os dois usam o mesmo segredo. Na estrutura do pacote, o programa que inicia o Agente de IA cria o segredo, e o Datafor o lê em `ai-agent/instance-secrets.env`. Se o Agente de IA roda em outro servidor, informe o mesmo valor ao Datafor. Veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).
- **Etapa Resolução do modelo.** Abra **Agente de IA › LLM › Atribuições**. A etapa nova usa o perfil do **Roteamento do fluxo** até ter a própria atribuição; clique em **Salvar** para gravá-la ou escolha antes outro perfil. Se o **Roteamento do fluxo** também estiver sem atribuição, atribua os dois. Veja [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/).
- **Índices de conhecimento.** Os índices agora são criados em segundo plano quando um modelo é salvo, copiado ou importado. Se você mesmo agenda essa criação, desative **Construir automaticamente o índice de conhecimento**, no alto de **Configurações › Agente de IA › Índices de conhecimento**. Deixe o índice de cada modelo ser criado ou sincronizado uma vez (salve o modelo, use **Preparar dados para IA** ou espere o agendamento), para que os membros de campos com chave numérica sejam reconhecidos. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- **Vinculações de métricas.** Execute **Comparar tudo** de novo na aba **Vinculações de métricas** de cada modelo que tem vinculações. Até lá, continuam valendo os vereditos gravados com as regras antigas, que os usuários veem como observações nas respostas. Veja [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/).
- **Clientes de IA.** Quem usa o Claude Desktop desinstala a extensão antiga e instala a nova, [datafor.mcpb](/downloads/datafor.mcpb) (também em `bi-server/ai-agent/claude-extension/`), que pede só um token pessoal. Os clientes configurados com cabeçalhos de nome de usuário e senha deixam de funcionar, a menos que `MCP_PASSWORD_SESSION_AUTH_ENABLED=true` esteja definido; ative os tokens pessoais e deixe que cada usuário crie o seu em **Minha conta › Tokens pessoais**. Veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **As tabelas de agregação** vêm desativadas. Se os seus modelos as usam, ative **UseAggregates** e **ReadAggregates** em **Configurações › Dados › Mecanismo de consulta** (veja [Usar tabelas de agregação](/documentation/Model/Use-Aggregation-Tables/)).
- **Permissões.** Para excluir conteúdo é preciso ter **Excluir** ou **Controle total**; para publicar um modelo ou mudar a fonte de dados dele, é preciso ter Leitura na fonte de dados. Confira se os usuários que você desativou continuam desativados. Veja [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/).
- **Conversas.** Em uma conversa iniciada antes da atualização, uma pergunta de acompanhamento pode não continuar a hierarquia da pergunta anterior; comece um **Novo Chat**.

## 9. Conferir a atualização

1. Procure erros da atualização e da inicialização na saída da atualização (`tomcat/logs/catalina.out` no Linux, o console do servidor no Windows) e no log do servidor, `tomcat/logs/datafor.log` (`pentaho.log` antes da versão 11.00).
2. Entre como administrador. Abra alguns relatórios e modelos e confira se eles mostram dados. Se o seu conteúdo sumiu e só aparece o de exemplo, o Datafor está conectado ao banco integrado: confira as conexões do repositório (seção 3).
3. Execute `curl -i http://127.0.0.1:28081/ai/health` no servidor. `HTTP/1.1 200` indica que o Agente de IA está pronto; em um `503`, o corpo da resposta informa a causa. Para o serviço de renderização, execute `curl http://127.0.0.1:38082/health`; ele responde `"ok":true`. Depois, envie um teste de uma assinatura de painel para você (**Assinar › Enviar um teste para mim**) e confira se ele traz uma captura de tela.
4. Abra **Agente de IA › LLM** e confira se **Atribuições** mostra **16/16 atribuídos**.
5. Se **Revisão do painel**, **Resumo do modelo** ou **Sugestões de perguntas** não tem atribuição própria, teste esse recurso com um usuário que não seja administrador. Um erro de modelo nesse teste aponta para o segredo compartilhado.
6. Se o Datafor está atrás do Nginx, faça uma pergunta ao Agente de IA e confira se o título de andamento passa por várias etapas ([Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/#_4-enable-and-verify-the-nginx-configuration)).
7. Abra **Configurações › Agente de IA › Índices de conhecimento** e confira se a criação dos índices termina com sucesso.
8. Crie um novo backup.
