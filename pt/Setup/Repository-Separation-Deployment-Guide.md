---
source: 0a99c0748a
title: Mover o repositório para o seu PostgreSQL
description: Transfira os bancos de dados do repositório do Datafor do PostgreSQL integrado para o seu servidor PostgreSQL com um arquivo e um comando.
---

# Mover o repositório para o seu PostgreSQL

O Datafor guarda o repositório (relatórios, modelos, usuários, permissões, agendamentos e dados do Agente de IA) no PostgreSQL integrado, na porta `25432`. Este guia transfere o repositório para um servidor PostgreSQL administrado por você. Você escreve as novas conexões em um arquivo e executa um comando, que cria os bancos, copia os dados e conecta o Datafor ao novo servidor.

> O arquivo `repository.conf` e o comando `move-repository` existem nas versões posteriores à 11.00. Na 11.00 e nas anteriores, atualize primeiro ou siga a [seção 7](#_7-11-00-and-earlier-move-by-hand).

## 1. O que é transferido

| Banco de dados | O que guarda | Conta na instalação integrada |
| --- | --- | --- |
| `hibernate` | Configurações dos usuários na plataforma | `hibuser` |
| `quartz` | Agendamentos | `pentaho_user` |
| `jackrabbit` | Relatórios, modelos, conexões com fontes de dados e pastas, com as respectivas permissões | `jcr_user` |
| `datafor` | Usuários, funções, permissões de dados e dados do Agente de IA | `postgres` |
| `upload` | Dados enviados pelos usuários | `upload` |

Os cinco são transferidos juntos. O banco de exemplo `foodmart` contém dados de negócio e continua onde está.

**Mantenha os dados de negócio em outro servidor.** Desde a versão 10.00, autores que não são administradores recebem `SQL_FRAGMENT_FORBIDDEN` ou `SQL_EXECUTE_FORBIDDEN` ao escrever views SQL, condições ou expressões em uma conexão cuja conta de banco alcança os bancos do repositório. Coloque os dados de negócio em outra instância do PostgreSQL ou conecte-se a eles com uma conta de relatórios que não tenha direitos sobre os bancos do repositório.

## 2. Antes de começar

- Um servidor PostgreSQL que o servidor do Datafor consiga acessar, de preferência por uma rede privada. A versão principal não pode ser mais antiga que a do integrado; o comando verifica isso. O PostgreSQL 15 e o 17 foram testados.
- Uma conta de administrador nesse servidor que possa criar contas e bancos de dados. Ela não precisa ser superusuário; a conta de administrador de um banco em nuvem serve. Se você não conseguir uma, peça ao administrador do banco de dados que crie as cinco contas e os cinco bancos, com codificação `UTF8` e cada conta como proprietária do seu banco.
- Um horário em que ninguém esteja usando o Datafor. Ele fica parado enquanto os dados são copiados: reserve alguns minutos, ou mais se houver muitos dados enviados.
- Um backup ([Backup e restauração](/documentation/System/backup/)).

## 3. Mover o repositório

**1. Escreva as novas conexões.** Na pasta `bi-server`, copie `repository.conf` para `repository-new.conf` e altere as cinco conexões. Por exemplo:

```ini
jackrabbit.url=jdbc:postgresql://db.example.com:5432/jackrabbit
jackrabbit.username=jcr_user
jackrabbit.password=your-own-password
```

- Escolha senhas fortes. As contas e os bancos ainda não precisam existir.
- Para o `datafor`, use uma conta própria, como `datafor_owner`, em vez de `postgres`.
- Os valores são lidos exatamente como estão escritos. Não use aspas nem caracteres de escape.
- Para uma conexão criptografada, acrescente `?sslmode=require` no fim de cada `url`.

**2. Execute o comando** com o Datafor em funcionamento e com a conta do sistema operacional que o inicia. No Linux:

```bash
cd /opt/bi-server
sh move-repository.sh
```

No Windows, no Prompt de Comando, na pasta `bi-server`:

```bat
move-repository.bat
```

Se alguma conta ou algum banco ainda não existir, o comando pede a conta de administrador, cria o que falta e não guarda a senha. Ele nunca altera uma conta ou um banco que já existe.

Em seguida, o comando verifica o novo servidor. Se houver algum problema, ele informa qual é, e o Datafor continua funcionando. Se estiver tudo pronto, ele para o Datafor, copia os cinco bancos, compara o número de linhas de cada tabela, grava as novas conexões no `repository.conf` e inicia o Datafor de novo.

**Se a cópia falhar**, o comando esvazia os novos bancos e inicia o Datafor com o banco integrado, como antes. Corrija a causa e execute-o de novo.

O log fica em `bi-server/backup/move-repository-<time stamp>.log`.

## 4. Conferir o resultado

1. Entre como administrador. Abra relatórios e modelos da pasta **Público** e confira se eles mostram dados.
2. Verifique o Agente de IA: `curl -i http://127.0.0.1:28081/ai/health` deve responder `200`.
3. Configure o backup dos cinco bancos com as ferramentas do seu servidor de banco de dados. A partir de agora, o Datafor faz backup só dos arquivos do aplicativo e dos arquivos de dados enviados ([Backup e restauração](/documentation/System/backup/)).

**Para voltar atrás**, pare o Datafor, copie `repository.conf.bak` por cima de `repository.conf` e inicie-o. O banco integrado ainda tem tudo o que existia até a mudança; o que foi alterado depois dela fica no novo servidor.

O `start-server` continua iniciando o banco integrado, mas ele não é mais usado.

## 5. Mudar um endereço ou uma senha depois

Edite o `repository.conf` e reinicie o Datafor. O Datafor e o Agente de IA instalado no mesmo servidor leem esse arquivo.

- Um Agente de IA instalado em outro servidor não enxerga esse arquivo. Defina `DATABASE_URL` no `ai-agent/.env` dele, por exemplo `postgresql+asyncpg://datafor_owner:<password>@db.example.com:5432/datafor`, com os caracteres especiais da senha codificados para URL (`@` como `%40`).
- Se o Datafor não iniciar depois de uma mudança, procure `repository database` em `tomcat/logs/catalina.out` (Linux) ou no console do servidor (Windows). A mensagem informa o banco, o endereço, a conta e o motivo. O Datafor nunca volta por conta própria para o banco integrado.
- O `repository.conf` contém senhas: restrinja quem pode lê-lo. Você também pode gravar uma senha na [forma ofuscada](/documentation/Setup/Command-Line-Tools/#obfuscate-a-password-with-encr).

## 6. Atualizações

Um pacote de atualização nunca substitui o `repository.conf`; por isso, o Datafor continua conectado ao repositório separado.

A primeira atualização a partir da 11.00 ou de uma versão anterior cria o arquivo com as conexões que a instalação usa naquele momento, mesmo que você tenha separado o repositório à mão (seção 7). Depois dela, se o Agente de IA estiver no mesmo servidor e o `ai-agent/.env` tiver a linha `DATABASE_URL`, exclua essa linha. Assim, as conexões ficam só no `repository.conf`.

**Se a atualização parar com a mensagem "The repository connections of this installation do not agree"**, nada foi alterado. Uma atualização anterior devolveu alguns arquivos ao banco integrado, enquanto outros ainda apontam para o seu servidor; por isso, parte do conteúdo pode estar em um banco e parte no outro. A mensagem lista cada arquivo e o endereço que ele usa.

1. Descubra em quais bancos estão os seus dados atuais: veja os relatórios, os usuários e as conversas com o Agente de IA mais recentes. Se os dois servidores tiverem conteúdo de que você precisa, fale com o suporte do Datafor antes de continuar.
2. Escreva o `repository.conf` na pasta `bi-server` com as conexões que devem ser usadas, cinco, como na seção 3.
3. O script de início renomeia o pacote depois de cada tentativa. Por isso, coloque-o de novo em `bi-server/update` e inicie o Datafor.

## 7. 11.00 e versões anteriores: mover à mão

Essas versões não têm o `repository.conf`: as conexões ficam em vários arquivos. Em uma instalação nova, inicie antes o Datafor uma vez com o banco integrado, para que ele inicialize os bancos de dados. Faça um backup, guarde uma cópia de cada arquivo que você editar e pare o Datafor e o Agente de IA. As etapas exigem uma conta de superusuário no novo servidor.

### 7.1 Exportar os bancos integrados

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

### 7.2 Criar as contas e os bancos no seu servidor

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

### 7.3 Restaurar as cópias

Os arquivos exportados estão na pasta `bi-server`. Nessa pasta, restaure cada um no banco correspondente, tendo como proprietária a conta criada em 7.2:

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

### 7.4 Apontar o Datafor e o Agente de IA para o novo servidor

Em cada arquivo da tabela, troque `localhost:25432` ou `127.0.0.1:25432` por `<database_host>:<port>` e informe a conta e a senha criadas em 7.2. Todos os caminhos são relativos a `bi-server`.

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

> **Importante**: Uma atualização para a 11.00 ou uma versão anterior substitui o `tomcat/conf/server.xml`, o `pentaho-solutions/system/jackrabbit/repository.xml` e os outros arquivos da tabela. Com isso, o Datafor volta a se conectar ao banco integrado, em parte ou por completo. O `repository.xml` é substituído sem deixar cópia na pasta de backup: guarde a sua. Depois de uma atualização dessas, pare o Datafor antes que alguém entre, coloque as suas configurações de volta nos arquivos novos e inicie-o de novo.

### 7.5 Limpar os caches e iniciar

Na pasta `bi-server`:

- **Windows:** clique duas vezes em `clear.bat`. Ele também exclui `pentaho-solutions\system\jackrabbit\repository`; com isso, os arquivos de workspace são criados de novo a partir do `repository.xml`, e a primeira inicialização demora mais, porque o índice de busca é refeito.
- **Linux:**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

Inicie o Datafor e confira o resultado como na seção 4.

## Apêndice: Parâmetros do PostgreSQL

| Parâmetro | Valor recomendado | Observação |
| --- | --- | --- |
| `max_connections` | 200 ou mais | O Datafor abre 10 conexões com cada um dos cinco bancos ao iniciar e pode chegar a 200 com cada um; o Agente de IA e outros aplicativos também precisam de conexões. |
| `shared_buffers` | 25% da RAM do servidor | Cache do banco de dados. |
| `work_mem` | 4MB–64MB | Memória por operação de ordenação ou de hash. |
| `wal_level` | `replica` | Necessário para replicação e para recuperação em um ponto no tempo (PITR). |
