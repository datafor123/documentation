---
source: 7d99c29b46
title: Implantar o Datafor com Docker
description: Execute o Datafor a partir da imagem datafor123/datafor-ee com um volume persistente, publique só as portas necessárias e pare, atualize e faça backup do contêiner com segurança.
---

# Implantar o Datafor com Docker

A imagem `datafor123/datafor-ee` contém uma instalação completa em Linux, em `/opt/bi-server`, com o banco PostgreSQL integrado, que guarda todos os relatórios, modelos, usuários e configurações. O contêiner roda com o usuário `biadmin` e inicia o Datafor com `/opt/bi-server/start-server.sh`.

::: warning Sem um volume, remover o contêiner apaga todo o conteúdo
A imagem não declara nenhum volume. Se você iniciar o contêiner sem um, tudo o que os usuários criarem ficará dentro do próprio contêiner, e `docker rm` apagará esse conteúdo para sempre. Execute o contêiner sempre com o volume indicado abaixo e faça um backup (veja [Backup e restauração](/documentation/System/backup/)) antes de remover ou substituir um contêiner.
:::

## Requisitos

- Docker no Linux ou Docker Desktop no Windows ou no macOS.
- Pelo menos **8 GB de RAM** disponíveis para o Docker: o heap Java do servidor pode chegar a 6 GB, e o PostgreSQL roda no mesmo contêiner.

## 1. Baixar a imagem

```shell
docker pull datafor123/datafor-ee
```

O comando baixa a tag `latest`. Para fixar uma versão, use uma das tags listadas no Docker Hub, por exemplo `datafor123/datafor-ee:<tag>`, tanto neste comando quanto em `docker run`.

## 2. Executar o contêiner

```shell
docker run -d --name datafor-ee \
  --hostname datafor-ee \
  -p 28080:28080 \
  -v datafor-data:/opt/bi-server \
  datafor123/datafor-ee
```

O mesmo com o Docker Compose:

```yaml
services:
  datafor:
    image: datafor123/datafor-ee
    container_name: datafor-ee
    hostname: datafor-ee
    ports:
      - "28080:28080"
    volumes:
      - datafor-data:/opt/bi-server
    restart: unless-stopped

volumes:
  datafor-data:
```

| Opção | Para que serve |
| --- | --- |
| `-d` | Executa o contêiner em segundo plano. |
| `--name datafor-ee` | O nome que os outros comandos desta página usam. |
| `--hostname datafor-ee` | Dá ao contêiner um nome de host fixo. A licença verifica se o servidor em que ela roda continua o mesmo; sem esta opção, o nome do host é o ID do contêiner e muda cada vez que ele é recriado, o que pode fazer o contêiner recriado parecer outro servidor (veja [Licença e ativação](/documentation/System/License/)). Qualquer nome fixo serve; mantenha o mesmo ao recriar o contêiner. |
| `-p 28080:28080` | Publica o servidor web. É a única porta de que os usuários precisam. |
| `-v datafor-data:/opt/bi-server` | Guarda a instalação inteira, com o banco de dados, a configuração e as chaves do Agente de IA, no volume nomeado `datafor-data`. Na primeira inicialização, o Docker preenche o volume vazio com a instalação que está na imagem. Use um volume nomeado, não uma pasta do host: uma pasta vazia do host esconderia a instalação. |

Não publique as outras portas, a menos que precise delas:

- **25432** (PostgreSQL integrado): os usuários não precisam dela. Se você tiver de acessar o banco a partir do host do Docker, publique-a só na interface de loopback: `-p 127.0.0.1:25432:25432`.
- **28081** (API do Agente de IA): nunca a publique. Os navegadores chegam ao Agente de IA pelo Datafor, em `/datafor/ai/`.
- **38081** (servidor MCP do Agente de IA): só se clientes de IA em outros computadores se conectam ao Datafor por MCP. Por padrão, o servidor MCP escuta em `127.0.0.1` dentro do contêiner; por isso, também é preciso definir `MCP_HTTP_HOST=0.0.0.0` e `MCP_ALLOWED_HOSTS` em `/opt/bi-server/ai-agent/.env` (veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/)). Publique-a como `-p 127.0.0.1:38081:38081` e coloque o Nginx na frente (veja [Implantar o Datafor atrás do Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)).

Só é possível publicar portas ao criar o contêiner. Para mudá-las depois, pare e remova o contêiner e execute-o de novo com o mesmo `-v datafor-data:/opt/bi-server`; o conteúdo do volume é preservado.

## 3. Verificar a implantação

```shell
docker ps
docker logs -f datafor-ee
```

O log mostra a saída do Tomcat; o Datafor está pronto quando aparece `Server startup in [...] milliseconds`. Pressione Ctrl+C para sair do log. Depois, abra `http://localhost:28080` e entre com `admin` / `password`. Troque essa senha imediatamente (veja [Redefinir uma senha](/documentation/System/Users/#_6-resetting-a-password)) e troque também a do usuário `demo` (`demo` / `demo`) ou exclua esse usuário.

`start-server.sh` também inicia o Agente de IA. Para verificar se ele está pronto, execute:

```shell
docker exec datafor-ee curl -s http://127.0.0.1:28081/ai/health
```

Veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/).

## 4. Parar, iniciar e remover o contêiner

Pare primeiro o Datafor dentro do contêiner, para que o PostgreSQL seja encerrado corretamente, e só depois o contêiner:

```shell
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker stop datafor-ee
```

Para iniciá-lo de novo, use `docker start datafor-ee`.

`docker rm datafor-ee` remove o contêiner. Com o volume da etapa 2, o conteúdo continua em `datafor-data`, e um contêiner novo iniciado com a mesma opção `-v` volta a usá-lo. Já `docker volume rm datafor-data` apaga o conteúdo definitivamente.

Ao recriar o contêiner, use o mesmo `--hostname` de antes (ou `hostname:`, no Compose). A licença fica no volume, e por isso um contêiner recriado continua licenciado. Se o volume for perdido, o resultado é uma instalação nova, e a licença precisa ser transferida (veja [Mudar para outro servidor](/documentation/System/License/#_4-moving-to-another-server)).

## 5. Atualizar

Baixar uma imagem mais nova não atualiza a instalação que você já tem: ela fica no volume, não na imagem. Instale os pacotes de atualização conforme [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/).
