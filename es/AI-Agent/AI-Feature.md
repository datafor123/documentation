---
source: 69356c1667
title: Activar las funciones de IA
description: Active el servicio del agente de IA en Configuraciones › Agente de IA › Servicio de IA, indique las URL pública e interna y compruebe que el agente se abre.
---

# Activar las funciones de IA

El servicio del agente de IA está detrás del análisis conversacional de la página del agente, del insight de IA de los paneles, de los clientes de IA conectados por MCP y de los índices de conocimiento de los modelos de análisis. Un administrador lo activa e indica sus direcciones en una sola página.

En la instalación con el paquete, el agente de IA se ejecuta en el servidor de Datafor y los navegadores llegan a él a través de Datafor:

![Los navegadores llaman a Tomcat en el puerto 28080, y Tomcat reenvía /datafor/ai a la API del agente de IA en la URL interna (de forma predeterminada, 127.0.0.1:28081/ai). El agente de IA ejecuta la API, un proceso de enrutamiento, de 1 a 8 procesos de análisis y el servidor MCP en el puerto 38081, al que los clientes de IA llegan con un token Bearer. El agente llama a Datafor en DATAFOR_URL con el encabezado X-Datafor-Agent-Secret, guarda sus datos en el PostgreSQL integrado, en el puerto 25432, y llama a los proveedores de LLM y de embedding. Datafor lee el mismo DATAFOR_AGENT_SECRET de ai-agent/.env o de instance-secrets.env](./images/ai-agent-deployment-topology.svg)

## 1. Abrir la configuración del servicio de IA

1. Inicie sesión en Datafor con una cuenta de administrador.
2. Vaya a **Configuraciones › Agente de IA › Servicio de IA**.

La página tiene una sola sección, **Conexión del servicio**, y el botón **Guardar** al final.

## 2. Activar el servicio

Active **Activar el agente de IA**. Mientras esté desactivado, Datafor no muestra **Agente AI** en la navegación izquierda ni la tarjeta del agente en **Inicio**.

Además, cada usuario necesita acceso a la IA. Se da en **Usuarios**, con el interruptor **Agente de IA** de la lista (en el formulario del usuario, **Activar AI Agent**). Quien no lo tiene y hace clic en **Agente AI** ve *Póngase en contacto con el administrador para habilitar la IA para este usuario* y sigue en la misma página.

## 3. Indicar las direcciones del servicio

| Campo | Texto de ayuda en la página | Qué indicar |
| --- | --- | --- |
| **URL pública** | *Dirección que usan los navegadores para acceder al agente de IA.* | La URL a la que llegan los navegadores de los usuarios. |
| **URL interna** | *Dirección que usa el servidor de Datafor para llamar al agente de IA; normalmente igual a la URL pública.* | La misma que la pública, salvo que el servidor de Datafor tenga que usar una ruta privada distinta. |

En la instalación con el paquete, con el agente de IA en el servidor de Datafor, los dos campos pueden quedar vacíos. Los navegadores usan entonces la **URL del sitio** (**Configuraciones › Acceso e integración › Dirección del sitio**) seguida de `ai`, por ejemplo `https://bi.example.com/datafor/ai`, y el servidor de Datafor llama al agente en `http://127.0.0.1:28081/ai`. Indique en **URL del sitio** la dirección que abren los usuarios: con la que viene de fábrica, `http://localhost:28080/datafor/`, el agente de IA solo funciona si Datafor se abre en un navegador del propio servidor. Consulte [Dirección del sitio](/documentation/System/Site-Address/). El texto `http://localhost:28080/datafor/ai` que se ve en los campos es un ejemplo, no un valor que haya que copiar en todos los entornos.

## 4. Guardar y comprobar

1. Haga clic en **Guardar**. El botón solo está disponible después de cambiar algún valor.
2. Haga clic en **Agente AI** en la navegación izquierda, justo debajo de **Inicio**.
3. Compruebe que la página del agente se carga y que su barra de herramientas muestra **Nuevo chat**, **Historial**, **Connect AI**, **Preguntas frecuentes**, **Operaciones** y **LLM**. Los tres últimos, **Preguntas frecuentes**, **Operaciones** y **LLM**, los ven solo los administradores.

Después:

- Asigne las etapas de LLM y el modelo de embedding: [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/).
- Revise los índices de conocimiento de sus modelos de análisis: [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- Si muchos usuarios van a preguntar al mismo tiempo, siga [Atender muchas preguntas a la vez](/documentation/AI-Agent/Managing-High-Concurrency/). El número de procesos de análisis se configura en el servidor, en el archivo `.env` del agente instalado; los ajustes de esta página no cambian la capacidad.

## 5. Agente de IA en otro servidor

Si el agente de IA se ejecuta en otro servidor, o en cualquier lugar que no sea la carpeta `ai-agent` del paquete situada junto a la carpeta `pentaho-solutions` de Datafor, haga también lo siguiente:

1. Indique las direcciones de ese servidor en **URL pública** y **URL interna**.
2. Dé al agente de IA y al servidor de Datafor el mismo secreto compartido, para que los usuarios que no son administradores puedan usar los modelos configurados en Datafor. Consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| **Agente AI** no aparece en la navegación izquierda | Que **Activar el agente de IA** esté activado y guardado. |
| Un usuario ve *Póngase en contacto con el administrador para habilitar la IA para este usuario* | Actívele el acceso a la IA en **Usuarios**. |
| El agente de IA no se abre | Que el navegador llegue a la **URL pública** configurada. |
| La página se carga, pero fallan las solicitudes de IA del servidor | La **URL interna** y la conexión de red entre los servidores. |
| **Guardar** no está disponible | El formulario no tiene cambios sin guardar. |
| Los administradores pueden usar las funciones de IA y los demás usuarios reciben errores del modelo | Falta el secreto compartido o no es el mismo en el agente de IA y en Datafor. Consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/). |
| El agente de IA se carga, pero el título de progreso no cambia hasta que aparece la respuesta | Datafor está detrás de un proxy inverso que almacena en búfer el flujo del agente. Desactive el búfer para `/datafor/ai/` como se explica en [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/). |
