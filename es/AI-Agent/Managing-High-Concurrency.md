---
source: 65e4076991
title: Atender muchas preguntas a la vez
description: Aumente los procesos de análisis del agente de IA cuando las preguntas se acumulan en la cola, elija el número midiendo e interprete el endpoint de estado de la cola.
---

# Atender muchas preguntas a la vez

Si hay preguntas esperando en la cola, un administrador de la instalación puede aumentar el número de procesos de análisis del agente de IA (*dispatch workers*). El número se configura en el **servidor**, en el archivo `.env` del agente instalado.

Esta guía trata la instalación con el paquete y los scripts de arranque que incluye. Los scripts actuales admiten **de 1 a 8 procesos de análisis**, con **2 de forma predeterminada**. El número es un ajuste manual de la instalación: no hay ningún control para cambiarlo en **Operaciones**, en **LLM** ni en la configuración del agente de IA de la consola.

## 1. Aumentar el número de procesos

Siga este procedimiento cuando se acumulen los análisis y al servicio de modelos, a Datafor y al servidor todavía les quede capacidad.

### Antes de cambiarlo

- Consiga acceso a la cuenta del servidor que administra la instalación del agente. Ser administrador de la consola no da acceso a los archivos del servidor.
- Busque la carpeta `ai-agent` instalada, la que contiene `app-console.bat` o `app-console.sh` y el ejecutable `ai-agent-dispatch-worker`. Tiene que ser la carpeta de la instalación, no la de configuración del frontend.
- Anote el valor actual para poder volver a él. Elija un momento de poco uso y deje que terminen las preguntas en curso: **el reinicio detiene la API y los procesos, y puede interrumpir análisis activos**.

### Editar la configuración

Abra `.env` en esa carpeta. Desde la versión 10.03, el agente de IA lo crea en su primer arranque a partir de `.env.example`, con todas las líneas comentadas; en una instalación anterior, si no existe, créelo como archivo de texto sin formato. Quite el `#` del principio de esta línea o, si no está, añádala; si ya tiene valor, cámbielo:

```dotenv
AI_AGENT_DISPATCH_WORKERS=3
```

Suba el número de uno en uno, por ejemplo de **2**, el predeterminado, a **3**. Conserve los demás ajustes. Guarde el archivo en UTF-8 sin BOM y con el nombre exacto `.env`, no `.env.txt`. Esa clave solo debe aparecer una vez.

| Regla del ajuste | Comportamiento |
| --- | --- |
| Valores válidos | Números enteros de **1 a 8**, ambos incluidos. |
| Sin ajuste | El lanzador inicia **2** procesos de análisis. Con `1` escrito de forma expresa inicia uno. |
| Valor no válido | Un valor que no es numérico o está fuera del intervalo, como `two`, `0` o `9`, produce una advertencia y se usan **2**. |
| Prioridad | Una variable de entorno no vacía que el script de arranque hereda tiene prioridad sobre `.env`. |
| Alcance | Solo cambian los procesos de análisis. El lanzador incluido mantiene una instancia de la API y un proceso de enrutamiento. |

Si el servicio del sistema operativo o el entorno de arranque ya define `AI_AGENT_DISPATCH_WORKERS`, cambie también ese valor o quítelo; si no, editar `.env` no cambiará el número real. No edite `instance-secrets.env` para cambiar la capacidad.

### Reiniciar los procesos del agente

Ejecute el comando de su sistema operativo **desde la carpeta `ai-agent` instalada**, con la cuenta que administra normalmente el servicio.

**Windows: PowerShell o símbolo del sistema**

```powershell
.\app-console.bat restart agent
```

**Linux: shell**

```bash
./app-console.sh restart agent
```

El destino `agent` reinicia la API del agente, el proceso de enrutamiento y los procesos de análisis configurados. El proceso MCP, que se administra aparte, sigue en marcha, aunque las solicitudes que llegan al agente por MCP dependen del servicio que se está reiniciando.

