---
source: 9db75c6d77
title: Instalación en Linux compatible con RHEL
description: Instale, inicie, detenga y actualice Datafor y su agente de IA en un Linux compatible con RHEL, versión 8 o 9.
---

# Instalación en Linux compatible con RHEL

Estos pasos sirven para las distribuciones compatibles con RHEL en su versión 8 o 9, como Rocky Linux, AlmaLinux o Red Hat Enterprise Linux. CentOS 7 y CentOS 8 ya no tienen soporte. El paquete `glibc-langpack-en`, que se usa más abajo, existe a partir de la versión 8.

**Requisitos**

- **Memoria:** el servidor de Datafor arranca con un heap de Java de 2 GB que puede crecer hasta 6 GB (`-Xms2048m -Xmx6144m`). A su lado se ejecutan la base de datos PostgreSQL integrada y el agente de IA, así que cuente con **8 GB de RAM** como mínimo. Para cambiar el heap, consulte [Aumentar el límite de memoria del servidor de Datafor](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** viene incluido en `bi-server/java`. No hay que instalarlo.
- **Puertos:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API del agente de IA) y `38081` (servidor MCP del agente de IA). Abra en el firewall solo el `28080`, o solo los puertos de Nginx si Datafor funciona [detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). Mantenga cerrados a la red `25432`, `28081` y `38081`.

## Paso 1: Cambiar al usuario root e instalar los paquetes necesarios

```bash
sudo su root
yum install unzip procps-ng glibc-langpack-en -y
```

**Ejemplo de salida en la consola:**

```
[root@your-server ~]# yum install unzip procps-ng glibc-langpack-en -y
Package unzip-6.0-48.el8_10.x86_64 is already installed.
Package procps-ng-3.3.15-14.el8.x86_64 is already installed.
Package glibc-langpack-en-2.28-251.el8_10.31.x86_64 is already installed.
Dependencies resolved.
Nothing to do.
Complete!
```

Después, instale las bibliotecas y fuentes que necesita el servicio de renderizado. Este servicio genera las capturas, los PDF, las cifras y los archivos de Excel que envían las suscripciones, y usa el Chromium incluido en la instalación. Las bibliotecas de sistema de Chromium, en cambio, no vienen incluidas: sin ellas, el servicio de renderizado se detiene nada más arrancar y las suscripciones salen solo con el enlace al informe. Sin una fuente CJK, los textos en chino y japonés se ven como recuadros.

```bash
yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

En [Servicio de renderizado](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#render-service) se explica cómo comprobarlo.

## Paso 2: Crear el grupo de usuarios `biadmin`

```bash
groupadd biadmin
```

## Paso 3: Crear el usuario `biadmin`

Cree un usuario llamado `biadmin`, inclúyalo en el grupo `biadmin` y asígnele una contraseña:

```bash
adduser biadmin -g biadmin
passwd biadmin
```

## Paso 4: Descomprimir el paquete de instalación

Vaya a la carpeta del paquete de instalación y descomprímalo en `/opt`. Use el nombre del archivo que haya recibido, por ejemplo `datafor-server-linux-<version>.zip`:

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

Con ello se crea `/opt/bi-server`.

## Paso 5: Ajustar los permisos de la carpeta

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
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

**Ejemplo de salida en la consola:**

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

## Paso 3: Detener Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

El script detiene el servidor web, el agente de IA y la base de datos.

**Ejemplo de salida en la consola:**

```
LOG: shutting down
LOG: database system is shut down
server stopped
```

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
