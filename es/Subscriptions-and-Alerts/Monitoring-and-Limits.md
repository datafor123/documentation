---
source: 394bd1026f
title: Supervisión y límites
description: Para administradores. Vea qué requiere su atención, administre las suscripciones y alertas de todos, transfiéralas a otra persona, revise cada ejecución y defina límites, presupuestos de IA, retención y plantillas.
---

# Supervisión y límites

Esta página es para administradores. **Configuraciones › Notificaciones › Suscripciones y alertas** abarca las suscripciones a paneles, las alertas de métricas y las suscripciones a informes paginados de todos los usuarios. Tiene cinco pestañas: **Resumen**, **Suscripciones**, **Alertas**, **Historial** y **Configuración**. La pestaña forma parte de la dirección (`#/settings/notify-ops?tab=alerts`), así que se conserva al recargar la página o usar el botón Atrás del navegador.

## Pestaña Resumen

![Resumen: Los servicios funcionan con normalidad, con los presupuestos de hoy de resúmenes de IA y de atribución; Requiere atención con una suscripción cuya página no terminó de cargarse, con Ejecutar ahora y Ver ejecuciones; y Hoy con el número de ejecuciones completadas, parciales y fallidas](./images/ops-overview.png)

### Línea de estado

Si todo va bien, dice **Los servicios funcionan con normalidad**, y en **Detalles** se ven el **Servicio de renderizado** (la cola y el percentil 95 del tiempo de renderizado), los **Enlaces temporales** y el **Programador**. Lo que falla aparece aparte, en rojo, con lo que hay que hacer, por ejemplo *El programador no está en marcha: las suscripciones y alertas programadas no se ejecutarán. Revise datafor.log y reinicie el servidor.*

**Presupuesto de IA (hoy)** y **Presupuesto de atribución (hoy)** muestran el consumo del día, como *3 / 200*. Se ponen en naranja al llegar al 80&nbsp;%, en rojo cuando se agotan, y dicen **Desactivado** si el presupuesto es 0.

### Requiere atención

El número que hay junto al título cuenta solo lo que tiene que arreglar un administrador. Una suscripción o alerta aparece aquí cuando su última ejecución falló o terminó como **Parcial** por un motivo que el propietario no puede resolver:

| Motivo | Qué ofrece el elemento |
| --- | --- |
| Servicio de renderizado inaccesible, renderizado de la página fallido o con el tiempo agotado, página que no terminó de cargarse, ejecución interrumpida o con el tiempo agotado | **Ejecutar ahora**, una vez resuelta la causa |
| Entrega por el canal fallida, canal inexistente, límite de frecuencia del canal | **Ir a «Canales de entrega»** |
| Enlaces temporales bloqueados | **Ir a «Dirección del sitio»**; consulte [Enlaces temporales](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links) |
| Resumen de IA o atribución fallidos | **Ir a «Servicio de IA»** |
| Destinatario sin dirección de correo | **Ir a «Usuarios»** |
| El propietario está desactivado o ya no existe, y la suscripción o alerta sigue activa | **Transferir** a otra persona o **Desactivar** |

Los elementos con el mismo motivo se agrupan bajo un solo título con el número de afectados, de modo que un servicio de renderizado parado aparece una vez, no una por suscripción. Cada elemento indica desde cuándo falla y en cuántas ejecuciones seguidas, y **Ver ejecuciones** abre su historial. **Ejecutar ahora** pide antes una confirmación en la que indica cuántas personas y canales lo recibirán. **Evaluar ahora**, en una alerta, no pregunta, porque solo envía algo si se cumple la condición.

Los fallos que puede resolver el propietario no se cuentan: un destinatario sin acceso al informe, la consulta de un componente o de una alerta que falla después de cambiar el modelo, una exportación demasiado grande. El propietario ya recibió un correo. Se resumen debajo en una línea, *Otros 2 no se completaron por motivos de negocio; se avisó a sus creadores*, y **Ver** los enumera con **Abrir informe** y **Ver ejecuciones**. Uno de ellos sube a **Requiere atención** en estos casos:

- falló 5 veces seguidas o durante 7 días: *El creador no lo ha resuelto*, con **Transferir** y **Desactivar**;
- su propietario no tiene dirección de correo: *El creador no tiene correo y no recibe el aviso*;
- los elementos de 3 propietarios o más fallaron por el mismo motivo en 24 horas: *Varios fallaron a la vez; posible causa común*, que suele ser un problema de la fuente de datos o del modelo.

Un elemento sale de la lista cuando una ejecución posterior termina bien. Las suscripciones y alertas desactivadas no aparecen nunca, y las que solo se ejecutan a mano desaparecen 7 días después de su última ejecución. Las ejecuciones que terminaron como **Completado** con algún aviso, como un presupuesto de IA agotado, no son problemas; consulte [Resultados de las ejecuciones](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-results).

### Hoy

Las ejecuciones del día por resultado, para suscripciones, alertas e informes paginados. Al hacer clic en un número se abre **Historial** con ese filtro.