El proceso MCP conserva los valores que leyó de `instance-secrets.env` al iniciarse. Después de un cambio en ese archivo, por ejemplo del secreto compartido (consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)), ejecute `restart` sin destino (`.\app-console.bat restart` o `./app-console.sh restart`). Reinicia primero el agente y después MCP, de modo que los dos cargan los valores nuevos.

Si la instalación depende de un supervisor de servicios externo, use su procedimiento de reinicio autorizado y compruebe que llama al lanzador incluido con el entorno previsto. No inicie una segunda copia de la instalación administrada por separado.

::: tip Aplicar aumentos y reducciones
La acción `start` inicia los procesos que faltan hasta llegar al número configurado, pero **no** detiene los que sobran si funcionan bien cuando se reduce el número. Para que un cambio de configuración se aplique siempre igual, use `restart agent`, sobre todo al reducir.
:::

### Comprobar el cambio

1. Busque en la salida del arranque las instancias de análisis esperadas y cualquier error o aviso de que se usó el valor predeterminado. Si repite `start agent` con la misma configuración, indica el número actual cuando todas las instancias esperadas ya funcionan; si falta alguna, puede iniciarla.
2. Compruebe que los registros de `ai-agent/logs/` tienen fecha y hora recientes. Con dos procesos tiene que haber `ai-agent-dispatch-worker.log` y `ai-agent-dispatch-worker-2.log`, además de los archivos `-err.log` correspondientes. Un registro antiguo no demuestra que el proceso esté funcionando.
3. Compruebe el endpoint de estado como se explica en la [sección 4](#check-the-queue-from-the-server).
4. Envíe unas pocas preguntas representativas desde sesiones de usuario o chats distintos. Compruebe que se completan las respuestas y que la cola se vacía cuando deja de enviar.

Los componentes del paquete pueden aparecer como un proceso padre y otro hijo con el mismo nombre de ejecutable. Dos procesos iguales en el Administrador de tareas no significan necesariamente dos procesos de análisis; guíese por el número de instancias que indica el lanzador y por los registros recientes de cada una.

En Windows, cada proceso del paquete descomprime sus archivos (unos 90 MB) en una carpeta propia dentro de `ai-agent\tmp\`, por ejemplo `ai-agent\tmp\mcp-server`. El lanzador vacía esas carpetas al detenerse y otra vez antes de arrancar, así que más procesos ocupan más disco solo mientras funcionan. Las versiones anteriores descomprimían en la carpeta TEMP de Windows de la cuenta del servicio y dejaban allí carpetas `_MEI…` después de cada reinicio; se pueden eliminar.

**Para volver atrás:** restablezca el valor válido anterior en `.env` y en la variable del entorno de arranque, si la hay; después, ejecute el mismo comando de reinicio y repita la comprobación.

## 2. Qué cambia con más procesos

![El agente de IA ejecuta la API en el puerto 28081, un proceso de enrutamiento y de 1 a 8 procesos de análisis (dos de forma predeterminada, configurados con AI_AGENT_DISPATCH_WORKERS en ai-agent/.env), junto al servidor MCP en el puerto 38081. Todos usan el PostgreSQL integrado, y los procesos de análisis llaman a los proveedores de LLM y a Datafor](./images/ai-agent-deployment-topology.svg)

La API recibe la pregunta y registra el trabajo. Un proceso de enrutamiento selecciona el flujo cuando hace falta. **Los procesos de análisis hacen el análisis**, incluida la espera de las respuestas del modelo y de los resultados de las consultas de Datafor. Cada uno atiende una sola tarea a la vez; el resto espera en la cola.

Con más procesos de análisis se puede esperar menos detrás de otros análisis, pero una respuesta del modelo o una consulta a la base de datos no son más rápidas. Una pregunta puede necesitar varias llamadas al modelo, y un análisis complejo, varias consultas; por eso el número de procesos no es un límite de solicitudes al modelo ni de conexiones a la base de datos.

Conviene distinguir tres cantidades:

| Cantidad | Qué indica |
| --- | --- |
| Usuarios con la sesión iniciada | Cuántas personas tienen sesión. Una sesión inactiva no ocupa un proceso de análisis. |
| Preguntas enviadas por minuto | El ritmo de llegada sostenido que la instalación tiene que atender. |
| Análisis simultáneos | El trabajo que en este momento compite por los procesos y por los recursos de los que dependen. |

Por ejemplo, muchos usuarios que leen respuestas anteriores pueden cargar menos el sistema que un equipo pequeño que envía a la vez preguntas complejas. Dimensione la instalación según el ritmo máximo de envío y el tipo de preguntas que espera, no según el número de cuentas.

Aumentar `LIMIT_CONCURRENCY` no añade procesos de análisis, porque controla la concurrencia HTTP. Cambiar un parámetro de un perfil de LLM tampoco cambia el número de procesos.

**Límite de tiempo de los análisis de varios pasos.** Los pasos de consulta de un análisis tienen un límite según el canal: 180 segundos en el agente de IA y en las aplicaciones que lo incrustan, y 120 segundos en los clientes MCP que piden el análisis completo. Al alcanzarlo, los pasos terminados se devuelven como respuesta parcial. Rara vez hay que cambiar los valores predeterminados. Si lo necesita, añada esta línea al mismo archivo `.env` y ejecute `restart agent`:

```dotenv
AGENT_VNEXT_INVESTIGATION_EVIDENCE_DEADLINE_SECONDS=ui=180,embed=180,mcp=120
```

Cada valor va de 1 a 3600 segundos; `0` significa sin límite. Una vez definida la variable, un canal que no figure en ella no tiene límite. Con un límite mayor terminan más pasos, y los usuarios esperan más esas respuestas.

**Construcción de índices de conocimiento.** Las construcciones envían solicitudes por lotes al proveedor de embedding. Todas las que se ejecutan a la vez en un mismo proceso del agente de IA comparten un límite de solicitudes en curso, `AGENT_EMBEDDING_CONCURRENCY` (`2` de forma predeterminada, `1` como mínimo). Bájelo a `1` si el proveedor rechaza solicitudes por límite de frecuencia; súbalo solo si el proveedor admite más solicitudes en paralelo. Se define en el mismo archivo `.env`; después, ejecute `restart agent`.

## 3. Elegir el número midiendo

No hay una regla general de “usuarios por proceso”, ni de CPU o RAM, que valga para todos los modelos de análisis y proveedores de LLM. **8** es el máximo que admite el script de arranque, no un valor recomendado ni una garantía de que cualquier servidor pueda aprovechar ocho procesos.

Compare varios números con la misma carga:

- Con el número actual, anote las respuestas correctas por minuto, el tiempo entre el envío y la respuesta y el estado de la cola (sección 4), con una mezcla realista de preguntas sencillas, preguntas de seguimiento y análisis complejos.
- Suba un paso (por ejemplo, `1 → 2` y después `4`) y repita la prueba con los mismos modelos, las mismas asignaciones de LLM y el mismo ritmo de envío. Compruebe que la cola se vacía cuando cesan los envíos.
- Quédese con el número más bajo que cumpla el objetivo. Deje de aumentar cuando ya no se responda a más preguntas por minuto, cuando aumenten los fallos o cuando el cuello de botella pase a ser el proveedor del modelo, Datafor, la base de datos, la CPU o la memoria.

### Vigilar los recursos compartidos

| Recurso | Qué vigilar al aumentar los procesos |
| --- | --- |
| Servicios de LLM y de embedding | Las solicitudes y los tokens que permite el proveedor, las respuestas por límite de frecuencia, como HTTP 429, y los tiempos de espera agotados. Varias etapas del agente, o varias aplicaciones, pueden compartir la misma cuenta del proveedor. |
| Datafor y las fuentes de datos analíticas | La duración de las consultas, los tiempos de espera agotados del servidor, la CPU y la E/S de la base de datos, y si los informes normales también se vuelven más lentos. |
| Servidor del agente | El uso de memoria, la CPU y los reinicios de procesos. Cada proceso adicional consume recursos aunque esté esperando a un servicio remoto. |
| Base de datos PostgreSQL del agente | Las conexiones activas, los errores de conexión y las operaciones lentas. Cada proceso mantiene su propio grupo de conexiones. |

Si los informes y la IA comparten infraestructura, incluya en la prueba de capacidad el uso normal de los informes. Si la operación lo permite, haga fuera de las horas de más uso las reconstrucciones pesadas de índices de conocimiento y otros trabajos por lotes.

## 4. Vigilar los tiempos de respuesta y el estado de la cola

### Revisar el uso en la consola

1. Inicie sesión como administrador y haga clic en **Agente AI** en la navegación izquierda.
2. Haga clic en **Operaciones** y después en **Uso**.
3. Elija **Hoy**, **Últimos 7 días**, **Este mes** o **Personalizado** y haga clic en **Actualizar**.

| Indicador | Cómo usarlo |
| --- | --- |
| **Preguntas** | Sigue la actividad del periodo elegido. No es el número de preguntas simultáneas ni el de respuestas por minuto. |
| **Tasa de éxito** | Muestra si con más carga hay más ejecuciones terminadas sin éxito. Con pocas muestras aparece como éxitos/finalizadas, por ejemplo `3/3`. |
| **Tiempo de respuesta / p95** | Compara las duraciones registradas con cargas parecidas. El valor principal es la mediana, o p50. |
| **Total de tokens** | Sigue el uso del modelo, separado en entrada y salida. Para el gasto real, use las herramientas de facturación del proveedor. |

**Mida aparte la espera del usuario.** La tarjeta Tiempo de respuesta se calcula ahora con las duraciones registradas en las trazas de las ejecuciones. No mide todo el intervalo desde que se envía la pregunta hasta que se ve la respuesta, con la espera completa en la cola. En una prueba de capacidad, cronometre ese intervalo y relaciónelo con lo que observe en la cola, como se explica a continuación. Uso tampoco muestra cuántos procesos hay.

### Comprobar la cola desde el servidor

Ejecute este comando en el propio servidor del agente. Cambie el puerto si su instalación usa otro `SERVER_PORT`.

**Windows**

```powershell
curl.exe --include --silent --show-error --max-time 10 http://127.0.0.1:28081/ai/health
```

**Linux**

```bash
curl --include --silent --show-error --max-time 10 http://127.0.0.1:28081/ai/health
```

La respuesta indica si se llega a la base de datos y contiene por separado los objetos `queues.routing` y `queues.dispatch`. Lea los campos en conjunto y compare varias observaciones en un periodo de mucho uso:

| Campo o resultado | Significado y qué hacer |
| --- | --- |
| HTTP **200** | En ese instante no se detectó ningún fallo. No demuestra que funcionen todos los procesos configurados ni que los tiempos de respuesta cumplan el objetivo. |
| `pending` | Trabajo en cola. Un aumento breve es normal; uno sostenido indica que llega más trabajo del que se resuelve, o que el procesamiento está fallando. |
| `inProgress` | Trabajo ya asignado, no el número de procesos activos. Un proceso en buen estado, pero sin trabajo, no suma aquí. |
| `dueAgeSeconds` | Cuánto lleva lista para ejecutarse la tarea pendiente más antigua. Su tendencia muestra si la espera aumenta. |
| `oldestAgeSeconds` | Tiempo desde que se creó la tarea pendiente más antigua que sigue vigente. Si no deja de ser antigua, puede haber reintentos repetidos. |
| `expiredLeases` | Trabajo cuya reserva de procesamiento venció. Mire si hay procesos que terminan o se reinician, o problemas de recursos. |
| `parked` | Trabajo programado para mucho más adelante, que no se cuenta en las medidas de pendientes y antigüedad. Por sí solo no es motivo para añadir procesos. |
| `stalled: true` o HTTP **503** | Investigue problemas de los procesos, de la base de datos, de la migración o de la cola antes de tratarlo como una simple falta de capacidad. |

`stalled` puede deberse a trabajo antiguo listo para ejecutarse sin nada en curso, a trabajo pendiente muy antiguo o a una reserva vencida. No significa solo que no haya procesos en marcha. Y con una respuesta **200** los usuarios pueden estar esperando demasiado, si `pending` no deja de crecer.

## 5. Cuotas diarias

La cuota diaria limita cuántas preguntas hace cada usuario al día; no limita las preguntas simultáneas ni reserva un proceso. Consulte [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/).

## 6. Qué revisar antes de añadir más procesos

| Qué se observa | Qué comprobar o cambiar |
| --- | --- |
| En la cola de análisis crecen `pending` y la espera, pero el trabajo se completa y los recursos de los que depende tienen margen | Pruebe con más procesos de análisis. Compare las respuestas por minuto, la espera del usuario y los fallos con la misma carga. |
| Crece la cola de enrutamiento y los procesos de análisis apenas tienen trabajo | Revise los registros del proceso de enrutamiento y su servicio de modelo. Añadir procesos de análisis no aumenta la capacidad de enrutamiento. |
| Una pregunta es lenta aunque no haya nada más en la cola | Investigue el tiempo de respuesta del modelo, la duración de las consultas, la recuperación de metadatos y la complejidad de la pregunta. Añadir procesos no reduce lo que tarda esa pregunta. |
| Tras el aumento hay más errores por límite de frecuencia del proveedor o más tiempos de espera agotados | Vuelva al número anterior. Antes de subirlo de nuevo, revise el límite del proveedor y qué más lo consume. No confunda los límites del proveedor con el mensaje de cuota diaria de un usuario. |
| Los informes de Datafor también se vuelven lentos | Revise los recursos de consulta compartidos y la capacidad de la base de datos. Mantenga un número de procesos que deje margen para los informes. |
| Las preguntas siguen en la cola y los procesos no muestran actividad | Revise los errores de arranque y los registros recientes de los procesos; use el lanzador incluido para recuperar los que falten. Que se abra la página del agente no demuestra que los procesos estén bien. |
| Se cambió `.env`, pero el número de procesos sigue siendo el de antes | Revise la carpeta real de la instalación, si el archivo se llama por error `.env.txt`, los valores no válidos (con ellos se inician 2), las variables de entorno heredadas, la salida del arranque y si el lanzador de este paquete admite el ajuste. |
| Se redujo el número, pero los procesos sobrantes siguen en marcha | Aplique el valor menor con `restart agent`; `start agent` solo inicia los que faltan. |

Los registros están en la carpeta `ai-agent/logs/` de la instalación. Empiece por `ai-agent-dispatch-worker.log` y `ai-agent-dispatch-worker-err.log`; la instancia 2 usa `ai-agent-dispatch-worker-2.log` y `ai-agent-dispatch-worker-2-err.log`. Los de enrutamiento son `ai-agent-routing-worker.log` y `ai-agent-routing-worker-err.log`.

Para pedir soporte, anote la versión del producto, el número de procesos configurado, el intervalo afectado con su zona horaria, el ritmo de llegada de las preguntas, lo observado en la cola, los mensajes de error y algunos ID de ejecución representativos. Envíe los fragmentos pertinentes de los registros sin contenido confidencial. No incluya `.env`, `instance-secrets.env`, contraseñas ni claves API.

## 7. Cuando una instalación no basta

Este ajuste aumenta los procesos dentro de la instalación del paquete; no crea un clúster de varios servidores ni activa el escalado automático.

Guías relacionadas: [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/), [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/) y [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
