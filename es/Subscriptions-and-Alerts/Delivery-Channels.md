---
source: a4406c57bf
title: Canales de entrega
description: Para administradores. Añada robots de grupo de WeCom, DingTalk y Feishu, webhooks de Teams y Slack, webhooks genéricos y canales de mensajes directos, decida quién puede usarlos, pruébelos y resuelva los fallos de entrega.
---

# Canales de entrega

Esta página es para administradores. Un **canal de entrega** es un destino que se configura una sola vez en **Configuraciones › Notificaciones › Canales de entrega** y al que después envían las suscripciones, las alertas de métricas y las suscripciones a informes paginados. Hay dos clases:

- Los **canales de grupo** publican un único mensaje compartido en un grupo o en otro sistema: **Robot de grupo WeCom**, **Robot de DingTalk**, **Robot de Feishu**, **Teams Webhook**, **Slack Webhook** y **Webhook genérico**. Los usuarios los eligen en **Enviar a canales › Canales configurados por el administrador**.
- Los **canales de mensajes directos** envían a cada persona su propio mensaje por medio de una aplicación de mensajería: **Mensaje directo de Slack**, **Mensaje directo de Teams**, **Mensaje de app WeCom**, **Mensaje de aplicación de DingTalk** y **Mensaje de aplicación de Feishu**. Cada persona los elige en **Cómo recibo**.

Los canales de Slack y Teams a los que se llega con una aplicación de mensajería no son canales de entrega: los usuarios los eligen directamente en **Enviar a canales**. Consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/).

## Cuál usar

