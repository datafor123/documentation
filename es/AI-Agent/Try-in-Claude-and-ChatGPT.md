---
source: 1bef6ff2d6
title: Probar Datafor en Claude y ChatGPT
description: Conecte Claude (aplicación de escritorio, Claude Code o conector personalizado de claude.ai) o ChatGPT (aplicación de escritorio o aplicación en modo de desarrollador) a Datafor con un token personal, compruebe la conexión con unas preguntas y resuelva los errores de configuración más habituales.
---

# Probar Datafor en Claude y ChatGPT

En unos diez minutos puede estar preguntando por sus datos de Datafor desde Claude o ChatGPT. Aquí se explica qué aplicaciones sirven, cómo se configura cada una y con qué preguntas empezar. Cada pregunta se ejecuta en Datafor como una consulta gobernada, con la cuenta de usted, así que la aplicación de IA ve solo los modelos y las filas que usted ve en Datafor.

La referencia completa, con todos los clientes, ajustes y opciones de administrador, está en [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/). Con la conexión hecha, también puede pedir a la aplicación que [cree un panel](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/).

Esta página vale para Datafor 10.00 y posteriores.

## 1. Qué aplicaciones funcionan hoy

| Aplicación | Cómo se conecta | Qué necesita |
| --- | --- | --- |
| **Claude Desktop** (Windows, macOS) | La extensión de Datafor `datafor.mcpb` | Node.js 18 o posterior |
| **Claude Code** | Un comando `claude mcp add` | Nada más |
| **Aplicación de escritorio de ChatGPT** | Un servidor MCP en **Settings › Plugins › MCP** | Nada más |
| **claude.ai** (también en las aplicaciones de Claude para escritorio y teléfono) | Un conector personalizado; la conexión se confirma en una página de Datafor | Una dirección MCP pública con HTTPS |
| **ChatGPT en la web** | Una aplicación en modo de desarrollador; la conexión se confirma en una página de Datafor | Un espacio de trabajo Business, Enterprise o Edu de ChatGPT y una dirección MCP pública con HTTPS |

Las tres primeras se ejecutan en su equipo y se conectan a Datafor desde él, así que basta con que ese equipo llegue a la dirección MCP. claude.ai y ChatGPT en la web se conectan desde la nube de Anthropic y la de OpenAI: solo funcionan si el administrador ha publicado la dirección MCP de Datafor en internet por HTTPS (una dirección que empieza por `https://`, no `127.0.0.1` ni un nombre que solo se resuelve dentro de su red).

## 2. Antes de empezar

Necesita dos valores, que en los pasos siguientes se llaman `<MCP address>` y `<token>`.

1. En la consola de Datafor, abra el menú de la cuenta, arriba a la derecha, elija **Mi cuenta** y vaya a la pestaña **Tokens personales**.
2. Copie la **Dirección MCP** de la parte superior de la página. La predeterminada, `http://127.0.0.1:38081/mcp`, solo funciona en el equipo donde está instalado Datafor. Si su aplicación de IA está en otro, pida al administrador la dirección publicada.
3. Haga clic en **Nuevo token**, póngale el nombre de la aplicación (por ejemplo, `Claude Desktop` o `ChatGPT`), elija cuánto dura y confirme.
4. Copie el token en ese momento, porque se muestra **una sola vez**.

Si la página dice *Su administrador aún no ha activado los tokens personales*, pídale que los active (consulte [Activar los tokens personales](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)).

::: warning No escriba el token en un chat
El token representa a usted y todos sus permisos. Péguelo solo en la configuración de la aplicación o en su archivo de configuración, nunca en una conversación. claude.ai y ChatGPT en la web no necesitan que pegue ninguno: la conexión se confirma en una página de Datafor. Cree un token por aplicación y equipo; así podrá revocar uno sin afectar a los demás.
:::

## 3. Configurar Claude

### Claude Desktop

1. Instale Node.js 18 o posterior si todavía no lo tiene. Sin él, la extensión no arranca.
2. Descargue [datafor.mcpb](/downloads/datafor.mcpb). Si no puede descargarlo, pida al administrador la copia que hay en la instalación de Datafor (`bi-server/ai-agent/claude-extension/datafor.mcpb`).
3. En Claude Desktop, abra **Settings › Desktop app**, haga clic en **Manage** junto a **Extensions**, después en **Advanced settings › Install extension**, y elija el archivo o arrástrelo a la ventana de Claude.
4. Complete la configuración de la extensión:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Personal token** | `<token>` (solo el token, sin `Bearer`) |
   | **npx path** | Déjelo vacío. Complételo solo si Claude avisa de que no encuentra `npx`. |

