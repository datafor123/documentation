---
source: 20177f5298
title: Qué son las suscripciones y alertas
description: Qué envían las suscripciones y las alertas de métricas, quién puede crearlas, de quién son los datos de cada mensaje, cómo se reciben y qué necesita el servidor para hacer los envíos.
---

# Qué son las suscripciones y alertas

Datafor puede llevar las cifras a las personas, sin esperar a que abran un informe:

- Una **suscripción** envía un panel de forma programada: una captura, las cifras clave y, si se quiere, un PDF, tablas en Excel y un breve resumen de IA.
- Una **alerta de métrica** comprueba una medida de forma programada y envía un mensaje solo cuando se cumple una condición, por ejemplo *Net Sales del mes pasado por debajo de 500.000* o *Paid Orders baja más de un 10&nbsp;% respecto al mes anterior*. Puede añadir un desglose de IA de lo que hay detrás del cambio.
- Una **suscripción a un informe paginado** genera el informe en PDF, Excel, Word o CSV y envía el archivo. Se crea en el visor de informes paginados; consulte [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/).

Las tres comparten destinatarios, canales de entrega y plantillas de mensaje.

| | Suscripción | Alerta de métrica |
| --- | --- | --- |
| **Qué envía** | El panel, cada vez que se ejecuta | Un mensaje solo cuando se cumple la condición (y otro al recuperarse, si se pide) |
| **Dónde se crea** | **Suscribirse**, en la barra de herramientas del panel | **Crear alerta**, en el menú de un gráfico o en una métrica de la biblioteca de métricas |
| **Cuándo se ejecuta** | Cada día, los días laborables, cada semana, cada mes o solo al hacer clic en **Ejecutar ahora** | Cada hora, día, semana o mes |
| **Qué datos ve cada persona** | Los suyos | Los del propietario, iguales para todos |
| **Dónde se administra** | **Mi cuenta › Mis suscripciones y alertas** | **Mi cuenta › Mis suscripciones y alertas** |

El agente de IA que hay dentro de un panel también prepara cualquiera de las dos a partir de una frase, como *Necesito recibir este panel todos los lunes a las 8* o *Quiero un aviso si las ventas netas bajan más de un 10&nbsp;% respecto al mes anterior*. Responde con una tarjeta de sugerencia. **Crear** abre el editor normal con los campos completados, y no se guarda nada hasta hacer clic en **Guardar**.

## Cómo se ejecutan

![Una suscripción genera el panel como cada destinatario; una alerta consulta su métrica como el propietario y solo continúa si se cumplen las condiciones. Ambas componen el mensaje con la plantilla del administrador y lo envían a las personas, a cada una por el medio que eligió en Mi cuenta, y a los canales como un único mensaje compartido. La suscripción enviada a una persona lleva los datos de esa persona; la que se publica en un canal y todas las alertas llevan los del propietario](./images/how-subscriptions-and-alerts-run.svg)

Lo que hay que tener claro es **de quién son los datos del mensaje**:

- **Suscripción enviada a una persona.** Se genera con los permisos de esa persona, incluida la seguridad a nivel de fila, de modo que dos destinatarios de la misma suscripción pueden recibir cifras distintas. Quienes tienen permisos idénticos comparten un solo renderizado, y así las listas largas de destinatarios se procesan rápido. Si los datos del informe dependen de quién inicia sesión (por ejemplo, una vista SQL que usa el nombre de inicio de sesión), Datafor genera automáticamente uno por persona.
- **Suscripción publicada en un canal.** Se genera una sola vez con los permisos del propietario, porque un grupo no tiene una identidad única. Todos los miembros del canal ven lo que ve el propietario. El editor lo avisa al añadir un canal.
- **Alerta.** Se evalúa con los permisos del propietario y da un solo resultado para todos. El mensaje lo indica.

