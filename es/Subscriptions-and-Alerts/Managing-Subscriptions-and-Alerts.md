---
source: a42fb1f030
title: Administrar sus suscripciones y alertas
description: Elija cómo recibe los mensajes; ejecute, pause, edite y elimine lo que creó; vea lo que le envían otras personas y deje de recibirlo; consulte los resultados de las ejecuciones y resuelva los problemas que indican.
---

# Administrar sus suscripciones y alertas

Abra el menú del perfil (arriba a la derecha), elija **Mi cuenta** y después **Mis suscripciones y alertas**. La página tiene **Cómo recibo** en la parte superior y dos listas debajo: **Creados por mí** y **Enviados a mí**. También se llega desde **Gestionar todas mis suscripciones**, en el panel lateral de **Suscribirse** de un informe, y desde el enlace que hay al final de cada mensaje recibido.

En el teléfono, la página muestra tarjetas en lugar de tablas, de modo que desde el enlace de un mensaje se puede revisar una suscripción o dejar de recibirla.

![Mis suscripciones y alertas: Cómo recibo con Correo marcado y los mensajes directos de Microsoft Teams y Slack, el selector Creados por mí y Enviados a mí, y la pestaña Suscripciones con dos suscripciones a paneles y una a un informe paginado, con destinatarios, calendario, último resultado y el interruptor Activa](./images/my-account-subscriptions.png)

## Cómo recibo

Aquí se decide cómo recibe **usted** todas las suscripciones, alertas y suscripciones a informes paginados en las que figura, sin importar quién las creó.

- **Correo** muestra la dirección de su perfil.
- Cada aplicación de mensajería conectada por el administrador aparece como una opción, por ejemplo **Mensaje directo de Microsoft Teams** o **Mensaje directo de Slack**, con la marca **Vinculado** o **Sin vincular**. Solo se pueden marcar las vinculadas; al hacer clic en **Sin vincular** se abre **Cuentas de mensajería vinculadas**. En Slack y Teams, el vínculo se hace por la dirección de correo de su perfil. Con WeCom, DingTalk y Feishu, abra Datafor una vez desde la aplicación de Datafor en esa plataforma e inicie sesión cuando se le pida; también puede vincularlo la sincronización del directorio que haga el administrador.
- Mientras no marque nada, se le aplica el valor predeterminado del administrador, que es **Solo correo** si no se ha cambiado. Una vez hecha su elección, **Volver al valor predeterminado del administrador**, al final de la línea, la deshace.
- Tiene que quedar marcado al menos un medio.
- Si en el momento del envío no se le puede llegar por ninguno de los medios elegidos, por ejemplo porque solo marcó Slack y el vínculo se eliminó, el mensaje se envía por correo; si no tiene dirección de correo, por cualquier aplicación de mensajería a la que esté vinculado.

Este ajuste no afecta a los mensajes que se publican en canales.

## Creados por mí

### Suscripciones

La pestaña **Suscripciones** reúne en una tabla sus suscripciones a paneles y sus [suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/), que llevan la etiqueta **Paginado**. Se puede filtrar por tipo, informe o último resultado. El nombre del informe, debajo de cada suscripción, lo abre.

| Columna o control | Qué muestra o qué hace |
| --- | --- |
| **Destinatarios** | Por ejemplo, *2 personas · 1 canales*; pase el puntero para ver los nombres. Quienes dejaron de recibirla se cuentan aparte, como en *3 personas (1 dejaron de recibirlo)*. |
| **Calendario** | La programación y la próxima ejecución |
| **Último resultado** | El resultado y la hora de la última ejecución |
| **Activa** | Pausa la suscripción o la reanuda. En pausa conserva su configuración y su historial. |
| **Ejecutar ahora** | La envía en ese momento a todos sus destinatarios y canales |
| **⋯ › Editar** | Abre el editor (suscripciones a paneles; las de informes paginados se editan en el visor de informes paginados). Si el informe no está abierto, el alcance conserva el valor guardado. |
| **⋯ › Ejecuciones** | Abre el historial de ejecuciones |
| **⋯ › Abrir informe** | Abre el informe |
| **⋯ › Eliminar** | Elimina la suscripción y su historial de ejecuciones. No afecta a los archivos ya enviados. |

