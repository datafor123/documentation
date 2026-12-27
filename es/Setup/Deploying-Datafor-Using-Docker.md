---
source: 4dc7fb8b04
title: Implementar Datafor con Docker
description: Ejecute Datafor con la imagen datafor123/datafor-ee y un volumen persistente, publique solo los puertos necesarios y detenga, actualice y proteja el contenedor sin perder datos.
---

# Implementar Datafor con Docker

La imagen `datafor123/datafor-ee` contiene una instalación completa de Datafor para Linux en `/opt/bi-server`, incluida la base de datos PostgreSQL integrada, donde están todos los informes, modelos, usuarios y configuraciones. El contenedor se ejecuta con el usuario `biadmin` e inicia Datafor con `/opt/bi-server/start-server.sh`.

::: warning Sin volumen, al eliminar el contenedor se pierde todo el contenido
La imagen no declara ningún volumen. Sin él, lo que crean los usuarios se guarda dentro del propio contenedor, y `docker rm` lo elimina de forma definitiva. Ejecute siempre el contenedor con el volumen que se indica más abajo y haga una copia de seguridad (consulte [Copia de seguridad y restauración](/documentation/System/backup/)) antes de eliminar o reemplazar un contenedor.
:::

## Requisitos

- Docker en Linux, o Docker Desktop en Windows o macOS.
- **8 GB de RAM** como mínimo disponibles para Docker: el heap de Java del servidor puede crecer hasta 6 GB, y PostgreSQL se ejecuta en el mismo contenedor.

## 1. Descargar la imagen

```shell
docker pull datafor123/datafor-ee
```

El comando descarga la etiqueta `latest`. Para fijar una versión, use una de las etiquetas que aparecen en Docker Hub, por ejemplo `datafor123/datafor-ee:<tag>`, tanto en este comando como en `docker run`.

## 2. Ejecutar el contenedor

```shell
docker run -d --name datafor-ee \
  --hostname datafor-ee \
  -p 28080:28080 \
  -v datafor-data:/opt/bi-server \
  datafor123/datafor-ee
```

Lo mismo con Docker Compose:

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

| Opción | Para qué sirve |
| --- | --- |
| `-d` | Ejecuta el contenedor en segundo plano. |
| `--name datafor-ee` | Es el nombre que usan los demás comandos de esta página. |
| `--hostname datafor-ee` | Da al contenedor un nombre de host fijo. La licencia comprueba que el servidor en el que se ejecuta sigue siendo el mismo. Sin esta opción, el nombre de host es el ID del contenedor, que cambia cada vez que se vuelve a crear, y el contenedor nuevo puede parecer otro servidor (consulte [Licencia y activación](/documentation/System/License/)). Sirve cualquier nombre fijo; mantenga el mismo al volver a crear el contenedor. |
| `-p 28080:28080` | Publica el servidor web. Es el único puerto que necesitan los usuarios. |
| `-v datafor-data:/opt/bi-server` | Conserva la instalación completa, con la base de datos, la configuración y las claves del agente de IA, en el volumen con nombre `datafor-data`. En el primer arranque, Docker llena el volumen vacío con la instalación de la imagen. Use un volumen con nombre y no una carpeta del host: una carpeta vacía ocultaría la instalación. |

No publique los demás puertos si no le hacen falta:

- **25432** (PostgreSQL integrado): los usuarios no lo necesitan. Si tiene que acceder a la base de datos desde el host de Docker, publíquelo solo en la interfaz de loopback: `-p 127.0.0.1:25432:25432`.
- **28081** (API del agente de IA): no lo publique nunca. Los navegadores llegan al agente de IA a través de Datafor, en `/datafor/ai/`.
- **38081** (servidor MCP del agente de IA): solo si se conectan a Datafor por MCP clientes de IA de otros equipos. De forma predeterminada, el servidor MCP escucha en `127.0.0.1` dentro del contenedor, así que también hay que definir `MCP_HTTP_HOST=0.0.0.0` y `MCP_ALLOWED_HOSTS` en `/opt/bi-server/ai-agent/.env` (consulte [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/)). Publíquelo como `-p 127.0.0.1:38081:38081` y ponga Nginx delante (consulte [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)).

Los puertos solo se publican al crear el contenedor. Para cambiarlos después, deténgalo, elimínelo y ejecútelo de nuevo con el mismo `-v datafor-data:/opt/bi-server`; el contenido del volumen se conserva.

## 3. Comprobar la implementación

```shell
docker ps
docker logs -f datafor-ee
```

El registro muestra la salida de Tomcat; Datafor está listo cuando aparece `Server startup in [...] milliseconds`. Presione Ctrl+C para salir del registro. Abra después `http://localhost:28080` e inicie sesión con `admin` / `password`. Cambie esa contraseña de inmediato (consulte [Restablecer una contraseña](/documentation/System/Users/#_6-resetting-a-password)) y cambie también la del usuario `demo` (`demo` / `demo`), o elimine ese usuario.

`start-server.sh` inicia también el agente de IA. Compruebe que está listo con:

```shell
docker exec datafor-ee curl -s http://127.0.0.1:28081/ai/health
```

Consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/).

## 4. Detener, iniciar y eliminar el contenedor

Detenga primero Datafor dentro del contenedor, para que PostgreSQL se cierre correctamente, y después el contenedor:

```shell
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker stop datafor-ee
```

Para volver a iniciarlo, use `docker start datafor-ee`.

`docker rm datafor-ee` elimina el contenedor. Con el volumen del paso 2, el contenido permanece en `datafor-data` y lo usa cualquier contenedor nuevo que se inicie con la misma opción `-v`. `docker volume rm datafor-data` elimina el contenido de forma definitiva.

Al volver a crear el contenedor, use el mismo `--hostname` de antes (`hostname:` en Compose). La licencia se guarda en el volumen, así que el contenedor nuevo la conserva. Si se pierde el volumen, el resultado es una instalación nueva y hay que transferir la licencia (consulte [Cambiar de servidor](/documentation/System/License/#_4-moving-to-another-server)).

## 5. Actualizar

Descargar una imagen más reciente no actualiza una instalación existente, porque la instalación está en el volumen. Instale los paquetes de actualización como se explica en [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/).