## Pestañas Suscripciones y Alertas

![Pestaña Suscripciones: filtros de tipo, creador e informe y búsqueda por nombre, y una lista con nombre, informe y creador, destinatarios, calendario con la próxima ejecución, último resultado, el interruptor Activa, Ejecutar ahora y el menú ⋯; una de las filas es una suscripción a un informe paginado](./images/ops-subscriptions.png)

**Suscripciones** reúne las suscripciones a paneles y a informes paginados; estas llevan la etiqueta **Paginado** debajo del nombre. Se puede filtrar por tipo, propietario (**Creador** en la interfaz) e informe, o buscar por nombre. **Alertas** tiene la misma disposición, con un filtro por modelo, la métrica y la condición, y el **Estado** de cada alerta. Si la última evaluación falló, el estado aparece atenuado y con la indicación de que puede estar desactualizado.

**Destinatarios** resume quién la recibe, por ejemplo *2 personas · 1 canales*, *Lista de 12 entradas* o *Lista SQL* en los informes paginados, o *Solo se guarda en carpeta*. Pase el puntero para ver los nombres. Quienes [dejaron de recibirla](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) se cuentan aparte: *3 personas (1 dejaron de recibirlo)*.

Acciones de cada fila:

| Acción | Qué hace |
| --- | --- |
| **Activa** | La pausa o la reanuda |
| **Ejecutar ahora** / **Evaluar ahora** | La ejecuta en ese momento; en las suscripciones, previa confirmación |
| **⋯ › Ejecuciones** | Su historial de ejecuciones |
| **⋯ › Abrir informe** | Abre el informe (las suscripciones a informes paginados se editan ahí, en el visor) |
| **⋯ › Editar** | Abre el editor. Al guardar se comprueba el informe o el modelo con los permisos del propietario, no con los de usted, y los destinatarios que no podrían ver los datos se enumeran como siempre. Si el propietario es un usuario Lector, **Enviar a** queda fijo en él y no se pueden añadir canales. |
| **⋯ › Transferir** | La pasa a otro usuario; consulte más abajo |
| **⋯ › Eliminar** | Elimina la suscripción o alerta y su historial de ejecuciones, tras una confirmación que nombra al propietario |

Marque varias filas para usar **Desactivar** o **Transferir** con todas a la vez.

### Transferir a otro propietario

Úselo cuando alguien deja la empresa o cambia de puesto: filtre por propietario, marque todas las filas, haga clic en **Transferir** y elija al nuevo propietario. A partir de ese momento las administra él y se ejecutan con sus permisos, de modo que los mensajes de los canales y las alertas muestran sus datos.

- El nuevo propietario tiene que poder leer el informe (o usar el modelo, en las alertas) y no tener ya una con el mismo nombre. Los usuarios de tipo Lector no pueden hacerse cargo. Lo que no se puede transferir se queda en el cuadro de diálogo con el motivo, para que elija a otra persona.
- No se comprueban los límites de número.
- Se avisa al propietario anterior y al nuevo, y la transferencia queda en el [registro de auditoría](/documentation/System/Audit-Log/).

## Pestaña Historial

