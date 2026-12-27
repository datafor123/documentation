---
source: ce867c5e81
title: Instalación en Windows
description: Inicie, detenga y actualice Datafor y su agente de IA en Windows.
---

# Instalación en Windows

Inicie sesión en Windows como **administrador** y descomprima el paquete de instalación en una carpeta local. Los scripts que se mencionan a continuación están en la carpeta `bi-server` del paquete.

**Requisitos**

- **Memoria:** el servidor de Datafor arranca con un heap de Java de 2 GB que puede crecer hasta 6 GB (`-Xms2048m -Xmx6144m`). A su lado se ejecutan la base de datos PostgreSQL integrada y el agente de IA, así que cuente con **8 GB de RAM** como mínimo. Para cambiar el heap, consulte [Aumentar el límite de memoria del servidor de Datafor](/documentation/Best/Performance-Tuning/#memory-heap-size).
- **Java:** viene incluido en `bi-server\jre`. No hay que instalarlo.
- **Puertos:** `28080` (servidor web), `25432` (PostgreSQL integrado), `28081` (API del agente de IA) y `38081` (servidor MCP del agente de IA). Permita en el Firewall de Windows solo el `28080`, o solo los puertos de Nginx si Datafor funciona [detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/).

## Iniciar y detener

1. Para iniciar Datafor, haga doble clic en `start-server.bat`.

   El script inicia la base de datos PostgreSQL integrada, después el agente de IA (`ai-agent\app-console.bat start`) y, por último, el servidor web de Datafor (Tomcat) en la ventana de la consola. No cierre esa ventana: al cerrarla se detiene el servidor web.

2. Para detenerlo, haga doble clic en `stop-server.bat`. Se detienen la base de datos, el agente de IA y el servidor web.

Para reiniciar solo el agente de IA, use `ai-stop.bat` y `ai-start.bat`, en la misma carpeta. Datafor lee el secreto que comparte con el agente en `ai-agent\instance-secrets.env` y no hace falta reiniciar Datafor (consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)).

## Comprobar el agente de IA

El agente de IA está en `bi-server\ai-agent`; su API escucha en el puerto 28081 y su servidor MCP en el 38081. Ejecute en el símbolo del sistema:

```bat
curl -i http://127.0.0.1:28081/ai/health
```

`HTTP/1.1 200` indica que está listo. Con `503` todavía no puede funcionar, y el cuerpo de la respuesta dice si la causa es la base de datos, la migración del esquema o las colas de trabajo. Para configurar las funciones de IA, consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/).

## Iniciar sesión

Abra `http://<server-ip>:28080/` en un navegador. La instalación trae dos cuentas:

- **Administrador:** `admin` / `password`
- **Usuario de demostración:** `demo` / `demo`

Cambie la contraseña de `admin` en cuanto inicie sesión por primera vez (consulte [Restablecer una contraseña](/documentation/System/Users/#_6-resetting-a-password)). Cambie también la de `demo`, o elimine ese usuario si no lo necesita.

## Actualizar el sistema

Para instalar un paquete de actualización, siga [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/).
