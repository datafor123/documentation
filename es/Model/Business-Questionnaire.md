---
source: 8839c3a375
title: Cuestionario de negocio
description: La IA lee un modelo de análisis, pregunta lo que solo sabe el negocio, como qué registros no cuentan en los totales, las monedas, el año fiscal o el significado de un término, y escribe las respuestas en la semántica del modelo.
---

# Cuestionario de negocio

Un modelo creado a partir de tablas conoce nombres y tipos de columna, pero no las convenciones que en la empresa todos dan por sabidas: que los totales de ventas no incluyen los pedidos cancelados ni los de prueba, en qué moneda están los importes, cuándo empieza el año fiscal o qué representa una fila de la tabla de hechos. El agente de IA no puede leerlo en los datos, así que lo supone o se lo pregunta a cada usuario.

El cuestionario de negocio plantea esas preguntas a quien construye el modelo. La IA lee el modelo, pregunta solo lo que el modelo no responde todavía y escribe cada respuesta en su semántica: descripciones, alias, unidades, fechas predeterminadas y **Excluido por defecto**. A partir de ahí, el agente de IA lo tiene en cuenta en todas las respuestas con ese modelo.

![Recorrido de una respuesta: la respuesta deja fuera Status Cancelled y Test; al guardar, Sales, Cost, Quantity y Fact Count llevan Excluido por defecto y la descripción de Status recibe una frase; el agente de IA añade entonces Status distinto de Cancelled y Test a la pregunta por las ventas por región en junio y lo indica, pero no añade ningún filtro a la pregunta de cuántos pedidos se cancelaron](./images/business-questionnaire-flow.svg)

Necesita **Editar** sobre el modelo y tener la IA a su disposición. De lo contrario, la pestaña no aparece.

## Generar las preguntas

1. Abra el modelo en el modelador. Si es nuevo, guárdelo primero.
2. En la barra inferior del lienzo, haga clic en **Cuestionario de negocio**. La pestaña indica cuántas preguntas están hechas, por ejemplo `1/9`.
3. Haga clic en **Generar preguntas**. La lectura del modelo tarda alrededor de medio minuto.

![Panel Cuestionario de negocio con Hechas 0 / 9: siete preguntas en Convenciones de negocio, como si los totales excluyen los registros con Status Cancelled y Test, cuándo empieza el año fiscal y la moneda de Sales y Cost, y dos en Campos y términos](./images/business-questionnaire-list.png)

Las preguntas van de mayor a menor importancia, en dos grupos:

- **Convenciones de negocio**: preguntas con opciones, como qué registros se excluyen, qué fecha cuenta, una unidad o cómo se suma una medida.
- **Campos y términos**: preguntas que se contestan con palabras propias, como qué significa una fila, un término que se usa en la empresa o qué abarca el modelo.

Cada ronda tiene 20 preguntas como máximo. No se pregunta lo que ya está en el modelo, por ejemplo una unidad ya definida. Un modelo con más de 800 objetos se rechaza con *Este modelo es demasiado grande para el cuestionario por ahora.*

El cuestionario pertenece al modelo. Todos los que editan el modelo ven las mismas preguntas y respuestas; si el modelo cambia de nombre, el cuestionario lo acompaña, y si se elimina, se elimina con él.

## Responder una pregunta

Haga clic en una pregunta para abrirla. Debajo, la IA explica por qué la hace; los enlaces nombran los objetos del modelo de los que trata, y el icono de diana que precede a cada enlace selecciona ese objeto en el lienzo.

![La pregunta de si los totales de Sales, Cost, Quantity y Fact Count excluyen los registros con Status Cancelled y Test, respondida con Cancelled y Test marcados y una nota, y la línea de resultado que indica que esos registros quedan excluidos por defecto en 4 medidas](./images/business-questionnaire-answer.png)

Elija una opción, marque varias o escriba en **Su respuesta**, y añada una nota si ayuda. Después:

| Botón | Qué ocurre |
| --- | --- |
| **Guardar respuesta** | La IA convierte la respuesta en cambios del modelo e indica qué escribió, por ejemplo *Escrito: registros cuyo «Status» es Cancelled, Test excluidos por defecto, medidas: 4*. |
| **No lo sé, omitir** | La pregunta queda como **Omitida** y cuenta como hecha. No se escribe nada. |
| **Retirar respuesta** | Se quita del modelo lo que escribió la respuesta, y la pregunta queda de nuevo abierta. |
| **Responder más tarde** | Vuelve a abrir una pregunta omitida. |

