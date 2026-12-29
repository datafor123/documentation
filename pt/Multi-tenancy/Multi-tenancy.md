---
source: 0123d6afb6
title: Multilocação
description: Para o administrador da plataforma. Crie locatários com a senha do administrador, os limites de licenças e de usuários de IA e a data de término, permita que um locatário guarde os dados de arquivos no próprio PostgreSQL, redefina a senha do administrador de um locatário, repare permissões, desative e exclua locatários e saiba o que o administrador de um locatário pode ou não mudar.
---

# Multilocação

Um servidor do Datafor pode hospedar vários locatários. Cada um tem os próprios usuários, funções, conteúdo, modelos, fontes de dados e configurações, e um endereço de login próprio, `…/datafor/t/<tenant-id>`. O **locatário padrão** é a própria plataforma; os outros são criados a partir de um locatário-modelo, o **template0**.

Esta página é para o **administrador da plataforma**: a conta `superadmin`, a única que vê **Configurações › Operações › Multilocação**. Os pacotes de atualização não criam a conta `superadmin`; crie-a manualmente depois de atualizar.

## Quem controla o quê

| Configuração | Administrador da plataforma | Administrador do locatário |
| --- | --- | --- |
| Locatários, com plano, limites de licenças e de usuários de IA e data de término | **Multilocação** | — |
| Senha do administrador de um locatário | **Redefinir senha do admin** | Muda a senha em **Minha conta** |
| [Endereço do site](/documentation/System/Site-Address/) | Um valor para o servidor inteiro | Não aparece; vale o do servidor |
| [Fuso horário](/documentation/System/System-Configuration/#time-zone) | **Fuso horário da plataforma**, o padrão de todos os locatários | O próprio **Fuso horário do sistema** ou **Igual à plataforma** |
| Mecanismo de consulta, licença, backup, drivers JDBC | Sim | Não aparecem |
| Onde ficam os conjuntos de dados de arquivo do locatário | Permite ou proíbe o PostgreSQL próprio do locatário | Se permitido, escolhe em **Configuração do sistema › Dados de arquivos** |
| [Integração com Git](/documentation/Git-Integration/Connecting-to-a-Git-Repository/#tenants) | Permite os servidores Git aos quais um locatário pode se conectar; conecta o locatário padrão | Conecta o próprio repositório |
| Usuários, funções, conteúdo, fontes de dados, tokens de incorporação, CORS e domínios confiáveis, serviços de IA, configurações de assinaturas e alertas | Do locatário padrão | Do próprio locatário |

As configurações próprias de um locatário não são compartilhadas: ele precisa do próprio [serviço de IA](/documentation/AI-Agent/LLM-Configuration/) e das próprias configurações de token de incorporação. Uma configuração de token criada no locatário padrão só dá acesso ao locatário padrão.

## A lista de locatários

![Lista de locatários em Multilocação: Novo locatário, Pesquisar, Todos os status e Todos os planos; colunas ID do locatário, com o nome dele abaixo, Status, Plano, Assentos, E-mail do administrador e Data de término do teste](./images/multi-tenancy-tenant-list.png)

| Coluna | O que mostra |
| --- | --- |
| **ID do locatário** | O ID, com o nome do locatário abaixo. O ícone de copiar copia o endereço de login do locatário. Clique no ID para abrir os detalhes. |
| **Status** | **Habilitado** ou **Desabilitado** |
| **Plano** | O plano |
| **Assentos** | *Criadores 5 · Leitores 20 · IA 2*; *Ilimitado* quando não há limite |
| **E-mail do administrador** | E-mail da conta `admin` do locatário |
| **Data de término do teste** | A data de término, ou **Segue a licença**, quando o locatário não tem uma |

**Pesquisar** encontra um locatário pelo ID, pelo nome ou pelo e-mail do administrador; **Todos os status** e **Todos os planos** filtram a lista. O menu **⋮** de cada linha tem **Detalhes**, **Habilitar** ou **Desabilitar**, **Redefinir senha do admin**, **Reparar permissões** e **Excluir** (este, não para o template0).

## template0

Todo locatário novo é uma cópia do **template0**: identidade visual, fontes de dados, modelos, relatórios de exemplo e pastas. As mudanças no template0 valem para os locatários criados depois delas, não para os que já existem. O template0 não pode ser excluído; mantenha-o como modelo e não o entregue a um cliente.

O que um locatário novo recebe do template0, a partir da versão 10.03:

- **As pastas pessoais em `/home` não são copiadas.** Só o conteúdo compartilhado é. Ponha em uma pasta compartilhada do template0, não na pasta pessoal de um administrador, os relatórios de exemplo que o locatário deve ter.
- **Os conjuntos de dados de arquivo** do template0 aparecem na lista de conjuntos do locatário marcados como **Conjunto de dados integrado**. Modelos e relatórios podem usá-los, mas ninguém no locatário pode enviar arquivos para eles nem substituí-los; para usar dados próprios, o locatário cria um novo conjunto de dados de arquivo.
- Os Leitores e Criadores do locatário podem abrir os **relatórios paginados** feitos sobre os modelos do template0, com as permissões que têm nesses modelos.

Um pacote de atualização não cria o template0. Enquanto ele não existe, a criação de um locatário falha com *Tenant template0 does not exist,create it first*. Crie-o com **Novo locatário** e o ID do locatário `template0`; é o único locatário que pode ser criado sem um modelo.

## Criar um locatário

1. Clique em **Novo locatário**.
2. Preencha os campos abaixo e clique em **Criar**.
3. A janela **Locatário criado** mostra a **URL de acesso**, a **Conta** (`admin`) e a **Senha**. Clique no ícone de copiar (**Copiar tudo**) e passe os dados ao administrador do locatário. *A senha é exibida apenas uma vez.*

![Janela Novo locatário: ID do locatário, Nome do locatário, Plano, E-mail do administrador, Senha do administrador com Gerar, Limite de assentos de criadores, Limite de assentos de leitores, Limite de usuários de IA com os usuários de IA que ainda restam na licença, Habilitar teste e Data de término do teste](./images/multi-tenancy-create-tenant-dialog.png)

| Campo | O que informar |
| --- | --- |
| **ID do locatário** | Letras, dígitos e sublinhados, começando com uma letra ou um sublinhado, por exemplo `acme` ou `t_acme`. Faz parte do endereço de login e não pode ser mudado. |
| **Nome do locatário** | O nome exibido |
| **Plano** | O plano; pode ser mudado depois |
| **E-mail do administrador** | E-mail da conta `admin` do locatário. É para lá que vão as redefinições de senha por e-mail. |
| **Senha do administrador** | Já vem preenchida com uma senha gerada, de 16 caracteres; **Gerar** cria outra, ou digite a sua. Não existe uma senha padrão. |
| **Limite de assentos de criadores**, **Limite de assentos de leitores** | Números inteiros, no mínimo 1 |
| **Limite de usuários de IA** | Quantos usuários do locatário podem usar o Agente de IA. **0** (o padrão) quer dizer nenhum. Quando a licença limita os usuários de IA, o campo é obrigatório, e o texto de ajuda diz quantos a licença ainda pode atribuir; do contrário, deixe-o vazio para não ter limite. Não aparece quando a licença não inclui IA. |
| **Habilitar teste**, **Data de término do teste** | Ativado por padrão, com término um mês depois da data de hoje. Desative **Habilitar teste** para um locatário que deve funcionar enquanto durar a licença da plataforma. |

O Datafor recusa limites que a licença não cobre e diz o motivo:

- *Sum of tenant seat quotas exceeds the license seats.* A soma dos limites de Criador e de Leitor de todos os locatários não pode passar da licença.
- *Sum of tenant AI user limits exceeds the AI users in the license.*
- *Maximum number of tenants in the license exceeded.* O locatário padrão e o template0 não contam.

## Detalhes do locatário

Clique no ID de um locatário ou em **Detalhes** no menu da linha. A página tem as abas **Detalhes**, **Administrador** e **Registros de atividade** e, no alto, **Voltar à lista**, **Desabilitar** ou **Habilitar** e **Excluir**.

![Detalhes do locatário, aba Detalhes: Plano atual, com Alterar plano; Assentos, com Criadores, Leitores e Usuários de IA na forma usados/limite e Alterar cotas; e a data de expiração, com Alterar data de expiração](./images/multi-tenancy-tenant-details.png)

### Plano, licenças e usuários de IA

**Assentos** mostra **Criadores**, **Leitores** e **Usuários de IA** na forma usados/limite; um número acima do limite fica em vermelho. **Alterar cotas** muda os três limites. Além de respeitar os totais da licença, já citados, um limite não pode ficar abaixo do que o locatário já usa, por exemplo *AI user limit cannot be lower than the 3 AI users this tenant already has*.

Dentro do locatário, o limite de usuários de IA é verificado sempre que um administrador liga **Ativar AI Agent** para um usuário ou ativa um usuário desativado que já tinha essa opção ligada. Quando o limite é atingido, o administrador do locatário vê *Este locatário atingiu o limite de usuários de IA. Peça ao administrador da plataforma para aumentá-lo.* Baixar um limite nunca tira a IA de ninguém; só impede novas concessões.

### Data de término

**Alterar data de expiração** oferece **Definir data de término** ou **Sem data própria (segue a licença da plataforma)**; remover uma data pede confirmação antes. O locatário pode ser usado até a data de término, inclusive. A partir do dia seguinte, seus usuários não podem mais ver nem analisar dados: a verificação de licença do locatário falha com *A licença expirou*. Para restabelecer o acesso, defina uma data posterior.

### Senha do administrador

A aba **Administrador** mostra o e-mail do administrador (**Alterar administrador** o muda) e **Redefinir senha do admin**, que também está no menu da linha. Use essa opção quando o administrador de um locatário não consegue mais entrar:

1. Clique em **Redefinir senha do admin** e confirme com **Redefinir**. A senha atual deixa de funcionar na hora.
2. A janela **Senha redefinida** mostra, uma única vez, o endereço de login, a conta e uma nova senha gerada. Copie a senha e entregue-a; ela não é enviada por e-mail.

Só a conta `admin` do locatário tem a senha redefinida; as funções, o e-mail e as sessões abertas dela não mudam. Quem cuida dos outros usuários de um locatário é o administrador dele, na página **Usuários**.

### Registros de atividade

O histórico de mudanças do locatário: `add` (criado), `enabled` e `disabled`, `plan`, `quota`, `expireDay`, `title`, `email`, `password` (redefinição da senha do administrador; a senha em si não é registrada) e `repairAcl`. **Pesquisar** filtra a lista.

### Armazenamento dos dados de arquivos

As linhas dos [conjuntos de dados de arquivo](/documentation/Datasource/File-Dataset/) de um locatário ficam no banco de dados integrado do Datafor, junto com as de todos os outros locatários, e entram nos backups do Datafor. Um locatário que queira os dados enviados em um banco só dele pode guardá-los no próprio PostgreSQL. O administrador da plataforma permite isso para cada locatário; depois, o administrador do locatário faz a configuração.

**Na página de detalhes do locatário.** O cartão **Armazenamento dos dados de arquivos** tem a chave **Permitir que este locatário guarde os dados de arquivos no próprio PostgreSQL**, desativada nos locatários novos. Ela não é oferecida para o locatário padrão. Depois que o locatário configura o banco dele, o cartão mostra onde estão os dados: *Atualmente em db.acme.example:5432 / acme_files, fora dos backups do Datafor.*

Desativar a chave de um locatário que usa o próprio banco abre a pergunta *Deixar de permitir que este locatário use o próprio banco de dados?*. Depois de **Desativar**, os novos conjuntos de dados de arquivo do locatário voltam a ser guardados no banco de dados integrado. Os que já estão no banco do locatário continuam lá e funcionando, e o administrador do locatário ainda pode mudar a conta e a senha desse banco.

**No locatário.** O administrador do locatário abre **Configurações › Geral › Configuração do sistema**. A seção **Dados de arquivos** tem a linha **Armazenamento dos dados de arquivos** (*Os novos conjuntos de dados de arquivos são guardados aqui.*), com o local atual, que é **Banco de dados integrado do Datafor** ou o banco e a conta do locatário, e **Alterar**.

1. Clique em **Alterar**, escolha **Nosso próprio PostgreSQL** e informe **Host**, **Porta** (5432 por padrão), **Banco de dados**, **Usuário** e **Senha**. Acrescente **Parâmetros de conexão** JDBC, como `sslmode`, com **Adicionar parâmetro**.
2. Clique em **Salvar**. O Datafor testa antes o banco: cria um esquema temporário, cria nele uma tabela, grava, lê, adiciona uma coluna e, no fim, apaga tudo o que criou. Por isso, a conta precisa ter o direito de criar esquemas nesse banco. Se uma etapa falha, nada é salvo, e a janela diz qual foi, por exemplo *Não salvo: a etapa “Criar esquema” falhou*, com a mensagem do banco abaixo. As etapas são **Conectar ao banco de dados**, **Identificar o banco de dados (somente PostgreSQL)**, **Criar esquema**, **Criar tabela**, **Gravar**, **Ler**, **Adicionar coluna** e **Remover o esquema temporário**. O banco em que está o repositório do Datafor é recusado: *O repositório do Datafor não pode ser usado. Use um banco e uma conta próprios.*
3. Se o locatário já tem conjuntos de dados de arquivo, o Datafor pergunta *Alterar armazenamento?*: os existentes ficam onde estão, e as atualizações e os arquivos anexados deles continuam sendo gravados lá. Só os conjuntos novos vão para o novo local.

No banco do locatário, cada conjunto de dados é um esquema com o nome do conjunto. Abaixo do local atual aparece cada um dos outros locais que ainda têm conjuntos de dados, com a quantidade, como *db.acme.example:5432 / acme_files: ainda há 4 conjuntos de dados*, e **Alterar conta e senha**. Uma nova conta ou senha vale para todos os conjuntos guardados ali e passa pelo mesmo teste antes de ser salva. O caminho de volta ao banco integrado é o mesmo: **Alterar** › **Banco de dados integrado do Datafor**.

O que passa a ser responsabilidade do locatário com um banco próprio:

- *Estes dados não estão nos backups do Datafor. Façam o backup vocês mesmos.* Restaurar um backup do Datafor não traz esses dados de volta.
- Excluir o locatário não exclui os dados do banco dele; a janela de exclusão avisa.
- Excluir um conjunto de dados apaga o esquema dele nesse banco. Se o esquema não puder ser apagado, por exemplo porque outros objetos do banco dependem dele, ele permanece, e um aviso diz qual é.

## Reparar permissões

Nos locatários criados por versões do Datafor anteriores à 10.02, as permissões dos arquivos do template0 foram copiadas apontando para as funções do locatário padrão. Os Leitores e Criadores desses locatários não veem os modelos e as conexões que vieram do template0: as listas de modelos ficam vazias, os relatórios paginados sobre a conexão de exemplo são recusados, e a linhagem não mostra nenhum modelo.

Execute **Reparar permissões**, no menu da linha, em cada locatário criado antes da atualização e no template0:

1. O Datafor verifica antes o locatário. *Nada para reparar.* quer dizer que está tudo certo.
2. Do contrário, ele pergunta *Reparar as permissões deste inquilino?* e diz quantos arquivos são afetados. Clique em **Reparar**.
3. As funções de outro locatário são trocadas pelas de mesmo nome neste, os usuários de outros locatários são retirados das permissões, e os administradores mantêm o controle total. O resultado diz quantos arquivos foram reparados.

A ação só mexe na pasta `/etc` do locatário (modelos, conexões, envios, arquivos de mapas), não nos relatórios nem nas pastas pessoais. As permissões anteriores são salvas em `pentaho-solutions/system/tenant-acl-backup/<tenant>-<date-time>.json`. Os locatários criados com a versão 10.02 recebem as permissões corretas e não precisam de reparo.

## Desativar ou excluir um locatário

**Desabilitar** (no alto da página de detalhes ou no menu da linha) pede confirmação: *Os usuários conectados deste locatário serão desconectados.* Eles são desconectados no próximo clique, e ninguém mais consegue entrar no locatário, nem com tokens, logon único, LDAP ou por um aplicativo de mensagens. **Habilitar** restabelece o acesso.

**Excluir** remove o locatário com os usuários e o conteúdo e não pode ser desfeito. Digite o ID do locatário para confirmar. Se há chance de precisar dele de novo, desabilite-o primeiro.

## Entrar em um locatário

- **Endereço.** `https://<site address>/datafor/t/<tenant-id>`, montado com o [endereço do site](/documentation/System/Site-Address/) do servidor. Quando a sessão de um usuário do locatário expira, o Datafor o leva de volta a esse endereço, não à página de login da plataforma.
- **Senha esquecida.** A página **Esqueci a senha** é da plataforma; por isso, um usuário de locatário precisa informar nela o **endereço de e-mail** (*Usuários de um locatário: informe seu e-mail.*). Um nome de usuário só é procurado no locatário padrão. Se o mesmo e-mail pertence a contas de vários locatários, nenhum código é enviado; nesse caso, o administrador do locatário redefine a senha da pessoa na página **Usuários**.
- **Clientes de IA.** Os usuários de um locatário podem conectar o claude.ai, o ChatGPT ou outro cliente MCP com o mesmo endereço MCP que todos usam; o Datafor os leva ao próprio locatário. Eles precisam de **Ativar AI Agent** (dentro do limite de usuários de IA do locatário), de um serviço de IA configurado no locatário e da permissão para tokens pessoais, dada pela configuração de token de incorporação do próprio locatário ou pela da plataforma com **Compartilhar com todos os locatários** marcado. Veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/).

## Atualizar os locatários para a versão 10.02

- **Os limites de usuários de IA começam em 0.** Quem já tem o Agente de IA continua com ele, mas ninguém mais pode recebê-lo, e os clientes MCP não funcionam para usuários novos, até você definir **Limite de usuários de IA** com **Alterar cotas**.
- **Execute Reparar permissões** em cada locatário existente e no template0 (veja acima).
- **Os endereços de site salvos dentro dos locatários são ignorados.** Só conta o valor do locatário padrão. Os domínios confiáveis mantêm os valores de cada locatário e agora aparecem na página [CORS](/documentation/System/CORS/).
- **A incorporação com uma configuração de token do locatário padrão e `?tenantId=` deixa de funcionar.** Crie uma configuração de token de incorporação em cada locatário que incorpora conteúdo.
- **Fusos horários.** Todo locatário segue o fuso da plataforma até que o administrador dele defina outro.