### Alertas

![Pestaña Alertas de Creados por mí: dos alertas sin evaluar y una alerta de gravedad Advertencia en estado En alarma, cuya última evaluación indica Sigue anómalo, no se reenvió](./images/my-account-alerts.png)

La columna **Estado** indica la situación de cada alerta:

| Estado | Significado |
| --- | --- |
| **Sin evaluar** | Está guardada, pero todavía no se ha comprobado |
| **Normal** | En la última comprobación no se cumplió la condición |
| **En alarma** / **En alarma: 3 miembros** | La condición se cumple, en conjunto o en ese número de miembros si la alerta los comprueba por separado |
| **Silenciada hasta …** | Los mensajes se retienen hasta ese momento |
| **Evaluación fallida** | La última comprobación no pudo calcular un resultado; consulte su ejecución |
| **Desactivada** | Está apagada |

| Control | Qué hace |
| --- | --- |
| **Activa** | Activa o desactiva la alerta. |
| **Evaluar ahora** | Hace una comprobación en ese momento y envía un mensaje si el resultado lo requiere. Si la alerta está desactivada, el mensaje se le envía solo a usted, para que vea qué enviaría. |
| **⋯ › Editar** | Abre el editor. |
| **⋯ › Ejecuciones** | Abre el historial de la alerta. |
| **⋯ › Silenciar 24 h** / **Quitar silencio** | Retiene los mensajes durante 24 horas para todos los destinatarios, o levanta el silencio. Las comprobaciones continúan. |
| **⋯ › Eliminar** | Elimina la alerta y su historial. No se puede deshacer. |

## Enviados a mí

**Enviados a mí** contiene lo que otras personas configuraron y Datafor le ha enviado de verdad: suscripciones a paneles, alertas y suscripciones a informes paginados, con quién configuró cada una, cuándo la recibió por última vez y el interruptor **Recibir**. El número que aparece en el selector indica cuántas son. Si usted no ha creado nada pero recibe algo, la página se abre por esta lista.

![Enviados a mí 3: una suscripción a un panel y una alerta configuradas por otros usuarios, con la última recepción y el interruptor Recibir activado, y una suscripción a un informe paginado desactivada y con la marca Recepción detenida](./images/my-account-received.png)

- Un elemento aparece después del primer envío que le llega, no al añadirlo a usted como destinatario. Permanece durante el periodo de retención de las ejecuciones (90 días de forma predeterminada) desde el último envío, así que, si lo quitan de los destinatarios, seguirá un tiempo en la lista con una fecha antigua en **Última recepción**.
- Da igual cómo se lo haya incluido: por su nombre, por un rol o por la lista de destinatarios de un informe paginado.
- Las suscripciones y alertas eliminadas desaparecen de la lista.

**Desactive Recibir** para dejar de recibir una. Tras confirmarlo, ya no se genera ni se envía para usted, y el propietario ve *1 dejaron de recibirlo* junto a los destinatarios. Solo usted puede volver a activarla: el propietario no puede, ni siquiera quitándolo de los destinatarios y añadiéndolo otra vez. No afecta a los mensajes que se publican en canales de grupo. Tampoco es lo mismo que **Silenciar 24 h** en una alerta, que la detiene un día para todos.

Todos los correos y mensajes directos llevan un enlace al final: **Gestionar lo que recibo**, que abre esta lista en ese elemento, o **Gestionar esta suscripción o alerta**, si usted es el propietario. Los dos exigen iniciar sesión. No existe la baja con un solo clic sin iniciar sesión.