Para cambiar una respuesta, elija otra opción y haga clic otra vez en **Guardar respuesta**. Lo que escribió la respuesta anterior se sustituye.

Si una respuesta no se puede convertir en un cambio, se conserva igualmente, y la tarjeta muestra *No se pudo cambiar el modelo con esta respuesta:* con el motivo. En *Requiere su atención:*, la IA enumera lo que tiene que hacer una persona, por ejemplo cambiar la agregación de una medida para que coincida con la respuesta.

## Qué escribe cada respuesta

| Pregunta sobre | Qué se escribe en el modelo |
| --- | --- |
| Registros que no cuentan en los totales | **Excluido por defecto** en las medidas, por ejemplo *Store Sales / Status es Cancelled, Test*, y una frase en la descripción del campo. Las medidas calculadas no admiten esta propiedad. |
| A qué medida se refiere una palabra de uso común | Un alias en la medida elegida, que se quita de las demás, y una frase en las descripciones de esas otras. |
| Qué fecha cuenta | La **Dimensión temporal predeterminada** del modelo o el **Campo de tiempo predeterminado** de las medidas. |
| Unidad o moneda | La **Unidad** de las medidas. |
| Si es mejor un valor más alto | La **Dirección** de la medida. |
| Dimensiones por las que se suele desglosar una medida | **Dimensiones recomendadas**. |
| Año fiscal, inicio de la semana | Una línea en la **Descripción** del modelo. |
| Cómo se suma una medida entre filas | Una frase en la descripción de la medida. El **Tipo de agregación** no se toca, porque cambiaría las cifras; *Requiere su atención:* le pide que lo compruebe usted. |
| Significado de un campo, término de negocio | La descripción del campo o sus alias. |
| Qué abarca el modelo | La **Descripción** del modelo, si está vacía. |

![Semántica de negocio de la medida Sales con la respuesta guardada: Excluido por defecto muestra Store Sales / Status es Cancelled, Test con un botón para quitarlo](./images/measure-excluded-by-default.png)

Las respuestas se añaden a las descripciones y los alias; nunca sustituyen un texto escrito por una persona. Las propiedades se describen en [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).

## Guardar el modelo

La respuesta se guarda al hacer clic en **Guardar respuesta**, pero sus cambios entran en el modelo abierto como los que hace usted: el modelo queda marcado como no guardado, y **Deshacer** los revierte. El agente de IA no los tiene en cuenta hasta que se guarda el modelo.

Si cierra el modelo sin guardar, la próxima vez el panel indica *1 respuesta(s) aún no están en el modelo.* **Escribirlas** las aplica de nuevo; después, guarde. Un cambio no se escribe si alguien modificó ese campo después de la respuesta, y la tarjeta indica cuántos cambios quedaron fuera por ese motivo.

## Cuando cambia el modelo

Después de añadir tablas, medidas o campos, el panel indica *El modelo ha cambiado. Puede buscar preguntas nuevas.* **Buscar preguntas nuevas** pregunta por lo nuevo; las preguntas respondidas no cambian.

Una pregunta cuyos objetos se eliminaron o cambiaron de nombre pasa a **Ya no válidas**, con *Los objetos de esta pregunta han cambiado. Se conserva la respuesta.*

## Cómo usa las respuestas el agente de IA

Las respuestas actúan a través de la semántica del modelo, así que valen para todas las preguntas sobre ese modelo, de cualquiera que pueda usarlo.

**Excluido por defecto** se aplica como un filtro: “Ventas por región en junio” se calcula sin los pedidos cancelados ni los de prueba, y la respuesta menciona el filtro para que el lector lo sepa. No se aplica cuando la pregunta trata precisamente de los registros excluidos: si nombra uno de los valores (“¿Cuántos pedidos se cancelaron?”), si filtra o agrupa por ese campo (“Ventas por estado”) o si pide incluirlos (“Ventas con los pedidos de prueba”).

Para comprobar una respuesta del cuestionario, haga al agente de IA una pregunta que dependa de ella y lea en **Detalles técnicos** los filtros y la fecha utilizada.

## Temas relacionados

- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
- [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
