---
source: 099cc87ff0
title: Componente de insight de IA
description: Añada a un informe un botón de insight de IA, elija qué componentes lee y consulte, regenere o reintente el insight en su ventana.
---

# Componente de insight de IA

**Insight de IA** es un botón en la página del informe. Al hacer clic, envía al agente de IA los datos que ya tienen cargados la página, una pestaña o los componentes elegidos, y el agente escribe un resumen y los puntos clave en la ventana **Insight de IA**. Antes de la versión 11.00, esa ventana se titulaba *Dashboard Data Analysis*.

## Añadirlo

1. En el Visualizador, el editor de informes, abra la pestaña **Componentes** del panel de la página, escriba *Insight de IA* en **Buscar componentes** o búsquelo en **Asistentes**, y arrastre el mosaico **Insight de IA** al lienzo. El botón nuevo mide 44 × 44 px y lleva el mismo icono de IA que la barra de herramientas del visor.

   ![Botón de insight de IA en el encabezado del informe Larkwood Sales Overview, junto al filtro Year, con la información emergente AI insight](./images/ai-insight-button-tooltip.png)

2. En **Acciones › Alcance del análisis**, elija qué lee:

| Alcance del análisis | Qué lee |
| --- | --- |
| **Toda la página** (predeterminado) | Todos los componentes de datos de la página |
| **Pestaña actual** | Los componentes que están en la misma pestaña del mismo componente Pestañas; si el botón no está en una pestaña, toda la página |
| **Componentes elegidos** | Los componentes que seleccione en **Componentes**; si no selecciona ninguno, toda la página |

![Alcance del análisis con la opción Componentes elegidos](../Visualization/Assists/images/ai-insight-scope.png)

3. Dé formato al botón en la pestaña **Estilo**: **Borde** (con fondo y efectos), **Descripción de la imagen**, **Imagen** (una imagen propia en lugar del icono de IA) y **Estilo de Hover**. Sin descripción de la imagen, al señalar el botón se ve la información emergente *Insight de IA*, y nada más le dice al lector para qué sirve el icono. En una página con muchos elementos, escriba una descripción breve, como *Explicar esta página*.
4. Si solo deben verlo algunos usuarios o roles, o solo con ciertos valores de un parámetro, configúrelo en **Acciones › Visibilidad**.

El botón funciona en **Vista previa** y al ver el informe. En el editor, el clic solo muestra un mensaje que pide pasar a la vista previa.

## Qué pasa al hacer clic

El primer clic en una página carga el programa de IA y comprueba el modelo, lo que puede tardar unos segundos. Los clics siguientes no hacen nada mientras se abre la ventana.

El insight analiza solo los datos ya cargados en los componentes del alcance y no ejecuta consultas adicionales. Lee como máximo 50 filas por componente. Si hay más y el primer campo es un nivel de tiempo (días, meses…) en orden cronológico, se envían las 50 filas más recientes, de modo que se puede contestar a una pregunta como *cómo fueron las últimas semanas*; en los demás casos se envían las 50 primeras. Al final, una nota de cobertura nombra los componentes recortados, por ejemplo *«Net sales by day»: últimas 50 de 365 filas*.

Quedan fuera el propio componente de insight de IA, los componentes sin datos y los bloques de valor de Texto enriquecido; la línea de espera indica cuántos son (*2 componente(s) sin datos no incluidos*). Un componente de filtro sin ningún valor seleccionado no son datos y no se cuenta entre los excluidos.

| Mensaje | Significado |
| --- | --- |
| *Este informe no tiene datos para analizar* | Ningún componente del alcance del análisis tiene datos cargados. Revise el alcance y los filtros. |
| *No se pudo abrir Insight de IA. Inténtelo más tarde o contacte con su administrador.* | El navegador no pudo cargar el programa de IA. Vuelva a cargar el informe; si sigue ocurriendo, el navegador no llega al servicio del agente de IA. |

## La ventana Insight de IA

![Ventana Insight de IA sobre el informe Larkwood Sales Overview: nivel de detalle Estándar, el resumen con ventas netas de $11,091,257 y un margen bruto del 40.9%, y los cuatro primeros puntos clave con las cifras en negrita](./images/ai-insight-window.png)

Mientras la IA trabaja, la ventana muestra *Preparando insight* y lo que está leyendo, por ejemplo *Leyendo 10 gráfico(s): Net sales (USD) · after discounts, Gross margin · gross profit ÷ net sales, Orders y otros · 3 componente(s) sin datos no incluidos*. Debajo del título está el interruptor **Nivel de detalle**:

| Nivel | Qué contiene | Espera habitual |
| --- | --- | --- |
| **Estándar** (predeterminado) | Un resumen y hasta cinco puntos clave, con las conclusiones primero y pocas cifras, además del principal riesgo y la principal oportunidad cuando los hay | De medio minuto a dos minutos, según el modelo y el número de gráficos |
| **Detallado** | Hasta ocho puntos clave, cada uno con una frase sobre lo que implica, y una sección **Gráfico por gráfico** con un párrafo por cada gráfico de más de una fila | Más que en Estándar |

Los dos niveles leen los mismos datos. Detallado no carga más filas: repasa todos los gráficos en lugar de quedarse con los hallazgos más importantes. Datafor recuerda el nivel en el navegador para el próximo insight. Al final del resultado, **Generar versión detallada** o **Cambiar a la versión estándar** muestra el otro nivel.

![Sección Gráfico por gráfico de un insight detallado: un párrafo para cada gráfico, Net Sales by Month, by Store, Gross Profit by Product, Net Sales by Region y by Channel Type](./images/dashboard-insight-chart-by-chart.png)

**Cerrar la ventana no detiene el análisis.** Puede cerrarla para mirar los gráficos mientras la IA trabaja; con otro clic en el botón se abre de nuevo, con el progreso o con el resultado terminado. Mientras el informe siga abierto en la pestaña del navegador, se guarda un resultado para cada combinación de datos, nivel de detalle e idioma. Por eso, si los datos no cambian, al reabrir la ventana el resultado aparece de inmediato, y lo mismo al volver a un nivel ya leído. Un cambio en un filtro cambia los datos: el siguiente clic analiza de nuevo y se detiene el análisis de los datos anteriores. Al recargar la página se pierden los resultados.

Si el análisis falla, la ventana muestra **Error al generar análisis** con el motivo y un botón **Reintentar**. *El servicio de IA no está disponible temporalmente. Inténtelo de nuevo más tarde.* significa que el navegador no obtuvo respuesta del servicio del agente de IA. Con la cuota diaria de preguntas agotada, el mensaje lo dice e indica cuándo podrá volver a preguntar; en ese caso no hay botón **Reintentar**, porque hasta entonces la respuesta sería la misma (consulte [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/)).

Los títulos de las secciones (**Resumen**, **Puntos clave**, **Riesgo principal**, **Oportunidad principal**, **Gráfico por gráfico**) y la nota de cobertura se escriben en el idioma de la interfaz: inglés, chino (simplificado y tradicional), japonés, italiano, francés, alemán, español o portugués; en los demás idiomas aparecen en inglés. Las cifras se leen tal como las muestra la página: *26.930* en un informe en alemán o italiano es 26930, y una columna de porcentajes se lee como porcentaje.

## Otras formas de abrir el mismo insight

- Cualquier Imagen, Icono, Forma o Botón de acción puede abrir la ventana: elija **Abrir análisis con IA** como acción al hacer clic y un **Alcance del análisis**. Si quiere un botón con texto, use un Botón de acción. Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).
- En el panel **AI Agent** de un informe, el botón principal de la tarjeta de bienvenida, **Analizar este panel**, y la acción rápida **Información del panel** (icono de rayo) escriben el mismo insight en la conversación en lugar de abrir la ventana. La tarjeta indica lo que lee, por ejemplo *Leyendo 6 gráfico(s): Net Sales by Month, …*. Cada cambio de nivel añade una respuesta nueva; los insights del historial de la conversación no tienen el interruptor.

## Requisitos

- El agente de IA tiene que estar configurado, y el lector, autorizado a usarlo. Consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/) y [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/).
- El insight lee los datos que el lector puede ver, con los filtros aplicados en ese momento.
- El texto es una interpretación de las cifras de la página; no sustituye a las definiciones gobernadas de las métricas.

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| *El componente de análisis con IA no está cargado; no se puede abrir* | Un botón usa **Abrir análisis con IA** en una página donde no se pudo cargar la extensión de insight de IA. Vuelva a cargar el informe y compruebe que el componente de insight de IA está instalado. |
| El insight no menciona un gráfico | El gráfico no tenía datos o está fuera del **Alcance del análisis** elegido. |
| En un gráfico diario largo, el insight solo habla de los primeros meses | El gráfico está ordenado por una medida o por fecha descendente, así que se enviaron las 50 primeras filas. Ordénelo por fecha ascendente o use un nivel de tiempo más amplio. |
| El insight es demasiado breve | Cambie a **Detallado**. |
