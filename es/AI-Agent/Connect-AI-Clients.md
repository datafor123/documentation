---
source: 3558065d56
title: Conectar clientes de IA (MCP)
description: Pregunte a Datafor desde Claude, claude.ai, ChatGPT, Codex, Cursor y otros clientes MCP con sus propios permisos, inicie sesión con un token personal de Mi cuenta y, si es administrador, prepare el servidor.
---

# Conectar clientes de IA (MCP)

Datafor incluye un servidor MCP (Model Context Protocol) para preguntar por los datos desde el asistente de IA que ya usa: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor, VS Code, Cherry Studio o cualquier agente compatible con MCP. Cada pregunta se ejecuta en Datafor como una consulta gobernada, con la cuenta de usted. El cliente de IA ve solo los modelos de análisis y los datos que usted ve en Datafor.

De forma predeterminada, Datafor devuelve las filas del resultado, la consulta de la que salen y los avisos que correspondan, y el cliente de IA redacta la respuesta a partir de esas filas. Datafor le indica que no cambie nunca un valor y que señale como propio todo lo que calcule por su cuenta.

Esta página vale para Datafor 10.00 y posteriores.

Para una primera prueba rápida en Claude o ChatGPT, empiece por [Probar Datafor en Claude y ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

## 1. Qué puede hacer el cliente de IA

Una vez conectado, el cliente dispone de cinco herramientas de Datafor:

| Herramienta | Qué hace |
| --- | --- |
| `list_models` | Muestra la lista de los modelos de análisis que usted puede consultar, con búsqueda y paginación. |
| `explore_model` | Describe un modelo tal como usted puede verlo: sus métricas, dimensiones y campos de tiempo, y las métricas de la biblioteca de métricas vinculadas a él (sección `governed_metrics`: definición, unidad, si un valor más alto es mejor, dimensiones sugeridas). Con `values`, en cambio, enumera los miembros de hasta ocho campos, por ejemplo las regiones o los canales que usted puede ver; `value_search` los limita por texto. |
| `ask_datafor` | Hace una pregunta en lenguaje natural y devuelve las filas del resultado, la consulta, los avisos y un `analysis_context_id` para seguir preguntando. También sirve para contestar cuando Datafor pide una aclaración. |
| `compose_report` | Crea un informe de Datafor con los resultados de llamadas anteriores a `ask_datafor` y devuelve un enlace para abrirlo. Consulte [Crear un informe a partir de la conversación](#build-a-report-from-the-conversation). |
| `describe_report` | Lee la estructura de un informe que usted puede abrir, buscado por nombre, enlace o ruta: las pestañas, los componentes con sus métricas y agrupaciones, los valores actuales de los filtros y el tema. No devuelve datos. |

`generate_sample_questions` se eliminó en la versión 10.03: los clientes redactan ellos mismos las preguntas de ejemplo con lo que devuelve `explore_model`.

- **Los mismos permisos que en Datafor.** Un modelo que usted no puede abrir en Datafor no aparece en la lista, y las políticas de filas se aplican como siempre.
- **Nada cambia en Datafor sin usted.** Las herramientas consultan y leen. `compose_report` guarda un borrador de informe que solo usted puede abrir y que se convierte en informe cuando lo guarda en Datafor. No se pueden construir índices, modificar modelos ni hacer otras tareas de administración.
- **Sin acceso en bruto.** El cliente no recibe SQL, MDX, respuestas internas del servidor ni datos de otros usuarios.
- **Las respuestas las redacta el cliente.** Por eso no suenan igual que las de la página del agente de IA. Si quiere el análisis que escribe el propio Datafor, dígalo: el cliente pregunta entonces con `detail: "insight"` (véase la sección 5).

## 2. Crear su token personal

Los clientes de IA inician sesión en Datafor con un **token personal**. El token representa a usted y sus permisos: contiene solo su nombre de usuario y una fecha de vencimiento, no sus roles, de modo que quien entra con él tiene los permisos que usted tenga en Datafor en ese momento. No contiene nunca su contraseña, vence y se puede revocar por separado.

1. En la consola, abra el menú de la cuenta, arriba a la derecha, elija **Mi cuenta** y vaya a la pestaña **Tokens personales**.
2. Fíjese en la **Dirección MCP** de la parte superior. El mensaje *Esta dirección solo funciona en el equipo donde está instalado Datafor…* significa que el servidor atiende solo a ese equipo; para conectarse desde otro, el administrador tiene que publicar una dirección (sección 8.2). *No hay una dirección pública configurada…* significa que el administrador abrió el servidor a la red sin indicar una dirección pública; si no logra conectarse, pídale la dirección MCP pública.
3. Haga clic en **Nuevo token**, póngale un nombre (por ejemplo, el del cliente en el que lo va a usar), elija cuánto dura (7, 30, 90 o 180 días, hasta el máximo que haya fijado el administrador y nunca más de 365) y confirme.
4. El token se muestra **una sola vez**. Cópielo en ese momento y péguelo en el cliente como se explica en la sección 3.

La página enumera todos los tokens que ha creado, con su nombre, las fechas de creación y vencimiento, el último uso y el estado:

| Estado | Significado |
| --- | --- |
| **Activo** | El token funciona. Solo los tokens activos tienen **Revocar**. |
| **Caducado** | Pasó su fecha de vencimiento |
| **Inactivo** | Lleva 90 días seguidos sin usarse (o no se usó en los 90 días posteriores a su creación). No se recupera; cree uno nuevo. |
| **Revocado** | Lo revocó usted o un administrador |

Los tokens vencidos, inactivos y revocados desaparecen de la lista a los 90 días. Si cambia de equipo o sospecha que un token se ha filtrado, haga clic en **Revocar** en su fila y cree otro. Un token revocado deja de funcionar de inmediato, y las sesiones abiertas con él terminan. Un cliente de IA conectado por MCP puede seguir funcionando hasta un minuto, porque el servidor MCP guarda en caché las comprobaciones de tokens durante 60 segundos; los demás nodos de un clúster se ponen al día también en un minuto.

| La página dice | Qué significa |
| --- | --- |
| *Su administrador aún no ha activado los tokens personales.* | El servidor no admite que los usuarios creen tokens. Pida al administrador que lo active (sección 8.1). Sin ellos, el cliente de IA no se puede conectar. |
| *Esta sesión se inició con un token…* | Abrió la consola con un token. Inicie sesión con su cuenta para crear o revocar tokens. |
| No hay dirección MCP | La consola no llega al servicio del agente de IA, o el canal MCP está desactivado (sección 8.4). |

En las secciones siguientes, `<MCP address>` y `<token>` representan estos dos valores.

## 3. Configurar el cliente de IA

### Claude Desktop

Claude Desktop se conecta con la extensión de Datafor, `datafor.mcpb`. Necesita Node.js 18 o posterior, porque la extensión ejecuta `npx`, que en el primer arranque descarga el paquete `mcp-remote`.

1. Descargue [datafor.mcpb](/downloads/datafor.mcpb). El mismo archivo está en todas las instalaciones de Datafor, en `bi-server/ai-agent/claude-extension/datafor.mcpb` del equipo de Datafor; si no puede descargarlo, pida esa copia al administrador. Un único archivo sirve para Windows y macOS.
2. En Claude Desktop, abra **Settings › Desktop app**, haga clic en **Manage** junto a **Extensions**, después en **Advanced settings › Install extension**, y elija el archivo. También puede arrastrarlo a la ventana de Claude.
3. Complete la configuración de la extensión:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>`. Valor predeterminado: `http://127.0.0.1:38081/mcp`. |
   | **Personal token** | `<token>`. |
   | **npx path** | Normalmente vacío. Indique la ruta completa solo si Claude no encuentra `npx`. |

4. Abra una conversación **nueva** (las que ya estaban abiertas no cargan la extensión) y pregunte: “¿A qué modelos de análisis tengo acceso en Datafor?”.

Si Claude Desktop arranca antes que Datafor, la extensión sigue intentando la primera conexión durante unos dos minutos y medio. Sin token no se inicia, y escribe el motivo en su registro. Para actualizarla, desinstale primero la versión anterior e instale después la nueva.

### Claude Code

Ejecute este comando en un terminal con sus dos valores y abra Claude Code de nuevo:

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

`claude mcp list` debe mostrar el servidor como conectado. Claude Code y Claude Desktop tienen configuraciones separadas: un servidor añadido con `claude mcp add` no aparece en las conversaciones de Claude Desktop, ni al revés.

### Codex y la aplicación de escritorio de ChatGPT (aplicación de escritorio, CLI y extensión del IDE)

1. Abra la configuración de usuario de Codex: `~/.codex/config.toml` en macOS y Linux, `%USERPROFILE%\.codex\config.toml` en Windows, o el `config.toml` de `$CODEX_HOME` si esa variable está definida.
2. Añada esta sección y deje el resto del archivo como está. Si ya hay un servidor `datafor`, modifique su sección en lugar de añadir otra.

   ```toml
   [mcp_servers."datafor"]
   url = "<MCP address>"
   tool_timeout_sec = 600

   [mcp_servers."datafor".http_headers]
   "Authorization" = "Bearer <token>"
   ```

3. Guarde, reinicie Codex, abra una conversación nueva y pregunte: “¿A qué modelos de análisis tengo acceso en Datafor?”.

La aplicación de escritorio, la CLI y la extensión del IDE de un mismo equipo comparten esta configuración, y también los servidores MCP de la aplicación de escritorio de ChatGPT (**Settings › Plugins › MCP**). Escriba el valor del encabezado como `Bearer ` seguido del token; también se acepta el token solo. Codex se conecta directamente al servidor HTTP, sin extensión, sin Node.js y sin `codex mcp login`. Con `tool_timeout_sec = 600` hay tiempo para los análisis más lentos. En la CLI, `codex mcp list` muestra la configuración y `/mcp`, el estado de la conexión. Las tareas de Codex en la nube no leen la configuración de su equipo.

### Conectores personalizados de claude.ai y aplicaciones de ChatGPT

claude.ai (y sus conectores personalizados en las aplicaciones de Claude para escritorio y teléfono) y ChatGPT en la web se conectan desde la nube de Anthropic y la de OpenAI, no desde su equipo. Como no pueden enviar un encabezado fijo distinto para cada usuario, inician sesión por OAuth:

1. Usted añade Datafor con `<MCP address>`. Solo funciona si la dirección está publicada en internet por HTTPS (sección 8.3).
2. La aplicación se registra por sí misma en Datafor y abre una página de Datafor en el navegador. Si no tiene la sesión iniciada en Datafor, la inicia primero (el inicio de sesión único funciona como siempre) y vuelve a esa página automáticamente.
3. La página indica el nombre de la aplicación, el sitio al que volverá y la cuenta con la que tiene la sesión iniciada. Haga clic en **Permitir**. Datafor crea un token personal para la aplicación y se lo entrega; usted no crea, copia ni pega nada. **Cancelar** interrumpe la conexión.

La aplicación conserva el token hasta que vence (un año) o pasa 90 días sin usarse, y entonces pide conectarse de nuevo: haga clic otra vez en **Permitir**. El token aparece en **Mi cuenta › Tokens personales** como *Cliente de IA · nombre de la aplicación · fecha*; si lo revoca ahí, la aplicación queda desconectada. Al conectar una aplicación ya conectada se reemplaza la conexión, y la página lo advierte: *… ya está conectado a Datafor. Al permitir se reemplaza esa conexión y se revoca el token que tenía.*

Los usuarios de un inquilino se conectan con la misma dirección e inician sesión en su propio inquilino. Si no tienen la sesión iniciada, Datafor los envía a la página de inicio de sesión del último inquilino en el que entraron; en la de la plataforma ven *Usuarios de un inquilino: inicien sesión primero en la dirección de su inquilino y vuelvan a conectar desde su cliente de IA.*

Si la página pide pegar un token personal, el servidor de Datafor todavía no tiene la página de conexión, porque es de una versión anterior a la del servidor MCP. Cree un token como en la sección 2 y péguelo. Para abrir esa página a propósito, añada `?manual=1` a la dirección de inicio de sesión.

- **claude.ai:** **Customize › Connectors › + Add › Add custom connector**, con la URL `<MCP address>`, la autenticación **Sign in now**, el cliente OAuth **Register automatically** (Datafor no acepta la identidad publicada de Claude) y sin encabezados de solicitud. En los planes Team y Enterprise, un propietario añade el conector en **Organization settings › Connectors** y cada miembro se conecta con su propia cuenta de Datafor.
- **ChatGPT:** una aplicación en modo de desarrollador, disponible en los espacios de trabajo Business, Enterprise y Edu: **Apps › Create**, con la URL del servidor MCP `<MCP address>` y la autenticación **OAuth**; después, **Scan Tools** y **Create**. Un administrador la publica en el espacio de trabajo y cada miembro se conecta con su propia cuenta de Datafor.

Las instrucciones paso a paso están en [Probar Datafor en Claude y ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

### Cursor, VS Code, Cherry Studio y otros clientes con configuración JSON

Pegue esto en el archivo de configuración MCP del cliente (la documentación del cliente dice dónde está) y reinícielo:

```json
{
  "mcpServers": {
    "datafor": {
      "type": "http",
      "url": "<MCP address>",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

Si el cliente corta pronto las llamadas a herramientas, aumente su tiempo de espera. Una pregunta suele tardar menos de un minuto; con el análisis escrito por Datafor, unos tres.

### Cualquier agente compatible con MCP

Puede conectarse cualquier cliente que hable MCP sobre Streamable HTTP: la dirección del servidor es `<MCP address>` y el encabezado de la solicitud, `Authorization: Bearer <token>`. Escriba el token solo en la configuración o en el almacén de secretos del cliente, nunca en un chat. Al conectarse, el agente recibe de Datafor las notas de uso como instrucciones del servidor (fijar primero el modelo, explorar los que no conozca, preguntar paso a paso, pasar el contexto en las preguntas de seguimiento, respetar las cifras de Datafor), así que no hay que pegar ningún prompt.

## 4. Comprobar la conexión

Haga estas tres preguntas en orden. Si las tres devuelven resultados, la conexión funciona de principio a fin:

1. “¿A qué modelos de análisis tengo acceso en Datafor?”
2. “¿Qué métricas y dimensiones tiene en Datafor el modelo _nombre del modelo_, y qué preguntas se le podrían hacer?”
3. “Con Datafor, quiero analizar lo siguiente: _una pregunta de negocio que le interese_.”

En **Mi cuenta › Tokens personales** se actualiza la hora de **Último uso** del token.

## 5. Preguntar desde un cliente de IA

- **Un paso cada vez.** Haga preguntas que se contesten con una sola consulta: una métrica, las dimensiones y el periodo. Las preguntas complejas debe dividirlas en esos pasos el propio cliente.
- **El modelo es opcional.** Indique cuál es si lo sabe. Si no, Datafor elige uno entre sus modelos y las vinculaciones de la biblioteca de métricas, o le pide que elija; el cliente debe decirle qué modelo respondió (`data.resolved_model`).
- **Las preguntas de seguimiento conservan el contexto.** “Ahora por mes” o “solo East” continúan el análisis anterior; el cliente devuelve el `analysis_context_id` del paso del que se parte, que puede ser cualquiera de los anteriores.
- **Conteste a las aclaraciones.** Cuando Datafor necesita una elección, el cliente muestra las opciones; elija una y el análisis continúa.
- **Los avisos se transmiten.** Los supuestos, la correspondencia de miembros, las partes omitidas y los recortes llegan como avisos, y el cliente tiene que comunicarle cada uno.
- **Las previsiones y las causas pasan primero por Datafor.** El cliente transmite lo que responde Datafor y solo va más allá si usted lo pide, señalando el cálculo como propio.
- **Datos o análisis escrito.** La opción predeterminada (`detail: "data"`) devuelve las filas, la consulta y los avisos; Datafor no escribe ningún análisis ni propone preguntas de seguimiento. Con `detail: "insight"`, Datafor redacta además su propio análisis, puede ejecutar varias consultas si la pregunta es compleja y puede tardar unos tres minutos. Hay que pedirlo expresamente.
- **Límite de filas.** Un resultado devuelve hasta 200 filas de forma predeterminada. Si pide más, el cliente pasa `max_rows`, con un máximo de 1000.
- **Los análisis largos se recogen después.** Si la respuesta no está lista dentro del tiempo de espera (200 segundos de forma predeterminada), la llamada devuelve `pending` con un `run_id`, y el cliente recoge la respuesta con otra llamada que lleva solo ese `run_id`. Mientras tanto, el análisis sigue en marcha.
- **Las notas de la biblioteca de métricas llegan como avisos.** Cuando un resultado usa una medida vinculada a una métrica de la biblioteca, sus notas acompañan a las filas como avisos con el código `metric_definition.<kind>`, también en el modo predeterminado: `draft` (la definición no está certificada), `drift` (la fórmula del modelo contradice la definición), `stale_version` y `stale_impl` (la definición o la implementación cambió y no se ha vuelto a comparar), `uncertain` (la comparación no llegó a un veredicto) y `grain_uncertified` (una agrupación queda fuera de la granularidad válida de la métrica). El cliente las transmite como cualquier otro aviso. Lo que significa cada una para quien lee la respuesta está en [Lea las notas de gobierno de la respuesta](/documentation/AI-Agent/Improving-Answer-Quality/#_1-2-read-the-governance-notes-in-an-answer).
- **Se puede sugerir otro modelo.** Cuando una pregunta de seguimiento necesita algo que no está en el modelo de la conversación, la respuesta enumera hasta tres modelos que sí lo tienen (`data.model_handoff.options`). Si hay uno, el cliente pregunta de nuevo con él; si hay varios, le deja elegir. Debe decirle qué modelo respondió y por qué.
- **Se avisa del rango de fechas de los datos.** Si una comparación va más allá de la última fecha con datos, o el periodo queda fuera de ellos, un aviso indica la fecha en la que terminan o empiezan. Si a la métrica que usted nombró se respondió con una medida de otro nombre, un aviso menciona las dos.

### Crear un informe a partir de la conversación

En [Crear paneles desde Claude y ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/) hay un ejemplo completo, lo que se puede pedir y consejos.

Pida al cliente que convierta las respuestas en un informe, por ejemplo: *Necesito un informe de una página con estos resultados para los gerentes regionales*. Puede que antes pregunte quién lo va a leer y en qué debe centrarse. Después llama a `compose_report` con los `run_id` de los resultados, por orden de importancia, y un título, y Datafor devuelve un enlace:

1. Abra el enlace (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). Datafor crea el informe en el editor a partir del borrador: *Creando el informe a partir de los resultados de la IA…*. Si el navegador lo pide, inicie sesión antes.
2. Ajústelo y haga clic en **Guardar**. El nombre de archivo propuesto es el título. Hasta que lo guarde, el informe existe solo como borrador en el agente de IA: si cierra la pestaña, no queda nada en sus carpetas, y el enlace vuelve a abrir el borrador.
3. Para cambiar un informe guardado, pídaselo al cliente en la misma conversación. Llama otra vez a `compose_report` con el mismo borrador, y el enlace abre su informe guardado con el cambio aplicado: *Cambios de IA aplicados a este informe: 1 actualizados, 1 añadidos, 0 eliminados. Guarde el informe para conservarlos.* Los componentes que no cambiaron conservan las modificaciones de usted, y los que añadió siguen ahí.

- **Solo resultados calculados por Datafor.** El informe se crea con los resultados de sus propias llamadas a `ask_datafor` en la conversación, no con números que haya escrito el cliente. Cada componente ejecuta su propia consulta gobernada al abrir el informe, así que muestra los datos actuales según los permisos de quien lo lee.
- **Qué puede contener.** Tarjetas de KPI, unos 40 tipos de gráfico (columnas, líneas, pastel, combinado, cascada, mapa de calor, mapa, Sankey, indicador, bullet, diagrama de caja…), tablas dinámicas, jerárquicas y simples, texto con valores tomados de los datos, filtros, selectores de métrica, pestañas y páginas, hasta 24 elementos por página y 8 páginas. Un gráfico que no encaja con su resultado se rechaza con el motivo, por ejemplo *A pie shows at most 12 slices; use bar.*, y el cliente lo corrige.
- **Tema.** `compose_report` admite `theme.preset`, uno de los temas de informe: `simple` (página gris claro, tarjetas blancas, bordes finos), `business` (bandas de título azul marino), `teal` (tarjetas sin borde y con sombra), `warm` (página crema, tablas con líneas), `soft` (grises suaves; **Suave** en el editor), `dark`, `tech` (azul oscuro con toques cian, para pantallas de pared; **Azul tecnológico** en el editor) y `graphite` (gris carbón con toques ámbar). Sin él, un informe nuevo es `simple`, y la revisión de un informe guardado conserva el tema que tiene. `describe_report` devuelve el tema de un informe existente, de modo que un cliente puede crear otro con el mismo aspecto. El tema **Clásico** no se puede elegir aquí. El color de acento, la paleta y los ajustes de estilo sueltos que envíe el cliente se aplican sobre el tema.
- **Vista previa.** Los clientes que pueden mostrar imágenes pueden pedir una del informe, dibujada por el servicio de renderizado, antes de que usted lo abra. En Claude Desktop, la imagen y el botón **Open in Datafor** aparecen en la conversación.
- **Los borradores son privados.** Un borrador solo lo puede abrir quien lo creó. Los demás, y quien abra el enlace de un borrador eliminado, ven *No se pudo abrir este borrador de informe de IA: no existe, fue reemplazado o no tiene acceso.* Para guardar se necesita el permiso habitual para guardar informes en esa carpeta.

### Qué puede decir una respuesta

| Estado | Significado | Qué debe hacer el cliente |
| --- | --- | --- |
| `ok` | La consulta se ejecutó y devolvió sus filas. | Redactar la respuesta a partir de las filas y transmitir los avisos. |
| `partial` | Una parte de la pregunta no se pudo contestar, por ejemplo una comparación que no se pudo calcular. | Responder con lo que hay y decir qué falta. |
| `clarification_needed` | Datafor necesita que usted elija algo, como el modelo o un miembro. | Mostrar el mensaje y las opciones, y contestar con lo que usted elija. |
| `needs_split` | La pregunta necesita varias consultas que dependen unas de otras. No es un error. | Dividirla y hacer las partes de una en una. |
| `unsupported` | La pregunta queda fuera de lo que el modelo puede contestar. | Transmitir el mensaje de Datafor y no contestar con conocimientos generales. |
| `pending` | La respuesta no estaba lista dentro del tiempo de espera (`MCP_ASK_TIMEOUT_SECONDS`, 200 segundos de forma predeterminada). El análisis sigue en marcha. | Llamar de nuevo a `ask_datafor` solo con el `run_id` de la respuesta, sin la pregunta. |
| `error` | La llamada falló. | Reintentar una sola vez, y solo si la respuesta dice que se puede; si no, comunicar el error. |

## 6. Solución de problemas

| Síntoma | Causa y solución |
| --- | --- |
| **Tokens personales** muestra *Su administrador aún no ha activado los tokens personales.* | El servidor no admite que los usuarios creen tokens. El administrador lo activa en la configuración de JWT (sección 8.1). |
| Claude Desktop no muestra las herramientas de Datafor | Abra una conversación nueva; compruebe que la extensión está habilitada y tiene un token. Si Claude arrancó antes que Datafor y se agotaron los intentos, desactive y active la extensión en **Settings › Desktop app › Extensions › Manage**, o reinicie Claude. |
| Claude Desktop no encuentra `npx` | Instale Node.js 18 o posterior, o indique la ruta completa en **npx path**, en la extensión. |
| Codex no muestra las herramientas de Datafor | Compruebe que la sección está en el `config.toml` de usuario que Codex usa de verdad, guarde, reinicie Codex y compruebe que se llega a la dirección MCP. |
| Codex avisa de una sección duplicada | Un nombre de servidor solo puede aparecer una vez. Modifique la sección `datafor` existente y conserve los demás servidores. |
| `Missing Datafor MCP authentication` o `Unsupported Authorization scheme` | El servidor no recibió ninguna credencial válida: falta el token, o en el encabezado lleva delante una palabra distinta de `Bearer`. Envíe `Authorization: Bearer <token>`. |
| claude.ai o ChatGPT no llegan al servidor al añadir Datafor | La dirección MCP no está publicada en internet por HTTPS, o el proxy inverso no reenvía las rutas de inicio de sesión (sección 8.3). |
| claude.ai da un error sobre el cliente OAuth | El conector se añadió con **Use Claude's published identity**. Quítelo y añádalo de nuevo con **Register automatically**. |
| La página de conexión de Datafor dice que el enlace no es válido o ha vencido | La página vale 15 minutos y solo en el navegador en el que se abrió. Inicie de nuevo la conexión desde la aplicación. |
| La página de conexión dice que los tokens personales no están activados | El servidor no admite que los usuarios creen tokens. El administrador lo activa en la configuración de JWT (sección 8.1). |
| La página de conexión dice que la sesión se inició con un token | Abrió Datafor con un token. Inicie sesión con su cuenta y empiece otra vez la conexión. |
| Aparece una página que pide un token personal en lugar de **Permitir** | El servidor de Datafor es de una versión anterior a la del servidor MCP, o los dos no comparten el mismo secreto. `mcp-server.log` dice cuál es el caso (sección 8.3). Mientras tanto, puede conectarse pegando un token. |
| La página en la que se pega el token no lo acepta | El token se copió incompleto, venció o se revocó: cree otro. Si la página dice que no se pudo llegar a Datafor, el servidor MCP no lo encuentra en `DATAFOR_URL`. |
| 401 o error de inicio de sesión al llamar a una herramienta | El token venció, se revocó o es incorrecto, o la cuenta está deshabilitada. Cree un token nuevo y actualice la configuración del cliente. |
| `password_auth_disabled` | El cliente todavía envía encabezados con usuario y contraseña. Cámbielo a un token personal (sección 8.4). |
| `421 Invalid Host header` | Se llega al servidor con un nombre de host que no está en `MCP_ALLOWED_HOSTS` (sección 8.2). |
| No se puede conectar o la llamada agota el tiempo de espera | El servidor MCP no está en marcha, o la dirección solo funciona en el equipo de Datafor. Consulte al administrador. |
| El enlace del informe abre un informe en blanco con *No se pudo abrir este borrador de informe de IA…* | El borrador es de otro usuario, lo reemplazó una llamada posterior o lo eliminó la configuración de retención. Pida al cliente que cree el informe otra vez. |
| El enlace del informe apunta a `127.0.0.1` o a un host equivocado | **Configuraciones › Acceso e integración › Dirección del sitio** no está definida. Ponga la dirección que abren los usuarios (consulte [Dirección del sitio](/documentation/System/Site-Address/)). |
| `compose_report` da un error de la vista previa | El borrador se creó; solo falló la imagen. *Render service is not running* o *browser unavailable* significa que hay que reiniciar el servicio de renderizado en el servidor de Datafor. Abra el enlace sin la imagen. |
| Claude Desktop no muestra la imagen del informe | Después de actualizar, desactive y active una vez la extensión de Datafor en **Settings › Desktop app › Extensions**. |
| Una pregunta sobre una tienda o una región concreta pierde el filtro o no se puede contestar | El índice de conocimiento del modelo no está construido o no está al día. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/). |
| La respuesta dice que Datafor no puede contestar | Es un límite de lo que admite, no un fallo. Formule la pregunta de otra manera o divídala. |

La extensión de Claude Desktop escribe su registro en `%LOCALAPPDATA%\Claude\logs\mcp-server-Datafor.log` (en algunas versiones, en `%APPDATA%\Claude\logs\`). Si falla la conexión, mire primero las últimas líneas. El registro del servidor es `ai-agent/logs/mcp-server.log` (y `mcp-server-err.log`), en el servidor de Datafor.

## 7. Seguridad

- Un token personal representa a usted y todos sus permisos. Guárdelo solo en la configuración de su cliente de IA; no lo pegue en un chat, no lo suba a un repositorio de código ni se lo envíe a nadie. En un equipo compartido, borre la configuración cuando termine.
- Use un token distinto para cada cliente y cada equipo; así, una filtración afecta a uno y no a todos.
- Haga clic en **Permitir** en la página de conexión de Datafor solo si usted mismo inició la conexión desde claude.ai o ChatGPT, y compruebe el nombre de la aplicación y el sitio al que la página dice que volverá. La aplicación recibe un token y actúa con sus permisos hasta que el token vence o usted lo revoca. Al quitar el conector en la aplicación no se revoca el token; revóquelo en **Mi cuenta › Tokens personales**.
- Si un token puede haberse filtrado, revóquelo en **Mi cuenta › Tokens personales** y cree otro. La revocación surte efecto de inmediato y termina las sesiones abiertas con el token; los clientes MCP y los demás nodos de un clúster se ponen al día en un minuto. Un administrador puede además anular de una vez todos los tokens de una configuración cambiando su clave (sección 8.1).

## 8. Para administradores

### 8.1 Activar los tokens personales

Los clientes de IA se conectan con tokens personales, que los propios usuarios crean cuando usted lo permite. En **Configuraciones › Acceso e integración › Tokens de inserción (JWT)**, cree una configuración para ello:

| Campo | Valor |
| --- | --- |
| **Nombre de configuración** | Por ejemplo, `ai-connect`. |
| **Clave de acceso**, **Algoritmo de firma** | Una clave de al menos 32 caracteres aleatorios, con un algoritmo HMAC como `HS256`. |
| **Periodo de validez** | La duración máxima que puede elegir un usuario, en días, horas o segundos, por ejemplo 90 días. La página **Tokens personales** ofrece duraciones más cortas hasta ese valor. Un token personal no dura nunca más de un año: un valor mayor cuenta como un año, y los tokens de clientes de IA reciben siempre el valor completo. |
| **Crear una cuenta en el primer inicio de sesión** | Desactivado. Está en **Configuración avanzada**. |
| **Permitir crear tokens de acceso personales** | Activado. |
| **Compartir con todos los inquilinos** | Aparece en el inquilino predeterminado cuando la opción anterior está activada. Márquelo para que los usuarios de cualquier inquilino sin configuración propia creen tokens personales con esta; esos tokens solo inician sesión en el inquilino de su dueño. |

Los demás campos se explican en [JSON Web Token (JWT)](/documentation/System/JWT/). Un token creado con esta configuración lleva solo el nombre de usuario y el vencimiento; los roles y los permisos de fila se leen de Datafor en cada inicio de sesión.

Sea cual sea su vencimiento, un token personal que pasa 90 días seguidos sin usarse deja de funcionar (estado **Inactivo**). El uso se registra una vez por hora, así que un cliente de uso diario nunca llega a ese caso.

Al cambiar la **Clave de acceso** de la configuración, dejan de valer de inmediato todos los tokens emitidos con ella. Los tokens sueltos los revoca cada usuario en **Mi cuenta › Tokens personales**.

### 8.2 Permitir la conexión desde otros equipos

De forma predeterminada, el servidor MCP escucha en `127.0.0.1:38081`, y solo pueden conectarse los clientes de IA del equipo de Datafor. Acepta los nombres de host de `MCP_ALLOWED_HOSTS` y envía cada llamada a `ask_datafor`, con el inicio de sesión del propio usuario, a través de `/datafor/ai`, en Datafor:

![Los clientes de IA se conectan a la dirección MCP que muestra la página Tokens personales (MCP_PUBLIC_URL) con un token personal Bearer; el servidor MCP, en el puerto 38081, comprueba el host con MCP_ALLOWED_HOSTS y envía ask_datafor a través de /datafor/ai, en Tomcat, a la API del agente de IA, en el puerto 28081](./images/ai-agent-deployment-topology.svg)

Estas claves se definen en `.env`, en la carpeta del agente de IA (`bi-server/ai-agent/.env`). Desde la versión 10.03, el archivo se crea en el primer arranque a partir de `.env.example`, que contiene estas claves comentadas: quite el `#` y escriba el valor. Para ver el valor que usa de verdad un proceso, mire la tabla de configuración del principio de su registro, en `ai-agent/logs/`; indica de dónde sale cada valor y oculta los secretos. Las claves son:

| Clave | Valor predeterminado | Para qué sirve |
| --- | --- | --- |
| `MCP_HTTP_HOST` | `127.0.0.1` | Dirección en la que escucha. Ponga `0.0.0.0` para escuchar en la red, o deje `127.0.0.1` si hay un proxy inverso en el mismo equipo. |
| `MCP_HTTP_PORT` | `38081` | Puerto en el que escucha. |
| `MCP_ALLOWED_HOSTS` | vacío | Valores del encabezado `Host` que se aceptan además de las direcciones locales, separados por comas, por ejemplo `bi.example.com,bi.example.com:*`. Cualquier otro nombre de host recibe `421 Invalid Host header`. Si `MCP_HTTP_HOST` es una dirección de red y esta clave está vacía, el servidor no comprueba el encabezado `Host` y escribe una advertencia en el registro; indique sus nombres para mantener la comprobación. |
| `MCP_ALLOWED_ORIGINS` | vacío | Valores de `Origin` que se aceptan además de los locales, separados por comas, para clientes que se ejecutan en el navegador. |
| `MCP_PUBLIC_URL` | vacío | La dirección que se muestra en **Mi cuenta › Tokens personales**, por ejemplo `https://bi.example.com/mcp`, y la que el servidor MCP da a las aplicaciones de IA en la nube para iniciar sesión (sección 8.3). Si está vacía, la página muestra `http://127.0.0.1:<port>/mcp` cuando la dirección de escucha es local, o forma la dirección con el nombre de host con el que el usuario abrió Datafor. |

Después reinicie el agente de IA desde su carpeta con `app-console.bat restart` (Windows) o `./app-console.sh restart` (Linux). Sin indicar nada más, se reinician el agente de IA y el servidor MCP, que son los dos que leen estos ajustes.

Detrás de un proxy inverso, reenvíe `/mcp` al servidor MCP, use HTTPS, incluya el nombre de host público en `MCP_ALLOWED_HOSTS` y ponga la dirección pública en `MCP_PUBLIC_URL`. Para claude.ai y ChatGPT, reenvíe también las rutas de inicio de sesión de la sección 8.3. Admita respuestas de hasta cinco minutos. El servidor no guarda ninguna sesión entre llamadas: el proxy no necesita sesiones persistentes, y los clientes conectados siguen funcionando después de reiniciar o actualizar Datafor o el agente de IA.

### 8.3 Permitir el inicio de sesión de las aplicaciones de IA en la nube

Los conectores personalizados de claude.ai y las aplicaciones de ChatGPT se conectan desde la nube de Anthropic y la de OpenAI e inician sesión por OAuth (sección 3). El servidor MCP actúa como su propio servidor de autorización OAuth: deja que la aplicación se registre y envía el navegador del usuario a Datafor, donde el usuario con la sesión iniciada confirma la conexión. Datafor emite entonces un token personal para ese usuario y lo pasa al servidor MCP sellado con el secreto compartido, y el servidor MCP lo entrega a la aplicación. Si el servidor de Datafor todavía no tiene la página de conexión, el servidor MCP muestra una propia en la que el usuario pega un token personal. Los clientes configurados con un token siguen funcionando igual.

El inicio de sesión está activado de forma predeterminada cuando el agente de IA se arranca con `app-console.bat` o `app-console.sh`, porque ese lanzador proporciona el [secreto compartido](/documentation/AI-Agent/Agent-Shared-Secret/) que necesita. Para que las aplicaciones en la nube lleguen a él:

1. **Publique el servidor MCP en internet por HTTPS**, normalmente detrás de un proxy inverso, y ponga esa dirección en `MCP_PUBLIC_URL`, por ejemplo `https://bi.example.com/mcp` (sección 8.2). Sin ella, el servidor anuncia su dirección local y las aplicaciones no pueden iniciar sesión.
2. **Reenvíe también las rutas de inicio de sesión.** Además de `/mcp` y todo lo que cuelga de ella (la página de inicio de sesión es `/mcp/oauth/connect`), reenvíe al servidor MCP, desde la raíz del nombre de host público, `/.well-known/oauth-protected-resource` y `/.well-known/oauth-authorization-server`, con todo lo que vaya detrás. Las aplicaciones buscan ahí cómo iniciar sesión.
3. **Deje pasar a los proveedores.** Si un firewall restringe el acceso, admita los rangos de IP que Anthropic y OpenAI publican para sus conectores.

| Clave de `ai-agent/.env` | Valor predeterminado | Efecto |
| --- | --- | --- |
| `MCP_OAUTH_ENABLED` | activado | `false` desactiva el inicio de sesión por OAuth; solo pueden conectarse los clientes configurados con un token. |
| `DATAFOR_PUBLIC_URL` | `DATAFOR_URL` | Se usa solo si **Configuraciones › Acceso e integración › Dirección del sitio** está vacía. Desde la versión 10.03, la página de confirmación y los enlaces a informes de `compose_report` usan la dirección del sitio; ponga en ella la dirección de Datafor que los usuarios abren en el navegador. Tienen que poder llegar a ella sus navegadores, no solo el servidor MCP. |

Al arrancar, `mcp-server.log` dice *MCP OAuth sign-in is on*, con la dirección pública, o *MCP OAuth sign-in is off*, con el motivo. En la primera conexión añade si los usuarios confirman en la consola de Datafor o ven la página en la que se pega un token, y en este último caso por qué. Las aplicaciones registradas y los códigos de un solo uso se guardan en la base de datos del agente de IA, de modo que cualquier nodo de un clúster puede atender cualquier paso del inicio de sesión. No se emite ningún token de actualización (refresh token): cuando el token vence, la aplicación pide al usuario que se conecte de nuevo. El plazo es el **Periodo de validez** de la configuración de tokens personales (sección 8.1).

Después de un cambio, reinicie con `app-console.bat restart` o `./app-console.sh restart`.

### 8.4 Desactivar el canal o admitir el inicio de sesión con contraseña

| Clave | Valor predeterminado | Efecto |
| --- | --- | --- |
| `AGENT_VNEXT_MCP_ENABLED` | `true` | `false` desactiva el canal MCP. La página **Tokens personales** no muestra entonces ninguna dirección MCP. |
| `AGENT_MCP_COMPOSE_REPORT` | activado | `0` (o `false`, `no`, `off`) quita `compose_report` y `describe_report`; los clientes solo pueden preguntar. |
| `AGENT_MCP_REPORT_VIEW` | activado | `0` quita la imagen del informe con **Open in Datafor** en los clientes que muestran aplicaciones MCP; `compose_report` sigue devolviendo el enlace. |
| `MCP_PASSWORD_SESSION_AUTH_ENABLED` | `false` | `true` acepta además los encabezados `X-Datafor-Username` / `X-Datafor-Password`. Está desactivado de forma predeterminada porque una contraseña en el archivo de configuración de un cliente no se puede revocar por separado, y las cuentas que entran con inicio de sesión único no tienen contraseña. Úselo solo como solución provisional en una instalación que aún no ha activado los tokens personales. |

Después de un cambio, reinicie con `app-console.bat restart` o `./app-console.sh restart`.

### 8.5 Tiempo de espera y zona horaria

| Clave | Valor predeterminado | Efecto |
| --- | --- | --- |
| `MCP_ASK_TIMEOUT_SECONDS` | `200` | Segundos que una llamada a `ask_datafor` espera la respuesta antes de devolver `pending` con el `run_id`. Manténgalo por debajo del límite que tenga el cliente de IA para las llamadas a herramientas (claude.ai, 240 segundos; Codex, 60 segundos si no se aumenta `tool_timeout_sec`). |
| `MCP_DEFAULT_TIMEZONE` | vacío | Zona horaria IANA, por ejemplo `Europe/Berlin`, con la que se interpretan fechas relativas como “el mes pasado” cuando el cliente de IA no envía ninguna. Vacío: la diferencia actual del servidor respecto a UTC, o UTC si esa diferencia no es un número entero de horas. |

Defínalas en `ai-agent/.env` y reinicie con `app-console.bat restart` o `./app-console.sh restart`.

### 8.6 Preparar los modelos y el servidor

- Construya el índice de conocimiento de cada modelo sobre el que vayan a preguntar los usuarios (en versiones anteriores se llamaba índice vectorial). Sin él, las preguntas que nombran miembros concretos pueden perder el filtro. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- En **Configuraciones › Acceso e integración › Dirección del sitio**, ponga la dirección que abren los usuarios, para que los enlaces a informes de `compose_report` funcionen fuera del servidor. Las imágenes de los informes necesitan el servicio de renderizado (puerto 38082), el mismo que usan las suscripciones.
- Los borradores de informe permanecen en la base de datos del agente de IA hasta que los elimina la configuración de retención; consulte [Retención de los datos del agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- Los usuarios de Claude Desktop descargan ellos mismos [datafor.mcpb](/downloads/datafor.mcpb). Si no llegan a este sitio, deles la copia que viene con la instalación, `bi-server/ai-agent/claude-extension/datafor.mcpb`.

### 8.7 Después de actualizar

- **11.00:** `compose_report` ya no acepta `theme.mode` (claro u oscuro); una llamada que lo envía se rechaza con un error de especificación, y el cliente la corrige con `theme.preset` (por ejemplo, `dark`). Los clientes reciben la nueva descripción de la herramienta la próxima vez que se conectan.
- **10.03:** se elimina `generate_sample_questions` y son nuevas `compose_report` y `describe_report`; los clientes reciben la lista la próxima vez que se conectan. En Claude Desktop, cada usuario tiene que desactivar y activar una vez la extensión para ver las imágenes de los informes. En los servidores Linux actualizados desde la 10.02, el servidor MCP vuelve a escuchar en el puerto 38081 sin ningún cambio en `ai-agent/.env`.
- Los usuarios de Claude Desktop reinstalan la extensión: primero desinstalan la versión anterior y después instalan la nueva [datafor.mcpb](/downloads/datafor.mcpb) (también en `bi-server/ai-agent/claude-extension/` de la instalación actualizada). La versión actual admite solo el token personal; los campos de usuario y contraseña ya no existen.
- Los clientes configurados con encabezados de usuario y contraseña dejan de funcionar si no se define `MCP_PASSWORD_SESSION_AUTH_ENABLED=true`. En su lugar, active los tokens personales (sección 8.1) y pida a los usuarios que cambien sus clientes a un token.
- **10.02, tokens sin uso.** La regla de los 90 días cuenta desde el último uso que ya esté registrado, sin periodo de gracia. Los tokens personales que lleven 90 días o más sin usarse, o que no se hayan usado nunca y tengan más de 90 días, quedan en estado **Inactivo** nada más actualizar; sus usuarios deben crear otros. Los emitidos con más de un año de validez conservan su fecha de vencimiento.
- **10.02, inquilinos.** Los usuarios de un inquilino solo pueden crear tokens personales si el inquilino tiene su propia configuración o si la del inquilino predeterminado tiene marcado **Compartir con todos los inquilinos**, y solo usan clientes de IA dentro del límite de usuarios de IA del inquilino. Consulte [Arquitectura multiinquilino](/documentation/Multi-tenancy/Multi-tenancy/#signing-in-to-a-tenant).
- Los tokens generados en el antiguo panel **Connect AI** siguen funcionando hasta que vencen. No aparecen en **Mi cuenta › Tokens personales** ni se pueden revocar uno a uno; los usuarios deben crear ahí un token nuevo y actualizar sus clientes.
