---
source: d263c805a0
title: Introducción al agente de IA
description: Qué hace el agente de IA de Datafor, cómo funciona y qué límites respeta.
---

# Introducción al agente de IA

## 1. El agente en una frase

El agente de IA de Datafor es un asistente de análisis que trabaja sobre los modelos de datos y los permisos de Datafor. Se le pregunta con palabras propias y responde con gráficos, tablas y conclusiones respaldadas por evidencias; después se puede seguir preguntando sobre la misma respuesta.

Tres compromisos lo distinguen de un chatbot de uso general:

- **Solo usa los datos a los que tiene acceso quien pregunta.** Lo que no puede ver en Datafor, el agente tampoco lo ve.
- **No inventa.** Si una métrica o una definición no existe en el modelo de datos, no la crea; si algo no se puede hacer, lo dice.
- **Cada cifra tiene su origen.** Todas las cifras de una respuesta salen de una consulta realmente ejecutada.

El agente no vigila los datos ni redacta informes por su cuenta, y tampoco sirve para saltarse los permisos y llegar directamente a la base de datos.

## 2. Qué puede hacer hoy

### 2.1 Responder preguntas

| Tipo de pregunta | Ejemplo |
| --- | --- |
| Consultar una cifra | ¿Cuáles son las ventas de este año por línea de productos? |
| Comparar | Este año frente al anterior; canales en línea frente a canales físicos |
| Ordenar | Los 10 clientes con más ventas del último trimestre |
| Calcular una participación | Qué parte de las ventas totales aporta cada región |
| Ver una tendencia | Gross Margin de los últimos 12 meses |
| Filtrar o aplicar un umbral | Productos con un Gross Margin inferior al 10&nbsp;% |
| Contar | ¿Cuántos clientes distintos hicieron un pedido el mes pasado? |
| Calcular ratios y promedios | Ratio de costos por mes en comparación con el año pasado; gasto promedio por cliente |
| Explicar un cambio | ¿Por qué bajó Net Sales este trimestre? ¿Qué tiendas provocaron la caída? |
| Conocer una definición | “¿Cómo se calcula Net Sales?” explica la definición sin ejecutar ninguna consulta |

### 2.2 Adónde ir desde aquí

