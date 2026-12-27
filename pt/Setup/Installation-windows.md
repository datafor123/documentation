---
source: ce867c5e81
title: Guia de instalação (Windows)
description: Inicie, pare e atualize o Datafor e o Agente de IA no Windows.
---

# Guia de instalação (Windows)

Entre no Windows como **Administrador** e descompacte o pacote de instalação em uma pasta local. Os scripts citados abaixo ficam na pasta `bi-server` do pacote.

**Requisitos**

- **Memória:** o servidor do Datafor inicia com um heap Java de 2 GB, que pode crescer até 6 GB (`-Xms2048m -Xmx6144m`). O banco PostgreSQL integrado e o Agente de IA rodam ao lado dele; por isso, reserve pelo menos **8 GB de RAM**. Para mudar o heap, veja [Memória (tamanho do heap)](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** já vem em `bi-server\jre`. Não é preciso instalar.
- **Portas:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API do Agente de IA) e `38081` (servidor MCP do Agente de IA). Libere no Firewall do Windows só a `28080` ou, se o Datafor roda [atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/), só as portas do Nginx.

## Iniciar e parar

1. Para iniciar o Datafor, clique duas vezes em `start-server.bat`.

   O script inicia o banco PostgreSQL integrado, depois o Agente de IA (`ai-agent\app-console.bat start`) e, por fim, o servidor web do Datafor (Tomcat), na janela do console. Deixe essa janela aberta: se ela for fechada, o servidor web para.

2. Para parar o Datafor, clique duas vezes em `stop-server.bat`. Ele para o banco de dados, o Agente de IA e o servidor web.

Para reiniciar só o Agente de IA, use `ai-stop.bat` e `ai-start.bat`, na mesma pasta. O Datafor lê em `ai-agent\instance-secrets.env` o segredo que compartilha com o Agente de IA e não precisa ser reiniciado por causa disso (veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)).

## Verificar o Agente de IA

O Agente de IA fica em `bi-server\ai-agent`. A API dele escuta na porta 28081, e o servidor MCP, na porta 38081. No Prompt de Comando, execute:

```bat
curl -i http://127.0.0.1:28081/ai/health
```

`HTTP/1.1 200` indica que ele está pronto. `503` indica que ainda não pode funcionar; o corpo da resposta diz se a causa é o banco de dados, a migração do esquema ou as filas de processamento. Para configurar os recursos de IA, veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/).

## Entrar no Datafor

Abra `http://<server-ip>:28080/` no navegador. A instalação vem com duas contas:

- **Administrador:** `admin` / `password`
- **Usuário de demonstração:** `demo` / `demo`

Troque a senha de `admin` logo depois do primeiro login (veja [Redefinir uma senha](/documentation/System/Users/#_6-resetting-a-password)). Troque também a senha de `demo` ou exclua esse usuário, se não precisar dele.

## Atualizar o sistema

Para instalar um pacote de atualização, siga [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/).
