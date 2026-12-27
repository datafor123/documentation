---
source: 4bffee781a
title: Preguntas frecuentes
---

# Preguntas frecuentes

En **Preguntas frecuentes**, los administradores mantienen para cada modelo de análisis una lista de preguntas ya redactadas para los usuarios. Son un punto de partida controlado para los análisis habituales; las métricas, los metadatos y los permisos del modelo siguen siendo los que mandan.

## 1. Abrir Preguntas frecuentes

1. Haga clic en **Agente AI** en la navegación izquierda, justo debajo de **Inicio**.
2. En la barra de herramientas superior, haga clic en **Preguntas frecuentes**. Solo lo ven los administradores.
3. Seleccione un **Modelo de análisis**.

La lista muestra solo las preguntas del modelo seleccionado, y se puede buscar en su contenido.

<div align="left"><img src="./images/ai-common-questions-panel.png" alt="Panel Preguntas frecuentes con Retail Chain Operations en el selector Modelo de análisis, el cuadro de búsqueda y Nueva pregunta" width="420px" /></div>

## 2. Añadir una pregunta

Haga clic en **Nueva pregunta**, seleccione el modelo de análisis, escriba la pregunta tal como la verá el usuario (hasta 500 caracteres) y haga clic en **Guardar**.

<div align="left"><img src="./images/ai-common-question-add-dialog.png" alt="Cuadro de diálogo Agregar pregunta frecuente con Modelo de análisis, Pregunta frecuente (0 / 500), Cancelar y Guardar" width="520px" /></div>

La pregunta tiene que poder responderse con el modelo seleccionado. Cuando haga falta, precise la métrica, la agrupación, la comparación o el periodo.

Ejemplos:

- `¿Qué Product Departments tienen el Margin más alto?`
- `¿Cómo varía Margin según Store Type?`
- `Compara Units Ordered y Units Shipped por Warehouse Class.`

## 3. Dónde las ven los usuarios

Al seleccionar el modelo, la tarjeta de bienvenida muestra cuatro preguntas sugeridas en **Puedes preguntar**. La misma lista está en el panel **Preguntas frecuentes** que se abre con la bombilla.

- Primero van las preguntas configuradas, hasta ocupar los cuatro lugares.
- Los lugares que quedan los completa el agente con preguntas que genera a partir de las métricas y las dimensiones del modelo.
- Con **Regenerar**, el usuario cambia las preguntas generadas por otras; las configuradas se mantienen. Las generadas se guardan en caché siete días por modelo e idioma de la interfaz y son compartidas, así que la nueva tanda sustituye a la anterior para todos los que usan ese modelo en ese idioma.
- Con cuatro preguntas configuradas, **Regenerar** no aparece.

## 4. Mantener la lista

Las acciones de cada fila sirven para editar o eliminar la pregunta. Antes de editar, filtre por modelo de análisis: así no cambiará por error una pregunta parecida que pertenece a otro modelo.

## Consejos de redacción

- No escriba un periodo concreto que pronto quedará anticuado, a menos que ese periodo fijo sea lo que busca.
- Antes de guardar la pregunta, pruébela en un **Nuevo chat** con el mismo modelo de análisis.
