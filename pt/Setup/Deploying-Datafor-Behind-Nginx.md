---
source: 60411574b4
title: Implantar o Datafor atrás do Nginx
---

# Implantar o Datafor atrás do Nginx

O Datafor entrega o console, os relatórios e o Agente de IA pelo servidor Tomcat integrado, na porta **28080**, por HTTP simples. Em produção, o normal é colocar o **Nginx** na frente dele para cuidar do HTTPS, oferecer um endereço fácil de lembrar e manter as portas internas fora da rede. Este guia traz uma configuração completa do Nginx, explica as configurações de que o Datafor depende e mostra como verificar o resultado.

Um ponto merece atenção especial: o Agente de IA informa o andamento por uma resposta em fluxo, que fica aberta por muito tempo. Se o Nginx guardar essa resposta em buffer, o título de andamento fica parado em **Entendendo sua pergunta**, e a resposta inteira aparece de uma vez quando a análise termina. A seção 2 mostra como manter o fluxo em tempo real.

Os exemplos usam o nome de host `bi.example.com`, um servidor do Datafor na mesma máquina do Nginx e o Nginx 1.18 ou posterior. Troque o nome do host, os caminhos do certificado e os endereços pelos seus.

## 1. Antes de começar

- Instale o Datafor e confirme que `http://<server-ip>:28080/datafor/` abre no navegador. Veja [Guia de instalação (Linux compatível com RHEL)](/documentation/Setup/Installation-CentOS/), [Guia de instalação (Ubuntu)](/documentation/Setup/Installation-Ubuntu/), [Guia de instalação (Windows)](/documentation/Setup/Installation-windows/) ou [Implantar o Datafor com Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).
- Instale o Nginx no servidor do Datafor ou em um host que alcance a porta 28080 dele.
- Prepare um nome DNS para o site e, para esse nome, um certificado TLS com a chave privada.
- Tenha acesso de administrador ao servidor: o procedimento edita arquivos de configuração do Nginx e do Tomcat e reinicia serviços.

O Datafor escuta nestas portas:

| Porta | Serviço | Passa pelo Nginx? |
| --- | --- | --- |
| 28080 | Servidor web do Datafor (Tomcat): console, relatórios, APIs REST e a API do Agente de IA em `/datafor/ai/` | **Sim.** É o único upstream de que o Nginx precisa. |
| 28081 | Serviço do Agente de IA | **Não.** Os navegadores chegam ao Agente de IA pelo Datafor, em `/datafor/ai/`; o Datafor encaminha as requisições internamente. |
| 38081 | Servidor MCP do Agente de IA, para clientes de IA como o Claude Desktop | **Só se clientes de IA em outros computadores se conectam**, por `location /mcp` (seção 2). Por padrão, escuta em `127.0.0.1`. |
| 25432 | Banco PostgreSQL integrado | **Não.** Nunca o exponha. |

![Os navegadores e, se for o caso, clientes de IA em outros computadores chegam ao servidor só por HTTPS, na porta 443. O Nginx envia /datafor/ai/ sem buffer e com limite de uma hora, e todo o resto de /, para o Tomcat em 127.0.0.1:28080, e /mcp para o servidor MCP em 127.0.0.1:38081. O Tomcat encaminha as requisições de IA para a API do Agente de IA na 28081. A 28080 só aceita acessos do Nginx; 28081, 38081 e 25432 ficam fechadas](./images/nginx-topology.svg)

## 2. Adicionar a configuração do site no Nginx

Crie `/etc/nginx/conf.d/datafor.conf` com o conteúdo abaixo. Nas distribuições que usam `sites-available`, crie o arquivo nessa pasta e ative-o com um link simbólico em `sites-enabled`.

```nginx
# Datafor behind Nginx
upstream datafor_backend {
    server 127.0.0.1:28080;
    keepalive 32;
}

# Redirect plain HTTP to HTTPS
server {
    listen 80;
    server_name bi.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name bi.example.com;

    ssl_certificate     /etc/nginx/ssl/bi.example.com.crt;
    ssl_certificate_key /etc/nginx/ssl/bi.example.com.key;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # Datafor exchanges large session headers; the Nginx defaults (4k/8k) can reject them
    large_client_header_buffers 4 64k;
    proxy_buffer_size           64k;
    proxy_buffers               8 64k;
    proxy_busy_buffers_size     128k;

    # File datasets can be large
    client_max_body_size 1024m;

    # Tell Tomcat who the real client is and that the request arrived over HTTPS
    proxy_http_version 1.1;
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Port  $server_port;
    proxy_set_header Connection        "";

    # Reports and exports can run for a while
    proxy_connect_timeout 60s;
    proxy_send_timeout    600s;
    proxy_read_timeout    600s;

    # AI Agent: real-time progress stream. It must not be buffered or compressed.
    location ^~ /datafor/ai/ {
        proxy_pass         http://datafor_backend;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }

    # AI Agent MCP server (optional): only for AI clients on other computers
    location /mcp {
        proxy_pass         http://127.0.0.1:38081;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 600s;
    }

    # Everything else: console, reports, APIs, static resources
    location / {
        proxy_pass http://datafor_backend;
    }
}
```

