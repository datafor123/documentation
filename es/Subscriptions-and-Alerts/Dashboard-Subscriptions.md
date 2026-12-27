---
source: 0059e6e4ad
title: Suscribirse a un panel
description: Envíe un panel de forma programada a personas, roles y canales, con captura, cifras clave, PDF, Excel y un resumen de IA. Cada destinatario ve sus propios datos.
---

# Suscribirse a un panel

Una suscripción envía un panel de forma programada. Cada persona recibe una copia generada con sus propios permisos; los canales, una generada con los de usted. El funcionamiento general se explica en [Qué son las suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/).

## Crear una suscripción

1. Abra el panel y ponga en los filtros lo que deben ver los destinatarios. La suscripción parte de los valores que haya en pantalla.
2. Haga clic en **Suscribirse** en la barra de herramientas (el icono de calendario, junto a la exportación a PDF). Si todavía no tiene ninguna suscripción de ese panel, se abre directamente el editor; si ya las tiene, aparece un panel lateral con la lista y el editor se abre con **Nueva suscripción**.
3. Revise **Nombre**, **Enviar a**, **Cuándo** y **Datos**, añada canales si hacen falta y abra **Más opciones** para elegir qué se envía.
4. Haga clic en **Enviarme una prueba** para ver el resultado en su correo o en su aplicación de mensajería, y después en **Guardar**.

Lo que se recibe es lo que el panel le muestra a usted: si no tiene permiso sobre los datos de un componente, la copia enviada indica *sin permiso* en su lugar, igual que la pantalla. El editor ya no comprueba de antemano los permisos sobre el modelo, así que inicie sesión como el propietario de la suscripción y revise el panel.

**Si llega desde el agente de IA.** Al hacer clic en **Crear** en la tarjeta de sugerencia, la parte superior del editor repite la sugerencia, por ejemplo *Sugerencia del asistente de IA: enviar este panel cada lunes a las 08:00. Los filtros que menciona no se aplican automáticamente; revise «Datos» antes de guardar.* **Datos** lleva la marca **Revisar** hasta que lo cambie. Ponga usted los filtros: el editor parte de los valores predeterminados del informe, no de lo que diga la frase. Si el informe no tiene filtros que cambiar, la nota indica que la suscripción envía los datos predeterminados del informe.

![Cuadro de diálogo de suscripción a Retail Operations Overview EN: Nombre con el informe y la programación diaria a las 08:00, Enviar a con administrator (yo), Enviar a canales vacío, Cuándo en Diario a las 08:00 con la próxima ejecución 2026-11-21 08:00 (UTC+08:00), Datos con los filtros predeterminados del informe y Cambiar, y Más opciones contraído](./images/subscribe-editor.png)

### Nombre

Es la primera fila. Se genera con la forma *informe · programación*, por ejemplo *Retail Operations Overview EN · Cada día a las 08:00*, y se actualiza al cambiar la programación hasta que usted lo edite. Admite 60 caracteres como máximo.

### Enviar a

Personas y roles; usted figura de forma predeterminada. Escriba para buscar: los resultados salen agrupados en **Personas** y **Roles**, y cada rol indica cuántas personas tiene en ese momento. Los miembros de un rol se consultan en cada ejecución, de modo que quien entre en el rol la semana que viene empieza a recibir la suscripción sin tocar nada aquí.

Debajo del campo, la frase *Cada persona lo recibe como eligió en Mi cuenta* recuerda que usted no elige por los demás entre correo y mensajería. Si se va a omitir a alguien, el editor lo indica ahí mismo con el motivo antes de guardar, por ejemplo *El destinatario no puede leer este informe* o *Sin correo ni cuenta de IM vinculada*. Las personas omitidas nunca reciben el panel; para incluirlas, comparta antes el informe con ellas.

Una suscripción admite de forma predeterminada hasta 50 personas, contando a los miembros de cada rol. Para los usuarios de tipo Lector, **Enviar a** es una línea de solo lectura, como *Yo (Correo)*: solo pueden suscribirse a sí mismos, con el medio de recepción que tengan elegido.

### Enviar a canales

Añade un único mensaje compartido en un grupo. La lista tiene forma de árbol:

