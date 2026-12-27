---
source: 64822fe288
title: Ajuste de desempenho e capacidade
description: Descubra onde um relatório lento gasta o tempo e quais configurações do Datafor, do Tomcat e da JVM mudam isso, inclusive o tamanho do heap do servidor.
---

# Ajuste de desempenho e capacidade

A maioria dos relatórios lentos gasta o tempo no banco de dados. Antes de mudar configurações do servidor, descubra para onde o tempo vai.

## Encontrar a consulta lenta

No modo de edição, passe o mouse sobre o componente, abra **⋮** e escolha **Custo de execução**. Ali estão os comandos SQL que o mecanismo enviou para esse componente. Execute-os na sua ferramenta de banco de dados: se também forem lentos lá, ajuste o banco (índices, partições, estatísticas) ou o modelo, e não o Datafor. Veja [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/).

## Configurações do Datafor

| O que ajustar | Onde | Efeito |
| --- | --- | --- |
| Limites do mecanismo | **Configurações › Dados › Mecanismo de consulta**: **Limite de Consultas**, **Limite de Resultados**, **QueryTimeout** | Limita a carga que um servidor impõe aos bancos de dados e interrompe consultas fora de controle. Veja [Mecanismo de consulta](/documentation/System/Query-Engine/). |
| Threads de SQL | `mondrian.rolap.maxSqlThreads` (padrão: 100) e `mondrian.rolap.maxSqlThreadsPerQuery` em `bi-server/pentaho-solutions/system/datafor/mondrian.properties` | Quantos comandos SQL rodam ao mesmo tempo, no total e por consulta. Veja [Mecanismo de consulta](/documentation/System/Query-Engine/). |
| Linhas por componente | **Página › Configurações › Desempenho › Máx. registros de consulta**; o padrão (20.000) é o **Limite padrão de linhas das consultas de gráficos**, em **Configurações › Geral › Configuração do sistema** | Menos linhas são carregadas e desenhadas mais rápido. Veja [Configurações da página](/documentation/Visualization/Size-Display/) e [Configuração do sistema](/documentation/System/System-Configuration/). |
| Cache do modelo | **Expiração do cache** no modelo; o padrão dos modelos novos é a **Expiração de cache padrão dos modelos**, em **Configuração do sistema** (0 = nunca expira) | Consultas repetidas são respondidas pelo cache, e não pelo banco de dados. Use uma expiração de acordo com a frequência de carga dos dados. Veja [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/). |
| Pool de conexões | **Pool de conexões** na fonte de dados; os padrões do servidor ficam em `dbcp-defaults`, em `pentaho-solutions/system/pentaho.xml` (`maxActive` 20) | Uma fonte de dados muito usada pode precisar de um pool maior. Um pool maior não deixa mais rápida uma consulta lenta. Veja [Configurar uma fonte de dados MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/). |
| Tabelas de agregação | Modelo | As consultas a tabelas fato grandes são respondidas por tabelas já agregadas. Veja [Usar tabelas de agregação](/documentation/Model/Use-Aggregation-Tables/). |
| Workers do Agente de IA | `AI_AGENT_DISPATCH_WORKERS` em `bi-server/ai-agent/.env` (1–8, padrão: 2) | As perguntas ao Agente de IA deixam de esperar umas pelas outras na fila. Veja [Atender muitas perguntas ao mesmo tempo](/documentation/AI-Agent/Managing-High-Concurrency/). |

## Memória (tamanho do heap)

O servidor do Datafor roda em uma máquina virtual Java (o Java já vem incluído). Duas opções definem o heap:

- `-Xms`: tamanho do heap ao iniciar. Padrão: `2048m`.
- `-Xmx`: tamanho máximo do heap. Padrão: `6144m` (6 GB).

Aumente o `-Xmx` quando o log do servidor registra `java.lang.OutOfMemoryError: Java heap space` ou quando muitos usuários abrem relatórios grandes ao mesmo tempo. O heap, o banco de dados PostgreSQL integrado, o Agente de IA e o sistema operacional precisam caber juntos na memória física: um heap maior que a RAM livre faz o servidor usar a memória de troca (swap) e o deixa mais lento. Em um servidor de 16 GB que também roda o banco integrado e o Agente de IA, por exemplo, `-Xmx10240m` deixa cerca de 6 GB para o resto.

