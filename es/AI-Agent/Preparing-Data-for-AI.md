---
source: 6690d2a8d6
title: Preparar los datos para la IA
description: Construya y mantenga el índice de conocimiento de cada modelo de análisis, de forma automática al guardar o con Agregar al índice, y siga su estado en Configuraciones › Agente de IA › Índices de conocimiento.
---

# Preparar los datos para la IA

El **índice de conocimiento** contiene lo que el agente de IA sabe de un modelo de análisis: los campos, las dimensiones, el significado de negocio y los valores de los miembros, guardados como vectores que genera el modelo de embedding. Antes de la versión 10.00 se llamaba *índice vectorial*.

Con el índice, el agente reconoce términos de negocio, expresiones parecidas y valores (“East Region”, “Completed”), elige los campos pertinentes en un modelo grande y tiene en qué apoyarse para elegir el modelo de análisis cuando la pregunta no indica ninguno. Sin índice sigue respondiendo, pero bastante peor.

## 1. Asignar un modelo de embedding

1. Haga clic en **Agente AI** en la navegación izquierda y después en **LLM**.
2. En **Asignaciones**, busque **Roles del sistema › Modelo Embedding** (`retrieval_embedding`).
3. Seleccione un perfil de embedding compatible.
4. Haga clic en **Guardar**.

Si no existe el perfil que necesita, créelo antes con **Gestionar modelos › Agregar modelo**. Los modelos de embedding usan el mismo formulario de perfil que los generativos; no hay una página de configuración aparte para ellos.

Si más adelante cambia el modelo de embedding, o cualquier dato de su perfil, como el endpoint, dejan de servir todos los índices existentes. Aparecen entonces como **No válido** y hay que reconstruirlos uno por uno, como se explica en la sección 4.

## 2. Dejar que los índices se construyan solos

Con **Construir automáticamente el índice de conocimiento** activado, Datafor construye o actualiza en segundo plano el índice de un modelo cada vez que este se guarda, se copia o se importa. El interruptor está en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento** y surte efecto en cuanto se cambia: *Se construye en segundo plano al guardar o cargar un modelo de análisis.* Está **activado de forma predeterminada**.

| Acción sobre el modelo | Efecto en su índice de conocimiento |
| --- | --- |
| Guardarlo en el modelador, también con **Guardar como** | Construye el índice si el modelo no tiene; si ya lo tiene, sincroniza los cambios. |
| Copiarlo | Construye un índice para la copia. |
| Importar un archivo ZIP | Construye los índices de los modelos que no existían antes de la importación. Un modelo sobrescrito por la importación conserva su índice antiguo hasta que se guarde de nuevo. |
| Cambiar solo el nombre visible | Ninguno. |

La construcción se ejecuta con el usuario que guardó el modelo, y solo si la IA está activada. Nunca bloquea el guardado ni lo hace fallar: si algo sale mal, el error se ve únicamente en **Índices de conocimiento**. Activar el interruptor no construye los índices de los modelos que ya existen (*Se aplica a los próximos guardados o cargas de modelos. No reconstruye los índices existentes.*); para esos, use **Agregar al índice**.

## 3. Construir un índice a petición

1. Abra **Modelos**.
2. Abra el menú de acciones del modelo de análisis.
3. Haga clic en **Agregar al índice** (Prep data for AI) y confirme.

<div align="left"><img src="./images/ai-prep-data-menu.png" alt="Acción Agregar al índice" width="246px" /></div>

El cuadro de confirmación dice: *¿Crear o actualizar el índice de conocimiento de este modelo? Se construye en segundo plano; puede seguir el progreso en Configuraciones › Agente de IA › Índices de conocimiento.* Igual que en la construcción automática, si no hay índice lo crea y, si lo hay, sincroniza los cambios.

Use esta acción cuando **Construir automáticamente el índice de conocimiento** esté desactivado, con los modelos que no se guardaron desde que se activó y después de una construcción fallida.

## 4. Revisar los índices de conocimiento

<div align="left"><img src="../System/images/settings-knowledge-indexes-retail.png" alt="Configuraciones, Agente de IA, Índices de conocimiento, con el filtro Retail Chain Operations y la columna Programación" width="100%" /></div>

Vaya a **Configuraciones › Agente de IA › Índices de conocimiento**. La página tiene una fila por cada cubo de cada modelo de análisis. **Actualizar** vuelve a cargar la lista; mientras haya una construcción en curso, la lista se actualiza sola cada 10 segundos (*Hay una construcción en curso; se actualiza cada 10 segundos*).

| Columna | Contenido |
| --- | --- |
| **Índice** | El cubo y, debajo, el modelo de análisis y el modelo de embedding. |
| **Vectores** | Número de vectores del índice. |
| **Estado** | **Pendiente**, **Indexando**, **Completado**, **Fallido** o **No válido**. Si la construcción está en curso, muestra también la etapa (por ejemplo, **Obteniendo valores de campo** o **Generando vectores**) y una barra de progreso; tras 3 minutos sin avanzar indica *Sin progreso desde hace N min*. Si falló, muestra el motivo y un enlace **Detalles**. **No válido** señala un índice terminado que el agente de IA ya no puede usar, con el motivo debajo (vea más abajo la tabla de motivos). |
| **Actualizado el** | Cuándo cambió el índice por última vez. |
| **Programación** | **Configurar**, o la programación del modelo (“frecuencia · hora”) con un interruptor para activarla o pausarla. Consulte la sección 5. |
| **Acciones** | El menú de la fila, que se describe a continuación. |