| Para | Use |
| --- | --- |
| Publicar en un grupo de WeCom, DingTalk o Feishu | El robot de ese grupo. No hace falta ninguna aplicación; añada un robot por grupo. |
| Publicar en un canal de Slack o Teams | Si hay una aplicación de Slack o Teams en **Plataformas de mensajería**, aquí no se añade nada: el canal se elige en el editor, y las capturas y los archivos llegan sin que Datafor necesite una dirección pública. Si no la hay, un **Slack Webhook** o **Teams Webhook** por canal. |
| Enviar a cada persona un mensaje directo | Una aplicación en **Plataformas de mensajería** y su canal de mensajes directos (consulte [Canales de mensajes directos](#direct-message-channels)) |
| Enviar datos a otro sistema, como una herramienta de incidencias o un bus de mensajes | Un **Webhook genérico** |

## Qué recibe un grupo

| Canal | Mensaje | Captura | PDF y Excel | Abrir el informe |
| --- | --- | --- | --- | --- |
| **Robot de grupo WeCom** | Texto en Markdown, cortado a los 4096 bytes | Un mensaje de imagen aparte, comprimido para no pasar de 2 MB | Mensajes de archivo aparte, de hasta 20 MB cada uno; los archivos más grandes no se envían | Enlace en el texto |
| **Robot de DingTalk** | Tarjeta de acción con el texto | En la tarjeta, desde un enlace temporal | Enlaces en la tarjeta | Botón |
| **Robot de Feishu** | Tarjeta con el asunto como título y el texto | Botón **Ver la captura**, un enlace temporal | Un botón por archivo | Botón |
| **Teams Webhook** | Tarjeta adaptable con el texto y las cifras | En la tarjeta, desde un enlace temporal | Enlaces | Botón |
| **Slack Webhook** | Mensaje con el texto y las cifras | En el mensaje, desde un enlace temporal | Enlaces | Botón |
| **Webhook genérico** | JSON; consulte [Webhook genérico](#generic-webhook) | Enlace en `assets` | Enlaces en `assets` | `report.link` |

Los enlaces temporales van firmados, funcionan sin iniciar sesión y vencen a los 7 días de forma predeterminada. Las imágenes las descargan los servidores de la plataforma, de modo que los enlaces tienen que ser accesibles desde internet a través de la **Dirección del sitio**. Si están desactivados o bloqueados, estos canales reciben solo el texto y el enlace **Abrir el informe**. Consulte [Enlaces temporales](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links). El robot de grupo de WeCom sube él mismo la imagen y los archivos y no necesita una dirección pública.

## Añadir un canal

1. Cree el robot o el webhook en la plataforma, como se describe más abajo para cada tipo, y copie su URL (y el secreto).
2. En **Configuraciones › Notificaciones › Canales de entrega**, haga clic en **Nuevo canal**.
3. Elija el **Tipo**. El cuadro de diálogo indica de dónde sale la URL.
4. Escriba un **Nombre**. Es el que ven los usuarios en **Enviar a canales** y en los resultados de las ejecuciones, así que use el del grupo, por ejemplo *East China sales*. El editor le añade el tipo: *East China sales (Robot de DingTalk)*.
5. Pegue la **URL del webhook** y, si la plataforma da uno, el **Secreto**.
6. Decida [quién puede usar el canal](#who-can-post-to-a-group-channel).
7. Deje encendido el interruptor **Activo**, haga clic en **Guardar** y después en **Probar**, en la fila. El grupo debe recibir *Este es un mensaje de prueba del canal de entrega de Datafor «Nombre».*

![Cuadro de diálogo Nuevo canal para un robot de DingTalk, con las instrucciones, Nombre, URL del webhook, Secreto, Disponible para todos, Usuarios autorizados y Roles autorizados](./images/delivery-channel-new.png)

Los usuarios que pueden publicar en el canal lo encuentran después en los editores de suscripciones y alertas, en **Enviar a canales › Canales configurados por el administrador**:

![Lista Enviar a canales abierta en el cuadro de diálogo de suscripción, con el grupo de canales configurados por el administrador expandido: East China sales (robot de DingTalk) y Store operations (robot de grupo de WeCom)](./images/post-to-channels-groups.png)

Al guardar, Datafor solo comprueba la forma de la URL:

| Tipo | La URL tiene que empezar por |
| --- | --- |
| Robot de grupo WeCom | `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=` |
| Robot de DingTalk | `https://oapi.dingtalk.com/robot/send?access_token=` |
| Robot de Feishu | `https://open.feishu.cn/open-apis/bot/v2/hook/`, o `https://open.larksuite.com/open-apis/bot/v2/hook/` para Lark |
| Teams Webhook | `https://` en `*.logic.azure.com`, `*.powerautomate.com`, `*.webhook.office.com` o `flow.microsoft.com` |
| Slack Webhook | `https://hooks.slack.com/` |
| Webhook genérico | `http://` o `https://` |

La URL es la credencial: quien la tenga puede publicar en el grupo. Se guarda cifrada y se muestra enmascarada; al editar un canal, deje como está un campo enmascarado para conservar su valor.

## Robot de grupo de WeCom

1. En el grupo de WeCom (aplicación de escritorio), abra la configuración del grupo, elija **Group robots** y después **Add robot**, y cree un robot nuevo.
2. Copie su dirección **Webhook**.
3. En Datafor, elija **Robot de grupo WeCom** y péguela en **URL del webhook**. No hay secreto.

Un robot de WeCom acepta unos 20 mensajes por minuto. La ejecución de una suscripción envía al grupo hasta tres clases de mensaje: el texto, la captura y un mensaje por archivo.

## Robot de DingTalk

1. En el grupo de DingTalk, abra **Group settings › Group assistant › Add robot** y elija **Custom** (el robot que se añade por webhook).
2. Elija una opción de seguridad:
   - **Sign** (recomendada). Copie en **Secreto** el secreto, que empieza por `SEC`. Datafor firma con él todos los mensajes.
   - **Custom keywords.** DingTalk rechaza los mensajes que no contienen ninguna de las palabras clave. El mensaje de prueba siempre contiene *Datafor*, pero los de las suscripciones y alertas contienen solo lo que producen las plantillas. Añada la palabra clave al cuerpo de las dos plantillas, en **Configuraciones › Notificaciones › Suscripciones y alertas › Configuración › Plantillas de mensaje**; si no, **Probar** da un resultado correcto, pero los envíos reales fallan.
   - **IP address range.** Indique la dirección pública con la que el servidor de Datafor sale a internet.
3. Copie la dirección **Webhook** y termine.
4. En Datafor, elija **Robot de DingTalk**, pegue el webhook en **URL del webhook** y, si eligió **Sign**, el secreto en **Secreto**.

Un robot de DingTalk acepta 20 mensajes por minuto; si se superan, DingTalk rechaza los suyos durante un tiempo. Datafor envía como máximo 18 por minuto y canal.

## Robot de Feishu

1. En el grupo de Feishu, abra **Settings › Group bots › Add bot** y elija **Custom bot**.
2. Copie la dirección del webhook.
3. Elija una opción de seguridad: **Signature verification** (recomendada; copie el secreto en **Secreto**), **Custom keywords** (con la misma precaución que en DingTalk) o **IP whitelist**, con la dirección pública de salida del servidor de Datafor.
4. En Datafor, elija **Robot de Feishu**, pegue el webhook y, si usa la verificación de firma, el secreto.

Feishu compara la firma con la hora en que se hizo, por lo que el reloj del servidor de Datafor tiene que estar en hora.

## Teams Webhook

Úselo solo si no hay una aplicación de Teams en **Plataformas de mensajería**. Con ella, los usuarios eligen directamente los canales de Teams y la captura no necesita una dirección pública.

1. En Teams, abra el canal, elija **⋯ › Workflows** y seleccione la plantilla **Post to a channel when a webhook request is received**.
2. Ponga nombre al flujo, confirme el equipo y el canal y haga clic en **Add workflow**.
3. Copie la URL que aparece.
4. En Datafor, elija **Teams Webhook** y pegue la URL.

Las URL del antiguo conector *Incoming Webhook* de Office 365, que Microsoft ha retirado, no funcionan; cree un flujo en su lugar. Trate la URL del flujo como una contraseña.

## Slack Webhook

Úselo solo si no hay una aplicación de Slack en **Plataformas de mensajería**. Con ella, los usuarios eligen directamente los canales de Slack, y las capturas y los archivos se suben.

1. En `api.slack.com/apps`, cree una aplicación para su espacio de trabajo (o abra una que ya exista) y entre en **Incoming Webhooks**.
2. Active **Activate Incoming Webhooks**, haga clic en **Add New Webhook to Workspace**, elija el canal y dé la autorización.
3. Copie la URL `https://hooks.slack.com/…`. Cada URL publica en un solo canal.
4. En Datafor, elija **Slack Webhook** y pegue la URL.

## Webhook genérico

![Cuadro de diálogo Nuevo canal para un webhook genérico, con URL, Método en POST, Cabeceras y Secreto](./images/delivery-channel-webhook.png)

| Campo | Uso |
| --- | --- |
| **URL** | Su endpoint, `http://` o `https://` |
| **Método** | Déjelo en **POST**; los mensajes se envían con `POST`. |
| **Cabeceras** | Encabezados adicionales de la solicitud, uno por línea con la forma `Name: Value`, por ejemplo `Authorization: Bearer …` |
| **Secreto** | Opcional. Con un secreto, el encabezado `X-Datafor-Signature` lleva `sha256=` seguido del HMAC-SHA256, en hexadecimal, del cuerpo de la solicitud sin modificar, con el secreto como clave. Verifíquelo antes de confiar en el mensaje. |

El cuerpo es JSON con `Content-Type: application/json`. El envío de una suscripción tiene esta forma:

```json
{
  "event": "subscription.delivered",
  "sentAt": "2026-11-16T00:00:05Z",
  "subscription": { "id": "sub_01…", "name": "Retail Operations Overview EN · Weekly on Mon at 08:00", "owner": "admin" },
  "report": { "path": "/public/demo/Retail Operations Overview EN.datafor", "title": "Retail Operations Overview EN", "link": "https://bi.example.com/datafor/…" },
  "recipient": { "kind": "channel" },
  "filters": { "Region": "East China", "Year": "2026" },
  "summary": [ { "title": "Net Sales", "formatted": "5.09M" } ],
  "insight": { "level": "standard", "markdown": "…" },
  "assets": [ { "kind": "png", "label": "View screenshot", "url": "https://…", "bytes": 482113, "expiresAt": "2026-11-23T00:00:05Z" } ],
  "runId": "run_01…"
}
```

Una alerta envía `"event": "alert.fired"` o `"alert.recovered"`, con `alert` (`id`, `name`, `owner`, `severity`, `metric`), `outcome`, `evaluation` (periodo, valor, comparación, condiciones cumplidas, miembros), `filters`, `condition` y, si lo hay, el análisis de IA. **Probar** envía `"event": "channel.test"` con un `message`. Lea el evento en el campo `event` del cuerpo.

Responda con cualquier estado 2xx. Las demás respuestas cuentan como fallo; con 5xx y 429 se reintenta como se explica [más abajo](#test-health-and-failures). Datafor espera la respuesta 10 segundos.

## Canales de mensajes directos

- **Slack y Teams.** Al guardar una aplicación de Slack o Teams en **Plataformas de mensajería** se crea su canal **Mensaje directo de Slack** o **Mensaje directo de Teams**; aquí no hay que añadir nada.
- **WeCom, DingTalk y Feishu.** Haga clic en **Nuevo canal**, elija **Mensaje de app WeCom**, **Mensaje de aplicación de DingTalk** o **Mensaje de aplicación de Feishu** y seleccione la **Aplicación de mensajería**. La lista está vacía hasta que haya una aplicación de esa plataforma en **Plataformas de mensajería**.

Todos los usuarios ven después el canal en **Mi cuenta › Mis suscripciones y alertas › Cómo recibo**, con la marca **Vinculado** o **Sin vincular**. Una persona recibe mensajes directos solo cuando su cuenta está vinculada a la aplicación; consulte [Cómo se vinculan las personas](/documentation/System/IM-Platforms/#how-people-get-linked). Lo que se aplica a quienes nunca eligieron se define en **Entrega predeterminada**; consulte [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#defaults-for-everyone). Los ajustes de disponibilidad que siguen corresponden solo a los canales de grupo.

## Quién puede publicar en un canal de grupo

- **Disponible para todos**: ven el canal en **Enviar a canales** todos los usuarios con la sesión iniciada que pueden crear suscripciones o alertas.
- Sin esa opción, solo los **Usuarios autorizados** y los miembros de los **Roles autorizados**. Si no hay nadie, la columna **Autorizado para** indica *Nadie autorizado* y solo los administradores pueden usar el canal.
- Los administradores pueden usar siempre todos los canales. Los usuarios de tipo Lector nunca ven los canales de grupo: solo pueden suscribirse a sí mismos.

Piense bien a quién autoriza: un mensaje publicado en un grupo se genera con los permisos de quien creó la suscripción o la alerta, y lo lee todo el grupo.

## Pruebas, estado y fallos

![Lista de canales de entrega: el canal integrado Correo, los canales de mensajes directos datafor (Teams) y datafor-slack (Slack) con la última entrega correcta, el robot de DingTalk East China sales autorizado para 1 rol y el robot de grupo de WeCom Store operations autorizado para todos, ambos sin entregas; cada fila tiene el interruptor Activo y Probar, Editar y Eliminar](./images/delivery-channels.png)

- **Probar** envía el mensaje de prueba y muestra el resultado, con el texto de error de la propia plataforma si falla. No cambia **Última entrega**.
- **Última entrega** indica si el mensaje real más reciente llegó y cuándo. Un fallo muestra el error, completo al pasar el puntero.
- **Reintentos.** Una entrega que falla por un motivo que puede ser pasajero (tiempo agotado, plataforma saturada, límite de frecuencia) se reintenta dos veces, a los 10 segundos y al cabo de 1 minuto. Errores como una firma incorrecta no se reintentan.
- **Fallos repetidos.** Después de 3 entregas fallidas seguidas, la fila muestra la etiqueta **×3** (*Falló 3 veces seguidas; ya no se reintenta*): a partir de ahí, cada entrega se intenta una sola vez, sin reintentos, hasta que una llegue. Corrija el canal, use **Probar** y ejecute después una de las suscripciones afectadas.
- **Límite de frecuencia.** Datafor envía como máximo 18 mensajes por minuto a cada canal y pone el resto en cola. Un mensaje que espera más de 2 minutos falla con *Límite de frecuencia del canal; demasiado tiempo en cola*. Reparta en horas distintas las suscripciones que publican en el mismo grupo.
- **Desactivar un canal** con **Activo** detiene todos sus mensajes; las ejecuciones registran *Canal inexistente o desactivado* para ese destino.
- **Eliminar** un canal no es posible mientras haya suscripciones o alertas que publiquen en él; el mensaje indica cuántas. Quite antes el canal de ellas.

El canal integrado **Correo** usa el servidor de correo y no se puede eliminar.

## Solución de problemas

| Lo que muestra la prueba o la ejecución | Causa | Qué hacer |
| --- | --- | --- |
| La URL se rechaza al guardar | No empieza por la dirección de la plataforma (consulte la tabla de [Añadir un canal](#add-a-channel)) | Copie otra vez la dirección completa del webhook |
| *El receptor no respondió a tiempo*, *Tiempo de conexión agotado*, *Conexión rechazada* | El servidor de Datafor no llega a la plataforma | Permita las conexiones HTTPS salientes del servidor a la plataforma, o configure el proxy |
| Error de DingTalk o Feishu que menciona **sign** o **signature** | El secreto es incorrecto o falta, o el reloj del servidor no está en hora | Pegue de nuevo el secreto; revise la hora del servidor |
| Error de DingTalk o Feishu que menciona **keywords** | Está activada la seguridad por palabras clave y el mensaje no contiene ninguna | Añada la palabra clave a las plantillas de mensaje o cambie el robot a la seguridad por firma |
| Error de DingTalk o Feishu que menciona **IP** o **whitelist** | El robot solo acepta las direcciones de su lista | Añada al robot la dirección pública de salida del servidor |
| Error de WeCom sobre un webhook no válido | El robot se quitó del grupo o cambió la clave | Cree otra vez el robot y actualice la URL |
| El mensaje llega sin la captura (DingTalk, Feishu, Teams Webhook, Slack Webhook) | Los enlaces temporales están desactivados o bloqueados, o la dirección del sitio no es accesible desde internet | Compruebe **Enlaces temporales** en la pestaña **Resumen** y la dirección del sitio |
| El enlace a la captura o a un archivo responde *link expired or invalid* | El enlace es más antiguo que la **Validez del enlace** | Abra el informe en su lugar o aumente la **Validez del enlace** (30 días como máximo) |
| *Límite de frecuencia del canal; demasiado tiempo en cola* | Demasiados mensajes a un mismo grupo a la vez | Reparta las programaciones |
| *Canal inexistente o desactivado* | El canal se desactivó o se eliminó | Actívelo o quítelo de la suscripción |

## Ejemplo: un panel en un grupo de DingTalk cada mañana

1. En el grupo de DingTalk *East China sales*, añada un robot personalizado llamado *Datafor* con **Sign** y copie el webhook y el secreto.
2. En **Canales de entrega**, haga clic en **Nuevo canal**, elija **Robot de DingTalk**, póngale el nombre *East China sales*, pegue el webhook y el secreto y añada el rol *East China managers* en **Roles autorizados**. Guarde y haga clic en **Probar**: el grupo muestra el mensaje de prueba.
3. En la pestaña **Resumen** de **Suscripciones y alertas**, compruebe en **Detalles** que **Enlaces temporales** está en **Disponible**, para que la captura se vea en la tarjeta.
4. Un miembro de *East China managers* abre el panel, pone **Region** en *East China*, hace clic en **Suscribirse**, añade *East China sales (Robot de DingTalk)* en **Enviar a canales › Canales configurados por el administrador**, pone **Cuándo** en **Días laborables** a las 08:00 y guarda.
5. Para ver el resultado sin esperar, hace clic en **Ejecutar ahora** en la lista de suscripciones. **Enviarme una prueba** no publica en los canales.

La tarjeta del grupo muestra el panel tal como lo ve ese miembro, porque los mensajes de los canales usan los permisos de quien creó la suscripción.

## Temas relacionados

- [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Plataformas de mensajería](/documentation/System/IM-Platforms/)
- [Suscribirse a un panel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