Contiene todas las ejecuciones de los tres tipos en una sola lista, de la más reciente a la más antigua: tipo, **Calendario** o **Manual**, nombre, informe y propietario, resultado (por ejemplo, *Completado · 3 entregado(s)* o *No enviada · Sigue en alarma*) y hora. Se puede filtrar por tipo, estado, fecha, objeto o propietario. Haga clic en un nombre para ver solo sus ejecuciones, con los detalles que se describen en [Historial de ejecuciones](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#run-history). Se conservan durante el periodo de retención que se indica más abajo.

## Pestaña Configuración

![Pestaña Configuración: Ajustes básicos con Entrega predeterminada en Solo correo, Retención de 90 días y los enlaces a los canales de entrega y las plataformas de mensajería, y Límites para creadores, lectores y destinatarios](./images/ops-settings.png)

Los ajustes se aplican sin reiniciar. Una barra en la parte inferior cuenta los cambios y ofrece **Descartar** y **Guardar**, que guarda la pestaña completa. Al pasar a otra pestaña con cambios sin guardar, se pregunta si quiere seguir editando, descartarlos o guardarlos antes.

**Ajustes básicos**: **Entrega predeterminada** (consulte [Valores predeterminados para todos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#defaults-for-everyone)) y **Retención (días)**, que indica cuánto tiempo se conservan las ejecuciones y los archivos generados, 90 días de forma predeterminada. La limpieza se ejecuta todos los días a las 03:00.

**Límites** y **Límites diarios de IA**:

| Ajuste | Valor predeterminado | Observaciones |
| --- | --- | --- |
| **Suscripciones por creador** | 20 | Los administradores no tienen límite |
| **Alertas por creador** | 20 | Los administradores no tienen límite |
| **Suscripciones por lector** | 5 | Los usuarios de tipo Lector solo pueden suscribirse a sí mismos |
| **Alertas restringidas por lector** | 5 | Con 0 se desactivan las alertas restringidas |
| **Destinatarios por suscripción** | 50 | Personas, contando a los miembros de cada rol |
| **Resúmenes de IA por día** | 200 | Resúmenes de IA al día por inquilino. Con 0 se desactivan y la opción desaparece del editor. Cuando se agota el presupuesto, las ejecuciones que quedan ese día salen sin resumen. |
| **Atribuciones diarias** | 50 | Análisis de IA de alertas al día por inquilino; con 0 se desactivan |

El resumen de IA y el análisis de las alertas no consumen la cuota de IA personal de nadie; los limitan estos dos presupuestos. Consulte también [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/).

**Plantillas de mensaje**: consulte [Plantillas de mensaje](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates).

**Avanzado** (contraído):

| Ajuste o acción | Efecto |
| --- | --- |
| **Permitir imágenes y archivos en mensajes de IM**, **Validez del enlace (días)** | Los enlaces temporales de los robots de DingTalk y Feishu y de los webhooks; consulte [Enlaces temporales](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links) |
| **Limpiar ahora** | Elimina de inmediato las ejecuciones y los archivos más antiguos que el periodo de retención |
| **Rotar el secreto del token del sistema** | Vuelve a generar la clave con la que el complemento abre los informes como cada destinatario. Las ejecuciones en curso pueden fallar, así que hágalo cuando no haya ninguna. |

La zona horaria de las programaciones se define por inquilino en [Configuración del sistema](/documentation/System/System-Configuration/#time-zone). Los recuentos de *hoy* de esta página usan la zona del inquilino; un administrador de la plataforma que mira todos los inquilinos los ve en la zona de la plataforma.

## Otros límites

Los demás límites están en el `settings.xml` del complemento, en `pentaho-solutions/system/datafor-notify/`. Para que un cambio surta efecto hay que reiniciar.

| Clave | Valor predeterminado | Significado |
| --- | --- | --- |
| `run-concurrency` | 2 | Suscripciones que se ejecutan a la vez |
| `run-timeout-minutes` | 10 | Duración máxima de una ejecución, con todos los destinatarios |
| `render-concurrency` | 2 | Páginas que se envían a la vez al servicio de renderizado |
| `render-timeout-seconds` | 120 | Tiempo para generar una página |
| `insight-timeout-seconds` | 150 | Tiempo adicional para el resumen de IA |
| `merge-renders` | true | Los destinatarios con los mismos permisos comparten un renderizado; los informes cuyos datos dependen de quién inicia sesión se generan igualmente por persona. Con `false` se genera uno por destinatario. |
| `mail-attachment-max-mb` | 25 | Por encima de este tamaño, los correos llevan enlaces en lugar de adjuntos |
| `im-file-max-mb` | 20 | Tamaño máximo de un archivo que se sube a una plataforma de mensajería |
| `asset-link-max-days` | 30 | Valor máximo que un administrador puede dar a **Validez del enlace** |
| `alert-eval-concurrency` | 2 | Alertas que se evalúan a la vez |
| `alert-query-timeout-seconds` | 60 | Tiempo para la consulta de una alerta |
| `alert-max-members` | 200 | Miembros que comprueba **Comprobar por separado** |
| `attribution-timeout-seconds` | 180 | Cuánto espera una alerta su análisis de IA |
| `webhook-timeout-seconds` | 10 | Tiempo de espera de las llamadas a robots y webhooks |
| `channel-rate-per-minute` | 18 | Mensajes por minuto y robot |
| `render-url` | `http://127.0.0.1:38082` | Dirección del servicio de renderizado |
| `public-base-url` | vacío | Prefijo de los enlaces de los mensajes; vacío, se usa la **Dirección del sitio** |
| `output-dir` | vacío | Dónde se guardan las definiciones, las ejecuciones y los archivos; vacío, en `pentaho-solutions/system/datafor-notify-output` |

Las definiciones de suscripciones y alertas, las ejecuciones y los archivos generados son archivos normales dentro de la carpeta de salida, con una carpeta por inquilino. Compruebe que las copias de seguridad del servidor la incluyen.

## Registro de auditoría

En el [registro de auditoría](/documentation/System/Audit-Log/), en el grupo **Suscripciones y alertas**, quedan los cambios en suscripciones, alertas, canales de entrega y estos ajustes, las transferencias, quién deja de recibir o vuelve a recibir, los silencios y la rotación del token. **Ejecutar suscripción** y **Ejecutar alerta** se registran una vez por ejecución, al terminar, como tareas programadas: todas las de suscripciones y, de las alertas, las comprobaciones que enviaron algo o fallaron. El registro lleva el número de ejecución, el resultado y a cuántos destinatarios se llegó; quién recibió qué y por qué medio queda en el historial de ejecuciones.

## Temas relacionados

- [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Administrar sus suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
