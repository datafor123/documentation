---
source: 662e687772
title: Configuración de LLM
description: Cree perfiles de modelo, asigne las 15 etapas del agente y el modelo de embedding, y cambie de esquema o expórtelo.
---

# Configuración de LLM

La configuración de LLM tiene tres capas:

| Capa | Qué controla |
| --- | --- |
| **Perfil de modelo** | La conexión con el proveedor, el ID del modelo, la clave API y los parámetros de la solicitud. |
| **Asignación** | Qué perfil usan cada etapa del agente y el rol del sistema para embedding. |
| **Esquema** | Una instantánea reutilizable de perfiles y asignaciones. |

## 1. Abrir la configuración de LLM

1. Haga clic en **Agente AI** en la navegación izquierda, justo debajo de **Inicio**.
2. En la barra de herramientas superior, haga clic en **LLM**.

El panel LLM está disponible para los administradores en la vista completa del agente de IA. Se abre en **Asignaciones** y muestra el esquema actual y el estado de las asignaciones.

Hay 15 etapas del agente y un rol **Modelo Embedding**: 16 asignaciones. **16/16 asignados** quiere decir que cada rol tiene un perfil compatible y que todos los perfiles de chat tienen vigente la verificación de salida estructurada. No es una vigilancia continua del estado del proveedor.

::: tip Después de actualizar a la versión 10.00
La etapa **Resolución del modelo** es nueva en la 10.00. Mientras no tiene una asignación propia, funciona con el perfil de **Enrutamiento del flujo**, y **Asignaciones** muestra ese perfil en su fila; por eso una instalación actualizada sigue indicando **16/16 asignados**. Al hacer clic en **Guardar**, el perfil queda registrado como asignación propia de la etapa; si prefiere otro, elíjalo antes. Solo hay que asignarlo a mano si **Enrutamiento del flujo** tampoco tiene asignación.
:::

## 2. Crear y activar un perfil de modelo

En **Asignaciones**, haga clic en **Gestionar modelos →** y después en **Agregar modelo**.

<div align="left"><img src="./images/llm-models-panel.png" alt="Lista de modelos del panel LLM con el número de modelos, Agregar modelo, la búsqueda y las tarjetas de modelo con Usado por n etapas" width="420px" /></div>

<div align="left"><img src="./images/llm-add-model-form.png" alt="Formulario Agregar modelo con Verificar y activar, Crear, Nombre del modelo, Nombre visible, Proveedor, Endpoint API, Clave API y Parámetros adicionales con su texto de ayuda" width="420px" /></div>

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| **Nombre del modelo** | Sí | ID exacto del modelo en el proveedor, el que se usa en la ejecución. |
| **Nombre visible** | No | Nombre que aparece en las listas de modelos y en los selectores de asignación. |
| **Proveedor** | No | Completa el endpoint e identifica al proveedor. Las opciones son OpenAI, Qwen, DeepSeek, Gemini, Anthropic y Personalizado; OpenAI es la predeterminada. |
| **Endpoint API** | Sí | Endpoint base HTTP(S) del proveedor. |
| **Clave API** | Para verificar | La exige **Verificar y activar**. Al editar, déjela en blanco para conservar la guardada. |
| **Parámetros adicionales** | No | Objeto JSON válido que se incorpora a la solicitud al proveedor. El valor predeterminado es `{}`. |

Para las etapas del agente, use un endpoint OpenAI Responses o un endpoint de chat compatible con OpenAI. Que un proveedor esté en la lista no garantiza que su API nativa sea compatible; la prueba válida es **Verificar y activar**.

Con el proveedor **Qwen**, un perfil de embedding llama a la API de embeddings en el **Endpoint API** del perfil. Una clave de un espacio de trabajo de Alibaba Cloud Model Studio, o del sitio internacional, solo funciona en la dirección de ese espacio o de ese sitio: escriba esa dirección en **Endpoint API**.

El formulario no tiene un selector de capacidad. Un perfil nuevo se clasifica como de embedding si el ID del modelo, el nombre visible o la descripción contienen `embed` o `embedding`; si no, como de chat. Cuando necesite que la capacidad esté definida de forma explícita, es preferible un esquema incluido o un archivo de importación.

### Orden correcto de activación

1. Haga clic en **Crear** si el perfil es nuevo, o en **Actualizar** si es uno existente que acaba de editar.
2. Abra el perfil guardado y haga clic en **Verificar y activar**.
3. Espere a que termine bien la verificación con el proveedor.
4. Asigne el perfil a las etapas que lo necesiten.

La verificación de un borrador sin guardar no se conserva. Si cambia el proveedor, el ID del modelo, el endpoint, la clave API o los parámetros efectivos de la solicitud, la verificación anterior se borra: guarde el cambio y ejecute de nuevo **Verificar y activar**.

