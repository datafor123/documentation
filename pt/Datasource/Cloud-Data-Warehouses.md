---
source: 24e28e5ae1
title: Conectar data warehouses na nuvem
description: "Conecte o Datafor ao Snowflake, Google BigQuery, Databricks, Azure SQL e Azure Synapse: que identidade criar, o que informar em cada campo, que permissões conceder, fusos horários e o que significa cada falha no teste."
---

# Conectar data warehouses na nuvem

A partir da versão 11.00, o Datafor já traz os drivers JDBC do **Snowflake**, do **Google BigQuery**, do **Databricks** e do **Azure SQL / Azure Synapse**. Não é preciso enviar nada: crie na nuvem uma identidade para o Datafor, preencha o formulário, teste e salve. Tudo o que fica em volta do formulário (testar, salvar, alterar, pool de conexões) funciona como no [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/).

## Uma só identidade para todos os leitores

![Os leitores dos relatórios entram no Datafor e não precisam de conta no data warehouse. A conexão no servidor do Datafor guarda uma única identidade de máquina e abre conexões de saída: Snowflake com senha ou chave privada, BigQuery com chave de conta de serviço, Databricks com token de acesso, Azure SQL e Synapse com uma entidade de serviço do Entra ID ou um logon do SQL](./images/cloud-warehouse-sign-in.svg)

Todas as consultas de uma conexão são executadas com a identidade guardada nela, seja quem for que abra o relatório. Daí vêm duas consequências:

- **Crie uma identidade exclusiva e somente leitura.** Uma conta pessoal deixa de funcionar quando a pessoa sai da empresa, troca a senha ou precisa confirmar o login no celular. Conceda acesso aos esquemas usados nos relatórios e a mais nada.
- **Controle no Datafor o que cada um vê.** O data warehouse não distingue um leitor de outro. Use as [permissões](/documentation/System/Access-Control-List/) para modelos e relatórios e a [segurança de dados](/documentation/Datasource/Data-Security/) para linhas e colunas.

É o servidor do Datafor que abre a conexão; por isso, o tráfego de saída dele para o data warehouse precisa estar liberado (porta 443; no Azure, 1433). Se o data warehouse só aceita endereços cadastrados, como em uma política de rede do Snowflake ou no firewall do Azure SQL, cadastre o endereço público do servidor do Datafor, não o seu.

## Snowflake

<img src="./images/connection-snowflake.png" alt="Nova conexão Snowflake: nome da conexão, host account.snowflakecomputing.com, porta 443, banco de dados, usuário, senha ou chave privada e warehouse" width="620" />

| Campo | O que informar |
| --- | --- |
| **Host** | O endereço da conta, sem `https://`, por exemplo `myorg-myaccount.snowflakecomputing.com`. |
| **Número da porta** | `443`. |
| **Banco de dados** | O banco com os esquemas que você quer modelar. |
| **Usuário** | O usuário do Snowflake criado para o Datafor. |
| **Senha ou chave privada** | A senha ou, na autenticação por par de chaves, a chave privada: cole o texto PEM inteiro, inclusive as linhas `BEGIN PRIVATE KEY` e `END PRIVATE KEY`. Precisa ser uma chave RSA no formato PKCS#8 **sem** frase secreta. |
| **Warehouse** | O virtual warehouse que executa as consultas. Vazio, vale o warehouse padrão do usuário; sem um padrão, o usuário consegue entrar, mas não consultar. |

Prefira a chave privada: no login com senha de usuários comuns, o Snowflake pede um segundo fator, que um servidor não tem como fornecer. Crie o par de chaves e atribua a chave pública ao usuário:

```bash
openssl genrsa 2048 | openssl pkcs8 -topk8 -inform PEM -out datafor_key.p8 -nocrypt
openssl rsa -in datafor_key.p8 -pubout -out datafor_key.pub
```

```sql
create role datafor_reader;
grant usage on warehouse reporting_wh to role datafor_reader;
grant usage on database sales to role datafor_reader;
grant usage on all schemas in database sales to role datafor_reader;
grant select on all tables in database sales to role datafor_reader;
grant select on all views in database sales to role datafor_reader;

create user datafor type = service default_role = datafor_reader
  default_warehouse = reporting_wh rsa_public_key = '<contents of datafor_key.pub without the BEGIN and END lines>';
grant role datafor_reader to user datafor;
```

Tabelas criadas depois disso precisam de uma permissão própria ou de `grant select on future tables in database sales to role datafor_reader`.

**Testar** também verifica o banco de dados e o warehouse. Assim, um nome digitado errado ou uma permissão que falta aparece aqui, e não só na hora de abrir um relatório.

## Google BigQuery

<img src="./images/connection-bigquery.png" alt="Nova conexão Google BigQuery: nome da conexão, ID do projeto e chave da conta de serviço (JSON)" width="620" />

| Campo | O que informar |
| --- | --- |
| **ID do projeto** | O ID do projeto que executa e paga as consultas, não o nome de exibição nem o número dele. |
| **Chave da conta de serviço (JSON)** | O conteúdo completo do arquivo de chave baixado do Google Cloud, de `{` a `}`. |

No Google Cloud, crie uma conta de serviço e atribua a ela dois papéis do IAM:

- **BigQuery Job User** no projeto, para executar consultas;
- **BigQuery Data Viewer** nos conjuntos de dados ou no projeto, para ler as tabelas.

Depois, adicione uma chave JSON em **Keys** e cole o conteúdo do arquivo no formulário. No modelador, os conjuntos de dados do projeto aparecem como esquemas.

