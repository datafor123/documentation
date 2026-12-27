---
source: 66f9d721b5
title: Guia de instalação (Linux compatível com RHEL)
description: Instale, inicie, pare e atualize o Datafor e o Agente de IA em um Linux compatível com RHEL, versão 8 ou 9.
---

# Guia de instalação (Linux compatível com RHEL)

Este guia vale para distribuições compatíveis com RHEL, versão 8 ou 9, como Rocky Linux, AlmaLinux ou Red Hat Enterprise Linux. O CentOS 7 e o CentOS 8 chegaram ao fim da vida útil. O pacote `glibc-langpack-en`, usado abaixo, existe a partir da versão 8.

**Requisitos**

- **Memória:** o servidor do Datafor inicia com um heap Java de 2 GB, que pode crescer até 6 GB (`-Xms2048m -Xmx6144m`). O banco PostgreSQL integrado e o Agente de IA rodam ao lado dele; por isso, reserve pelo menos **8 GB de RAM**. Para mudar o heap, veja [Memória (tamanho do heap)](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** já vem em `bi-server/java`. Não é preciso instalar.
- **Portas:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API do Agente de IA) e `38081` (servidor MCP do Agente de IA). Abra no firewall só a `28080` ou, se o Datafor roda [atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/), só as portas do Nginx. Mantenha `25432`, `28081` e `38081` fechadas para a rede.

## Etapa 1: Mudar para o usuário root e instalar os pacotes necessários

```bash
sudo su root
yum install unzip procps-ng glibc-langpack-en -y
```

**Exemplo de saída no terminal:**

```
[root@your-server ~]# yum install unzip procps-ng glibc-langpack-en -y
Package unzip-6.0-48.el8_10.x86_64 is already installed.
Package procps-ng-3.3.15-14.el8.x86_64 is already installed.
Package glibc-langpack-en-2.28-251.el8_10.31.x86_64 is already installed.
Dependencies resolved.
Nothing to do.
Complete!
```

Em seguida, instale as bibliotecas e as fontes de que o serviço de renderização precisa. É ele que gera as capturas de tela, os PDFs, os números e os arquivos Excel enviados pelas assinaturas, usando o Chromium que vem com a instalação; as bibliotecas de sistema do Chromium não vêm junto. Sem elas, o serviço para logo depois de iniciar, e as assinaturas são enviadas só com o link do relatório. Sem uma fonte CJK, os textos em chinês e japonês aparecem como quadradinhos.

```bash
yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

Para verificar se ele está funcionando, veja [Serviço de renderização](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#render-service).

## Etapa 2: Criar o grupo de usuários `biadmin`

```bash
groupadd biadmin
```

## Etapa 3: Criar o usuário `biadmin`

Crie um usuário chamado `biadmin`, coloque-o no grupo `biadmin` e defina a senha:

```bash
adduser biadmin -g biadmin
passwd biadmin
```

## Etapa 4: Descompactar o pacote de instalação

Vá até o diretório em que está o pacote de instalação e descompacte-o em `/opt`. Use o nome do arquivo que você recebeu, por exemplo `datafor-server-linux-<version>.zip`:

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

O pacote cria `/opt/bi-server`.

## Etapa 5: Definir as permissões do diretório

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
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

**Exemplo de saída no terminal:**

```
[biadmin@your-server bi-server]$ ./start-server.sh
DEBUG: Found JAVA at the current folder
DEBUG: _PENTAHO_JAVA_HOME=/opt/bi-server/java
DEBUG: _PENTAHO_JAVA=/opt/bi-server/java/bin/java
waiting for server to start...
LOG: listening on IPv4 address "0.0.0.0", port 25432
LOG: database system is ready to accept connections
server started
Using CATALINA_BASE: /opt/bi-server/tomcat
Using CATALINA_HOME: /opt/bi-server/tomcat
Using JRE_HOME: /opt/bi-server/java
Using CATALINA_OPTS: -Xms2048m -Xmx6144m ...
Tomcat started.
```

## Etapa 3: Parar o Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

O script para o servidor web, o Agente de IA e o banco de dados.

**Exemplo de saída no terminal:**

```
LOG: shutting down
LOG: database system is shut down
server stopped
```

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