::: tip Implantação só com HTTP
Se ainda não for possível usar HTTPS, mantenha um único bloco `server { listen 80; ... }` com os mesmos cabeçalhos, buffers e os dois blocos `location`. Depois você inclui o HTTPS sem mudar o resto do arquivo.
:::

### O que fazem as configurações importantes

| Configuração | Por que o Datafor precisa dela |
| --- | --- |
| `proxy_set_header Host`, `X-Forwarded-Proto`, `X-Forwarded-Port` | O Tomcat monta os redirecionamentos e os links absolutos com esses valores. Sem eles, depois do login o usuário é redirecionado para `http://bi.example.com:28080/...`. A seção 3 configura o Tomcat para confiar nesses cabeçalhos. |
| `proxy_buffer_size`, `proxy_buffers`, `large_client_header_buffers` | As respostas e requisições do Datafor levam cabeçalhos de sessão e cookies que podem passar dos limites padrão do Nginx, o que causa `502 Bad Gateway` ou `400 Request Header Or Cookie Too Large`. |
| `client_max_body_size` | Define o tamanho máximo dos envios de [conjuntos de dados de arquivo](/documentation/Datasource/File-Dataset/) e de outros arquivos. O Datafor não limita o tamanho da requisição. |
| `proxy_read_timeout` em `location /` | Relatórios e exportações demorados mantêm a conexão aberta enquanto a consulta roda. Aumente o valor se os usuários virem `504 Gateway Time-out`. |
| `location ^~ /datafor/ai/` | Desativa buffer, cache e compressão das respostas da API do Agente de IA e aceita análises de até uma hora. Veja a próxima seção. |
| `location /mcp` | Encaminha os clientes de IA para o servidor MCP, na porta 38081, e deixa uma chamada rodar por vários minutos. Omita-o se nenhum cliente de IA de fora do servidor se conecta. Veja [Publicar o servidor MCP](#publish-the-mcp-server). |

### Por que o location do Agente de IA é especial

O Agente de IA mostra etapa por etapa o que está fazendo: **Entendendo pergunta**, **Gerando modelo de consulta**, **Validando consulta**, **Executando consulta**, **Gerando insight** e assim por diante. Essas atualizações chegam por uma única resposta HTTP de longa duração, um fluxo de Server-Sent Events em `/datafor/ai/api/v2/runs/<run-id>/events/stream`, e cada etapa é enviada assim que termina.

Por padrão, o Nginx **guarda em buffer** as respostas do servidor upstream (`proxy_buffering on`) e só repassa os dados ao navegador quando um buffer enche ou a resposta termina. Um fluxo de andamento é pequeno e fica aberto durante toda a análise. Com o buffer ativo, portanto, o navegador não recebe nada até o fim: o título continua em **Entendendo sua pergunta** durante toda a espera, e o resultado aparece de uma vez.

O bloco `location ^~ /datafor/ai/` resolve isso:

- `proxy_buffering off` repassa cada evento ao navegador assim que o Datafor o envia.
- `gzip off` impede que o filtro de compressão retenha dados. O Datafor já comprime as respostas comuns, então nada se perde.
- `proxy_cache off` garante que nenhum cache configurado em outro ponto do `nginx.conf` valha para as respostas da IA.
- `proxy_read_timeout 3600s` mantém a conexão aberta durante uma análise longa.

O Tomcat do Datafor nunca guarda esse fluxo em buffer, e por isso o problema só aparece quando se acrescenta um proxy reverso. Se houver outro proxy reverso, WAF, CDN ou balanceador de carga na nuvem na frente do Datafor, faça nele a configuração equivalente: buffer e compressão das respostas desativados para `/datafor/ai/` e tempo limite de inatividade de vários minutos.

### Publicar o servidor MCP

Clientes de IA como o Claude Desktop se conectam ao servidor MCP do Agente de IA em `/mcp` (veja [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/)). O servidor MCP recusa requisições com um cabeçalho `Host` que ele não conhece. Por isso, além do bloco `location /mcp`, defina estas chaves em `bi-server/ai-agent/.env`:

```properties
MCP_ALLOWED_HOSTS=bi.example.com,bi.example.com:*
MCP_PUBLIC_URL=https://bi.example.com/mcp
```

Mantenha `MCP_HTTP_HOST` no valor padrão, `127.0.0.1`, quando o Nginx roda na mesma máquina. Depois, reinicie o Agente de IA na pasta dele, com `./app-console.sh restart` (Linux) ou `app-console.bat restart` (Windows). Sem `MCP_ALLOWED_HOSTS`, os clientes recebem `421 Invalid Host header`. `MCP_PUBLIC_URL` é o endereço que os usuários veem em **Minha conta › Tokens pessoais**.

## 3. Informar o Tomcat sobre o proxy

A conexão HTTPS termina no Nginx, que encaminha HTTP simples para a porta 28080. Sem outra informação, o Tomcat supõe que os usuários chegaram por HTTP, na porta 28080, e monta assim os redirecionamentos e os links absolutos. Duas configurações corrigem isso. Os dois arquivos ficam no diretório de instalação do Datafor, em `bi-server/`. No Windows, os mesmos caminhos usam barras invertidas, por exemplo `<install-dir>\bi-server\tomcat\conf\server.xml`.

### 3.1 Ativar o RemoteIpValve no server.xml

Abra `bi-server/tomcat/conf/server.xml`, localize o elemento `<Host name="localhost" ...>` e, dentro dele, junto das entradas `<Valve .../>` que já existem, acrescente esta:

```xml
<Valve className="org.apache.catalina.valves.RemoteIpValve"
       remoteIpHeader="X-Forwarded-For"
       protocolHeader="X-Forwarded-Proto"
       portHeader="X-Forwarded-Port" />
```

Com ela, o Tomcat usa o protocolo, a porta e o endereço do cliente encaminhados pelo proxy: os redirecionamentos apontam para `https://bi.example.com/...`, e os logs de acesso e os recursos de segurança veem o IP real do cliente, não o do Nginx.

Por padrão, o valve só confia nos cabeçalhos encaminhados que vêm de endereços de loopback ou privados (127.0.0.1, 10.x.x.x, 172.16–31.x.x, 192.168.x.x). Se o Nginx roda em um host com outro endereço, acrescente um atributo `internalProxies` que corresponda a ele, por exemplo `internalProxies="203\.0\.113\.10"`.

### 3.2 Definir a URL pública do servidor

Abra `bi-server/pentaho-solutions/system/server.properties` e defina a URL completa do servidor com o endereço que os usuários digitam no navegador, incluindo o caminho de contexto e a barra no final:

```properties
fully-qualified-server-url=https://bi.example.com/datafor/
```

A plataforma usa esse valor quando precisa de um endereço absoluto no lado do servidor.

Depois, defina o mesmo endereço no console. Entre como administrador, abra **Configurações › Acesso e integração › Endereço do site**, informe-o em **URL do site** (por exemplo `https://bi.example.com/datafor/`) e salve. A partir dele, o Datafor monta os endereços dos locatários e o endereço padrão do Agente de IA (**URL do site** seguida de `ai`); os links de compartilhamento usam o endereço do navegador. A configuração fica no repositório e não exige reinicialização. Veja [Endereço do site](/documentation/System/Site-Address/).

### 3.3 Reiniciar o Datafor

Reinicie o serviço do Datafor com os scripts de parada e de início descritos no guia de instalação da sua plataforma. No Docker, edite os dois arquivos dentro do contêiner (por exemplo, depois de `docker exec -it datafor-ee bash`) ou monte-os a partir do host e execute `docker restart datafor-ee`.

## 4. Ativar e verificar a configuração do Nginx

Verifique a sintaxe e recarregue o Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Em seguida, verifique cada parte da implantação:

1. **HTTPS e redirecionamentos.** Abra `https://bi.example.com/datafor/` e entre. O navegador deve continuar em `https://bi.example.com`. Se ele pular para `http://` ou para a porta `28080`, a seção 3 está incompleta.
2. **Caminho do proxy pela linha de comando.** Execute o comando abaixo em qualquer máquina. A resposta deve trazer `Server: nginx` e retornar `200` ou um `302` cujo `Location` começa com `https://bi.example.com`.

   ```bash
   curl -sS -o /dev/null -D - https://bi.example.com/datafor/console/
   ```

3. **Andamento da IA em tempo real.** Abra **Agente de IA** no menu lateral, selecione um modelo e faça uma pergunta. O título de andamento deve passar por várias etapas poucos segundos depois do envio. Se ficar em **Entendendo sua pergunta** até a resposta aparecer, o location `/datafor/ai/` não está valendo. Para ver o próprio fluxo, abra as ferramentas de desenvolvedor do navegador antes de perguntar, selecione a aba **Network**, clique na requisição cujo nome contém `events/stream` e abra a aba **EventStream**: os eventos devem chegar um a um enquanto a análise roda.
4. **Envios e relatórios demorados.** Envie um conjunto de dados de arquivo e abra um relatório com uma consulta lenta, para confirmar que os limites de tamanho e de tempo são suficientes.

## 5. Conferir os endereços do Agente de IA

Abra **Configurações › Agente de IA › Serviço de IA** (veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/)).