## Historial de ejecuciones

**Ejecuciones** enumera las ejecuciones, de la más reciente a la más antigua, con la hora de inicio, el disparador (**Calendario** o **Manual**), el estado y cuántos envíos se hicieron, fallaron o se omitieron. Expanda una para ver los detalles. Las ejecuciones se conservan 90 días de forma predeterminada.

### Resultados de las ejecuciones

La ejecución de una suscripción termina con uno de estos tres resultados, según si todos los que debían recibirla la recibieron completa:

| Resultado | Significado | El propietario recibe un correo |
| --- | --- | --- |
| **Completado** | Todos lo recibieron, completo. Puede llevar avisos. | No |
| **Parcial** | Alguien no lo recibió, o lo que se envió está incompleto (falló un componente, una exportación era demasiado grande) | Sí |
| **Fallido** | No lo recibió nadie | Sí |

Mientras la ejecución está en curso, su estado es **En cola** o **En ejecución**.

Los **avisos** se muestran en gris y no cambian el resultado: *Presupuesto diario de resúmenes de IA agotado* (se envió sin resumen), *Presupuesto diario de atribuciones agotado*, *Las tareas proactivas están desactivadas en el asistente de IA; sin atribución*, *Sin diseño móvil; se usó el de escritorio* y *El destinatario dejó de recibirlo*. Si todos los destinatarios dejaron de recibirla, la ejecución termina como **Completado** sin ningún envío.

Los detalles muestran, para cada destinatario y canal:

- **Renderizado**: **Correcto**, **Fallido**, **Omitido** o **Renderizado compartido con *nombre***, cuando la persona tiene los mismos permisos que otra para la que ya se generó.
- **Resultados de entrega**: cada medio por el que se envió el mensaje, como **Correo** o **Mensaje directo de Teams**, con **Entregado**, **Fallido** y el motivo, u **Omitido (sin cuenta vinculada)**.
- **Problemas** y avisos de ese destinatario. **Detalles técnicos**, contraído, contiene el mensaje original del servicio de renderizado, si lo hay.

Debajo de la lista, **Archivos generados** enlaza la captura, el PDF y los archivos de Excel de la ejecución hasta que vencen.

