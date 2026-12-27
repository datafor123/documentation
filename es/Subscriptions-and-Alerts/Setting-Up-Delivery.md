---
source: 9c3617bf0a
title: Configurar los envíos
description: Para administradores. Prepare el correo, el servicio de renderizado, los enlaces, las aplicaciones de mensajería y los canales de grupo para enviar suscripciones y alertas, y defina la zona horaria, la entrega predeterminada y las plantillas de mensaje.
---

# Configurar los envíos

Esta página es para administradores. Todo lo que describe está en **Configuraciones › Notificaciones**, en el orden en que se suele configurar: **Correo electrónico**, **Plataformas de mensajería**, **Canales de entrega** y, por último, **Suscripciones y alertas**, con los valores predeterminados y las plantillas.

## ¿Plataformas de mensajería o canales de entrega?

Las dos páginas se complementan, y a menudo hacen falta ambas. En **Plataformas de mensajería** se conecta una aplicación creada en WeCom, DingTalk, Feishu, Slack o Microsoft Teams; según la plataforma, una misma aplicación da mensajes directos, inicio de sesión desde la mensajería, sincronización del directorio y preguntas en el chat (consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/)). **Canales de entrega** contiene los destinos a los que envían las suscripciones y alertas, y decide quién puede publicar en cada grupo.

| Para enviar a | Configure |
| --- | --- |
| Un grupo de WeCom, DingTalk o Feishu | Un robot de grupo en **Canales de entrega**, uno por grupo. No hace falta ninguna aplicación. |
| Un canal de Slack o Teams | Una aplicación en **Plataformas de mensajería**. Los usuarios eligen el canal en el editor, no se añade nada en **Canales de entrega**, y las capturas y los archivos llegan sin que Datafor necesite una dirección pública. Sin aplicación, un **Slack Webhook** o **Teams Webhook** por canal en **Canales de entrega**. |
| Cada persona, por mensaje directo | Una aplicación en **Plataformas de mensajería** y su canal de mensajes directos en **Canales de entrega**. Al guardar una aplicación de Slack o Teams, ese canal se crea solo; en WeCom, DingTalk y Feishu lo añade usted. |
| Otro sistema, como una herramienta de incidencias | Un **Webhook genérico** en **Canales de entrega** |

Para publicar informes en unos pocos grupos de WeCom, DingTalk o Feishu, bastan los robots de grupo. Configure una aplicación de mensajería si cada persona debe recibir sus propios mensajes, si se va a iniciar sesión o a hacer preguntas desde la mensajería, o si se usa Slack o Teams.

## Lista de comprobación