En los perfiles de chat se comprueba la salida estructurada real del proveedor. No es una simple prueba de conexión local y puede hacer varias llamadas al proveedor. Un perfil de chat sin verificar no se puede asignar a una etapa del agente.

## 3. Configurar los parámetros adicionales

Use **Parámetros adicionales** solo para ajustes de la solicitud al proveedor, como `temperature`, `max_output_tokens`, `top_p`, el esfuerzo de razonamiento, `dimensions` en los modelos de embedding, `encoding_format`, `seed` u opciones propias del proveedor.

El valor tiene que ser un objeto JSON. No ponga aquí credenciales, encabezados de autorización, endpoints, `response_format`, `tools`, `tool_choice` ni controles de salida estructurada, porque esas claves se quitan en la ejecución. No indique a la vez `reasoning_effort` y `thinking_budget`.

La forma de los parámetros depende del adaptador. Por ejemplo, OpenAI Responses usa `{"reasoning":{"effort":"medium"}}`, y un endpoint de chat compatible con OpenAI puede usar `{"reasoning_effort":"medium"}`.

## 4. Administrar los perfiles de modelo

Las tarjetas muestran el nombre visible, el ID del modelo en el proveedor, las asignaciones que lo usan, si falta la clave y el estado de la verificación de salida estructurada.

- **Salida estructurada sin verificar**: guarde el perfil y ejecute **Verificar y activar**.
- **Usado por _n_ etapas**: antes de eliminar el perfil, asigne otro a esas etapas y guarde.
- **Sin clave API**: edite el perfil e indique una clave antes de verificarlo.

Las claves guardadas aparecen enmascaradas en la interfaz y en la API. Si al editar deja en blanco el campo Clave API, se conserva la clave guardada.

## 5. Asignar modelos a las etapas

Vuelva a **Asignaciones**. **Guardar** no está disponible hasta que las 16 filas tienen asignación.

| Asignación | Clave de ejecución | Para qué se usa |
| --- | --- | --- |
| Enrutamiento del flujo | `workflow.routing` | Elegir el flujo de trabajo gobernado de la solicitud. |
| Resolución del modelo | `model.resolution` | Elegir el modelo de análisis cuando la solicitud no indica ninguno, a partir de los modelos que ve el usuario y de las vinculaciones de la biblioteca de métricas (**Modelo automático** en el agente de IA y llamadas MCP sin modelo). |
| Vinculación semántica | `semantic.binding` | Contrastar el significado de negocio con la implementación del modelo: la comprobación de desviaciones de la biblioteca de métricas, el **cuestionario de negocio** del modelador y las **medidas calculadas redactadas por IA**. Asigne aquí un modelo con más capacidad de razonamiento; la plantilla OpenAI incluida usa GPT-5.6 Sol con razonamiento medio. Esta etapa no interviene al responder preguntas. |
| Borrador semántico | `semantic.draft` | Preparar el borrador de la consulta semántica. |
| Estrategia de análisis | `analysis.strategy` | Planificar una investigación acotada de varios pasos. |
| Consulta de paso de investigación | `analysis.investigation_step_query` | Generar la consulta gobernada de un paso de la investigación. |
| Análisis de evidencias | `analysis.evidence` | Interpretar los resultados de las consultas como hallazgos respaldados por evidencias. |
| Sugerencias de seguimiento | `analysis.follow_up` | Proponer preguntas siguientes acotadas. |
| Observación de investigación | `analysis.investigation_observation` | Convertir el resultado de un paso en una observación normalizada. |
| Replanificación de la investigación | `analysis.investigation_replan` | Decidir si hay que ajustar el plan de la investigación. |
| Síntesis de la investigación | `analysis.investigation_synthesis` | Redactar la respuesta final a partir de las evidencias de la investigación. |
| Resumen del modelo | `model.brief` | Resumir los metadatos del modelo y lo que se puede analizar con él. |
| Revisión del panel | `dashboard.review` | Analizar el contexto del panel recibido. |
| Sugerencias de preguntas | `model.question_suggestions` | Generar preguntas de ejemplo basadas en el modelo. |
| Explicación del fallo | `workflow.failure_explanation` | Redactar el mensaje de un fallo ya determinado por el flujo. |
| Modelo Embedding | `retrieval_embedding` | Búsqueda vectorial, recuperación de metadatos y correspondencia semántica. |

