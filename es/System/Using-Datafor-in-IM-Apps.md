---
source: 7c8dcb14a8
title: Usar Datafor en aplicaciones de mensajería
description: Abra Datafor desde WeCom, DingTalk o Feishu, vincule su cuenta de mensajería, haga preguntas al agente de IA en el chat, administre suscripciones y alertas con comandos y consulte sus cuentas vinculadas.
---

# Usar Datafor en aplicaciones de mensajería

Si un administrador ha conectado a Datafor una aplicación de WeCom, DingTalk, Feishu, Slack o Microsoft Teams (consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/)), desde ella puede recibir las suscripciones y alertas como mensajes directos, abrir Datafor y, salvo en Teams, hacer preguntas al agente de IA en el chat.

## Vincular su cuenta

Datafor tiene que saber cuál es su cuenta de mensajería. A menudo no hay que hacer nada: el vínculo lo crea la sincronización del directorio que hace el administrador y, en Slack y Teams, la dirección de correo de su perfil de Datafor. Si no es así:

- **WeCom, DingTalk, Feishu.** Abra la aplicación de Datafor en el espacio de trabajo de la plataforma. La primera vez, Datafor muestra **Vincular su cuenta de Datafor**. Escriba su nombre de usuario y su contraseña de Datafor y haga clic en **Iniciar sesión y vincular**. A partir de entonces, al abrir la aplicación se entra directamente en Datafor.
- **Slack.** Envíe un mensaje directo al bot de Datafor. Si su cuenta no está vinculada, el bot responde con un enlace a esa misma página.

![Página Vincular su cuenta de Datafor: en DingTalk «DingTalk Datafor» usted es Li Wei (enlace válido hasta las 22:13), la indicación de iniciar sesión una vez para completar la vinculación, los campos de usuario y contraseña, Iniciar sesión y vincular, y un enlace para quienes usan el inicio de sesión único](./images/im-link-page.png)

Si suele entrar con el inicio de sesión único (CAS, OAuth2 o SAML) y no tiene contraseña de Datafor, haga clic en **Inicie sesión como siempre y vuelva a esta página**, inicie sesión y confirme con **Vincular a la cuenta actual**.

La página de vinculación vale 10 minutos y se usa una sola vez. Si indica **Enlace no válido**, vuelva a la aplicación de mensajería y abra Datafor de nuevo. Si indica que la cuenta de la plataforma ya está vinculada a otro usuario de Datafor, consulte a su administrador.

## Recibir suscripciones y alertas

En **Mi cuenta › Mis suscripciones y alertas › Cómo recibo**, marque la opción de mensajes directos de la aplicación, como **Mensaje de aplicación de DingTalk** o **Mensaje directo de Slack**. Solo se pueden marcar las aplicaciones vinculadas. Los mensajes llegan como tarjetas con botones, por ejemplo **Abrir el informe** y, en las alertas, también **Preguntar en el asistente de IA** y **Silenciar**. Consulte [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/).

## Hacer preguntas

Envíe la pregunta a la aplicación tal como la escribiría en el agente de IA, por ejemplo *¿Cuáles fueron las Net Sales de East China el mes pasado?*

| Plataforma | Dónde se puede preguntar |
| --- | --- |
| WeCom | En un mensaje directo a la aplicación |
| DingTalk, Feishu | En un mensaje directo al bot, o en un grupo mencionándolo con @ |
| Slack | En un mensaje directo al bot, o en un canal mencionándolo con @; la respuesta llega en un hilo |
| Microsoft Teams | No disponible; la aplicación de Teams solo envía mensajes |

La aplicación responde primero *Analizando, espere…*. Después llega la respuesta, con el texto del agente de IA, una tabla con las 10 primeras filas y 5 columnas del resultado, una línea que indica con los permisos de quién se calculó y **Seguir en el asistente de IA de Datafor**, que abre la página del agente de IA en la consola (tras iniciar sesión, si hace falta) para continuar allí. La pregunta hecha en la aplicación de mensajería no figura en el historial de esa página.

También puede recibir estas respuestas:

- *Resultado de la consulta:* seguido de la tabla, cuando el agente encontró valores pero no escribió ninguna explicación.
- *No se encontraron datos que coincidan; puede que el periodo o ámbito pedido aún no tenga datos. Pruebe con otro periodo.* La pregunta se entendió, pero el resultado está vacío, por ejemplo al preguntar por *hoy* antes de que se carguen los datos del día.
- *No se puede responder la pregunta así:* seguido del motivo que da el agente, por ejemplo que el modelo no tiene ese campo. Reformule la pregunta o nombre en ella el modelo (*en Retail Chain Operations, …*): se usa el modelo que nombre aunque la aplicación tenga uno predeterminado.
- *El análisis tarda más; esta vez no hubo resultado.* después de 2 minutos. Vuelva a preguntar más tarde o en el agente de IA.

Al preguntar, tenga en cuenta:

- **Preguntas de seguimiento.** Responda en los 30 minutos siguientes para partir de la respuesta anterior, por ejemplo *Desglosar por producto*.
- **Aclaraciones.** Si el agente necesita más información, enumera las opciones; responda con el número o el nombre.
- **Permisos.** Las respuestas usan siempre los permisos de usted. En un grupo, la respuesta a su pregunta la ven todos.
- **Límites.** Las preguntas consumen su cuota diaria de IA. Se pueden enviar hasta 10 mensajes por minuto.
- **Fechas.** *Hoy* o *el mes pasado* se cuentan en la zona horaria de usted si la plataforma la envía (Slack); si no, en la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino.

Si la aplicación responde que las preguntas de datos no están habilitadas, el administrador las ha desactivado para esa aplicación o para todas.

## Comandos de chat

Estos comandos funcionan en los mismos lugares que las preguntas, también cuando estas están desactivadas. Sustituya `NAME` por el nombre de una de sus suscripciones o alertas.

| Comando | Efecto |
| --- | --- |
| `my subscriptions` | Enumera sus suscripciones e indica cuáles están en pausa |
| `my alerts` | Enumera sus alertas e indica cuáles están en pausa, en alarma o silenciadas |
| `pause subscription NAME`, `resume subscription NAME` | Detiene o reanuda una suscripción |
| `silence alert NAME [hours]` | Silencia una alerta durante las horas indicadas o, si no se indican, 24 horas |
| `unsilence alert NAME` | Termina el silencio |
| `pause alert NAME`, `resume alert NAME` | Desactiva o activa una alerta |

Las listas terminan con **Gestionar en Datafor**, que abre **Mis suscripciones y alertas** en la consola.

Si no se encuentra un nombre, envíe `my subscriptions` o `my alerts` para ver los nombres exactos. Todos los comandos funcionan también en chino, y los dos que enumeran, además, en los demás idiomas de la interfaz.

## Cuentas de mensajería vinculadas

**Mi cuenta › Cuentas de mensajería vinculadas** enumera las aplicaciones a las que está vinculado su usuario, con su nombre en la plataforma, cómo se hizo el vínculo (**Sincronización**, **Autoservicio** o **Manual**) y cuándo.

![Mi cuenta › Cuentas de mensajería vinculadas: cuatro filas de aplicaciones de WeCom, DingTalk, Slack y Microsoft Teams con el nombre de la aplicación, el nombre en la plataforma, el origen, la fecha y Desvincular](./images/im-my-account.png)

**Desvincular** elimina un vínculo. Dejará de recibir los mensajes directos de esa aplicación y tendrá que vincularse otra vez cuando vuelva a abrir Datafor desde ella.

## Temas relacionados

- [Plataformas de mensajería](/documentation/System/IM-Platforms/)
- [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/)