| Qué | Dónde | Si falta |
| --- | --- | --- |
| Servidor de correo | **Configuraciones › Notificaciones › Correo electrónico**; consulte [Configuración del servidor de correo](/documentation/System/Mail-Server-Configuration/) | No se envía ningún correo, y los propietarios no reciben avisos de los fallos |
| Dirección del sitio | **Configuraciones › Acceso e integración › Dirección del sitio**; consulte [Dirección del sitio](/documentation/System/Site-Address/) | **Abrir el informe**, **Preguntar en el asistente de IA**, **Silenciar** y los enlaces a los archivos apuntan a una dirección inaccesible para los destinatarios |
| Servicio de renderizado | Se ejecuta junto con el agente de IA; consulte [más abajo](#render-service) | Las suscripciones envían solo texto y el enlace al informe |
| Enlaces temporales | Una regla en el archivo de seguridad de la plataforma; consulte [más abajo](#temporary-links) | Los mensajes de DingTalk, Feishu, webhook, Slack Webhook y Teams Webhook no llevan imágenes ni archivos |
| Servicio de IA y presupuestos | [Servicio de IA](/documentation/AI-Agent/AI-Feature/); los presupuestos, en la [pestaña Configuración](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab) | Suscripciones sin resumen de IA y alertas sin análisis de IA |
| Aplicaciones de mensajería | **Configuraciones › Notificaciones › Plataformas de mensajería**; consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/) | No hay mensajes directos ni canales de Slack o Teams |
| Robots de grupo y webhooks | **Configuraciones › Notificaciones › Canales de entrega**; consulte [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) | No hay mensajes en grupos de WeCom, DingTalk o Feishu, ni webhooks |
| Zona horaria | **Configuraciones › General › Configuración del sistema**: **Zona horaria de la plataforma** en el inquilino predeterminado, **Zona horaria del sistema** en los demás. Consulte [Zona horaria](/documentation/System/System-Configuration/#time-zone) | Las horas siguen la zona del servidor, que puede no ser la de la empresa |

Compruebe el resultado en la pestaña **Resumen** de **Suscripciones y alertas**: la línea de estado dice **Los servicios funcionan con normalidad** o nombra lo que falla, y en **Detalles** se ven el servicio de renderizado, los enlaces temporales y el programador. Consulte [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/).

## Servicio de renderizado

El servicio de renderizado (`ai-agent-render`) abre los paneles como cada destinatario en un Chromium sin interfaz gráfica y devuelve la captura, el PDF, las cifras, los archivos de Excel y el resumen de IA. Forma parte de la instalación del agente de IA, escucha solo en `127.0.0.1:38082` y arranca con el agente:

```bash
./app-console.sh start            # AI Agent, MCP server and render service
./app-console.sh start render     # the render service only
./app-console.sh restart render
curl http://127.0.0.1:38082/health
```

En Windows, use `app-console.bat`, en la carpeta `ai-agent`. `/health` responde `{"ok":true,...}` cuando el navegador está en marcha. Los registros están en `ai-agent/logs/render.log`.

Reserve alrededor de 1 GB de memoria: se generan dos páginas a la vez y cada página de Chromium ocupa entre 300 y 500 MB. Un panel tarda de 10 a 60 segundos.

**En Linux hacen falta bibliotecas del navegador y fuentes.** Chromium viene con la instalación, pero sus bibliotecas de sistema no. Sin una fuente CJK, los textos en chino y japonés salen como recuadros.

```bash
# Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
  libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
  libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
  fonts-noto-cjk fonts-liberation
```

```bash
# RHEL / Rocky / openEuler
dnf install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

El servicio de renderizado y Datafor comparten el secreto del agente de IA (`DATAFOR_AGENT_SECRET`; consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)). Las alertas no usan este servicio.

## Enlaces temporales

Los robots de DingTalk y Feishu, los webhooks genéricos y los de Slack o Teams no pueden recibir archivos, así que sus mensajes llevan enlaces a la captura y a los archivos. Estos enlaces funcionan sin iniciar sesión, van firmados y vencen a los 7 días de forma predeterminada (**Validez del enlace**, en **Avanzado**, dentro de la pestaña Configuración; 30 días como máximo).

Necesitan una línea en `pentaho-solutions/system/applicationContext-spring-security.xml`, colocada **antes** de la regla `\A/plugin/.*\Z`, y un reinicio posterior:

```xml
<sec:intercept-url pattern="\A/plugin/datafor-notify/api/asset/.*\Z" access="Anonymous,Authenticated" />
```

Si falta la regla, la pestaña **Resumen** muestra **Enlaces temporales: Bloqueado**. Si no quiere que ningún archivo sea accesible sin iniciar sesión, desactive **Permitir imágenes y archivos en mensajes de IM**, en **Avanzado**, dentro de la pestaña Configuración; esos destinos recibirán entonces solo el texto y el enlace **Abrir el informe**. El correo, las aplicaciones de Slack y Teams, los robots de WeCom y los mensajes directos de las aplicaciones de mensajería suben los archivos y no necesitan enlaces temporales.

Los servidores de la plataforma de mensajería tienen que poder llegar a los enlaces: un servidor que solo tiene dirección de intranet puede enviar imágenes a los robots de WeCom y a las aplicaciones de mensajería, pero no a los robots de DingTalk o Feishu.

## Aplicaciones de mensajería

En **Configuraciones › Notificaciones › Plataformas de mensajería** se conecta con Datafor una aplicación de WeCom, DingTalk, Feishu, Slack o Microsoft Teams. Una misma aplicación sirve para iniciar sesión desde la mensajería, sincronizar el directorio, preguntar al agente de IA en el chat y hacer envíos. Cómo se crea, qué direcciones hay que indicar en cada plataforma y cómo se vincula a las personas se explica en [Plataformas de mensajería](/documentation/System/IM-Platforms/). Para las suscripciones y alertas, una aplicación aporta:

- **Mensajes directos** a cada persona. Al guardar una aplicación de Slack o Teams se crea su canal **Mensaje directo de Slack** o **Mensaje directo de Teams**. Para WeCom, DingTalk y Feishu, cree un canal de entrega de tipo **Mensaje de app WeCom**, **Mensaje de aplicación de DingTalk** o **Mensaje de aplicación de Feishu** y elija la aplicación. Desde ese momento, todos los usuarios lo ven en **Cómo recibo**. Las personas tienen que estar vinculadas a la aplicación: mediante la sincronización del directorio, abriendo Datafor una vez desde la aplicación de mensajería o por medio de un administrador, con **Cuentas de mensajería** en la fila del usuario, en **Usuarios**. Slack y Teams, además, encuentran a las personas por la dirección de correo.
- **Canales de Slack y Teams**, que los usuarios eligen directamente en **Enviar a canales** en la lista de la aplicación, sin necesidad de un canal de entrega. Quien no es administrador solo ve los canales públicos, y mientras esté activado **Permitir que los usuarios elijan canales** en esa aplicación (así es de forma predeterminada). Los canales privados son solo para administradores, y en los de Slack hay que invitar antes al bot. Teams muestra los canales estándar e instala la aplicación en el equipo al guardar la suscripción.

## Canales de entrega

**Configuraciones › Notificaciones › Canales de entrega** contiene los robots de grupo (WeCom, DingTalk, Feishu), los webhooks de Teams y Slack, los webhooks genéricos y los canales de mensajes directos de las aplicaciones de mensajería, y decide quién puede publicar en cada grupo. Cómo se crea cada uno en su plataforma, qué recibe un grupo, las pruebas y la solución de problemas están en [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

## Valores predeterminados para todos

**Entrega predeterminada**, en **Ajustes básicos**, dentro de **Configuraciones › Notificaciones › Suscripciones y alertas › Configuración**, decide cómo reciben los mensajes quienes no han elegido en **Mi cuenta**: **Solo correo** (la opción predeterminada), **IM si está vinculado; si no, correo** o **Correo e IM**. Elija una opción con IM cuando la mayoría de las personas ya esté vinculada a una aplicación de mensajería.

Todas las programaciones, fechas relativas y periodos de alerta usan la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino, definida en **Configuraciones › General › Configuración del sistema**: la de la plataforma, o la propia del inquilino si uno de sus administradores la definió. Al cambiarla se recalculan las próximas ejecuciones de ese inquilino, o de todos los que siguen a la plataforma.

Los destinatarios con los mismos permisos comparten un renderizado. Esto se desactiva en el servidor con el ajuste `merge-renders`, descrito en [Otros límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#other-limits).

## Plantillas de mensaje

Todos los mensajes de suscripciones y alertas usan las plantillas de **Plantillas de mensaje**, en la misma pestaña; los usuarios no escriben las suyas. Un campo en blanco usa el texto predeterminado, que se muestra en gris. **Vista previa** muestra el resultado, con datos de ejemplo, como correo o como tarjeta de un chat de grupo; **Restaurar valores predeterminados** borra los cambios. Un marcador mal escrito se señala en rojo debajo de la vista previa, y la pestaña no se puede guardar hasta corregirlo.

![Plantillas de mensaje, pestaña Suscripciones: Asunto y Cuerpo del mensaje en blanco, con los valores predeterminados {report} {date} e {insight} {summary} {link}, los marcadores, y la vista previa de un correo con la línea Filtros, un resumen de IA de ejemplo, tres métricas, el botón Abrir el informe, el espacio de la captura, el pie y el enlace Gestionar lo que recibo](./images/ops-message-templates.png)

**Suscripciones** (asunto predeterminado `{report} {date}`; cuerpo `{insight}`, `{summary}`, `{link}`):

| Marcador | Se convierte en |
| --- | --- |
| `{report}` | El nombre del informe |
| `{page}` | El nombre de la pestaña; el del informe si no se eligió ninguna |
| `{date}`, `{time}` | La fecha y la hora de envío en la zona horaria del inquilino |
| `{filters}` | Los valores de filtro usados en esa ejecución. Aparecen automáticamente debajo del título, salvo que el cuerpo contenga `{filters}`. |
| `{owner}` | El propietario, cuyos permisos se aplican a los mensajes de los canales |
| `{recipient}` | El nombre del destinatario; vacío en los canales |
| `{summary}` | El resumen de cifras, una por línea con la forma *métrica: valor* |
| `{kpi:Title}` | Una sola cifra, por el título de su tarjeta, por ejemplo `{kpi:Net Sales}` |
| `{insight}` | El resumen de IA |
| `{link}` | El enlace **Abrir el informe**; en los correos es el botón, en esa posición |

**Alertas** (asunto predeterminado `[{severity}] {name} · {status}`, por ejemplo *[Advertencia] Net Sales por debajo de 1,500,000 · Anomalía detectada*; cuerpo `{summary}`, `{attribution}`, `{link}`, `{ask}`): `{name}` (el nombre de la alerta), `{metric}`, `{value}`, `{baseline}`, `{change}`, `{changePct}`, `{period}`, `{baselinePeriod}`, `{condition}`, `{severity}`, `{status}`, `{members}`, `{filters}`, `{report}`, `{owner}`, `{recipient}`, `{date}`, `{time}`, `{attribution}` (el análisis de IA), `{link}` (Abrir el informe), `{ask}` (Preguntar en el asistente de IA) y `{summary}` (el bloque estándar con el valor, la comparación, el cambio y la condición).

Los marcadores sin valor se quitan junto con la línea que dejan vacía. Las suscripciones a informes paginados usan la plantilla de suscripciones, con los parámetros del informe en `{filters}`.

Debajo de la plantilla, todos los mensajes dirigidos a una persona (excepto los de **Enviarme una prueba**) terminan con un pie que indica con los permisos de quién se obtuvieron los datos y con el enlace **Gestionar lo que recibo** (consulte [Enviados a mí](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)). Las plantillas no pueden quitarlos. Los mensajes publicados en canales no llevan ese enlace.

## Temas relacionados

- [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)
- [Qué son las suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