5. Compruebe que la extensión está habilitada y abra una conversación **nueva**. Las que ya estaban abiertas no cargan la extensión.

Si además añade Datafor como conector personalizado de claude.ai (a continuación), el conector también estará en Claude Desktop. Deje habilitado solo uno de los dos para que Claude no vea dos veces las herramientas de Datafor.

### Conector personalizado de claude.ai

Funciona en claude.ai y, una vez añadido, también en las aplicaciones de Claude para escritorio y teléfono. Necesita una dirección MCP pública con HTTPS (sección 1).

1. En claude.ai, abra **Customize › Connectors**, haga clic en **+ Add** y después en **Add custom connector**. En un plan Team o Enterprise lo añade un propietario, con los mismos valores, en **Organization settings › Connectors** (**Add › Custom › Web**), y cada miembro hace clic después en **Connect** en **Customize › Connectors**.
2. Escriba el nombre `Datafor` y, como URL, `<MCP address>`, y haga clic en **Continue**.
3. En **Authentication**, elija **Sign in now**. En **OAuth client**, elija **Register automatically**, porque Datafor no acepta **Use Claude's published identity**. Deje vacío **Request headers**.
4. Haga clic en **Add**. En el navegador se abre una página de Datafor; si lo pide, inicie sesión. Compruebe que la página nombra a Claude y muestra la cuenta de usted, y haga clic en **Permitir**. No hace falta crear ni pegar ningún token.
5. En una conversación, haga clic en **+**, elija **Connectors** y active **Datafor**.

Datafor crea para el conector un token personal, que aparece en **Mi cuenta › Tokens personales** como *Cliente de IA · nombre de la aplicación · fecha*. El conector lo conserva hasta que vence, al cabo de un año, o pasa 90 días sin usarse; entonces Claude le pide que se conecte de nuevo y basta con otro clic en **Permitir**. Para desconectar, revoque ese token en **Mi cuenta › Tokens personales**; quitar el conector en Claude no lo revoca.

### Claude Code

Ejecute esto en un terminal, con sus dos valores:

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

Después inicie una sesión nueva de Claude Code. `claude mcp list` debe mostrar `datafor` como conectado. Un servidor añadido aquí no aparece en Claude Desktop, ni al revés.

## 4. Configurar la aplicación de escritorio de ChatGPT

La aplicación de escritorio de ChatGPT guarda sus servidores MCP en la misma configuración local que Codex. Los que añada ahí sirven para las conversaciones de la aplicación en su equipo, no para las de chatgpt.com ni para las aplicaciones del teléfono.

### Añadir Datafor en la configuración

1. En la aplicación de escritorio de ChatGPT, abra **Settings**, después **Plugins**, dentro de **Integrations**, y seleccione la pestaña **MCP**.
2. Haga clic en **Add**, arriba a la derecha, y añada un servidor MCP de tipo **Streamable HTTP** con el nombre `Datafor`. El tipo no se puede cambiar después; para cambiarlo, desinstale el servidor y añádalo otra vez.
3. Complete el formulario:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Bearer token environment variable** | Déjelo vacío. |
   | **Headers** | Haga clic en **Add header**. Clave: `Authorization`. Valor: `Bearer <token>`. |
   | **Headers from environment variables** | Déjelo vacío. |

4. Haga clic en **Save**, cierre ChatGPT por completo, ábralo de nuevo y empiece una conversación nueva.

Hay tres detalles que importan:

- **En el valor del encabezado, escriba `Bearer`, un espacio y el token.** Datafor acepta también el token solo, pero rechaza cualquier otra palabra delante.
- **Deje vacía la variable de entorno del token.** Si nombra una variable, la aplicación toma el token de ella; si esa variable no está definida en su equipo, no se envía ninguno.
- **Reinicie después de cada cambio.** Una conversación conserva la configuración con la que empezó; repetir la pregunta en la misma conversación no carga el token corregido.

### Dar más tiempo a las respuestas

La aplicación abandona una llamada a una herramienta a los 60 segundos, mientras que una pregunta con el análisis escrito por Datafor puede tardar unos tres minutos. El formulario no tiene ningún campo para esto, así que hay que indicarlo en el archivo de configuración:

1. Cierre la aplicación de escritorio de ChatGPT.
2. Abra `%USERPROFILE%\.codex\config.toml` en Windows o `~/.codex/config.toml` en macOS.
3. Busque la sección que la aplicación escribió para el servidor, por ejemplo `[mcp_servers.datafor]`, y añada `tool_timeout_sec = 600` debajo de su línea `url`.
4. Guarde y abra la aplicación de nuevo.

### O escribir la entrada completa en el archivo de configuración

En lugar de usar el formulario, puede añadir la entrada directamente a `config.toml`. Conserve el resto del archivo; si ya hay una sección `datafor`, modifíquela en lugar de añadir otra.

```toml
[mcp_servers.datafor]
url = "<MCP address>"
tool_timeout_sec = 600

[mcp_servers.datafor.http_headers]
Authorization = "Bearer <token>"
```

Guarde el archivo y reinicie la aplicación. La entrada aparece entonces también en la pestaña **MCP** de la configuración.

## 5. Configurar ChatGPT en la web

En chatgpt.com, Datafor se añade como una aplicación en **modo de desarrollador**. Está disponible en los espacios de trabajo Business, Enterprise y Edu de ChatGPT, y necesita una dirección MCP pública con HTTPS (sección 1). OpenAI cambia estos menús de sitio de vez en cuando; si algún nombre no coincide, consulte [Developer mode and MCP apps in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt), de OpenAI.

1. Un administrador del espacio de trabajo activa el modo de desarrollador en la configuración del espacio, en **Permissions & Roles › Connected Data**. En Enterprise y Edu puede autorizarlo solo a determinados miembros, que lo activan después en su propia configuración de **Apps**.
2. En la configuración, abra **Apps** y haga clic en **Create**. Escriba el nombre `Datafor` y, como URL del servidor MCP, `<MCP address>`, y elija **OAuth** como autenticación.
3. Haga clic en **Scan Tools**. Se abre una página de Datafor; si lo pide, inicie sesión, compruebe que la página nombra a ChatGPT y muestra la cuenta de usted, y haga clic en **Permitir**. Cuando aparezcan en la lista las cinco herramientas de Datafor, haga clic en **Create**.
4. La aplicación es ahora un borrador, con la marca **Dev** en su propia configuración. Para ofrecerla a todo el espacio de trabajo, un administrador la publica en **Workspace settings › Apps**. Después, cada miembro la conecta y hace clic en **Permitir** en la página de Datafor con su propia cuenta, de modo que cada uno consulta Datafor con sus permisos.

ChatGPT conserva el token que Datafor creó para él hasta que vence y entonces pide conectarse de nuevo: haga clic otra vez en **Permitir**. Si las herramientas de Datafor cambian con una actualización, un administrador hace clic en **Refresh** en la aplicación para que ChatGPT reciba la lista nueva.

## 6. Probarlo

Haga estas preguntas en orden, en una conversación nueva. Si menciona “Datafor”, la aplicación elige mejor las herramientas de Datafor.

1. **Comprobar la conexión:** “¿A qué modelos de análisis tengo acceso en Datafor?”
2. **Conocer un modelo:** “¿Qué métricas y dimensiones tiene en Datafor el modelo _nombre del modelo_, y qué tres preguntas se le podrían hacer?”
3. **Hacer una pregunta de negocio:** “En Datafor, _una métrica_ por _una dimensión_ en _un periodo_, por ejemplo el último trimestre”.
4. **Seguir preguntando:** “Ahora, por mes”. La aplicación continúa el análisis anterior; no hace falta repetir toda la pregunta.
5. **Pedir el análisis de Datafor:** “Quiero el análisis escrito por Datafor sobre ese resultado”. Tarda más, hasta unos tres minutos.
6. **Crear un informe:** “Necesito un informe de Datafor con estos resultados para el equipo de ventas”. La aplicación devuelve un enlace; ábralo, ajuste el informe en Datafor y haga clic en **Guardar**. Hasta entonces no se almacena nada en sus carpetas. Consulte [Crear paneles desde Claude y ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/).

Si la primera pregunta devuelve sus modelos, la conexión funciona. En **Mi cuenta › Tokens personales** se actualiza la hora de **Último uso** del token.

Si la aplicación pide permiso antes de usar una herramienta de Datafor, concédalo. Las herramientas consultan y leen; la única que almacena algo es la de informes, que guarda un borrador que solo usted puede abrir hasta que lo guarda en Datafor.

### Qué esperar

