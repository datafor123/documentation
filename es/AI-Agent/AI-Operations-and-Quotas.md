---
source: cf5a3efe0a
title: Uso y cuotas de la IA
description: Consulte el uso del agente de IA, fije si lo necesita una cuota diaria de preguntas por usuario y decida cuánto tiempo se conservan las preguntas, los diagnósticos y los borradores de informe.
---

# Uso y cuotas de la IA

El panel **Operaciones** del agente de IA muestra las estadísticas de uso y contiene la cuota diaria de preguntas.

## 1. Abrir Operaciones

1. Haga clic en **Agente AI** en la navegación izquierda, justo debajo de **Inicio**.
2. En la barra de herramientas superior, haga clic en **Operaciones**. Solo lo ven los administradores.

El panel tiene dos pestañas, **Uso** y **Cuota**.

## 2. Revisar el uso

Elija un periodo con **Hoy**, **Últimos 7 días**, **Este mes** o **Personalizado** y haga clic en **Actualizar**.

<div align="left"><img src="./images/ai-ops-usage-panel.png" alt="Panel Operaciones, pestaña Uso con los últimos 7 días: Preguntas, Tasa de éxito, Tiempo de respuesta con su p95 y Total de tokens con entrada y salida" width="420px" /></div>

El resumen muestra:

- Preguntas
- Tasa de éxito
- Tiempo de respuesta y p95
- Total de tokens de entrada y de salida

Con estos valores se detectan aumentos de uso, solicitudes fallidas, cambios de latencia y consumo de tokens. Son indicadores de operación: antes de atribuir una causa a una anomalía, examine los detalles de las solicitudes y los registros del proveedor.

Para vigilar la cola, configurar los procesos de análisis y repetir una prueba de capacidad, consulte [Atender muchas preguntas a la vez](/documentation/AI-Agent/Managing-High-Concurrency/). La tarjeta Tiempo de respuesta se calcula con las duraciones registradas de las ejecuciones; para evaluar la espera en la cola, mida aparte el tiempo entre el envío y la respuesta.

## 3. Configurar la cuota diaria de preguntas

Abra **Cuota**.

<div align="left"><img src="./images/ai-ops-quota-panel.png" alt="Panel Operaciones, pestaña Cuota: Activar la cuota diaria de preguntas, Cuota predeterminada, Eximir a los administradores, Excepciones por rol y tipo de usuario con Añadir regla, y Guardar" width="420px" /></div>

Hay cuatro controles:

| Control | Para qué sirve |
| --- | --- |
| **Activar la cuota diaria de preguntas** | Activa o desactiva el límite diario de preguntas por usuario. Está desactivado de forma predeterminada. |
| **Cuota predeterminada** | Fija las preguntas por día y usuario cuando no hay una regla más específica. |
| **Eximir a los administradores** | Si está activado, los administradores no tienen límite diario. Está activado de forma predeterminada. |
| **Excepciones por rol y tipo de usuario** | Añade reglas de cuota más específicas. |

Si a un usuario se le aplican varias reglas, vale la cuota más alta. Después de cambiar la configuración, haga clic en **Guardar**.

Cómo se cuentan las preguntas:

- **El día sigue la zona horaria del servidor.** El recuento empieza de nuevo a medianoche en el servidor del agente de IA, no a la medianoche de cada usuario.
- **Las preguntas fallidas o canceladas no cuentan.** Una pregunta cuenta en el día en que se hizo, aunque termine después de medianoche.
- **Varias preguntas hechas en el mismo momento** pueden pasar todas la comprobación, de modo que un usuario puede superar el límite en tantas preguntas como estén aún en envío.

Quien llega al límite ve este mensaje:

> Ha agotado las preguntas de hoy (_cuota_ por día). Podrá volver a preguntar después de _hora_. Contacte con su administrador si necesita un límite mayor.

_cuota_ es la cuota diaria del usuario y _hora_, la siguiente medianoche del servidor en la hora local del usuario. La pregunta no llega a iniciarse.

