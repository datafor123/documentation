---
source: dbe85c6f47
title: Bancos de dados compatíveis
description: Os tipos de banco de dados que você pode conectar em Fontes de dados, a opção Banco de Dados Genérico e as conexões que só administradores podem criar.
---

# Bancos de dados compatíveis

Abra **Fontes de dados** no menu lateral, clique em **Nova conexão** na aba **Fontes de banco de dados** e escolha um conector em **Escolha um tipo de banco de dados**. Para reduzir a lista de blocos, digite parte do nome em **Pesquisar tipo de banco de dados**. Os conectores são:

- **Apache Doris**
- **Amazon Redshift**
- **Azure SQL**
- **Azure Synapse**
- **ClickHouse**
- **Cloudera Impala**
- **Dameng (DM)**
- **Databricks**
- **DuckDB**
- **GaussDB**
- **GaussDB 200**
- **Google BigQuery**
- **Greenplum**
- **Hive 2**
- **Impala**
- **InfluxDB**
- **KingbaseES**
- **MariaDB**
- **MongoDB**
- **MySQL**
- **OceanBase**
- **Oracle**
- **PostgreSQL**
- **SAP HANA**
- **Snowflake**
- **Spark SQL**
- **SQL Server (Nativo)**
- **TiDB**
- **Transwarp Inceptor**
- **Vertica**
- **Banco de Dados Genérico**

A edição Community oferece apenas **MySQL**, **PostgreSQL**, **Oracle** e **SQL Server (Nativo)**.

Arquivos CSV e Excel não entram como conexão: são enviados como [conjunto de dados de arquivo](/documentation/Datasource/File-Dataset/).

![Escolha um tipo de banco de dados: blocos de MySQL e PostgreSQL a Snowflake, Google BigQuery, Databricks, MariaDB, OceanBase, KingbaseES, Dameng e Banco de Dados Genérico, com um campo de busca acima](./images/datasource-type-picker.png)

Toda conexão precisa de um driver JDBC no servidor. Uma conexão nova já vem com o driver padrão do Datafor para aquele tipo de banco, por exemplo `mysql8` para o MySQL; para usar outro, escolha-o em **Avançado › Driver**. Se o servidor não tiver nenhum, o formulário avisa assim que se abre: os administradores veem **Enviar um driver**, e os demais usuários, a orientação de procurar um administrador. Veja [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/).

Há um exemplo passo a passo em [Configurar uma fonte de dados MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/). Para Snowflake, BigQuery, Databricks e Azure, veja [Conectar data warehouses na nuvem](/documentation/Datasource/Cloud-Data-Warehouses/).

## MariaDB, OceanBase, KingbaseES e Dameng

A partir da versão 11.00, estes quatro têm conector próprio. O formulário é o mesmo do [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/), com estas diferenças:

| Banco de dados | Porta | Driver | Observação |
| --- | --- | --- | --- |
| **MariaDB** | `3306` | O driver do MySQL | |
| **OceanBase** (modo MySQL) | `2881` ou a porta do seu OBProxy | O driver do MySQL | O campo **Usuário** inclui o locatário do OceanBase: `user@tenant` ou, por OBProxy, em geral `user@tenant#cluster`. |
| **KingbaseES** | `54321` | Precisa ser enviado: `com.kingbase8.Driver` | |
| **Dameng (DM)** | `5236` | Precisa ser enviado: `dm.jdbc.driver.DmDriver` | Não há o campo **Banco de dados**: um servidor Dameng é um único banco. Para abrir um esquema que não seja o do próprio usuário, acrescente a opção `schema` em **Avançado**. |

Os drivers do KingbaseES e do Dameng não vêm com o Datafor. Use o JAR que acompanha a instalação do seu banco, para que ele corresponda à versão do servidor, e peça a um administrador que [envie o driver](/documentation/Datasource/JDBC-Driver-Management/).

## Banco de Dados Genérico

Use **Banco de Dados Genérico** quando o banco tem driver JDBC, mas não tem conector próprio. No lugar de host, porta e nome do banco, informe:

| Campo | Valor |
| --- | --- |
| **Conexão** | O nome que aparece no Datafor. |
| **Driver** | O driver JDBC desse banco. Ele precisa ter sido enviado antes, em **Configurações › Dados › Drivers de banco de dados**. |
| **URL da conexão** | A URL JDBC completa, conforme a documentação do driver, por exemplo `jdbc:vendor://your-server:port/database`. |
| **Nome da classe do driver** | A classe principal do driver, indicada na documentação dele. |
| **Usuário** / **Senha** | A conta no banco de dados. |

Nessa conexão, o Datafor usa um dialeto SQL genérico, e as funções específicas do banco podem não estar disponíveis. Teste os relatórios de que você precisa antes de depender dela.

## Quem pode criar uma conexão

Usuários com a capacidade **Criar conteúdo** podem criar conexões com servidores de banco de dados. Desde a versão 10.00, só administradores podem criar:

- conexões com mecanismos que rodam dentro do Datafor, como o **DuckDB**;
- conexões JNDI e conexões cujo destino o Datafor não consegue identificar;
- conexões com o servidor de banco de dados que guarda o repositório do Datafor.

Quando outro usuário tenta criar uma delas, o teste não é executado, a conexão não é salva e a página informa: *Só um administrador pode criar esta conexão: ela aponta para o próprio servidor Datafor, um banco de dados em processo ou JNDI.* Já uma conexão com o próprio banco do repositório do Datafor é recusada com *Este endereço é o banco de dados do sistema do Datafor e não pode ser usado como conexão de dados.*

Depois que um administrador cria a conexão, usuários comuns com **Leitura** podem usar quase todas elas (menos as JNDI), mas o SQL personalizado em conexões sensíveis é restrito. Veja [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).
