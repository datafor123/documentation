---
source: 60411574b4
title: Implementar Datafor detrás de Nginx
---

# Implementar Datafor detrás de Nginx

Datafor sirve la consola, los informes y el agente de IA desde su servidor Tomcat integrado, por HTTP sin cifrar y en el puerto **28080**. En producción se suele poner delante **Nginx**, que se encarga del HTTPS, publica un nombre de host fácil de recordar y mantiene los puertos internos fuera de la red. Aquí encontrará una configuración completa de Nginx, la explicación de los ajustes de los que depende Datafor y la forma de comprobar el resultado.

Hay un ajuste que merece atención especial. El agente de IA informa de su avance mediante una respuesta en streaming que permanece abierta mucho tiempo. Si Nginx la guarda en su búfer, el título de avance se queda en **Entendiendo tu pregunta** y la respuesta completa aparece de golpe cuando termina el análisis. En la sección 2 se explica cómo hacer que cada aviso llegue al momento.

Los ejemplos usan el nombre de host `bi.example.com`, un servidor de Datafor en el mismo equipo que Nginx y Nginx 1.18 o posterior. Sustituya el nombre de host, las rutas de los certificados y las direcciones por los suyos.

## 1. Antes de empezar

- Instale Datafor y compruebe que `http://<server-ip>:28080/datafor/` se abre en un navegador. Consulte [Instalación en Linux compatible con RHEL](/documentation/Setup/Installation-CentOS/), [Instalación en Ubuntu](/documentation/Setup/Installation-Ubuntu/), [Instalación en Windows](/documentation/Setup/Installation-windows/) o [Implementar Datafor con Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).
- Instale Nginx en el servidor de Datafor, o en un host que tenga acceso al puerto 28080 de ese servidor.
- Prepare un nombre DNS para el sitio, y un certificado TLS con su clave privada para ese nombre.
- Consiga acceso de administrador al servidor: hay que editar archivos de configuración de Nginx y de Tomcat y reiniciar servicios.

Datafor escucha en estos puertos:

| Puerto | Servicio | ¿Pasa por Nginx? |
| --- | --- | --- |
| 28080 | Servidor web de Datafor (Tomcat): consola, informes, API REST y API del agente de IA en `/datafor/ai/` | **Sí.** Es el único servidor de destino que necesita Nginx. |
| 28081 | Servicio del agente de IA | **No.** Los navegadores llegan al agente de IA a través de Datafor, en `/datafor/ai/`; Datafor reenvía las solicitudes internamente. |
| 38081 | Servidor MCP del agente de IA, para clientes de IA como Claude Desktop | **Solo si se conectan clientes de IA de otros equipos**, a través de `location /mcp` (sección 2). De forma predeterminada escucha en `127.0.0.1`. |
| 25432 | Base de datos PostgreSQL integrada | **No.** No la exponga nunca. |

![Los navegadores y, si se quiere, los clientes de IA de otros equipos llegan al servidor solo por HTTPS 443. Nginx envía /datafor/ai/ sin búfer y con un límite de una hora, y el resto de / a Tomcat en 127.0.0.1:28080, y /mcp al servidor MCP en 127.0.0.1:38081. Tomcat reenvía las solicitudes de IA a la API del agente de IA en 28081. El 28080 solo se permite desde Nginx; 28081, 38081 y 25432 permanecen cerrados](./images/nginx-topology.svg)

## 2. Añadir la configuración del sitio en Nginx

Cree `/etc/nginx/conf.d/datafor.conf` con el contenido siguiente. En las distribuciones que usan `sites-available`, cree ahí el archivo y actívelo con un enlace simbólico en `sites-enabled`.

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

::: tip Implementaciones solo con HTTP
Si todavía no puede usar HTTPS, deje un único bloque `server { listen 80; ... }` con los mismos encabezados y búferes y los dos bloques `location`. Podrá añadir HTTPS más adelante sin cambiar el resto del archivo.
:::

### Para qué sirven los ajustes importantes