::: tip Vinculación semántica después de actualizar a la versión 11.00
El cuestionario de negocio y las medidas calculadas redactadas por IA necesitan un modelo que razone bien. La actualización no cambia las asignaciones existentes, y las instalaciones configuradas con una plantilla OpenAI anterior tienen GPT-5.6 Luna con razonamiento bajo en **Vinculación semántica**. Ponga en esa fila el perfil que la plantilla OpenAI usa en **Enrutamiento del flujo** (GPT-5.6 Sol, razonamiento medio) u otro perfil de razonamiento potente y haga clic en **Guardar**. La comprobación de desviaciones pasa también a ese modelo.
:::

Los selectores de las etapas del agente muestran los perfiles de chat verificados; el de **Modelo Embedding**, los de embedding. Un mismo perfil puede servir para varias etapas.

Después de cualquier cambio, haga clic en **Guardar**, en la parte superior de **Asignaciones**; las asignaciones no se guardan solas. Una vez guardadas, se leen en cada llamada posterior de una etapa, sin reiniciar el servicio. Una etapa obligatoria no recurre a un ID de modelo antiguo ni a un perfil libre sin asignar. La única excepción es **Resolución del modelo**, que sin asignación propia usa la de **Enrutamiento del flujo** (vea la nota de la sección 1).

::: tip Modelos configurados en Datafor
Las preguntas del agente de IA usan solo las asignaciones de esta página. Unas pocas funciones, como el insight de los paneles, el resumen del modelo y las preguntas de ejemplo, recurren a un modelo configurado en Datafor cuando su etapa no tiene asignación. Para los usuarios que no son administradores, eso solo funciona si el agente de IA y el servidor de Datafor comparten el mismo secreto. Consulte [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).
:::

## 6. Usar esquemas

**Esquema actual** indica la última plantilla aplicada o guardada. Los cambios manuales posteriores en las asignaciones no le cambian el nombre, así que ese nombre no demuestra que la configuración en uso siga coincidiendo con la plantilla.

<div align="left"><img src="./images/llm-switch-scheme-templates.png" alt="Cambiar de esquema con 5 plantillas, entre ellas las incluidas DeepSeek (2 modelos, 16 asignaciones) y OpenAI (5 modelos, 16 asignaciones), cada una con Aplicar plantilla" width="420px" /></div>

<div align="left"><img src="./images/llm-switch-scheme-import.png" alt="Tarjeta Importar desde archivo en Cambiar de esquema, con el botón Elegir archivo" width="410px" /></div>

El producto incluye tres plantillas. Todas asignan las 15 etapas y el modelo de embedding:

| Plantilla | Modelos de chat | Modelo de embedding | Claves que hay que indicar |
| --- | --- | --- | --- |
| **OpenAI** | GPT-5.6 Sol (razonamiento medio) para el enrutamiento, la resolución del modelo y Vinculación semántica, GPT-5.6 Terra para el borrador semántico y GPT-5.6 Luna para las demás etapas | `text-embedding-3-large` | Una clave de OpenAI |
| **Qwen**, que aparece como *通义千问（国内站）* | `qwen4-max`, con razonamiento bajo en Borrador semántico y Consulta de paso de investigación, y sin razonamiento en las demás etapas | `text-embedding-v4`, 1024 dimensiones | Una clave de Alibaba Cloud Model Studio |
| **DeepSeek** | `deepseek-flash` en todas las etapas | `text-embedding-v4` de Qwen, porque DeepSeek no tiene modelo de embedding | Una clave de DeepSeek y una de Model Studio |

Las plantillas Qwen y DeepSeek apuntan a los endpoints de China continental (`https://dashscope.aliyuncs.com/compatible-mode/v1`, `https://api.deepseek.com/v1`). Si usa la dirección de un espacio de trabajo de Model Studio o el sitio internacional, cambie el endpoint en el cuadro de diálogo al aplicarlas.

Qué hace cada control:

- **Guardar**, arriba: guarda las asignaciones en uso de las etapas y del rol del sistema.
- **Guardar esquema › Guardar configuración actual**: guarda los perfiles y las asignaciones actuales como plantilla propia.
- **Guardar esquema › Exportar a archivo**: descarga en JSON los perfiles actuales y las asignaciones que se pueden resolver.
- **Cambiar de esquema**: aplica una plantilla incluida o propia, o importa un archivo JSON exportado antes.

Guarde las asignaciones en uso antes de guardar un esquema. Los esquemas y los archivos exportados nunca contienen claves API.

**Aplicar plantilla** abre un cuadro de diálogo con los **Cambios por etapa** respecto a las asignaciones actuales y el número de perfiles que se crean y se sobrescriben. Debajo hay una **Clave API** y un **Endpoint API** por cada proveedor que usa la plantilla. Con un solo proveedor se ve un único par; la plantilla DeepSeek muestra **Clave API · DeepSeek**, **Endpoint API · DeepSeek**, **Clave API · Qwen** y **Endpoint API · Qwen**. Cambie un endpoint solo si usa una pasarela, un proxy o una dirección propia del proveedor.