O BigQuery cobra pelo volume de dados que cada consulta lê. Tabelas particionadas só compensam quando os relatórios filtram pela coluna de partição. Por isso, ponha um filtro de data nas páginas que usam tabelas grandes e configure **Expiração do cache** no modelo, para que o próprio Datafor responda às consultas repetidas.

## Databricks

<img src="./images/connection-databricks.png" alt="Nova conexão Databricks: nome da conexão, host dbc-….cloud.databricks.com, porta 443, Catalog, token de acesso e HTTP Path" width="620" />

No Databricks, abra **SQL Warehouses**, escolha o warehouse e copie os valores da aba **Connection details**.

| Campo | O que informar |
| --- | --- |
| **Host** | O valor de **Server hostname**, por exemplo `dbc-a1b2c3d4-e5f6.cloud.databricks.com`. |
| **Número da porta** | `443`. |
| **Catalog** | O catálogo do Unity Catalog que você quer modelar, por exemplo `main`. O modelador lista só os esquemas e as tabelas desse catálogo; crie uma conexão para cada catálogo. |
| **Token de acesso** | Um token de acesso pessoal, de preferência de uma entidade de serviço (service principal). Anote a data de validade: a conexão para de funcionar nesse dia. |
| **HTTP Path** | O valor de **HTTP path** do SQL warehouse, por exemplo `/sql/1.0/warehouses/1234567890abcdef`. |

A identidade precisa de `CAN USE` no SQL warehouse e, no catálogo:

```sql
grant use catalog on catalog main to `datafor`;
grant use schema, select on schema main.sales to `datafor`;
```

Um warehouse parado é iniciado pela primeira consulta. Se o teste terminar com *Sem conexão em 10 segundos*, talvez ele só esteja iniciando; teste de novo depois de um minuto.

## Azure SQL e Azure Synapse

<img src="./images/connection-azure-sql.png" alt="Nova conexão Azure SQL: host server.database.windows.net, porta 1433, banco de dados, método de entrada Microsoft Entra ID (entidade de serviço) ou Logon do SQL, ID do aplicativo (cliente) e segredo do cliente" width="620" />

| Campo | O que informar |
| --- | --- |
| **Host** | Azure SQL: `<server>.database.windows.net`. Synapse: `<workspace>.sql.azuresynapse.net` ou, no pool sem servidor, `<workspace>-ondemand.sql.azuresynapse.net`. |
| **Número da porta** | `1433`. |
| **Banco de dados** | O banco de dados ou o pool de SQL. |
| **Método de entrada** | **Microsoft Entra ID (entidade de serviço)** ou **Logon do SQL**. |
| **ID do aplicativo (cliente)**, **Segredo do cliente** | Para o Entra ID: o ID que aparece em **Overview**, no registro do aplicativo, e o **Value** do segredo (não o *Secret ID*). Os segredos expiram; anote a data. |
| **Usuário**, **Senha** | Para o Logon do SQL. |

Registrar o aplicativo não basta: ele também precisa de um usuário no banco de dados. Conecte-se ao banco como administrador do Entra ID e execute:

```sql
create user [datafor-reporting] from external provider;  -- the name of the app registration
alter role db_datareader add member [datafor-reporting];
```

Um banco Azure SQL sem servidor que entrou em pausa sozinho leva cerca de um minuto para voltar. O Datafor tenta de novo por até 90 segundos. Por isso, o primeiro relatório depois de um período sem uso demora, e os seguintes não.

Um SQL Server comum, mesmo em uma máquina virtual no Azure, usa o bloco **SQL Server (Nativo)**.

## Fusos horários

No Snowflake, no BigQuery e no Databricks, o Datafor ajusta a sessão ao fuso horário do servidor do Datafor. Assim, *hoje* e o dia em que cai cada data e hora coincidem com o restante do sistema. Para usar outro fuso, adicione uma opção em **Avançado**:

| Banco de dados | Opção | Valor, por exemplo |
| --- | --- | --- |
| BigQuery | `QueryProperties` | `time_zone=America/New_York` |
| Databricks | `timezone` | `America/New_York` |

Antes de criar relatórios, compare com o data warehouse, na prévia dos dados de um modelo, uma data e hora próxima da meia-noite.

## Quando o teste falha

| O que aparece | Causa mais comum |
| --- | --- |
| *Host … não encontrado* | Erro de digitação em **Host** ou `https://` na frente do endereço. |
| *Não foi possível acessar …* ou *Sem conexão em 10 segundos* | O tráfego de saída está bloqueado, ou o warehouse ainda está iniciando. |
| *Usuário ou senha incorretos* | Token, chave ou segredo vencido ou revogado; no Snowflake, também uma chave pública que não corresponde à chave privada. |
| *Banco de dados não encontrado* | Nome do banco ou do catálogo errado, ou identidade sem direito de usá-lo; os data warehouses não distinguem um caso do outro. No Azure, também um aplicativo sem usuário no banco de dados. |
| *Falha na conexão*, com *No active warehouse* | Snowflake: o warehouse não existe, a role não tem `USAGE` nele, ou **Warehouse** está vazio e o usuário não tem um warehouse padrão. |
| *Falha na conexão*, com *HTTP Response code: 404* | Databricks: **HTTP Path** está errado, ou o SQL warehouse foi excluído. |
| *Falha na conexão*, com uma mensagem sobre o endereço IP | Snowflake: uma política de rede não permite o endereço do servidor do Datafor. |
| O teste dá certo, mas o modelador não lista tabelas | A identidade consegue entrar, mas não tem direitos sobre o esquema. Conceda as permissões indicadas acima. |

O texto do próprio banco vem depois de *O banco retornou:*.

## Veja também

- [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/)
- [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/)
- [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