### Linux e Windows (script de início)

1. Encerre o Datafor.
2. Abra o script de início na pasta `bi-server`:
   - Linux: `start-server.sh`
   - Windows: `start-server.bat`
3. Localize a linha que define `CATALINA_OPTS` e mude os dois valores:

   ```bash
   # start-server.sh
   CATALINA_OPTS="-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ..."
   ```

   ```bat
   rem start-server.bat
   set CATALINA_OPTS=-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ...
   ```

   Mude só os números e deixe as outras opções da linha como estão.
4. Inicie o Datafor. O script do Linux mostra as opções que usou (`Using CATALINA_OPTS: …`).

Um pacote de atualização substitui `start-server.*`, `set-env.*` e `tomcat/conf/server.xml`; os arquivos substituídos ficam guardados em `bi-server/update/backup<time stamp>/`. Anote os seus valores de `-Xms`/`-Xmx` antes de cada atualização e recoloque-os depois na linha `CATALINA_OPTS`.

### Serviço do Windows

Se o Datafor roda como o serviço do Windows `DataforSolutionServer`, o script de início não é usado. O heap do serviço vem dos valores que `tomcat\bin\service.bat` passa quando o serviço é instalado (`JvmMs` 2048 e `JvmMx` 6144, em MB). Para mudá-los em um serviço já instalado, execute como administrador:

```bat
bi-server\tomcat\bin\tomcat9w.exe //ES//DataforSolutionServer
```

Na aba **Java**, defina **Initial memory pool** e **Maximum memory pool** (em MB), clique em **OK** e reinicie o serviço. Outra opção é mudar `JvmMs` e `JvmMx` em `service.bat` e depois remover e instalar de novo o serviço.

### Docker

O contêiner executa o mesmo `/opt/bi-server/start-server.sh`, que define `CATALINA_OPTS` por conta própria. Por isso, passar `CATALINA_OPTS` ou `JAVA_OPTS` com `docker run -e` não tem efeito. Edite o script dentro do contêiner e reinicie o contêiner:

```shell
docker cp datafor-ee:/opt/bi-server/start-server.sh .
# edit -Xmx in start-server.sh
docker cp start-server.sh datafor-ee:/opt/bi-server/start-server.sh
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/start-server.sh
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

Edite o arquivo com um editor que preserve as quebras de linha do Linux. A mudança só sobrevive a um contêiner novo se `/opt/bi-server` está em um volume (veja [Implantar o Datafor com Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/)). Se você limita a memória do contêiner com `--memory`, mantenha o limite bem acima do `-Xmx`, porque o PostgreSQL roda no mesmo contêiner.

## Tomcat

O conector web está em `bi-server/tomcat/conf/server.xml`. Ele usa a porta 28080 e já comprime as respostas (`compression="on"`, `compressionMinSize="2048"` para HTML, JavaScript, CSS, JSON e texto); não há nada a ativar.

O conector não define `maxThreads`; por isso, o Tomcat atende no máximo 200 requisições ao mesmo tempo. Só aumente esse número se muitos usuários trabalham ao mesmo tempo e as requisições esperam enquanto ainda sobram CPU e memória. Acrescente o atributo ao elemento `<Connector … port="28080" …>` que já existe, mantenha os outros atributos dele e reinicie o Datafor:

```xml
<Connector URIEncoding="UTF-8" ... port="28080" protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="28443"
           maxThreads="400"
           ... />
```

Para HTTPS, cache de arquivos estáticos e requisições demoradas, coloque o Nginx na frente do Datafor. Veja [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/).

## Log da coleta de lixo

Desde a versão 10.03, os scripts de início e o serviço do Windows gravam um log da coleta de lixo do Java (garbage collection) em `bi-server/tomcat/logs/gc.log`, em até 5 arquivos de 20 MB, regravados em rodízio. Para saber se as pausas vêm da coleta de lixo, compare os horários das coletas longas nesse log com os das pausas.

Os próprios scripts definem as opções do log; não acrescente as suas. No primeiro erro de falta de memória, eles também gravam uma cópia do heap (heap dump), `java_pid*.hprof`, na mesma pasta; deixe nesse disco espaço para um arquivo do tamanho aproximado do heap. Nenhuma opção de JIT é necessária: o Java 8 já ativa a compilação em camadas e os ponteiros de objeto comprimidos.
