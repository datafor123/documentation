---
source: 26811daa1a
title: Preguntar sin elegir modelo
description: Cómo elige el agente de IA un modelo de análisis con Modelo automático, por qué las vinculaciones de la biblioteca de métricas deciden la mayoría de los casos y qué pueden hacer usuarios, responsables de métricas, autores de modelos y administradores para que acierte a la primera.
---

# Preguntar sin elegir modelo

Con **Modelo automático** en el agente de IA, o en una llamada MCP sin modelo, el agente tiene que decidir primero qué modelo de análisis responde a la pregunta. Todo lo demás, desde leer los campos hasta ejecutar la consulta, ocurre dentro de ese modelo. Si se equivoca en este paso, una pregunta mejor formulada más adelante en la conversación no lo arregla.

::: tip En pocas palabras
- Si la pregunta contiene una métrica de la **biblioteca de métricas**, el modelo lo decide su **vinculación**. Es la única señal gobernada y exacta que tiene el agente.
- Sin una métrica vinculada, el agente compara los nombres, las descripciones y los índices de conocimiento de los modelos. Es un juicio por parecido, y de ahí salen las elecciones equivocadas o dudosas.
- Si los indicios no bastan, el agente pregunta. Nunca elige por el orden de una lista.
:::

Esta página explica los pasos y, después, qué puede hacer cada persona. Sobre el cuadro de preguntas, la tarjeta de respuesta y los botones, consulte [Agente de IA](/documentation/AI-Agent/AI-Chat/#_2-choose-the-analysis-model-or-let-the-agent-choose).

## 1. Qué ocurre antes de la primera respuesta

<div align="left"><img src="./images/auto-select-model-flow.svg" alt="Cómo elige el agente de IA un modelo cuando no hay ninguno seleccionado. Una pregunta de seguimiento conserva su modelo y, si solo se ve un modelo, se usa ese; en los demás casos se consideran solo los modelos visibles. Si la pregunta nombra una métrica de la biblioteca vinculada a alguno de ellos, deciden las vinculaciones: con una, responde; con varias, las distinguen las dimensiones o el uso reciente, o el agente pregunta. Sin métrica vinculada deciden los nombres, las descripciones, las coincidencias del índice de conocimiento y el uso reciente, o el agente pide que se elija." width="100%" /></div>

### Casos que se resuelven sin valorar nada

| Caso | Resultado |
| --- | --- |
| La pregunta continúa un análisis anterior de la conversación | Se queda en el modelo de ese análisis, salvo que le falte lo que la pregunta necesita; entonces el agente pasa a otro modelo que lo tenga, o lo ofrece. Consulte [Preguntas de seguimiento y cambio de modelo](/documentation/AI-Agent/AI-Chat/#follow-ups-and-switching-models). |
| Solo hay un modelo de análisis visible para quien pregunta | Se usa ese. |
| La pregunta nombra un modelo visible, por su nombre o por su título completo de al menos 3 caracteres (*ventas de workshop-model del mes pasado*) | Se usa ese. Las vinculaciones de la biblioteca de métricas no pueden llevar la pregunta a otro modelo. Si nombra varios, se elige entre ellos. |
| La pregunta llega desde una aplicación de mensajería con un modelo predeterminado y no nombra ninguno | El modelo predeterminado de la aplicación, si está visible para quien pregunta |

Lo que sigue se aplica a la primera pregunta de una conversación cuando hay dos o más modelos visibles.

### Los pasos

1. **Reunir los modelos visibles.** Solo cuentan los modelos de análisis sobre los que tiene permiso de lectura. Una vinculación que apunta a cualquier otro se descarta aquí, y el nombre de ese modelo nunca aparece en una pregunta, una opción ni una respuesta.
2. **Encontrar las métricas que nombra la pregunta.** El agente busca nombres y sinónimos de métricas en el texto. No importan las mayúsculas, los espacios ni la puntuación, pero el nombre o el sinónimo tiene que estar. Además lee un resumen de la biblioteca (hasta 60 métricas, con sus sinónimos y modelos), de modo que una pregunta con otras palabras o en otro idioma todavía se puede relacionar con una métrica por su significado.
3. **Si una métrica encontrada está vinculada a un modelo visible**, deciden las vinculaciones:
   - Vinculada en uno de sus modelos: ese modelo.
   - Vinculada en varios: vea la tabla siguiente.
4. **Si ninguna está vinculada a un modelo visible**, el agente valora los modelos por su contenido:
   - el nombre y la descripción de cada modelo;
   - los campos (hasta 5) y los valores (hasta 3) del índice de conocimiento de cada modelo que más se acercan al texto de la pregunta;
   - los modelos que más consultó en los últimos siete días (hasta 3).

   Espera a los índices 8 segundos como máximo. Un modelo sin índice, o cuyo índice no contesta a tiempo, se valora solo por el nombre y la descripción.
5. **Responder o preguntar.** El agente se decide por un modelo o le pide que elija entre 2 y 8 candidatos.

### Una métrica vinculada en varios modelos

| Qué distingue los modelos | Resultado |
| --- | --- |
| **Las dimensiones**: las dimensiones, los filtros o la granularidad de la pregunta encajan con lo que registra una vinculación y no con las demás | Responde con ese modelo; la tarjeta enumera los otros. |
| **El uso reciente**: en los últimos siete días preguntó sobre uno de ellos y no sobre los demás | Responde con ese modelo; la tarjeta enumera los otros. |
| **La calidad de la vinculación**: una está certificada y coincide con su definición; las otras están en borrador, sin comparar, desviadas o desactualizadas | Le pregunta. |
| **El idioma**: el de la pregunta coincide con los nombres de uno de los modelos | Le pregunta. |
| Nada | Le pregunta. |

Solo los dos primeros casos permiten responder sin preguntar. Que una vinculación esté mejor gobernada, o que el idioma coincida, nunca basta para decidir: el agente pregunta.

### Cuando pregunta

La pregunta nombra los candidatos y dice en qué se diferencian, según sus nombres y descripciones. Haga clic en uno o conteste con sus palabras, por ejemplo con el nombre del modelo o con lo que abarca. Si la respuesta no identifica a ninguno, el agente no pregunta una segunda vez; muestra, en inglés, *Which model to use is still unclear. Pick one from the model selector and ask again.*, es decir, que elija el modelo en el selector y pregunte de nuevo.

Los campos y valores hallados en los índices de conocimiento pueden influir en la elección, pero nunca se citan en la pregunta, porque un índice puede contener objetos para los que no tiene permiso.

## 2. Por qué decide casi siempre la biblioteca de métricas

Una vinculación afirma, en los registros gobernados de Datafor, que *este modelo calcula esta métrica*. Todo lo demás de lo que dispone el agente son indicios:

| | La pregunta nombra una métrica vinculada | La pregunta no nombra ninguna métrica vinculada |
| --- | --- | --- |
| **En qué se basa** | La vinculación, que mantiene un autor de modelos | Nombres, descripciones y resultados de búsqueda en los índices |
| **Naturaleza** | Exacta: el modelo calcula la métrica o no la calcula | Parecido: el campo más cercano no es necesariamente el correcto |
| **Dos modelos similares** | Los distinguen las dimensiones, el uso reciente o una pregunta al usuario | A menudo no se distinguen, así que el agente pregunta |
| **Base en la tarjeta de respuesta** | *un indicador que corresponde a la pregunta está vinculado a este modelo* | *los campos y las descripciones de los modelos y su uso reciente* |
| **Igual para todos los usuarios y todas las semanas** | Sí, mientras no cambien las vinculaciones | Puede variar con el uso reciente y con lo que esté indexado |

De ahí salen dos consecuencias:

- **Una vinculación pesa más que todo lo demás.** Si la métrica encontrada está vinculada a uno de sus modelos, los índices de conocimiento ni se consultan. Una vinculación correcta hace la elección rápida y estable; una olvidada en un modelo de prueba decide con la misma fuerza.
- **Una expresión sin vinculación queda en manos de la conjetura.** Si la gente pregunta por “GMV” y la biblioteca solo conoce “Gross Merchandise Value”, el resumen todavía puede relacionarlos por su significado. Pero en una biblioteca grande, una métrica que no está en el resumen solo se encuentra si la pregunta contiene su nombre o un sinónimo.

## 3. Preparar la biblioteca de métricas para preguntas sin modelo

Para responsables de métricas y autores de modelos. Cada punto cambia qué modelo responde.

1. **Registre las métricas por las que se pregunta de verdad.** Empiece por las 5 a 15 que se presentan a la dirección o que suelen discutirse. Si ya están definidas en los modelos, **Generar desde un modelo** crea las métricas y las vinculaciones en un solo paso; consulte [Generar métricas desde un modelo de análisis](/documentation/Metrics-Library/Metrics-Library/#_3-generate-metrics-from-an-analysis-model).
2. **Haga que los sinónimos sean lo que la gente escribe.** Añada abreviaturas (“GM%”, “AOV”), palabras de uso diario y los idiomas en que preguntan los usuarios. Con un sinónimo presente en la pregunta, el agente recibe el registro completo de la métrica, con sus dimensiones aplicables y cada vinculación; con una métrica encontrada solo por el resumen recibe mucho menos.
3. **Nunca ponga el mismo sinónimo a dos métricas.** Las dos llegarían a la elección del modelo, quizá apuntando a modelos distintos, y el agente tendría que preguntar después a cuál se refiere.
4. **Vincule la métrica en el modelo que debe responder por ella, y guarde el modelo.** La vinculación solo surte efecto al guardarlo. Si en la pestaña **Vinculaciones de métricas** aparece como **Sin registrar** (habitual tras importar un modelo), el agente no la ve hasta que se guarde de nuevo.
5. **No vincule métricas en modelos de prueba, en copias ni en entornos de ensayo.** Cada vinculación es un candidato. A quien ve el modelo de producción y su copia se le preguntará cuál usar, o se le responderá con la copia por haberla usado hace poco. Si una copia tiene que conservar las vinculaciones, quite a los usuarios el acceso a ella.
6. **Si una métrica está de verdad en varios modelos, haga visible la diferencia.** Son casos típicos un modelo por unidad de negocio o por región, o un modelo detallado y otro resumido. El agente solo los distingue por lo que está registrado:
   - la **Descripción** de cada modelo dice qué abarca, por ejemplo la unidad de negocio, el periodo y el nivel de detalle;
   - la **Granularidad válida** de una vinculación dice con qué granularidad es válido el valor, si de verdad está restringida;
   - las **Dimensiones aplicables** de la métrica nombran los conceptos de dimensión con los que tiene sentido.

   Sin estos datos, el agente pregunta a todos los usuarios cada vez, que es lo correcto cuando nada distingue los modelos.
7. **Certifique y compare.** La calidad de una vinculación nunca basta para que el agente elija, pero una vinculación en borrador, desviada o desactualizada añade notas de gobierno a todas las respuestas que la usan. Consulte [Revisar la coherencia de la definición](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

Los cambios en la biblioteca llegan al agente en un minuto, aproximadamente. No hay que reconstruir ningún índice de conocimiento.

::: warning Todos pueden leer las definiciones de las métricas
Cualquier usuario con la sesión iniciada puede leer los nombres, los sinónimos y las definiciones de las métricas, y el agente los muestra si se le piden. Las vinculaciones a modelos que un usuario no ve se quitan antes de que el agente las lea, pero la métrica en sí no se oculta. No ponga información confidencial en una definición.
:::

## 4. Cuando la pregunta no nombra ninguna métrica

No todas las preguntas nombran una métrica gobernada ni todos los modelos tienen vinculaciones. En esos casos, la elección depende del contenido de los modelos, y los autores y los administradores pueden hacerla fiable:

| Qué hacer | Por qué |
| --- | --- |
| Escribir en el modelo una **Descripción** con el tema, el alcance, el periodo y el nivel de detalle, por ejemplo “Envíos de salida por transportista y almacén, de 2023 hasta hoy, una fila por envío” | El agente lee el nombre y los primeros 400 caracteres de la descripción de cada modelo candidato. Un modelo sin descripción solo compite con su nombre. |
| Mantener construido el índice de conocimiento de todos los modelos por los que se pregunta | Un modelo sin índice se valora solo por el nombre y la descripción, y nunca se beneficia de coincidencias de campos o de valores. Consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/). |
| Usar nombres visibles y alias de negocio en medidas, niveles y miembros | La búsqueda en el índice compara con ellos las palabras de la pregunta. `AMT_1` no coincide con nada que alguien escriba. |
| Diferenciar en la descripción los modelos parecidos, o limitar quién los ve | Las copias y las versiones en otro idioma tienen los mismos campos; el índice no puede distinguirlas, así que el agente pregunta. |
| Mantener en un número razonable los modelos que ve cada usuario | El agente considera un máximo de 64 modelos por pregunta, ordenados según el uso reciente y las métricas a las que llega la pregunta. Los que quedan fuera solo se pueden elegir en el selector. |

## 5. Cómo preguntar sin elegir modelo

Para usuarios de negocio.

- **Use el nombre oficial de la métrica o un sinónimo.** Si no lo sabe, abra la lista de métricas en la pantalla de bienvenida o pregunte “¿Cómo se define Gross Margin Rate?”.
- **Nombre la dimensión o el filtro que importa.** “Gross Margin Rate por Warehouse” puede distinguir un modelo de logística de otro de comercio minorista que tenga vinculada la misma métrica; “Gross Margin Rate”, a secas, quizá no.
- **Un tema por conversación.** Las preguntas de seguimiento se quedan en el modelo de la conversación. Si la métrica está en otro modelo, haga clic en **Nuevo chat** o use **Responder con «Y» en su lugar** (`Answer with "Y" instead`) en la tarjeta de respuesta.
- **Conteste en un solo mensaje a la pregunta sobre el modelo.** Haga clic en el candidato, o escriba su nombre o lo que abarca.
- **Si sabe cuál es el modelo, selecciónelo.** Elegirlo tarda varios segundos en la primera pregunta de una conversación, y el agente nunca pone en duda un modelo seleccionado.
- **Lea la base de la primera respuesta.** Dice por qué se usó ese modelo; vea la sección siguiente.

La misma pregunta puede tener respuesta directa una semana y pedir una elección a la siguiente. El uso reciente solo abarca los últimos siete días, así que el resultado depende de sus preguntas anteriores, no del azar.

## 6. Leer la base de la respuesta y saber qué corregir

La tarjeta que hay encima de la primera respuesta indica el modelo y la base de la elección. Cada base apunta a algo que se puede comprobar.

| Base | Qué indica | Si el modelo no es el correcto |
| --- | --- | --- |
| *un indicador que corresponde a la pregunta está vinculado a este modelo* | Decidió una vinculación. | La vinculación está en un modelo que no es, o la tiene una copia de prueba. Llévela al modelo correcto o quítela de la copia (autor del modelo). |
| *los campos y las descripciones de los modelos y su uso reciente* | No se encontró en la pregunta ninguna métrica vinculada. | Si la pregunta nombraba una métrica registrada, añada esa expresión como sinónimo o vincule la métrica en un modelo al que tenga acceso (responsable de la métrica, autor del modelo). Si no, mejore las descripciones de los modelos (autor del modelo). |
| *el único modelo de análisis que puede ver* | Solo tiene acceso a un modelo. | Pida a un administrador acceso al modelo que necesita. |
| *su elección* | Eligió el modelo cuando el agente se lo preguntó. | Use **Responder con «Y» en su lugar** o elija otro modelo en el selector. |
| *el modelo del análisis que esto continúa* | Una pregunta de seguimiento se quedó en el modelo de la conversación. | Para otro tema, haga clic en **Nuevo chat**. |
| *«X» no contiene lo que necesita esta pregunta, así que se respondió aquí* | Una pregunta de seguimiento necesitaba un campo o una medida que falta en el modelo X y que este sí tiene. | Si se refería a X, elíjalo en el selector; pregunte al autor del modelo si X debería tener ese campo. |

*También disponible en: Y* (`Also bound in: Y`) indica que la métrica está vinculada en otros modelos visibles, y que el agente eligió por las dimensiones o por el uso reciente. Si ocurre a menudo con la misma métrica, describa las diferencias entre los modelos (sección 3, punto 6).

## 7. Solución de problemas

| Síntoma | Causa probable | Qué hacer | Quién |
| --- | --- | --- | --- |
| El agente pregunta qué modelo usar cada vez que se nombra una métrica | La métrica está vinculada en varios modelos visibles y nada de lo registrado los distingue | Quitar las vinculaciones de los modelos de prueba y las copias, o el acceso a ellos; describir el alcance de los modelos; nombrar en la pregunta la dimensión que los distingue | Autor del modelo, administrador, usuario |
| Responde con un modelo que no es, con la base *un indicador que corresponde a la pregunta* | Una vinculación en un modelo que no es | Quitar la vinculación del modelo equivocado, crearla en el correcto y guardar los dos modelos | Autor del modelo |
| Responde con un modelo que no es, con la base *los campos y las descripciones* | Las palabras de la pregunta no llevaron a una métrica vinculada, y otro modelo parecía más cercano | Añadir la expresión como sinónimo; vincular la métrica; mejorar las descripciones de los modelos | Responsable de la métrica, autor del modelo |
| Una métrica registrada nunca se usa para elegir | La pregunta no contiene ningún sinónimo; solo está vinculada en modelos que el usuario no ve; el modelo no se guardó después de vincularla (**Sin registrar**) | Añadir sinónimos; revisar el acceso del usuario a los modelos; guardar el modelo | Responsable de la métrica, autor del modelo, administrador |
| Dos usuarios hacen la misma pregunta y obtienen modelos distintos | Ven modelos distintos o preguntaron hace poco sobre modelos distintos | Es lo previsto. Vincule y describa los modelos para que la elección no dependa del uso reciente | Autor del modelo |
| El agente propone modelos que claramente no corresponden | La pregunta no nombra ninguna métrica, y los modelos no tienen descripción o índice de conocimiento | Escribir las descripciones; construir los índices | Autor del modelo, administrador |
| *No analysis model could be chosen …* o *Which model to use is still unclear …* | Los indicios no apuntan a ningún modelo, o la respuesta del usuario no nombró a ninguno de los candidatos | Elegir el modelo en el selector | Usuario |
| Una pregunta de seguimiento sobre otra métrica recibe una respuesta pobre | La conversación se queda en su primer modelo mientras este tenga una medida que encaje | Hacer clic en **Nuevo chat** | Usuario |

Los demás mensajes están en [Cuando no se puede elegir un modelo](/documentation/AI-Agent/AI-Chat/#when-no-model-can-be-chosen).

## 8. Clientes de IA por MCP

`ask_datafor` sin `model` sigue los mismos pasos, con los permisos del titular del token. La respuesta nombra el modelo en `data.resolved_model`; si hay que elegir, llega como `clarification_needed`, con los candidatos como opciones. Una pregunta de seguimiento que envía el `analysis_context_id` del paso anterior se queda en ese modelo. Si al modelo le falta lo que la pregunta necesita, la respuesta enumera los que lo tienen en `data.model_handoff.options` (de uno a tres), y el cliente pregunta de nuevo con la opción elegida en `model`. La IA del propio cliente no ve los indicios tomados del índice de conocimiento. Consulte [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/).

## 9. Los números, de un vistazo

| Elemento | Valor |
| --- | --- |
| Modelos considerados por pregunta | Hasta 64 de los visibles |
| Resumen de la biblioteca que se lee para relacionar por significado | Hasta 60 métricas: primero aquellas a las que llevan las palabras de la pregunta, después las vinculadas a sus modelos y, por último, el resto |
| Descripción del modelo que se lee | Los primeros 400 caracteres |
| Indicios del índice por modelo | Hasta 5 campos y 3 valores; espera hasta 8 segundos |
| Uso reciente | Los 3 modelos que más consultó en los últimos 7 días |
| Candidatos cuando pregunta | De 2 a 8 |
| Veces que el agente pregunta por el modelo, por cada pregunta | Una |
| Cambios en la biblioteca de métricas | Surten efecto en un minuto, aproximadamente |

## Temas relacionados

- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Qué es la biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Mejorar las respuestas del agente de IA](/documentation/AI-Agent/Improving-Answer-Quality/)
