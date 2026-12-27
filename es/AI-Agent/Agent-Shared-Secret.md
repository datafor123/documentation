---
source: 962b07cf9a
title: Secreto compartido del agente de IA
description: Cómo comparten el agente de IA y Datafor el secreto con el que los usuarios que no son administradores usan los LLM configurados en Datafor, dónde lo busca Datafor y cómo definirlo, comprobarlo y cambiarlo con los dos en el mismo servidor o en servidores separados.
---

# Secreto compartido del agente de IA

La configuración completa de un LLM configurado en Datafor, incluida la clave API del proveedor, solo la reciben los administradores y quienes presentan el **secreto compartido** en el encabezado `X-Datafor-Agent-Secret` de la solicitud. Los demás, también los usuarios autorizados a usar ese modelo, reciben una copia sin `api_key`, `apiKey` ni `extra_params` (que puede contener encabezados de autenticación propios).

El agente de IA lee las configuraciones de modelo con la sesión del usuario. Por eso necesita el mismo secreto que el servidor de Datafor: si falta o no coincide, las funciones que usan un LLM configurado en Datafor fallan para quien no es administrador.

En los dos lados, el valor se llama `DATAFOR_AGENT_SECRET`. Esta guía vale para Datafor 10.01 y posteriores. En la 10.00, Datafor guardaba su copia en `<agent-secret>`, dentro del archivo `settings.xml` del modelador; la 10.01 ya no lee ese elemento (consulte [Actualizar desde la versión 10.00](#_7-upgrading-from-10-00)).

![El agente de IA guarda DATAFOR_AGENT_SECRET en instance-secrets.env. Datafor lee el mismo valor en la carpeta ai-agent contigua, y el agente lo envía en el encabezado X-Datafor-Agent-Secret cuando llama a Datafor en DATAFOR_URL](./images/ai-agent-deployment-topology.svg)

## 1. A quién afecta

Las preguntas de la página **Agente AI** usan los perfiles de modelo asignados a las etapas del agente en la página **LLM** (consulte [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/)) y no dependen del secreto. Algunas funciones recurren a un LLM configurado en Datafor cuando su etapa no tiene asignación, y solo esas lo necesitan:

- el insight de IA de los paneles (etapa **Revisión del panel**);
- el resumen de bienvenida del modelo y las preguntas de ejemplo (etapas **Resumen del modelo** y **Sugerencias de preguntas**);
- el recorte de metadatos en los modelos grandes.

A los administradores no les afecta nunca. Mantenga el secreto aunque todas las etapas tengan asignación; así, un cambio posterior en las asignaciones no dejará sin estas funciones a los demás usuarios.

Señales de que falta el secreto o de que no coincide:

- Los administradores pueden usar estas funciones y los demás usuarios reciben errores del modelo.
- Los registros del agente de IA, en `ai-agent/logs`, contienen `get_llm_config_by_id: Datafor withheld the api_key of LLM <id>`. La misma línea aparece también cuando la configuración de LLM en Datafor simplemente no tiene clave API.
- El registro de Datafor, `tomcat/logs/datafor.log` (`pentaho.log` en versiones anteriores), contiene `AI service secret is not configured`. Datafor lo escribe una vez por arranque, la primera vez que no encuentra ningún valor en los lugares de la sección 2. Si hay un valor, pero distinto del que tiene el agente de IA, Datafor no avisa.

## 2. Dónde busca el valor cada lado

**Datafor** usa el primer valor no vacío que encuentra, en este orden:

1. la opción de JVM `-Ddatafor.agent.secret=<value>`;
2. la variable de entorno `DATAFOR_AGENT_SECRET` del proceso de Datafor;
3. `DATAFOR_AGENT_SECRET` en `bi-server/ai-agent/.env`;
4. `DATAFOR_AGENT_SECRET` en `bi-server/ai-agent/instance-secrets.env`.

Datafor solo mira en la carpeta `ai-agent` situada junto a su carpeta `pentaho-solutions`, que es donde el paquete de instalación pone el agente de IA. Lee los dos archivos cada vez que necesita el valor, así que un cambio en ellos surte efecto sin reiniciar Datafor. Una opción de JVM o una variable de entorno solo surte efecto después de reiniciarlo.

**El agente de IA** usa el `DATAFOR_AGENT_SECRET` de su `.env` si no está vacío; si no, el de `instance-secrets.env`. Es el mismo orden de los puntos 3 y 4, de modo que, con los dos en el mismo servidor, ambos lados coinciden siempre que no se defina nada en el lado de Datafor (puntos 1 y 2).

El secreto se guarda fuera de las carpetas de complementos de Datafor. Por eso no le afecta la instalación de una actualización de un complemento, ni la de un paquete de actualización que sustituya el `settings.xml` del modelador.

## 3. En el mismo servidor: no hay que configurar nada

En la disposición estándar, con el agente de IA en `bi-server/ai-agent`, el lanzador del agente crea el valor y Datafor lo lee en el mismo archivo. No hay que copiar nada.

- **Primer arranque.** El lanzador (`app-console.bat` o `app-console.sh`, en la carpeta del agente; en Windows lo ejecutan también `bi-server/start-server.bat` y `bi-server/ai-start.bat`) genera un valor aleatorio de 43 caracteres y lo guarda en `instance-secrets.env`. Muestra `generated … DATAFOR_AGENT_SECRET in instance-secrets.env` (Windows) o `Generated in instance-secrets.env: … DATAFOR_AGENT_SECRET` (Linux); en esa línea puede haber otros secretos de la instalación. Los arranques siguientes reutilizan el valor.
- **Arránquelo con el lanzador.** Si los ejecutables del agente se inician de otra manera, por ejemplo registrados directamente como servicios, no se genera ningún valor.
- **Ejecute Datafor con la misma cuenta que el lanzador del agente.** El lanzador deja `instance-secrets.env` legible solo para la cuenta que lo creó (en Linux, `chmod 600`; en Windows, esa cuenta, Administrators y SYSTEM). Si Datafor se ejecuta con otra, no puede leer el archivo, y los usuarios que no son administradores reciben errores del modelo. Use la misma cuenta para los dos o dé el valor a Datafor en una variable de entorno, como en la sección 4.

Mantenga el valor en un solo lugar:

- Con los dos en el mismo servidor, no defina `DATAFOR_AGENT_SECRET` en el lado de Datafor, ni como variable de entorno ni como opción de JVM. Tienen prioridad sobre los archivos y el agente de IA no las ve. Si necesita una, póngale exactamente el mismo valor.
- No defina `DATAFOR_AGENT_SECRET` a la vez en `ai-agent/.env` y en `instance-secrets.env`. Si son distintos, los dos lados usan el de `.env` y el lanzador muestra en cada arranque: `DATAFOR_AGENT_SECRET in .env differs from the one in instance-secrets.env; this service and Datafor use the .env value. Keep it in one of the two files only.`

::: warning
`instance-secrets.env` contiene también la clave con la que se cifran las claves API de los modelos que guarda el agente de IA. Nunca elimine ni sustituya el archivo completo; consérvelo en las actualizaciones e inclúyalo en las copias de seguridad.
:::

## 4. En servidores separados: dar el valor a Datafor

Si el agente de IA se ejecuta en otro servidor, o en una carpeta que no es `bi-server/ai-agent`, Datafor no puede leer sus archivos. Dele el valor del agente en una variable de entorno o en una opción de JVM.

### Copiar el valor del servidor del agente de IA

1. Arranque una vez el agente con `app-console.bat start` (Windows) o `./app-console.sh start` (Linux) para que el valor exista.
2. En la carpeta del agente, mire primero `.env`. Si tiene una línea `DATAFOR_AGENT_SECRET=` con un valor, ese es el que se está usando.
3. Si no, abra `instance-secrets.env` y copie el texto que sigue a `DATAFOR_AGENT_SECRET=`.

Si no está en ninguno de los dos archivos, el agente de IA es anterior a la versión 10.00 o no se arrancó con el lanzador.

Trate el valor como una contraseña. Envíelo por un canal seguro y no lo pegue en correos, chats ni solicitudes de soporte.

### Definirlo en el servidor de Datafor

Use una de estas opciones para la cuenta o el servicio que ejecuta Datafor:

| Dónde se ejecuta Datafor | Qué definir | ¿Se conserva al instalar un paquete de actualización de Datafor? |
| --- | --- | --- |
| Linux o Windows, iniciado por un servicio o por un script propio | La variable de entorno `DATAFOR_AGENT_SECRET` en la definición del servicio (por ejemplo, `Environment=` en una unidad de systemd) o en el entorno del sistema | Sí |
| Docker | `-e DATAFOR_AGENT_SECRET=<value>` en `docker run`, o `environment:` en Compose | Sí |
| Cualquiera, con una opción de JVM | `-Ddatafor.agent.secret=<value>`, añadida a `CATALINA_OPTS` en `start-server.sh` o `start-server.bat` | No: el paquete de actualización sustituye `start-server.*` y `set-env.*`. Hay que añadirla de nuevo después de cada actualización. |

Después, reinicie Datafor. Es preferible la variable de entorno: se conserva en las actualizaciones y no se ve en la lista de procesos, como sí ocurre con una opción de JVM.

## 5. Comprobar y cambiar el secreto

### Comprobar

1. **Compare los valores.** El del agente de IA es el `DATAFOR_AGENT_SECRET` de su `.env` si no está vacío; si no, el de `instance-secrets.env`. El de Datafor es el primero que aparece según el orden de la sección 2. Tienen que ser idénticos. No los envíe a nadie para compararlos.
2. **En servidores separados,** compruebe que Datafor se reinició después de definir la variable de entorno o la opción de JVM.
3. **Prueba funcional, opcional.** Solo demuestra algo si una función recurre de verdad a un LLM configurado en Datafor, es decir, si alguna de las etapas de la sección 1 no tiene asignación; las preguntas de la página **Agente AI** nunca usan el secreto. Con un usuario que no sea administrador, use una de esas funciones y compruebe que en los registros del agente no hay ninguna línea nueva con `Datafor withheld the api_key`.

### Cambiar

Las funciones de los usuarios que no son administradores fallan hasta que los dos lados vuelven a coincidir, así que elija un momento de poco uso.

1. Elimine la línea `DATAFOR_AGENT_SECRET` de `instance-secrets.env` y compruebe que `.env` no define esa clave; si la define, no se genera un valor nuevo. No toque las demás líneas del archivo.
2. Reinicie el agente de IA con `app-console.bat restart` o `./app-console.sh restart`. Use `restart` sin destino, para que se reinicie también el servidor MCP; con `app-console restart agent`, el servidor MCP sigue funcionando con el valor antiguo.
3. **En el mismo servidor:** nada más. Datafor lee el valor nuevo en el archivo con la siguiente solicitud.
   **En servidores separados:** defina el valor nuevo en el servidor de Datafor, como en la sección 4, y reinicie Datafor.

## 6. Trasladar el agente de IA

- **Un valor por instalación.** No copie `instance-secrets.env` ni sus valores de una instalación a otra.
- **Para poner el agente de IA junto a Datafor** (en `bi-server/ai-agent`): a partir de ese momento, Datafor lee los archivos. Quite la variable de entorno o la opción de JVM que tenía cuando estaban separados, o manténgala con el mismo valor que el agente, porque tiene prioridad sobre los archivos.
- **Para llevar el agente de IA a otro servidor:** defina el valor en el servidor de Datafor, como en la sección 4.

## 7. Actualizar desde la versión 10.00

Actualice a la vez el complemento del modelador de Datafor y el agente de IA. Un modelador 10.00 sigue leyendo solo `settings.xml`, y el lanzador de la 10.01 ya no escribe en ese archivo.

| Su instalación 10.00 | Después de la actualización |
| --- | --- |
| En el mismo servidor, con el valor escrito por el lanzador | No hay que hacer nada. El valor ya está en `instance-secrets.env`, que Datafor lee ahora. Esto incluye un valor que el lanzador de la 10.00 tomara de un `settings.xml` editado a mano. |
| En servidores separados, con `<agent-secret>` escrito a mano en `settings.xml` | **Hay que actuar.** La 10.01 no tiene en cuenta ese elemento. Defina el mismo valor como variable de entorno u opción de JVM (sección 4) y reinicie Datafor; si no, los usuarios que no son administradores recibirán errores del modelo. |
| En servidores separados, con variable de entorno u opción de JVM | No hay que hacer nada. |

Un elemento `<agent-secret>` que quede en `settings.xml` no tiene efecto; puede eliminarlo.

## 8. Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Los administradores no tienen problemas, los demás usuarios reciben errores del modelo y el registro del agente contiene `Datafor withheld the api_key` | Compare los valores como en la sección 5. Causas habituales: una variable de entorno o una opción de JVM de Datafor, resto de una configuración anterior, prevalece sobre los archivos; `.env` e `instance-secrets.env` tienen valores distintos; Datafor se ejecuta con una cuenta que no puede leer `instance-secrets.env`. Si los valores coinciden, compruebe que la configuración de LLM en Datafor tiene una clave API. |
| Los demás usuarios empezaron a tener fallos justo después de actualizar a la 10.01 (servidores separados) | El valor estaba en `settings.xml`, que la 10.01 ya no lee. Defínalo como variable de entorno (sección 4) y reinicie Datafor. |
| `tomcat/logs/datafor.log` contiene `AI service secret is not configured` | Datafor no encontró ningún valor. En el mismo servidor: compruebe que existe `bi-server/ai-agent/instance-secrets.env` (arranque una vez el agente con el lanzador) y que la cuenta de Datafor puede leerlo. En servidores separados: sección 4. |

Si el agente de IA está instalado aparte, sus ajustes de conexión se explican en [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/).