- **La aplicación redacta la respuesta con las filas de Datafor.** Las cifras son de Datafor y las palabras, de Claude o ChatGPT; por eso no suena igual que en la página del agente de IA. Si la aplicación calcula algo por su cuenta, debe decirlo.
- **Los avisos se transmiten.** Los supuestos, la correspondencia de miembros y los recortes llegan con el resultado, y la aplicación debe comunicarle cada uno.
- **Datafor puede preguntar.** Si un modelo o un miembro es ambiguo, la aplicación muestra las opciones; elija una y el análisis continúa.
- **Algunas preguntas se dividen.** Una que necesita varias consultas que dependen unas de otras se contesta paso a paso.
- **“Datafor no puede contestar” es un resultado, no un fallo.** Significa que la pregunta queda fuera de lo que abarca el modelo. Formúlela de otra manera o divídala.

## 7. Si no funciona

| Qué ve | Qué hacer |
| --- | --- |
| Claude Desktop no tiene las herramientas de Datafor | Abra una conversación nueva y compruebe que la extensión está habilitada y tiene un token. Si Claude arrancó antes que Datafor, desactive y active la extensión en **Settings › Desktop app › Extensions › Manage**, o reinicie Claude. |
| Claude Desktop no encuentra `npx` | Instale Node.js 18 o posterior, o indique la ruta completa de `npx` en **npx path**, en la extensión. |
| ChatGPT no tiene las herramientas de Datafor | Compruebe que Datafor está en la lista y habilitado en **Settings › Plugins › MCP**; después cierre la aplicación y ábrala de nuevo. |
| `Missing Datafor MCP authentication` o `Unsupported Authorization scheme` | Datafor no recibió ningún token válido. En la aplicación de escritorio de ChatGPT, compruebe que el valor del encabezado es `Bearer ` seguido del token y reinicie la aplicación; en Claude Code, revise el valor de `--header`. |
| 401 o error de inicio de sesión al llamar a una herramienta | El token venció o se revocó. Cree otro y actualice la aplicación. |
| No se puede conectar, o la llamada agota de inmediato el tiempo de espera | Su equipo no llega a la dirección MCP. La dirección `127.0.0.1` solo funciona en el equipo de Datafor; pida al administrador la publicada. |
| claude.ai o ChatGPT no llegan al servidor al añadir Datafor | No se puede llegar a la dirección MCP desde internet por HTTPS. Pida al administrador que la publique ([Permitir el inicio de sesión de las aplicaciones de IA en la nube](/documentation/AI-Agent/Connect-AI-Clients/#_8-3-let-cloud-ai-apps-sign-in)). |
| claude.ai da un error sobre el cliente OAuth | Quite el conector y añádalo de nuevo con **Register automatically** en **OAuth client**. |
| La página de Datafor dice que el enlace no es válido o ha vencido | La página vale 15 minutos y solo en el navegador en el que se abrió. Inicie de nuevo la conexión desde Claude o ChatGPT. |
| La página de Datafor pide pegar un token personal en lugar de mostrar **Permitir** | El servidor de Datafor todavía no tiene la página de conexión. Cree un token en **Mi cuenta › Tokens personales** y péguelo. Si la página dice después que Datafor no lo aceptó, el token se copió incompleto, venció o se revocó: cree otro. |
| La página de Datafor dice que no se pudo llegar a Datafor | Datafor está detenido o reiniciándose. Inténtelo de nuevo en un momento o consulte al administrador. |
| El conector o la aplicación pide conectarse de nuevo | El token venció o se revocó. Conéctese de nuevo y haga clic en **Permitir** en la página de Datafor. |
| La respuesta se interrumpe al cabo de un minuto, más o menos | En ChatGPT, añada `tool_timeout_sec = 600` (sección 4, *Dar más tiempo a las respuestas*). En las demás aplicaciones, aumente el tiempo de espera de las herramientas. |

Hay más casos, junto con los registros del servidor y los ajustes de administrador, en [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_6-troubleshooting).

## 8. Cuando termine

- Para que una aplicación deje de usar Datafor, revoque su token en **Mi cuenta › Tokens personales**. Deja de funcionar de inmediato, aunque una aplicación conectada puede seguir hasta un minuto más.
- En un equipo compartido, quite además la extensión (Claude Desktop), ejecute `claude mcp remove datafor` (Claude Code) o desinstale Datafor en **Settings › Plugins › MCP** (aplicación de escritorio de ChatGPT).
- Para quitar Datafor de claude.ai, elimine el conector en **Customize › Connectors**; en ChatGPT en la web, desconecte la aplicación en su configuración de **Apps**.