La cuota diaria controla el uso a lo largo de un día. No limita las preguntas simultáneas ni aumenta la capacidad de procesamiento; el número de procesos de análisis se calcula aparte, con [Atender muchas preguntas a la vez](/documentation/AI-Agent/Managing-High-Concurrency/).

## 4. Retención de los datos del agente

De cada pregunta que responde, el agente de IA conserva la ejecución, con filas de muestra del resultado, y sus trazas de diagnóstico. También conserva los borradores de informe creados con **Informe a partir de esta conversación** y desde los clientes de IA. Desde la versión 10.03, el administrador de la plataforma decide cuánto tiempo se guardan en **Configuraciones › Agente de IA › Configuración de la plataforma**.

Esa página solo la ve el administrador de la plataforma, es decir, el administrador del inquilino predeterminado que administra los inquilinos. Vale para todo el servidor, con todos sus inquilinos; los administradores de un inquilino no la ven.

<div align="left"><img src="./images/ai-platform-settings-retention.png" alt="Configuraciones › Agente de IA › Configuración de la plataforma: Retención de datos con Eliminar registros caducados desactivado, ejecuciones 90 días, diagnósticos 14 días, borradores de informe 30 días, el resultado de Ver el efecto y Última limpieza con Todavía no hay limpiezas" width="100%" /></div>

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Eliminar registros caducados** | Desactivado | Activa la eliminación. Mientras esté desactivado no se elimina nada y los demás valores no tienen efecto. |
| **Conservar ejecuciones (días)** | 90 | Elimina las preguntas y los resultados más antiguos, con todo lo registrado sobre ellos. |
| **Conservar diagnósticos (días)** | 14 | Elimina las trazas de diagnóstico más antiguas. No puede ser un plazo mayor que el de las ejecuciones. |
| **Conservar borradores de informe (días)** | 30 | Elimina los borradores sin cambios durante ese tiempo, estén guardados o no. El informe guardado a partir de un borrador está en Datafor y se conserva. |

Los plazos son días enteros, de 1 a 3650. No existe la opción de conservar siempre: para eso hay que dejar desactivada la eliminación.

1. Indique los plazos y haga clic en **Ver el efecto**: *Con estos periodos, la primera limpieza eliminaría 1647 ejecuciones, 136599 diagnósticos y 0 borradores de informe.* Con esta comprobación no se elimina nada.
2. Active **Eliminar registros caducados** y guarde. Si el cambio va a eliminar registros, Datafor lo pregunta antes e indica cuántos: *¿Eliminar los registros caducados?* … *No se pueden recuperar.* Haga clic en **Guardar y eliminar**.
3. La primera limpieza empieza en menos de un minuto, sin reiniciar; después se repite cada hora. **Última limpieza** muestra la hora y lo que se eliminó, o que falló y se volverá a intentar.

Junto a cada valor se ve de dónde sale: **Definido aquí**, **Desde .env** (las claves `AGENT_VNEXT_RETENTION_ENABLED`, `AGENT_VNEXT_RETENTION_RUN_DAYS`, `AGENT_VNEXT_RETENTION_TRACE_DAYS` y `AGENT_VNEXT_RETENTION_REPORT_DRAFT_DAYS` de `ai-agent/.env`) o, sin etiqueta, el valor predeterminado del producto. Lo definido en esta página tiene prioridad sobre `.env`. **Volver a .env y a los valores predeterminados** quita de inmediato, sin tener que guardar, todos los valores definidos aquí.

- Una ejecución que una conversación todavía usa para las preguntas de seguimiento se conserva hasta que deja de hacer falta.
- El registro de auditoría no se ve afectado; tiene su propia retención en **Configuraciones › Operaciones › Registro de auditoría**.
- Una conversación del **Historial** cuyas ejecuciones se hayan eliminado puede dejar de mostrar las respuestas.
- La limpieza tiene su propio proceso dentro del agente de IA, que con los dos procesos de análisis predeterminados ejecuta seis en total; con la eliminación desactivada, ese proceso queda inactivo.