| Ajuste | Por qué lo necesita Datafor |
| --- | --- |
| `proxy_set_header Host`, `X-Forwarded-Proto`, `X-Forwarded-Port` | Tomcat construye con estos valores las redirecciones y los enlaces absolutos. Sin ellos, al iniciar sesión se redirige a los usuarios a `http://bi.example.com:28080/...`. En la sección 3 se configura Tomcat para que confíe en los encabezados. |
| `proxy_buffer_size`, `proxy_buffers`, `large_client_header_buffers` | Las respuestas y solicitudes de Datafor llevan encabezados de sesión y cookies que pueden superar los límites predeterminados de Nginx, y el resultado es `502 Bad Gateway` o `400 Request Header Or Cookie Too Large`. |
| `client_max_body_size` | Fija el tamaño máximo de las cargas, tanto de [conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/) como de otros archivos. Datafor no limita por sí mismo el tamaño de la solicitud. |
| `proxy_read_timeout` en `location /` | Los informes y exportaciones largos mantienen la conexión abierta mientras se ejecuta la consulta. Auméntelo si los usuarios ven `504 Gateway Time-out`. |
| `location ^~ /datafor/ai/` | Desactiva el búfer, la caché y la compresión de las respuestas de la API del agente de IA y admite análisis de hasta una hora. Se explica en la sección siguiente. |
| `location /mcp` | Lleva a los clientes de IA al servidor MCP, en el puerto 38081, y admite llamadas de varios minutos. Omítalo si no se conecta ningún cliente de IA desde fuera del servidor. Consulte [Publicar el servidor MCP](#publish-the-mcp-server). |

### Por qué el agente de IA necesita su propio bloque

El agente de IA muestra etapa por etapa lo que está haciendo: **Entendiendo pregunta**, **Generar modelo de consulta**, **Validar consulta**, **Ejecutando consulta**, **Generando insight**, etc. Estos avisos viajan en una sola respuesta HTTP de larga duración, un flujo de Server-Sent Events en `/datafor/ai/api/v2/runs/<run-id>/events/stream`, y cada etapa se envía en cuanto termina.

De forma predeterminada, Nginx **guarda en un búfer** las respuestas del servidor de destino (`proxy_buffering on`) y solo envía datos al navegador cuando el búfer se llena o la respuesta termina. El flujo de avisos ocupa poco y permanece abierto durante todo el análisis, así que con el búfer activado el navegador no recibe nada hasta el final. Durante toda la espera el título sigue siendo **Entendiendo tu pregunta**, y el resultado aparece de una vez.

El bloque `location ^~ /datafor/ai/` lo resuelve:

- `proxy_buffering off` envía cada evento al navegador en cuanto Datafor lo emite.
- `gzip off` evita que el filtro de compresión retenga datos. No se pierde nada, porque Datafor ya comprime sus respuestas normales.
- `proxy_cache off` garantiza que ninguna caché configurada en otra parte de `nginx.conf` afecte a las respuestas de IA.
- `proxy_read_timeout 3600s` mantiene abierta la conexión durante un análisis largo.

El Tomcat de Datafor nunca retiene este flujo; por eso el problema aparece solo al añadir un proxy inverso. Si delante de Datafor hay otro proxy inverso, un WAF, una CDN o un balanceador de carga en la nube, aplique allí los ajustes equivalentes: para `/datafor/ai/`, el búfer y la compresión de respuestas deben estar desactivados, y el límite de inactividad debe admitir varios minutos.

### Publicar el servidor MCP

Los clientes de IA como Claude Desktop se conectan al servidor MCP del agente de IA en `/mcp` (consulte [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/)). El servidor MCP rechaza las solicitudes cuyo encabezado `Host` no conoce, así que, además del bloque `location /mcp`, defina estas claves en `bi-server/ai-agent/.env`:

```properties
MCP_ALLOWED_HOSTS=bi.example.com,bi.example.com:*
MCP_PUBLIC_URL=https://bi.example.com/mcp
```

Si Nginx se ejecuta en el mismo equipo, deje `MCP_HTTP_HOST` en su valor predeterminado, `127.0.0.1`. Después reinicie el agente de IA desde su carpeta con `./app-console.sh restart` (Linux) o `app-console.bat restart` (Windows). Sin `MCP_ALLOWED_HOSTS`, los clientes reciben `421 Invalid Host header`. `MCP_PUBLIC_URL` es la dirección que ven los usuarios en **Mi cuenta › Tokens personales**.

## 3. Informar a Tomcat de que hay un proxy

Nginx recibe el HTTPS y reenvía HTTP sin cifrar al puerto 28080. Si no se le indica otra cosa, Tomcat supone que los usuarios llegaron por HTTP al puerto 28080 y construye con esos datos las redirecciones y los enlaces absolutos. Se corrige con dos ajustes. Los dos archivos están en la carpeta de instalación de Datafor, dentro de `bi-server/`. En Windows las rutas son las mismas con barras invertidas, por ejemplo `<install-dir>\bi-server\tomcat\conf\server.xml`.

### 3.1 Activar RemoteIpValve en server.xml

Abra `bi-server/tomcat/conf/server.xml`, busque el elemento `<Host name="localhost" ...>` y añada dentro de él, junto a las entradas `<Valve .../>` que ya hay, la válvula siguiente:

```xml
<Valve className="org.apache.catalina.valves.RemoteIpValve"
       remoteIpHeader="X-Forwarded-For"
       protocolHeader="X-Forwarded-Proto"
       portHeader="X-Forwarded-Port" />
```

Con ella, Tomcat usa el esquema, el puerto y la dirección del cliente que recibe en los encabezados: las redirecciones apuntan a `https://bi.example.com/...`, y los registros de acceso y las funciones de seguridad ven la IP real del cliente en lugar de la de Nginx.

De forma predeterminada, la válvula solo confía en los encabezados reenviados que proceden de direcciones de loopback o privadas (127.0.0.1, 10.x.x.x, 172.16–31.x.x, 192.168.x.x). Si Nginx se ejecuta en un host con otra dirección, añada un atributo `internalProxies` que la incluya, por ejemplo `internalProxies="203\.0\.113\.10"`.

### 3.2 Definir la URL pública del servidor

Abra `bi-server/pentaho-solutions/system/server.properties` y ponga como URL completa del servidor la dirección que los usuarios escriben en el navegador, con la ruta de contexto y la barra final:

```properties
fully-qualified-server-url=https://bi.example.com/datafor/
```

La plataforma usa este valor cuando necesita una dirección absoluta en el lado del servidor.

Defina después esa dirección también en la consola. Inicie sesión como administrador, abra **Configuraciones › Acceso e integración › Dirección del sitio**, escríbala en **URL del sitio** (por ejemplo, `https://bi.example.com/datafor/`) y guarde. A partir de ella, Datafor construye las direcciones de los inquilinos y la dirección predeterminada del agente de IA (**URL del sitio** seguida de `ai`); los enlaces compartidos se forman con la dirección del navegador. El ajuste se guarda en el repositorio y no requiere reiniciar. Consulte [Dirección del sitio](/documentation/System/Site-Address/).

### 3.3 Reiniciar Datafor

Reinicie el servicio de Datafor con los scripts de parada y arranque que se describen en la guía de instalación de su plataforma. En Docker, edite los dos archivos dentro del contenedor (por ejemplo, después de `docker exec -it datafor-ee bash`) o móntelos desde el host, y ejecute `docker restart datafor-ee`.

## 4. Activar y comprobar la configuración de Nginx

Compruebe la sintaxis y vuelva a cargar Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Compruebe después cada parte de la implementación:

1. **HTTPS y redirecciones.** Abra `https://bi.example.com/datafor/` e inicie sesión. El navegador tiene que permanecer en `https://bi.example.com`. Si salta a `http://` o al puerto `28080`, la sección 3 está incompleta.
2. **Paso por el proxy, desde la línea de comandos.** Ejecute el comando siguiente en cualquier equipo. La respuesta debe llevar `Server: nginx` y devolver `200`, o bien un `302` cuyo `Location` empiece por `https://bi.example.com`.

   ```bash
   curl -sS -o /dev/null -D - https://bi.example.com/datafor/console/
   ```

3. **Avance del agente de IA.** Abra **Agente AI** en la navegación izquierda, seleccione un modelo y haga una pregunta. El título de avance debe pasar por varias etapas a los pocos segundos de enviarla. Si se queda en **Entendiendo tu pregunta** hasta que aparece la respuesta, el bloque de `/datafor/ai/` no está surtiendo efecto. Para ver el flujo, abra las herramientas de desarrollo del navegador antes de preguntar, seleccione la pestaña **Network**, haga clic en la solicitud cuyo nombre contiene `events/stream` y abra su pestaña **EventStream**: los eventos deben aparecer uno a uno mientras se ejecuta el análisis.
4. **Cargas e informes largos.** Cargue un conjunto de datos de archivo y abra un informe con una consulta lenta para confirmar que bastan los límites de tamaño y de tiempo.

## 5. Revisar las direcciones del agente de IA

Vaya a **Configuraciones › Agente de IA › Servicio de IA** (consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/)).

