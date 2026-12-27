---
source: 219e98a003
title: Guia de instalação (Ubuntu)
description: Instale, inicie, pare e atualize o Datafor e o Agente de IA no Ubuntu.
---

# Guia de instalação (Ubuntu)

**Requisitos**

- **Memória:** o servidor do Datafor inicia com um heap Java de 2 GB, que pode crescer até 6 GB (`-Xms2048m -Xmx6144m`). O banco PostgreSQL integrado e o Agente de IA rodam ao lado dele; por isso, reserve pelo menos **8 GB de RAM**. Para mudar o heap, veja [Memória (tamanho do heap)](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** já vem em `bi-server/java`. Não é preciso instalar.
- **Portas:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API do Agente de IA) e `38081` (servidor MCP do Agente de IA). Abra no firewall só a `28080` ou, se o Datafor roda [atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/), só as portas do Nginx. Mantenha `25432`, `28081` e `38081` fechadas para a rede.

## Etapa 1: Mudar para o usuário root e instalar os pacotes necessários

```bash
sudo su
apt update
apt install -y unzip procps locales
```

## Etapa 2: Criar o usuário `biadmin`

```bash
adduser biadmin
```

Informe a senha e os dados do usuário conforme o comando pedir. O `adduser` também cria um grupo chamado `biadmin` e o define como grupo principal do usuário; não é preciso criar o grupo à parte.

## Etapa 3: Descompactar o pacote de instalação

Vá até o diretório em que está o pacote de instalação e descompacte-o em `/opt`. Use o nome do arquivo que você recebeu, por exemplo `datafor-server-linux-<version>.zip`:

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

O pacote cria `/opt/bi-server`.

## Etapa 4: Definir as permissões do diretório

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
ls -al bi-server
```

**A instalação está concluída.**

------

# Iniciar o Datafor

**Execute as etapas a seguir com o usuário `biadmin`.**

## Etapa 1: Mudar para o usuário `biadmin`

```bash
su - biadmin
```

## Etapa 2: Iniciar o Datafor

```bash
cd /opt/bi-server/
./start-server.sh
```

O script inicia o banco PostgreSQL integrado, o Agente de IA e o servidor web do Datafor (Tomcat).

## Etapa 3: Parar o Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

O script para o servidor web, o Agente de IA e o banco de dados.

## Etapa 4: Verificar se o Datafor está em execução

```bash
ps -ef | grep [t]omcat
```

Se o comando mostrar um processo Java com `/opt/bi-server/tomcat` nos argumentos, o Datafor está em execução. Se não mostrar nada, está parado.

------

# Entrar no Datafor

Abra `http://<server-ip>:28080/` no navegador. A instalação vem com duas contas:

- **Administrador:** `admin` / `password`
- **Usuário de demonstração:** `demo` / `demo`

Troque a senha de `admin` logo depois do primeiro login (veja [Redefinir uma senha](/documentation/System/Users/#_6-resetting-a-password)). Troque também a senha de `demo` ou exclua esse usuário, se não precisar dele.

------

# Atualizar o sistema

Para instalar um pacote de atualização, siga [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/).
