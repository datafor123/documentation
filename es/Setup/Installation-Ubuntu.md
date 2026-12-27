---
source: 219e98a003
title: Instalación en Ubuntu
description: Instale, inicie, detenga y actualice Datafor y su agente de IA en Ubuntu.
---

# Instalación en Ubuntu

**Requisitos**

- **Memoria:** el servidor de Datafor arranca con un heap de Java de 2 GB que puede crecer hasta 6 GB (`-Xms2048m -Xmx6144m`). A su lado se ejecutan la base de datos PostgreSQL integrada y el agente de IA, así que cuente con **8 GB de RAM** como mínimo. Para cambiar el heap, consulte [Aumentar el límite de memoria del servidor de Datafor](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** viene incluido en `bi-server/java`. No hay que instalarlo.
- **Puertos:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API del agente de IA) y `38081` (servidor MCP del agente de IA). Abra en el firewall solo el `28080`, o solo los puertos de Nginx si Datafor funciona [detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). Mantenga cerrados a la red `25432`, `28081` y `38081`.

## Paso 1: Cambiar al usuario root e instalar los paquetes necesarios

```bash
sudo su
apt update
apt install -y unzip procps locales
```

## Paso 2: Crear el usuario `biadmin`

```bash
adduser biadmin
```

Responda a las preguntas para asignarle una contraseña y completar sus datos. `adduser` crea también un grupo llamado `biadmin` y lo deja como grupo principal del usuario, de modo que no hace falta crear el grupo aparte.

## Paso 3: Descomprimir el paquete de instalación

Vaya a la carpeta del paquete de instalación y descomprímalo en `/opt`. Use el nombre del archivo que haya recibido, por ejemplo `datafor-server-linux-<version>.zip`:

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

Con ello se crea `/opt/bi-server`.

## Paso 4: Ajustar los permisos de la carpeta

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
ls -al bi-server
```

**La instalación está terminada.**

------

# Iniciar Datafor

**Haga los pasos siguientes con el usuario `biadmin`.**

## Paso 1: Cambiar a `biadmin`

```bash
su - biadmin
```

## Paso 2: Iniciar Datafor

```bash
cd /opt/bi-server/
./start-server.sh
```

El script inicia la base de datos PostgreSQL integrada, el agente de IA y el servidor web de Datafor (Tomcat).

## Paso 3: Detener Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

El script detiene el servidor web, el agente de IA y la base de datos.

## Paso 4: Comprobar si Datafor está en marcha

```bash
ps -ef | grep [t]omcat
```

Si el comando devuelve un proceso de Java entre cuyos argumentos aparece `/opt/bi-server/tomcat`, Datafor está en marcha. Si no devuelve nada, está detenido.

------

# Iniciar sesión en Datafor

Abra `http://<server-ip>:28080/` en un navegador. La instalación trae dos cuentas:

- **Administrador:** `admin` / `password`
- **Usuario de demostración:** `demo` / `demo`

Cambie la contraseña de `admin` en cuanto inicie sesión por primera vez (consulte [Restablecer una contraseña](/documentation/System/Users/#_6-resetting-a-password)). Cambie también la de `demo`, o elimine ese usuario si no lo necesita.

------

# Actualizar el sistema

Para instalar un paquete de actualización, siga [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/).