| Para | Consulte |
| --- | --- |
| Preguntar en la consola: elección del modelo, desglose de cambios, análisis de varios pasos, aclaraciones, vistas, exportación y **Añadir a la página** | [Agente de IA](/documentation/AI-Agent/AI-Chat/) |
| Explicar los datos de un panel o de una página de informe | [Componente de insight de IA](/documentation/AI-Agent/Insight-Component/) |
| Preguntar a Datafor desde Claude Desktop, Claude Code, Codex y otros clientes MCP | [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/) |
| Describir un panel en Claude o ChatGPT y obtener un informe de Datafor que consulta los datos | [Crear paneles desde Claude y ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/) |
| Activar el agente de IA y dar acceso a los usuarios | [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/) |
| Asignar las etapas de LLM y el modelo de embedding | [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/) |
| Construir los índices de conocimiento y seguir su estado | [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| Fijar cuotas de preguntas y consultar el uso | [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| Mantener las preguntas de la pantalla de bienvenida | [Preguntas frecuentes](/documentation/AI-Agent/Common-Questions/) |
| Conseguir respuestas más precisas | [Mejorar las respuestas del agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/) |
| Gobernar las definiciones de métricas que el agente debe seguir | [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/) |

Se pregunte desde donde se pregunte, se aplican los mismos permisos, las mismas consultas gobernadas y las mismas reglas.

## 3. Cómo funciona el agente

<div align="left"><img src="./images/agent-architecture-overview.svg" alt="Cómo funciona el agente de IA de Datafor, desde el punto de vista del usuario" width="100%" /></div>

De arriba abajo, una pregunta pasa por estas capas:

1. **Puntos de entrada**: el agente de IA de la consola, el insight de IA de los paneles, las aplicaciones que incrustan Datafor y los clientes de IA. Detrás de los cuatro está el mismo agente.
2. **Agente de IA (entender, planificar, explicar)**: aquí trabaja el modelo de lenguaje. Entiende la pregunta, elige el modelo de datos si no hay uno seleccionado, relaciona las palabras con las métricas, las dimensiones y los valores del modelo, y decide si basta una consulta o hacen falta varios pasos. Con los resultados, redacta las conclusiones, señala las evidencias y los límites y propone cómo seguir. El servicio de LLM es externo y lo elige el administrador.
3. **Límite gobernado**: la IA solo propone una intención de consulta estructurada; nunca escribe SQL ni MDX. Los metadatos que ve ya vienen filtrados según los permisos del usuario, y es Datafor quien compila, valida y ejecuta la consulta. Por capaz que sea la IA, no puede pasar por encima de los permisos ni cambiar la forma de calcular los datos.
4. **Plataforma de BI de Datafor**: el modelo semántico, los permisos, el motor de consultas, la biblioteca de métricas, los paneles y los informes.
5. **Datos de la empresa**: bases de datos, almacenes de datos y sistemas de negocio. El agente nunca se conecta a ellos; todo acceso a los datos pasa por Datafor.

## 4. En qué se basa la confianza

| Compromiso | Cómo se cumple |
| --- | --- |
| Sus permisos, ni más ni menos | Los metadatos y los resultados que recibe el agente ya están filtrados según sus permisos en Datafor. No hay puerta trasera. La elección automática solo tiene en cuenta los modelos visibles para el usuario, y nunca nombra los demás. |
| Nada inventado | Solo se usan métricas, dimensiones y valores que existen en el modelo. Si una expresión no se corresponde con nada, el agente lo dice en lugar de tomar algo parecido. |
| Trazabilidad | Cada cifra corresponde a una consulta ejecutada, y las citas de una conclusión señalan la celda exacta. |
| Ninguna ejecución sin autorización | La IA nunca escribe SQL ni MDX. Datafor compila, valida y ejecuta cada consulta dentro de la política de complejidad de la plataforma. |
| Los datos solo sirven para responder | El modelo de lenguaje recibe únicamente los metadatos y los resultados agregados que la pregunta necesita, y nada se usa para entrenamiento. Qué servicio se utiliza lo decide el administrador. |
| Redacción prudente | Una correlación nunca se presenta como causa: el desglose de un cambio muestra contribuciones, no motivos. El agente no predice el futuro, salvo que el modelo ya contenga datos de plan o de presupuesto. |
| Límites a la vista | La interpretación de la pregunta, incluida la fecha usada como base, está en **Detalles técnicos**; lo que limita la respuesta, en **Limitaciones**. |

## 5. Límites actuales

Esto es lo que el agente todavía no hace, o hace solo en parte. Conocerlo ahorra intentos:

| Caso | Hoy | Sugerencia |
| --- | --- | --- |
| Mostrar un mapa | Se dibuja sobre el mapa base que usted elija; las regiones que no están en ese mapa se indican debajo. Si el agente está incrustado en otro sitio, las respuestas solo muestran tablas y tarjetas de KPI | Para tener un mapa siempre disponible, use un gráfico de mapa en un panel |
| Distribuciones de valores e histogramas (por ejemplo, pedidos por tramo de peso) | No se admite | Use un histograma en un panel |
| Un informe completo con una sola petición | No se admite | Use la acción rápida **Generar informe complejo** o pregunte paso a paso |
| Previsiones | El agente no hace previsiones | Compare con los datos de plan o de presupuesto que ya haya en el modelo |
| Atribución y causas | Las preguntas sobre un cambio reciben un desglose de contribuciones en un máximo de tres dimensiones y, en las métricas declaradas como ratio o diferencia, una separación por factores. Las contribuciones no son causas, y nunca se afirma una causa ajena a los datos. | Indique en la pregunta las dimensiones o los factores que le interesan |
| Ratios sin numerador y denominador declarados (por ejemplo, una fórmula con `*100` o con una función) | Las comparaciones entre periodos y los desgloses de ese ratio pueden quedar incompletos | Pida al autor del modelo que escriba el ratio como numerador / denominador; consulte [Escribir los ratios con numerador y denominador](/documentation/Model/Business-Semantics-for-AI/#write-ratios-as-numerator-and-denominator) |
| Varios modelos de datos a la vez | Cada conversación trabaja con un modelo; el modelo se puede elegir de forma automática a partir de la pregunta | Cambie de modelo en el selector o empiece un **Nuevo chat** |
| Análisis largos de varios pasos | Los pasos de consulta se detienen al llegar al límite de tiempo (180 segundos en el agente de IA); con los pasos terminados se da una respuesta parcial | Haga una pregunta más concreta o vaya dimensión por dimensión |
| Problemas en los propios datos | El agente no corrige, completa ni redefine datos | Siga el proceso de gobierno de datos de su organización |
| Preguntas combinadas muy complejas | El agente puede proponer dividir la pregunta en dos | Así se suele obtener la respuesta |

La calidad del modelo de datos marca el techo de la calidad de las respuestas. Lo que hace preciso al agente son los nombres de campo legibles, los sinónimos en las descripciones, las jerarquías de tiempo completas y los valores bien formados. Ese trabajo se hace en el modelo semántico de Datafor; el agente no lo sustituye. Consulte [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).

## 6. Comunicar un problema

Si una respuesta es incorrecta, falta algo o la herramienta no se comporta como espera, envíe al administrador tres cosas: **la pregunta tal como la escribió, la hora aproximada y una captura de la respuesta** con **Detalles técnicos** desplegado. Con eso basta para localizar el problema.

## Documentos relacionados

- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Seguridad de datos](/documentation/Datasource/Data-Security/)
