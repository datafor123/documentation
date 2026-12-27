---
source: 730f087d47
title: Mover o repositório para o seu PostgreSQL
description: Transfira os bancos de dados do repositório do Datafor do PostgreSQL integrado para o seu servidor PostgreSQL e aponte o Datafor e o Agente de IA para ele.
---

# Mover o repositório para o seu PostgreSQL

O Datafor guarda o repositório (relatórios, modelos, usuários, permissões, agendamentos e dados do Agente de IA) no PostgreSQL integrado, na porta `25432`. Este guia transfere os bancos do repositório para um servidor PostgreSQL administrado por você e aponta o Datafor e o Agente de IA para ele. O procedimento é o mesmo em uma instalação existente e em uma nova. Na nova, inicie o Datafor uma vez com o banco integrado, para que ele inicialize os bancos de dados, e depois siga as etapas abaixo.

> **Importante**: Faça antes um **backup completo** (veja [Backup e restauração](/documentation/System/backup/)) e guarde uma cópia de cada arquivo que você editar na seção 4.

## 1. O que é transferido

| Banco de dados | Conta na instalação integrada | Usado por |
| --- | --- | --- |
| `hibernate` | `hibuser` | `jdbc/Hibernate` em `server.xml`; `postgresql.hibernate.cfg.xml` |
| `quartz` | `pentaho_user` | `jdbc/Quartz` (agendamentos) |
| `jackrabbit` | `jcr_user` | `jdbc/jackrabbit`; arquivos do repositório Jackrabbit (relatórios, modelos e outros conteúdos) |
| `datafor` | `postgres` | `jdbc/datafor_modeler_auth`; `applicationContext-spring-security-jdbc.properties` (usuários e funções); o Agente de IA (`DATABASE_URL`) |
| `upload` | `upload` | `jdbc/datafor_repository` |

O banco de exemplo `foodmart` contém dados de negócio e não faz parte do repositório. Transfira-o só se os seus relatórios o usam.

**Mantenha os dados de negócio em outro servidor.** Desde a versão 10.00, autores que não são administradores recebem `SQL_FRAGMENT_FORBIDDEN` ou `SQL_EXECUTE_FORBIDDEN` ao escrever views SQL, condições ou expressões em uma conexão cuja conta de banco alcança os bancos do repositório. Coloque os dados de negócio em outra instância do PostgreSQL ou conecte-se a eles com uma conta de relatórios que não tenha direitos sobre os bancos do repositório.

## 2. Pré-requisitos

- Um servidor PostgreSQL que o servidor do Datafor consiga acessar, de preferência por uma rede privada. A versão deve ser igual ou mais nova que a do integrado; para ver qual é, use `bi-server/pgsql/bin/postgres --version` (Linux) ou `bi-server\postgresql\bin\postgres.exe --version` (Windows).
- Uma conta de superusuário nesse servidor, para as etapas abaixo.
- O Datafor e o Agente de IA parados (veja o guia de instalação da sua plataforma).

## 3. Copiar os bancos de dados

### 3.1 Exportar os bancos integrados

Inicie só o banco de dados integrado e exporte os cinco bancos com as ferramentas que vêm com ele. No Linux, com o usuário `biadmin`:

```bash
cd /opt/bi-server
pgsql/bin/pg_ctl -D pgsql/data start
for db in hibernate quartz jackrabbit datafor upload; do
  pgsql/bin/pg_dump -h 127.0.0.1 -p 25432 -U postgres -Fc -f $db.dump $db
done
pgsql/bin/pg_ctl -D pgsql/data stop
```

No Windows, no Prompt de Comando, na pasta `bi-server`:

```bat
postgresql\bin\pg_ctl.exe -D postgresql\data start
for %d in (hibernate quartz jackrabbit datafor upload) do postgresql\bin\pg_dump.exe -h 127.0.0.1 -p 25432 -U postgres -Fc -f %d.dump %d
postgresql\bin\pg_ctl.exe -D postgresql\data stop
```

### 3.2 Criar as contas e os bancos no seu servidor

Conecte-se com o `psql` como superusuário, por exemplo `psql -h <database_host> -p <port> -U postgres -d postgres`, e execute os comandos abaixo com senhas fortes, escolhidas por você:

```sql
CREATE USER hibuser PASSWORD '<password-1>';
CREATE USER pentaho_user PASSWORD '<password-2>';
CREATE USER jcr_user PASSWORD '<password-3>';
CREATE USER upload PASSWORD '<password-4>';
CREATE USER datafor_owner PASSWORD '<password-5>';

CREATE DATABASE hibernate OWNER hibuser ENCODING 'UTF8';
CREATE DATABASE quartz OWNER pentaho_user ENCODING 'UTF8';
CREATE DATABASE jackrabbit OWNER jcr_user ENCODING 'UTF8';
CREATE DATABASE upload OWNER upload ENCODING 'UTF8';
CREATE DATABASE datafor OWNER datafor_owner ENCODING 'UTF8';
```

Na instalação integrada, o banco `datafor` usa o superusuário `postgres`. O exemplo dá a ele um proprietário próprio, `datafor_owner`. O Datafor e o Agente de IA criam e alteram as próprias tabelas nesse banco; por isso, a conta precisa ser a proprietária.