- Se **URL pública** estiver vazia, os navegadores usam a **URL do site** seguida de `ai`, por exemplo `https://bi.example.com/datafor/ai`. Com a **URL do site** definida como na seção 3.2, não é preciso mudar nada.
- Se estiver preenchida, precisa ser o endereço HTTPS público, por exemplo `https://bi.example.com/datafor/ai`. Os navegadores bloqueiam como conteúdo misto um endereço `http://` em uma página HTTPS, e o Agente de IA não carrega.
- A **URL interna** é usada só pelo back-end do Datafor e não passa pelo Nginx. Deixe-a como está.

## 6. Restringir o acesso direto às portas internas

Com o Nginx no lugar, use o firewall ou o grupo de segurança da nuvem para liberar a porta 28080 só para o host do Nginx ou, se os dois rodam na mesma máquina, só na interface de loopback. Do contrário, os usuários podem contornar o HTTPS e as regras do proxy abrindo `http://<server-ip>:28080/` diretamente. Mantenha também 28081, 38081 e 25432 fechadas para a rede; a API do Agente de IA, na 28081, escuta por padrão em todas as interfaces de rede.

## 7. Solução de problemas

| Sintoma | Causa | Correção |
| --- | --- | --- |
| O Agente de IA mostra **Entendendo sua pergunta** até a resposta completa aparecer de uma vez. | O fluxo de andamento está sendo guardado em buffer pelo Nginx ou por outra camada de proxy. | Confirme que o bloco `location ^~ /datafor/ai/`, com `proxy_buffering off` e `gzip off`, existe e foi carregado (`nginx -T` mostra a configuração ativa). Verifique todos os proxies, WAFs, CDNs e balanceadores de carga na frente do Datafor. |
| As respostas da IA param com um erro de conexão depois de cerca de um minuto. | O `proxy_read_timeout` do location do Agente de IA é curto demais. | Defina `proxy_read_timeout 3600s` dentro de `location ^~ /datafor/ai/`. |
| `502 Bad Gateway`, e o log de erros do Nginx mostra `upstream sent too big header`. | Os cabeçalhos da resposta passam do tamanho do buffer do proxy. | Defina `proxy_buffer_size 64k` e `proxy_buffers 8 64k`, como no exemplo. |
| `400 Request Header Or Cookie Too Large`. | Os cabeçalhos da requisição passam dos buffers de cabeçalho do cliente. | Defina `large_client_header_buffers 4 64k`. |
| `413 Request Entity Too Large` ao enviar um conjunto de dados de arquivo. | O `client_max_body_size` é pequeno demais. | Aumente o `client_max_body_size`. |
| Depois do login, o navegador vai para `http://bi.example.com:28080/...`, ou a página mostra avisos de conteúdo misto. | O Tomcat não sabe que a requisição chegou por HTTPS. | Conclua a seção 3: cabeçalhos encaminhados, `RemoteIpValve` e `fully-qualified-server-url`. Se não puder editar o `server.xml` agora, acrescente `proxy_redirect http://$host:28080/ https://$host/;` a `location /` como solução temporária. |
| Clientes de IA recebem `421 Invalid Host header` de `https://bi.example.com/mcp`. | O nome de host público não está em `MCP_ALLOWED_HOSTS`. | Inclua-o como em [Publicar o servidor MCP](#publish-the-mcp-server) e reinicie o Agente de IA. |
| `504 Gateway Time-out` em relatórios ou exportações demorados. | A consulta leva mais tempo que o `proxy_read_timeout`. | Aumente o `proxy_read_timeout` de `location /`. |
| Os logs de acesso e as regras de segurança veem `127.0.0.1` para todos os usuários. | O Tomcat não lê `X-Forwarded-For`. | Ative o `RemoteIpValve` como na seção 3.1 e confira `internalProxies` se o Nginx estiver em outro host. |

## Veja também

- [Guia de instalação (Linux compatível com RHEL)](/documentation/Setup/Installation-CentOS/)
- [Guia de instalação (Ubuntu)](/documentation/Setup/Installation-Ubuntu/)
- [Guia de instalação (Windows)](/documentation/Setup/Installation-windows/)
- [Implantar o Datafor com Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/)
- [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/)
- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Atender muitas perguntas ao mesmo tempo](/documentation/AI-Agent/Managing-High-Concurrency/)
- [Conjunto de dados de arquivo](/documentation/Datasource/File-Dataset/)