A los destinatarios que no podrían ver los datos por sí mismos se los omite; el envío no les da acceso. Son quienes no pueden abrir el informe y, en las alertas, quienes no pueden usar el modelo. El editor los enumera antes de guardar.

## Cómo se reciben los mensajes

El medio de recepción no lo decide quien crea la suscripción, sino cada persona en **Mi cuenta › Mis suscripciones y alertas › Cómo recibo**: correo electrónico, mensaje directo en una aplicación de mensajería que el administrador haya conectado (Microsoft Teams, Slack, WeCom, DingTalk, Feishu) o las dos vías. Quien nunca eligió recibe los mensajes por el medio predeterminado del administrador, que es **Solo correo** mientras no se cambie. Si ninguno de los medios elegidos llega a la persona (por ejemplo, marcó Slack pero no tiene la cuenta vinculada), se usa el correo electrónico.

También es posible dejar de recibir: en **Enviados a mí**, cada persona ve lo que le envían los demás y puede desactivar **Recibir** en lo que no le interese. El propietario ve quién dejó de recibirlo, pero no puede volver a activárselo.

Los canales son otra cosa: lo que se publica en un canal de Slack o Teams, o en un robot de grupo (WeCom, DingTalk, Feishu) o un webhook configurado por un administrador, es un único mensaje compartido.

## Quién puede crear qué

| Tipo de usuario | Suscripciones | Alertas |
| --- | --- | --- |
| **Administrador** | Sin límite de número, con cualquier destinatario, rol o canal | Sin límite de número |
| **Creador** | Hasta 20 de forma predeterminada, con cualquier destinatario o rol; solo los canales que un administrador haya autorizado | Hasta 20 de forma predeterminada |
| **Lector** | Solo para sí mismo, hasta 5 de forma predeterminada; sin canales | Solo alertas *restringidas* creadas desde un gráfico y enviadas a sí mismo, hasta 5 de forma predeterminada |

Los administradores cambian estos límites en la [página de configuración de Suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab). Cada usuario ve y administra únicamente sus suscripciones y alertas; los administradores ven en esa página las de todos y pueden editarlas, eliminarlas o transferirlas a otro propietario.

## Qué necesita el servidor

El botón **Suscribirse** y la opción **Crear alerta** aparecen cuando está instalado el complemento de suscripciones y alertas. A partir de ahí, los envíos dependen de unos pocos ajustes, descritos en [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/):

| Para | Hace falta |
| --- | --- |
| Correo electrónico | Un servidor de correo que funcione, en **Configuraciones › Notificaciones › Correo electrónico** |
| Capturas, PDF, Excel, cifras y resumen de IA | El servicio de renderizado, que se instala con el agente de IA. Sin él, la suscripción envía el mensaje con el enlace **Abrir el informe**, pero nada de lo anterior. Las alertas no lo necesitan. |
| Resumen de IA y análisis de IA de las alertas | La extensión de IA, un servicio de IA configurado y un presupuesto diario mayor que 0 |
| Mensajes directos en aplicaciones de mensajería y canales de Slack o Teams | Una aplicación en **Configuraciones › Notificaciones › Plataformas de mensajería** y personas vinculadas a ella |
| Robots de grupo y webhooks | Un canal en **Configuraciones › Notificaciones › Canales de entrega**; consulte [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| Enlaces que funcionen fuera del servidor | **Configuraciones › Acceso e integración › Dirección del sitio** con la dirección que usan las personas |

Las programaciones, las fechas relativas y los periodos de las alertas siguen la [zona horaria del inquilino](/documentation/System/System-Configuration/#time-zone): la de la plataforma, salvo que un administrador del inquilino haya definido otra. Los editores muestran la próxima ejecución en esa zona y, si la del navegador es distinta, añaden el desfase, por ejemplo *(UTC+08:00)*.

## En esta sección

- [Suscribirse a un panel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/) (administradores)
- [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) (administradores)
- [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) (administradores)