Las **ejecuciones de alertas** añaden un **Resultado**: **Normal**, **Entró en alarma**, **Sigue en alarma**, **Recuperada**, **Silenciada** o **En enfriamiento** (consulte [Cuándo se envía un mensaje](/documentation/Subscriptions-and-Alerts/Metric-Alerts/#how-an-alert-decides-to-send)). Un recordatorio que todavía no tocaba figura como *Sigue anómalo, no se reenvió*. Al expandirlas se ven el periodo evaluado y su valor, la comparación, qué condiciones se cumplieron, los miembros si se comprueban por separado y el estado del análisis de IA.

![Historial de la alerta de Net Sales por debajo de 1,500,000: una ejecución manual, Completado, resultado Normal, 0 enviados, expandida con el periodo 2026 y su valor 2,051,342.07, el periodo de comparación 2025 con 3,042,742.32, un cambio de -32.58% y No cumple](./images/alert-history.png)

El propietario de una alerta recibe un correo cuando falla una comprobación, cuando una alerta restringida se desactiva porque cambió su gráfico y cuando no se pudo entregar un mensaje.

## Problemas y qué hacer

| Problema indicado | Qué significa | Qué hacer |
| --- | --- | --- |
| *El destinatario no puede leer este informe* | La persona no tiene permiso de lectura sobre el informe | Comparta el informe con ella o quítela |
| *El destinatario no tiene acceso a este modelo de análisis* | En alertas: la persona no puede usar el modelo | Dele acceso al modelo o quítela |
| *Sin correo ni cuenta de IM vinculada* / *El destinatario no tiene correo* / *El destinatario no tiene cuenta de IM vinculada* | No hay forma de llegar a la persona | Añada una dirección de correo a su usuario o pídale que vincule una aplicación de mensajería |
| *Destinatario no encontrado* / *El destinatario está desactivado* | El usuario se eliminó o se desactivó | Quítelo |
| *Servicio de renderizado inaccesible; esta vez sin captura* | El servicio de renderizado estaba parado; el mensaje salió solo con el enlace | Pida a un administrador que inicie el servicio de renderizado |
| *La página no terminó de cargarse a tiempo; la captura puede estar incompleta* | El panel aún se estaba cargando cuando se hizo la captura | Ejecútela de nuevo; si se repite, busque componentes lentos |
| *El renderizado de la página agotó el tiempo* / *Error de renderizado* / *Falló la consulta de un componente* | El panel no terminó de cargarse para ese destinatario | Abra el informe como lo haría esa persona y revise el componente lento o con error |
| *Falló el resumen de IA* | El mensaje salió sin el resumen | Compruebe si el servicio de IA funciona; la siguiente ejecución lo vuelve a intentar |
| *El adjunto supera el límite de tamaño* | El PDF y los archivos de Excel superaron el límite del correo, que lleva enlaces en su lugar | Nada; o envíe menos tablas de Excel, o una pestaña en lugar de la página completa |
| *Enlaces temporales bloqueados* | Los mensajes de DingTalk, Feishu o webhook salieron sin imágenes ni archivos | Pida a un administrador que permita los enlaces temporales |
| *La entrega por el canal falló tras reintentos* / *Límite de frecuencia del canal* | La plataforma de mensajería rechazó el mensaje o estaba saturada | Compruebe el canal con **Probar**, en Canales de entrega |
| *La ejecución anterior sigue en curso; esta se omitió* | La programación es más corta que lo que tarda una ejecución | Reduzca destinatarios o resultados, o ejecútela con menos frecuencia |
| *Ejecución interrumpida* | El servidor se reinició durante la ejecución | Ejecútela de nuevo |
| *El creador no puede leer este informe* | El informe se eliminó, o usted perdió el acceso. Si solo cambió de nombre o de carpeta, se sigue automáticamente. | Recupere el acceso o vuelva a crear la suscripción |
| *El creador está desactivado* / *El creador ya no existe* | La cuenta del propietario se desactivó o se eliminó | Un administrador puede [transferirla](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#transfer-to-another-owner) a otra persona |
| *La consulta de la alerta falló* / *La consulta de la alerta agotó el tiempo* | La medida o un filtro ya no existe, o el modelo es lento | Edite la alerta; la ejecución muestra el mensaje de la base de datos o del modelo |
| *Sin datos para el periodo evaluado* | El modelo todavía no tiene nada de ese periodo; las condiciones cuentan como no cumplidas | Revise la carga de datos, elija **Último periodo con datos (*mes*)** o añada una condición **Sin datos nuevos durante** |
| *Sin datos en el periodo de comparación (o es 0)* | Una condición de cambio no tenía con qué comparar | Elija otro periodo u otra comparación |
| *Demasiados miembros para la evaluación por miembro* | **Comprobar por separado** encontró más de 200 miembros; los demás no se comprobaron | Añada un filtro o compruebe un campo menos detallado |
| *La atribución agotó el tiempo* / *La atribución falló* | La alerta se envió sin el desglose de IA | Compruebe si el resultado llegó más tarde y figura en la ejecución; si no, consulte a un administrador |
| *El informe o el componente cambiaron y la alerta se desactivó* | Una alerta restringida ya no corresponde a su gráfico | Vuelva a crearla desde el gráfico |

Los administradores ven los fallos que les corresponden, como el servicio de renderizado o un canal que no funciona, en la [pestaña Resumen](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#needs-attention).

## Temas relacionados

- [Suscribirse a un panel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Mi cuenta](/documentation/Console/My-Account/)