Não execute os scripts de `bi-server/data/postgresql/` em um servidor que já tem dados do Datafor: todos começam com `drop database if exists`.

### 3.3 Restaurar as cópias

Os arquivos exportados estão na pasta `bi-server`. Nessa pasta, restaure cada um no banco correspondente, tendo como proprietária a conta criada em 3.2:

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

## 4. Apontar o Datafor e o Agente de IA para o novo servidor

Em cada arquivo da tabela, troque `localhost:25432` ou `127.0.0.1:25432` por `<database_host>:<port>` e informe a conta e a senha criadas em 3.2. Todos os caminhos são relativos a `bi-server`.

![Depois de copiar os cinco bancos com pg_dump e pg_restore, o server.xml aponta jdbc/Hibernate, jdbc/Quartz, jdbc/jackrabbit, jdbc/datafor_modeler_auth e jdbc/datafor_repository para hibernate, quartz, jackrabbit, datafor e upload; o postgresql.hibernate.cfg.xml aponta para hibernate, os arquivos repository.xml e workspace.xml do Jackrabbit para jackrabbit, e o applicationContext-spring-security-jdbc.properties e a DATABASE_URL de ai-agent/.env para datafor](./images/repository-separation-config-map.svg)

| Arquivo | O que mudar |
| --- | --- |
| `tomcat/conf/server.xml` | Em `<Context path="/datafor" …>`, os atributos `url`, `username` e `password` das cinco entradas `<Resource>`: `jdbc/Hibernate`, `jdbc/Quartz`, `jdbc/jackrabbit`, `jdbc/datafor_modeler_auth` (banco `datafor`) e `jdbc/datafor_repository` (banco `upload`). Mantenha o sufixo `?stringtype=unspecified` das duas últimas URLs. |
| `pentaho-solutions/system/applicationContext-spring-security-jdbc.properties` | `datasource.url`, `datasource.username`, `datasource.password` (banco `datafor`). |
| `pentaho-solutions/system/hibernate/postgresql.hibernate.cfg.xml` | `connection.url`, `connection.username`, `connection.password` (banco `hibernate`). |
| `pentaho-solutions/system/jackrabbit/repository.xml` | As seis URLs `jdbc:postgresql://localhost:25432/jackrabbit` e a senha de `jcr_user` ao lado de cada uma. |
| `pentaho-solutions/system/jackrabbit/repository/workspaces/default/workspace.xml` e `…/workspaces/security/workspace.xml` | A mesma URL e a mesma senha do Jackrabbit, duas vezes em cada arquivo. Esses arquivos são criados a partir do `repository.xml` na primeira inicialização; por isso, existem em toda instalação que já rodou. |
| `ai-agent/.env` | `DATABASE_URL=postgresql+asyncpg://datafor_owner:<password-5>@<database_host>:<port>/datafor`. Sem essa linha, o Agente de IA continua usando o banco integrado (`postgresql+asyncpg://postgres:postgres@127.0.0.1:25432/datafor`). Codifique para URL os caracteres especiais da senha, por exemplo `@` como `%40`. |

O `start-server` continua iniciando o banco integrado. Ele não é mais usado, mas mantenha-o até confirmar que a nova configuração funciona.

> **Importante**: Um pacote de atualização substitui o `tomcat/conf/server.xml` inteiro (o arquivo antigo fica em `bi-server/update/backup<time stamp>/`). Por isso, depois de uma atualização, o Datafor volta a se conectar ao banco integrado. Antes de cada atualização, anote as configurações de `<Resource>` que você mudou acima; depois dela, pare o Datafor, copie-as da pasta de backup para o novo `server.xml` e inicie-o de novo. Veja [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/).

## 5. Limpar os caches

Na pasta `bi-server`:

- **Windows:** clique duas vezes em `clear.bat`. Ele também exclui `pentaho-solutions\system\jackrabbit\repository`; com isso, os arquivos de workspace são criados de novo a partir do `repository.xml`, e a primeira inicialização demora mais, porque o índice de busca é refeito.
- **Linux:**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

## 6. Iniciar e verificar

1. Inicie o Datafor e o Agente de IA e procure erros de conexão em `tomcat/logs/catalina.out` (Linux) ou no console do servidor (Windows).
2. Entre como `admin`. Abra relatórios e modelos da pasta **Público** e confira se eles mostram dados.
3. Abra **Fontes de dados** e atualize as conexões que apontavam para o servidor integrado, como a do exemplo `foodmart`, se você também transferiu esse banco.
4. Verifique o Agente de IA: `curl -i http://127.0.0.1:28081/ai/health` deve responder `200`. Um `503` com `database.reachable: false` indica que a `DATABASE_URL` está errada.
5. Faça um novo backup.

## Apêndice: Parâmetros do PostgreSQL

| Parâmetro | Valor recomendado | Observação |
| --- | --- | --- |
| `max_connections` | 200 ou mais | Cada `<Resource>` do `server.xml` abre 10 conexões ao iniciar (`initialSize`) e pode chegar a `maxActive`; o Agente de IA e outros aplicativos também precisam de conexões. |
| `shared_buffers` | 25% da RAM do servidor | Cache do banco de dados. |
| `work_mem` | 4MB–64MB | Memória por operação de ordenação ou de hash. |
| `wal_level` | `replica` | Necessário para replicação e para recuperação em um ponto no tempo (PITR). |