| Acción | Efecto |
| --- | --- |
| **Detalles** | Abre el registro de la construcción: modelo de análisis, índice, estado, etapa, modelo de embedding, vectores, **Inicio de la ejecución**, **Fin de la ejecución**, **Duración**, **Última actividad**, **Actualizado el** y **Creado**. Si la construcción falló, añade **Motivo del fallo** y **Detalles de diagnóstico**, con **Copiar**; el registro completo está en `logs/app.log`, en el servicio de IA. |
| **Reconstruir índice** | Elimina el índice y lo construye de nuevo desde cero, también si está **No válido**. No está disponible mientras hay una construcción en curso. Hasta que termina, los usuarios ven el mensaje de que el índice se está creando (sección 6), así que hágalo fuera de las horas de más uso. |
| **Programar actualización** / **Eliminar programación** | Crea, modifica o quita la programación del modelo. Al eliminar la programación, el índice se conserva. |
| **Marcar como fallido** | Solo mientras la construcción está **Pendiente** o **Indexando**. Sirve para una construcción que ya no avanza, por ejemplo tras reiniciarse el servicio de IA, y permite reconstruirla. Si en realidad seguía en marcha, se detiene en su siguiente informe de progreso y queda como **Fallido**. |
| **Eliminar** | Elimina los índices de todos los cubos del modelo (*Se eliminan los índices de todos los cubos de este modelo.*). Se rechaza mientras haya una construcción del modelo en curso; use antes **Marcar como fallido**. |

Un índice **No válido** muestra uno de estos dos motivos. En ambos casos se arregla con **Reconstruir índice**. Guardar el modelo no lo arregla, porque la construcción automática solo actualiza el índice y falla si no es válido.

| Motivo mostrado | Causa |
| --- | --- |
| *La configuración del modelo de embedding ha cambiado, por lo que este índice ya no se puede usar. Reconstruya el índice.* | La asignación **Modelo Embedding** o su perfil cambió después de construir el índice. |
| *Los datos del índice ya no coinciden con su registro o se creó con una versión anterior, por lo que ya no se puede usar. Reconstruya el índice.* | Los vectores guardados y el registro del índice no concuerdan. Lo habitual es que el índice sea anterior a una actualización. |

## 5. Programar la actualización

Una programación vuelve a leer los valores de los campos del modelo cada cierto tiempo. Así, los miembros nuevos, como tiendas o productos, se reconocen sin tener que guardar el modelo.

1. En la columna **Programación**, haga clic en **Configurar** (o en **Programar actualización** en el menú de la fila).
2. Elija la frecuencia: **Ejecutar una vez**, **Diario**, **Semanal**, **Mensual**, **Anual** o **Cron**. Indique la hora y la fecha de inicio; las frecuencias que lo necesitan muestran más campos.
3. Confirme. Aparece *Programación guardada*.

La programación pertenece al modelo de análisis, de modo que todas las filas de ese modelo muestran la misma. Con el interruptor se pausa; en ese estado se lee **En pausa**. Si un modelo tiene programación pero no índice, la página avisa: *Estos modelos tienen una programación pero ningún índice: …*, y ofrece **Eliminar programación**.

## 6. Qué ven los usuarios mientras el índice no está listo

| Situación | Qué hace el agente de IA |
| --- | --- |
| No hay índice utilizable: nunca se construyó, falló la primera construcción o está **No válido** | Muestra arriba el aviso **El índice de conocimiento no está disponible temporalmente**. Una pregunta que menciona valores concretos termina con *Esta pregunta menciona valores concretos (como una tienda o una región), y para relacionarlos con los datos de este modelo se necesita el índice vectorial del modelo, que todavía no está listo. Pida a un administrador que lo construya; después, la pregunta funcionará tal como está.* En un modelo con muchísimos campos: *Este modelo tiene demasiados campos para leerlos todos a la vez, y el índice vectorial que elige los relevantes todavía no está listo. …* Repetir la pregunta no sirve hasta que el índice esté construido. |
| La primera construcción está en curso | No hay aviso. Las preguntas que necesitan el índice terminan con los mismos mensajes, con otro final: *…que se está creando ahora. Suele tardar unos minutos; después, la pregunta funcionará tal como está.* |
| Hay una actualización o sincronización en curso, o la última falló | El agente sigue respondiendo con la última construcción terminada. El motivo del fallo se ve en **Índices de conocimiento**. |
| **Reconstruir índice** está en curso | No queda ninguna construcción anterior en la que apoyarse, así que los usuarios reciben los mensajes de que el índice se está creando hasta que termina la reconstrucción. |

## Orden recomendado

1. Compruebe el perfil de embedding y su asignación.
2. Mantenga activado **Construir automáticamente el índice de conocimiento** y revise **Índices de conocimiento** después de los cambios importantes en un modelo.
3. Ejecute **Agregar al índice** en los modelos que aún no tienen índice y no se guardaron desde que se activó la construcción automática.
4. Añada una programación si los valores cambian con regularidad.
5. Después de cambiar el modelo de embedding, haga clic en **Reconstruir índice** en todos los índices marcados como **No válido**.

El índice sirve para encontrar los metadatos del modelo; no les añade significado. Las descripciones, los alias, las unidades, las fechas predeterminadas y la propiedad **Excluido por defecto** de las medidas se mantienen en el modelador, a mano o con su cuestionario de negocio; consulte [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).