- Con **URL pública** vacía, los navegadores usan **URL del sitio** seguida de `ai`, por ejemplo `https://bi.example.com/datafor/ai`. Una vez definida **URL del sitio** como en la sección 3.2, no hay que cambiar nada.
- Si tiene un valor, debe ser la dirección HTTPS pública, por ejemplo `https://bi.example.com/datafor/ai`. En una página HTTPS, los navegadores bloquean una dirección `http://` por contenido mixto, y el agente de IA no se carga.
- **URL interna** solo la usa el servidor de Datafor y no pasa por Nginx. Déjela como está.

## 6. Restringir el acceso directo a los puertos internos

Con Nginx en funcionamiento, permita el puerto 28080 en el firewall o en el grupo de seguridad de la nube solo desde el host de Nginx, o solo en la interfaz de loopback si los dos están en el mismo equipo. De lo contrario, basta abrir `http://<server-ip>:28080/` para eludir el HTTPS y las reglas del proxy. Mantenga cerrados a la red también 28081, 38081 y 25432; la API del agente de IA, en el 28081, escucha de forma predeterminada en todas las interfaces de red.

## 7. Solución de problemas

| Síntoma | Causa | Solución |
| --- | --- | --- |
| El agente de IA muestra **Entendiendo tu pregunta** hasta que la respuesta completa aparece de golpe. | Nginx u otro proxy retiene en su búfer el flujo de avisos. | Confirme que el bloque `location ^~ /datafor/ai/`, con `proxy_buffering off` y `gzip off`, existe y está cargado (`nginx -T` muestra la configuración activa). Revise todos los proxies, WAF, CDN y balanceadores de carga que haya delante de Datafor. |
| Las respuestas de IA se cortan con un error de conexión al cabo de un minuto, aproximadamente. | `proxy_read_timeout` es demasiado corto en el bloque del agente de IA. | Ponga `proxy_read_timeout 3600s` dentro de `location ^~ /datafor/ai/`. |
| `502 Bad Gateway`, y el registro de errores de Nginx dice `upstream sent too big header`. | Los encabezados de la respuesta superan el búfer del proxy. | Ponga `proxy_buffer_size 64k` y `proxy_buffers 8 64k`, como en el ejemplo. |
| `400 Request Header Or Cookie Too Large`. | Los encabezados de la solicitud superan los búferes de encabezados del cliente. | Ponga `large_client_header_buffers 4 64k`. |
| `413 Request Entity Too Large` al cargar un conjunto de datos de archivo. | `client_max_body_size` es demasiado pequeño. | Aumente `client_max_body_size`. |
| Tras iniciar sesión, el navegador va a `http://bi.example.com:28080/...`, o la página muestra advertencias de contenido mixto. | Tomcat no sabe que la solicitud llegó por HTTPS. | Complete la sección 3: encabezados reenviados, `RemoteIpValve` y `fully-qualified-server-url`. Si no puede editar `server.xml` de inmediato, añada `proxy_redirect http://$host:28080/ https://$host/;` a `location /` como solución provisional. |
| Los clientes de IA reciben `421 Invalid Host header` de `https://bi.example.com/mcp`. | El nombre de host público no está en `MCP_ALLOWED_HOSTS`. | Añádalo como se indica en [Publicar el servidor MCP](#publish-the-mcp-server) y reinicie el agente de IA. |
| `504 Gateway Time-out` en informes o exportaciones largos. | La consulta dura más que `proxy_read_timeout`. | Aumente `proxy_read_timeout` en `location /`. |
| Los registros de acceso y las reglas de seguridad ven `127.0.0.1` para todos los usuarios. | Tomcat no lee `X-Forwarded-For`. | Active `RemoteIpValve` como se describe en la sección 3.1 y, si Nginx está en otro host, revise `internalProxies`. |

## Temas relacionados

- [Instalación en Linux compatible con RHEL](/documentation/Setup/Installation-CentOS/)
- [Instalación en Ubuntu](/documentation/Setup/Installation-Ubuntu/)
- [Instalación en Windows](/documentation/Setup/Installation-windows/)
- [Implementar Datafor con Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/)
- [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/)
- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Atender muchas preguntas a la vez](/documentation/AI-Agent/Managing-High-Concurrency/)
- [Conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/)