<div align="left"><img src="./images/llm-apply-template-deepseek.png" alt="Cuadro de diálogo Aplicar plantilla: DeepSeek con el aviso, Cambios por etapa 0 de 15 etapas, Crea 0 modelos, sobrescribe 2, escribe 16 asignaciones, los campos de clave API vacíos y los endpoints https://api.deepseek.com/v1 de DeepSeek y https://dashscope.aliyuncs.com/compatible-mode/v1 de Qwen" width="420px" /></div>

Datafor comprueba primero la clave de cada proveedor. Si alguno la rechaza, no se escribe nada y el cuadro muestra *El proveedor rechazó esta clave API. No se escribió ningún perfil de modelo; su configuración existente no ha cambiado.* Si las acepta, crea o sobrescribe los perfiles que nombra la plantilla, verifica la salida estructurada y escribe al final las asignaciones; los perfiles que la plantilla no nombra no se tocan. Si la verificación queda incompleta, puede haber asignaciones pendientes: vuelva a **Asignaciones**, resuelva las advertencias, compruebe que indica **16/16 asignados** y haga clic en **Guardar**.

Después de importar un archivo, añada las claves API que falten y ejecute **Verificar y activar** en los perfiles guardados antes de guardar las asignaciones. Un esquema guardado o exportado antes de la versión 10.00 no tiene asignación para **Resolución del modelo**; al aplicarlo, esa fila recibe el modelo que el esquema tiene en **Enrutamiento del flujo**. Revísela si quiere otro modelo.

Si un esquema cambia el **Modelo Embedding**, el cuadro avisa: *El embedding cambia de … a …*. Reconstruya el índice de conocimiento de todos los modelos de datos justo después de aplicarlo. Cualquier cambio en el perfil de embedding, aunque solo sea el endpoint, inutiliza los índices existentes: **Configuraciones › Agente de IA › Índices de conocimiento** los muestra como **No válido**, y **Reconstruir índice**, en cada fila, elimina el índice y lo construye de nuevo. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/#_4-review-knowledge-indexes).

## 7. Comprobar la configuración

1. Compruebe que se lee **16/16 asignados**, sin advertencias de verificación.
2. Haga clic en **Guardar**, en la parte superior.
3. Abra un **Nuevo chat**, seleccione un modelo de análisis y compruebe que se cargan el resumen y las preguntas sugeridas.
4. Haga una pregunta de análisis representativa, que pase por el enrutamiento, la generación de la consulta y la síntesis de la respuesta.
5. Haga clic en **Nuevo chat**, deje seleccionado **Modelo automático** y haga una pregunta que nombre una métrica. La tarjeta de respuesta debe decir con qué modelo se respondió.

| Síntoma | Qué hacer |
| --- | --- |
| Un modelo no aparece en el selector de una etapa del agente | Compruebe que es un perfil de chat, guárdelo y ejecute **Verificar y activar**. |
| **Salida estructurada sin verificar** | Revise el acceso al proveedor, el endpoint, la clave API, el ID del modelo y los parámetros; después, verifique de nuevo el perfil guardado. |
| El botón **Guardar** de Asignaciones no está disponible | Complete las 16 filas y resuelva todas las advertencias de compatibilidad o de verificación. |
| **Resolución del modelo** está vacía | **Enrutamiento del flujo** tampoco tiene asignación. Asigne a las dos un perfil de chat verificado y haga clic en **Guardar**. |
| Una etapa asignada deja de estar disponible después de editar un perfil | Guarde el perfil y ejecute de nuevo **Verificar y activar**; la verificación corresponde a la configuración que se usa en la ejecución. |
| Las asignaciones importadas siguen pendientes | Añada las claves API, verifique los perfiles de chat importados, revise todos los roles y haga clic en **Guardar**. |
| Los índices de conocimiento aparecen como **No válido** después de cambiar el Modelo Embedding | Haga clic en **Reconstruir índice** en cada índice no válido para construirlo con el perfil de embedding nuevo. |
| Al aplicar una plantilla, el proceso se detiene con *El proveedor rechazó esta clave API* | La clave no es de ese proveedor o de ese endpoint. Una clave de Model Studio de un espacio de trabajo o del sitio internacional necesita el endpoint de ese sitio en **Endpoint API · Qwen**. |
| Los usuarios que no son administradores reciben errores del modelo en el insight de los paneles o en las preguntas de ejemplo, y los administradores no | Asigne aquí la etapa correspondiente o configure el secreto compartido: [Secreto compartido del agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/). |
