---
source: 09e20783fa
title: Configurar uma fonte de dados MySQL
description: Crie, teste e salve uma conexão MySQL, entenda por que um teste falhou, ajuste opções JDBC, TLS, fuso horário e pool de conexões e altere uma conexão que já tem modelos.
---

# Configurar uma fonte de dados MySQL

Uma conexão MySQL guarda o endereço, a conta e as configurações JDBC com que o Datafor lê tabelas e views que já existem no MySQL. Os modelos de análise são criados depois, sobre a conexão; salvá-la não cria nem o banco no MySQL nem um modelo. O passo a passo é o mesmo para os outros tipos de banco, exceto pelas opções JDBC em [Configurações avançadas](#advanced-settings).

## Antes de conectar

- **Uma conta no banco de dados** com `SELECT` nas tabelas e views de que você precisa e autorizada a se conectar a partir do servidor do Datafor. Use uma conta exclusiva para relatórios, não a `root`. Ela não tem relação com o seu login no Datafor.
- **O endereço visto pelo servidor do Datafor.** Quem se conecta ao banco é o servidor, não o seu navegador. Por isso, uma ferramenta de banco que funciona no seu notebook não prova nada. `localhost` e `127.0.0.1` são a máquina em que o Datafor roda ou, se ele roda em contêiner, o próprio contêiner. O campo **Host** aceita só o nome do host ou o IP: nada de `http://` nem de URL JDBC.
- **Um driver JDBC** do MySQL instalado no servidor. Se não houver, o formulário avisa assim que se abre; um administrador adiciona o driver em [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/).

## Criar a conexão

1. Abra **Fontes de dados** no menu lateral. Em **Fontes de banco de dados**, clique em **Nova conexão**.
2. Em **Escolha um tipo de banco de dados**, clique em **MySQL**. Para reduzir a lista de blocos, digite parte do nome em **Pesquisar tipo de banco de dados**.

   ![Escolha um tipo de banco de dados: um bloco por banco, com um campo de busca acima](./images/datasource-type-picker.png)

3. Preencha o formulário. Os valores do exemplo são fictícios; `mysql.example.com` não é um servidor de verdade.

   ![Formulário de nova conexão MySQL com o nome Sales MySQL, host mysql.example.com, porta 3306, banco de dados sales, usuário datafor_reader, senha vazia e a seção Avançado recolhida](./images/mysql-connection-basic-en.png)

   | Campo | O que informar |
   | --- | --- |
   | **Conexão** | O nome da conexão, que aparece nos modelos e para os usuários, por exemplo `Sales MySQL`. Precisa ser único. Depois que algum modelo usa a conexão, o nome não pode mais ser alterado. |
   | **Host** | O nome do host ou o IP do servidor MySQL, acessível a partir do servidor do Datafor. Para TLS com verificação do nome do host, use o nome que consta no certificado do servidor. |
   | **Número da porta** | Já vem com `3306`. |
   | **Banco de dados** | Um banco (esquema) que já existe no MySQL. Não é o nome de uma tabela. |
   | **Usuário** / **Senha** | A conta no MySQL. |

4. Clique em **Testar**. O teste usa os valores que estão no formulário; não é preciso salvar antes.
5. Clique em **Salvar**. A conexão é testada de novo, automaticamente (veja [Quando o teste falha](#when-the-test-fails)).

Depois de salvar com sucesso, a página continua na nova conexão e mostra *Salva e conectada*, com **Novo modelo** para começar um modelo sobre ela.

## Resultados do teste

Um teste bem-sucedido mostra **Conectado**, a versão do servidor e o tempo que a conexão levou, por exemplo *Conectado · PostgreSQL 15.2 · 98 ms*.

Quando o teste falha, a página diz o que está errado, marca em vermelho o campo a conferir e mostra a mensagem do próprio banco depois de *O banco retornou:*.

![Falha no teste de uma conexão PostgreSQL: não foi possível acessar 127.0.0.1:25999, com a orientação de verificar a porta e o firewall, a mensagem do banco abaixo e o campo Número da porta contornado em vermelho](./images/datasource-test-failed.png)

| Mensagem | O que verificar |
| --- | --- |
| *Host mysql.example.com não encontrado. Verifique o nome do host.* | O servidor do Datafor não consegue resolver esse nome. Confira a grafia, o DNS e o que `localhost` significa dentro de um contêiner. |
| *Não foi possível acessar mysql.example.com:3306. Verifique a porta e o firewall.* | Nada responde nessa porta, ou um firewall a bloqueia. Confira a porta, se o MySQL aceita conexões pela rede e o firewall entre o servidor do Datafor e o banco. |
| *Usuário ou senha incorretos* | Aparece também quando o MySQL não aceita a conta a partir do endereço do servidor do Datafor. Confira com o seu DBA a conta e a parte do host na permissão do MySQL. |
| *Banco de dados não encontrado. Verifique o nome.* | O que está em **Banco de dados** não existe nesse servidor, ou a conta não tem permissão para vê-lo. |
| *O servidor não tem driver para MySQL* | Não há driver JDBC utilizável para esse tipo de banco. Um administrador adiciona um em [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/). |
| *Sem conexão em 10 segundos* | O servidor não respondeu a tempo: em geral, um firewall que descarta os pacotes em vez de recusá-los ou um endereço errado que não leva a lugar nenhum. |
| *Falha na conexão* | Outro erro. Em *O banco retornou:* está a mensagem do banco, por exemplo um erro de TLS ou do plugin de autenticação. |

Há conexões que só administradores podem criar: as que apontam para o próprio servidor do Datafor, para um mecanismo que roda dentro do Datafor ou para JNDI. Para os demais usuários elas não são testadas; em vez do resultado aparece *Só um administrador pode criar esta conexão…*, e não é possível salvá-las. Veja [Quem pode criar uma conexão](/documentation/Datasource/Supported-Databases/#who-can-create-a-connection).

## Quando o teste falha

Se o teste automático ao **Salvar** falhar, nada é salvo ainda. Uma caixa de diálogo mostra o motivo e pergunta o que fazer:

![Caixa de diálogo Não foi possível conectar a este banco, com o motivo, a mensagem do banco, o aviso de que os modelos e relatórios que usam a conexão falharão até ela conectar e os botões Salvar mesmo assim e Voltar e corrigir](./images/datasource-save-failed-dialog.png)

- **Voltar e corrigir** retorna ao formulário com tudo o que você preencheu.
- **Salvar mesmo assim** salva a conexão sem que ela funcione, por exemplo quando o banco ainda não está acessível. Modelos e relatórios que a usam falham até que ela conecte. A página passa a mostrar *Salva, mas ainda não conecta*, com o motivo.

Se o servidor se recusar a salvar a conexão, a página mostra *Não salva* com o motivo, e o formulário mantém o que você digitou.

## Configurações avançadas

Clique em **Avançado**, abaixo do formulário. Ali ficam o **Driver**, as linhas de **Opção** do JDBC, o **Pool de conexões** e o **Comando SQL**. Na maioria das conexões não é preciso mudar nada.

### Driver

É o driver JDBC desta conexão. Uma conexão MySQL nova vem com `mysql8`. Escolha outro se o servidor exigir, por exemplo um driver mais antigo para o MySQL 5.5. Para administradores, **Gerenciar drivers** abre [Drivers de banco de dados](/documentation/Datasource/JDBC-Driver-Management/).

### Opções JDBC

![Seção Avançado de uma conexão MySQL nova: driver mysql8 com o link Gerenciar drivers e as linhas de opção databaseTerm schema, useSSL false, useUnicode true e characterEncoding utf8](./images/mysql-connection-options-en.png)

Cada linha de **Opção** é uma propriedade JDBC com o seu valor. **+ Novo** acrescenta uma linha; o ícone de menos a remove. Informe uma propriedade por linha, sem `?` nem `&`. Uma conexão MySQL nova vem com:

| Propriedade | Valor inicial | Observações |
| --- | --- | --- |
| `databaseTerm` | `schema` | Como o Connector/J apresenta os bancos do MySQL. Não mude: o Datafor lista as tabelas por esquema, e outros valores podem escondê-las. |
| `useSSL` | `false` | Sem TLS. Mude em produção; veja abaixo. |
| `useUnicode`, `characterEncoding` | `true`, `utf8` | A codificação da conexão, não a dos dados armazenados. |
| `serverTimezone` | O fuso horário do seu navegador | O fuso que o driver supõe para as datas e horas do servidor. Informe o que o banco realmente usa. |

**TLS.** Com o Connector/J 8.0.13 ou posterior, troque a linha `useSSL` por `sslMode` com o valor `VERIFY_IDENTITY`, que criptografa a conexão e verifica tanto a cadeia de certificados quanto o nome do host. `REQUIRED` criptografa, mas não verifica quem é o servidor. O valor de **Host** precisa ser igual ao do certificado, e o Java do servidor do Datafor precisa confiar na autoridade certificadora que o emitiu; os arquivos de certificado ficam no servidor do Datafor, não no seu computador. Veja [Configurações de TLS do Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-using-ssl.html).

**Fuso horário e texto.** Um teste bem-sucedido não garante que datas e textos cheguem corretos. Na prévia dos dados de um modelo, compare uma data e hora conhecida e um texto com acentos ou caracteres chineses com a mesma linha no MySQL. Não coloque `SET NAMES` em **Comando SQL**: o Connector/J não percebe que o conjunto de caracteres mudou por esse caminho. Veja [propriedades de data e hora](https://dev.mysql.com/doc/connector-j/en/connector-j-connp-props-datetime-types-processing.html) e [conjuntos de caracteres](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-charsets.html) do Connector/J.

### Pool de conexões

**Ativar pool de conexões** faz o Datafor reaproveitar as conexões com o banco; em conexões novas, já vem ligado. Cada linha da tabela tem a sua própria chave **Ativar**, e só as linhas ligadas são salvas com a conexão. Uma linha desligada mostra em cinza o valor padrão do servidor, que é o que a conexão usa.

![Pool de conexões com a opção Ativar pool de conexões ligada e oito parâmetros, todos desligados; os valores em cinza são os padrões do servidor, como maxActive 20, maxIdle 2, minIdle 1 e maxWait 100. Mostrar todos os parâmetros fica abaixo da tabela](./images/mysql-connection-pooling-en.png)

A tabela traz os parâmetros alterados com mais frequência, cada um com um **?** que o explica; **Mostrar todos os parâmetros** lista os demais. Os valores padrão vêm de `dbcp-defaults`, em `pentaho-solutions/system/pentaho.xml`. Em uma instalação comum:

| Parâmetro | Padrão | Significado |
| --- | --- | --- |
| `maxActive` | `20` | Máximo de conexões em uso ao mesmo tempo. |
| `maxIdle` / `minIdle` | `2` / `1` | Máximo e mínimo de conexões ociosas mantidas abertas. |
| `maxWait` | `100` | Quantos milissegundos esperar por uma conexão livre do pool. Não é o tempo limite da consulta. |
| `validationQuery` | nenhum | Uma consulta leve, como `select 1`, para verificar se a conexão funciona. |
| `testOnBorrow` | `true` | Verificar a conexão antes de usá-la. |
| `testWhileIdle` | `true` | Verificar em segundo plano as conexões ociosas e descartar as que caíram. |
| `timeBetweenEvictionRunsMillis` | `30000` | Intervalo, em milissegundos, entre duas dessas verificações em segundo plano. |

Uma conexão usada por muita gente ao mesmo tempo, como a de um banco de relatórios em produção, costuma precisar de `maxActive` acima de 20. Combine o número com o seu DBA: várias conexões, servidores do Datafor e outras aplicações dividem o limite de conexões do banco. Um pool maior não acelera consultas lentas. Para mudar o padrão de todas as conexões que não definem os próprios valores, edite `dbcp-defaults` e reinicie o Datafor.

### Comando SQL

O conteúdo de **Comando SQL** é executado logo depois que cada conexão se abre; separe vários comandos com ponto e vírgula. Deixe vazio, a menos que o seu DBA exija alguma configuração de sessão. Esse campo não é lugar para consultas de relatório: para uma consulta reutilizável sobre as tabelas de origem, use o [editor de consultas](/documentation/Model/Query-Editor/) do modelador. Um comando inválido ou um privilégio que falta faz todas as consultas da conexão falharem.

## Alterar uma conexão

Clique no nome da conexão na lista. A página mostra o formulário, o tipo da conexão e quantos modelos a usam (**Usada por**). À direita, **Modelos que a usam** lista os modelos criados sobre ela: mudar o host ou a conta afeta todos.

![Página da conexão foodmart-pg-tab-20260703-01 depois de um teste: conectada, PostgreSQL 15.2, 98 ms; nome bloqueado porque 4 modelos o usam; na senha, a indicação de deixar em branco para manter; a lista dos quatro modelos que usam a conexão](./images/datasource-connection-detail.png)

- O nome, no campo **Conexão**, fica bloqueado enquanto houver modelos usando a conexão: *4 modelos usam este nome. Renomear os desconectaria, então não é possível.* É pelo nome que os modelos encontram a conexão.
- **Senha** aparece vazia, com *Deixe em branco para manter*; só digite uma senha se for trocá-la.
- **Salvar** fica disponível depois da primeira alteração, e *Alterações não salvas* aparece ao lado dos botões. Como em uma conexão nova, a conexão é testada antes de ser salva.

Salvar uma alteração ou excluir a conexão também encerra as conexões com o banco abertas com as configurações antigas. Assim, a nova conta ou o novo endereço vale na hora.

Depois de trocar a senha, o host, o banco de dados, o driver, o TLS ou o fuso horário, abra também um modelo e um relatório que usem a conexão.

O menu **⋮**, no canto superior direito e também na lista de conexões, tem **Permissões**, [**Segurança de dados**](/documentation/Datasource/Data-Security/), **Ver linhagem do item**, **Ver atividade** e **Excluir**. Antes de você confirmar a exclusão, aparece a lista de modelos, relatórios e métricas que deixariam de funcionar.

## Conferir os dados

Um teste bem-sucedido prova que o Datafor consegue entrar no banco. Antes de liberar a conexão para outras pessoas:

1. Clique em **Novo modelo** na página da conexão e confira se as tabelas e views esperadas aparecem. Se faltar alguma, verifique os privilégios da conta no MySQL, `databaseTerm` e as políticas de [Segurança de dados](/documentation/Datasource/Data-Security/) que existirem.
2. Adicione uma tabela e abra a prévia dos dados. Compare com o MySQL uma data e hora, um texto com caracteres especiais e um número.
3. Entre com um usuário que não seja administrador e abra um modelo dessa conexão. As permissões do Datafor não dão privilégios dentro do MySQL, e os privilégios do MySQL não dão acesso no Datafor.

Ao pedir suporte, informe o nome da conexão, a hora do teste, a mensagem e o texto que vem depois de *O banco retornou:*, a versão do MySQL e o driver.

Continue em [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/).