- **Slack · *nombre de la aplicación***: los canales públicos de la aplicación de Slack. Los privados solo aparecen para los administradores, y después de invitar en ellos al bot de Datafor.
- **Microsoft Teams · *nombre de la aplicación***: los equipos y, dentro de cada uno, sus canales estándar. Datafor instala la aplicación en el equipo al guardar.
- **Canales configurados por el administrador**: los robots de grupo de WeCom, DingTalk y Feishu y los webhooks que un administrador ha creado y le ha autorizado a usar; consulte [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

Un administrador puede desactivar **Permitir que los usuarios elijan canales** en una aplicación de Slack o Teams; entonces sus canales solo aparecen para los administradores.

![Árbol de Enviar a canales abierto, con Slack · datafor-slack contraído, Microsoft Teams · datafor expandido con sus equipos y el canal General, y los canales configurados por el administrador](./images/subscribe-channels.png)

La fila no aparece si no hay ningún canal en el que usted pueda publicar. Los mensajes de los canales se generan **con sus permisos** y los puede leer todo el canal, así que úselos solo con paneles cuyos datos puedan ver todos sus miembros.

### Cuándo

| Opción | Cuándo se ejecuta |
| --- | --- |
| **Diario** | Todos los días a la hora indicada |
| **Días laborables** | De lunes a viernes, también si es festivo |
| **Semanal** | Los días de la semana marcados |
| **Mensual** | Un día del mes o el último |
| **Manual** | Solo al hacer clic en **Ejecutar ahora**; no se ejecuta por sí sola |

Las horas son las de la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino. **Próximo:**, debajo del campo, muestra la siguiente ejecución, con el desfase si el navegador está en otra zona.

Si el servidor estaba parado a la hora programada, la ejecución perdida se recupera una vez tras el arranque, siempre que haya pasado menos de una hora; las más antiguas se omiten. Una ejecución que empieza cuando la anterior todavía no ha terminado se omite y así queda registrada.

### Datos

La línea dice *Filtros predeterminados del informe* o enumera los valores que haya cambiado. Con **Cambiar** se define cada filtro:

- **Filtros de miembros** (región, tienda, canal…): una lista desplegable con los miembros del filtro. **Seguir el valor del informe** usa lo que mostraría el propio informe.
- **Filtros de tiempo**: tienen a la derecha una segunda lista con fechas relativas, agrupadas en **Periodo actual** (por ejemplo, *Este año*; también **Período más reciente**, el último que tiene datos, sea cual sea la fecha de hoy), **Periodo anterior** (*Último año*, *El año anterior*) y **Últimos** (*Últimos 7 días*). Una fecha relativa se recalcula en cada envío, así que una suscripción con *Último mes* abarca siempre el mes anterior a la fecha de envío. Al elegir una, se desactiva el valor fijo de la izquierda.
- Los filtros cuyos valores el editor no puede enumerar (algunos componentes de fecha y las listas de miembros muy largas) muestran un cuadro de texto: escriba el valor como aparece en el informe y, si son varios, sepárelos con punto y coma.

## Más opciones

![Más opciones: Alcance con Página completa o Una pestaña, Diseño con Escritorio o Móvil, Resultados con Captura (PNG), Resumen de cifras y PDF, el interruptor Resumen de IA y Fechas](./images/subscribe-more-settings.png)

| Ajuste | Qué hace |
| --- | --- |
| **Alcance** | **Página completa** o **Una pestaña** de un informe con pestañas (solo se ofrece si las tiene). |
| **Diseño** | **Escritorio** o **Móvil**, que da una imagen alargada, fácil de leer en las aplicaciones de mensajería. Móvil solo está disponible si el informe tiene un [diseño móvil](/documentation/Visualization/Mobile-Layout-View/). |
| **Resultados** | **Captura (PNG)**: una imagen de la página. **Resumen de cifras**: los valores de las tarjetas de medida y de KPI del informe, escritos en el mensaje, uno por línea con la forma *nombre: valor*; no interviene la IA. **PDF**: la página en PDF. **Excel**: aparece si el informe tiene tablas; elija hasta 5 componentes de tabla, y cada uno se exporta a su propio archivo de Excel. Hay que elegir al menos un resultado. |
| **Resumen de IA** | Un texto breve sobre el panel, generado en el momento del envío **como cada destinatario**, por lo que solo trata de los datos que esa persona puede ver. **Estándar** tarda unos 30 segundos; **Detallado**, hasta 2 minutos. Necesita la extensión de IA. Los resúmenes consumen un presupuesto diario por inquilino; cuando se agota, las ejecuciones que queden ese día salen sin resumen. Si un administrador pone el presupuesto en 0, la opción no se muestra. |
| **Fechas** | Fechas de inicio y de fin, opcionales. Pasada la de fin, la suscripción se desactiva sola y usted recibe un correo. |

## Enviarme una prueba

**Enviarme una prueba** (abajo a la izquierda) envía la suscripción tal como está en el editor, guardada o no, solo a usted y por el medio de recepción que tenga elegido. El asunto empieza por *[Envío de prueba]*. No se publica nada en los canales, no se registra ninguna ejecución y la suscripción no cambia.

## Qué reciben los destinatarios

El asunto es el *nombre del informe* y la fecha, salvo que el administrador haya cambiado la [plantilla de mensaje](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates). Un correo contiene, por este orden: el título; una línea *Filtros* con los valores usados; el resumen de IA; el resumen de cifras; el botón **Abrir el informe**, que abre el panel con esos mismos filtros; la captura, y un pie que indica con los permisos de quién se obtuvieron los datos, con el enlace **Gestionar lo que recibo** (consulte [Enviados a mí](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)). El PDF y los archivos de Excel van adjuntos; si superan el límite del correo (25 MB de forma predeterminada), el mensaje lleva enlaces en su lugar.

En las aplicaciones de mensajería llega el mismo texto en forma de tarjeta. Cómo viajan las imágenes y los archivos depende de la plataforma:

| Destino | Captura | PDF y Excel |
| --- | --- | --- |
| Correo electrónico | En el cuerpo | Adjuntos |
| Mensaje directo o canal de Slack | Se sube | Se suben |
| Mensaje directo o canal de Teams | En la tarjeta | Enlaces de descarga |
| Mensaje directo de la aplicación de WeCom, DingTalk o Feishu | Se sube | Se suben |
| Robot de grupo de WeCom | Se sube | Se suben |
| Robot de DingTalk o Feishu, webhook genérico, webhook de Slack o Teams | Enlace temporal | Enlace temporal |

Los enlaces temporales funcionan sin iniciar sesión y vencen a los 7 días de forma predeterminada. Para usarlos, la plataforma de mensajería tiene que poder llegar al servidor. Si un administrador los desactiva, esos destinos reciben solo el texto y el enlace **Abrir el informe**.

Todos los resultados, incluidas las cifras y los archivos de Excel, los produce el servicio de renderizado. Si no está disponible en el momento del envío, el mensaje sale igualmente con el enlace **Abrir el informe**, pero sin ninguno de ellos, y la ejecución registra el problema.

## Administrar las suscripciones de este informe

Cuando ya existe alguna suscripción, **Suscribirse** abre un panel lateral con las de ese informe: programación, próxima ejecución, último resultado y el interruptor **Activa**, que pausa una suscripción sin eliminarla. **Ejecutar ahora** la envía de inmediato a todos; el menú **⋯** contiene **Editar**, **Ejecuciones** y **Eliminar**. Los administradores ven aquí las suscripciones de todos los usuarios al informe. Si el panel está abierto en la consola, **Gestionar todas mis suscripciones**, arriba a la derecha, abre las que usted tiene en todos los informes.

![Panel lateral de suscripciones de Retail Operations Overview EN con una suscripción semanal, su programación, la próxima ejecución, Sin ejecutar y el interruptor Activa](./images/subscriptions-drawer.png)

Todas sus suscripciones, de cualquier informe, están en **Mi cuenta › Mis suscripciones y alertas**. En [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/) se explican también los resultados y los problemas de las ejecuciones. Cuando una ejecución termina como **Parcial** o **Fallido**, usted recibe un correo con lo que salió mal.

## Límites

| Límite | Valor predeterminado |
| --- | --- |
| Suscripciones por usuario Creador | 20 (administradores: sin límite) |
| Suscripciones por usuario Lector (solo para sí mismo) | 5 |
| Personas por suscripción | 50 |
| Tablas de Excel por suscripción | 5 |
| Duración de una ejecución, con todos los destinatarios | 10 minutos |

Los administradores cambian los tres primeros en [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/).

## Temas relacionados

- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Filtrar por fechas relativas](/documentation/Analysis/Relative-Date-Filtering/)
