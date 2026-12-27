---
source: ee60113f4f
title: Diagnóstico del modelo
description: Interprete los problemas estructurales, semánticos y de gobierno de métricas que muestra Diagnóstico del modelo y revise las vinculaciones de métricas antes de usar un modelo.
---

# Diagnóstico del modelo

El diagnóstico señala problemas estructurales, de referencias, semánticos y de gobierno de métricas antes de que el modelo se use en informes o en análisis con IA.

## Abrir el diagnóstico

La barra inferior del lienzo tiene las pestañas **Diagnóstico del modelo** y **Vinculaciones de métricas**, además de [**Cuestionario de negocio**](/documentation/Model/Business-Questionnaire/) si tiene **Editar** sobre el modelo y la IA a su disposición. Aparece cuando puede mostrar el cuestionario o cuando el modelo tiene avisos de diagnóstico, medidas vinculadas o medidas visibles sin vincular a una métrica, y de entrada está contraída. Haga clic en **Diagnóstico del modelo** para desplegarla; los distintivos de las pestañas indican cuántos errores y advertencias hay.

<div align="left"><img src="./images/analysis-model-diagnostics-panel.png" alt="Panel Diagnóstico del modelo con el recuento por gravedad, un filtro de categoría y sugerencias de completitud semántica" width="440px" /></div>

La lista se acota con los controles de gravedad y el filtro **Todas las categorías**. Al seleccionar un problema, el modelador muestra la tabla, la relación, el campo, la dimensión o la medida que corresponde.

## Niveles de gravedad

| Gravedad | Significado | Qué hacer |
| --- | --- | --- |
| **Error** | Un problema estructural, de referencias o de gobierno que puede dejar el modelo incoherente. | Resuélvalo antes de usar el modelo siempre que pueda. Para guardar sin resolverlo hay que confirmarlo expresamente. |
| **Advertencia** | Un probable problema de modelado o de compatibilidad que hay que revisar. | Confirme el diseño y el resultado esperado de las consultas. |
| **Sugerencia** | Faltan metadatos semánticos o hay otra mejora recomendada. | Complétela en los modelos que usan otras personas o la IA. |

## Qué se comprueba

El diagnóstico puede señalar:

- Alias de tabla duplicados.
- Metadatos de tablas o campos que faltan. Una tabla que según la fuente de datos no existe es un **Error**: *La tabla "store" no se encuentra en la fuente de datos "foodmart".* Si en ese momento no se pudieron leer los metadatos de la tabla (tiempo de espera agotado, conexión caída), se queda en **Advertencia**.
- Relaciones que hacen referencia a tablas o campos inexistentes.
- Expresiones vacías en columnas o medidas calculadas.
- Medidas sin agregación o con una no válida.
- Referencias a medidas desconocidas en fórmulas calculadas.
- Tablas aisladas, o dimensiones y grupos de medidas desconectados.
- Ciclos de relaciones en componentes con una sola tabla de hechos. Los componentes con varias tablas de grupos de medidas quedan fuera de esta advertencia, así que revise a mano cada ruta de una tabla de hechos a una dimensión.
- Descripciones de negocio que faltan o ajustes de tiempo incompletos.
- Un atributo de fecha cuyo formato no incluye la hora aunque la columna contiene fechas con hora. Es una **Advertencia** de la categoría **Contenido faltante**: *El formato de fecha "yyyy-MM-dd" del atributo "Order Time" no incluye la hora, pero el campo contiene fechas con hora, por lo que los formatos de hora definidos en los informes no se aplicarán. Cambie el formato de fecha a yyyy-MM-dd HH:mm:ss.SSS.* Las claves de los miembros llevan entonces horas, minutos y segundos que el formato no sabe leer, y un informe que dé al campo el formato `HH:mm` o un formato por hora muestra los valores sin procesar. Ponga en el atributo el formato que indica el mensaje. Para esta comprobación hace falta el tipo de la columna, así que se omite mientras no se cargan los metadatos de la tabla.
- Vinculaciones con métricas empresariales que faltan, están desactualizadas, se han desviado de la definición o están duplicadas.

## El diagnóstico al guardar

Al guardar un modelo:

- Las advertencias y las sugerencias no impiden guardar.
- Los errores abren un cuadro de diálogo con el detalle.
- En él se puede volver al modelador o decidir expresamente que se siga guardando.
- Después del diagnóstico en el navegador, el servidor verifica el modelo.

Un **Error** exige una confirmación expresa, pero no bloquea por completo el guardado. Use **Continuar para guardar** solo si comprende las consecuencias. Un modelo sin tablas no se puede guardar.

## Revisar las vinculaciones de métricas

La pestaña **Vinculaciones de métricas** resume las medidas y medidas calculadas del modelo enlazadas con la biblioteca de métricas. Con **Comparar definición**, el servicio de IA configurado compara la implementación de una medida con la definición de negocio de la métrica empresarial; **Comparar todo** lo hace con todas las vinculaciones que se pueden comparar. Si una fila muestra **Sin registrar**, guarde el modelo antes de volver a intentarlo.

Cuando **Comparar definición** o **Comparar todo** terminan bien, la vinculación pasa además a la versión actual de la métrica y se actualiza la referencia de versión de la medida, de modo que la fila deja de mostrar una versión vinculada anterior. La comparación no cambia la fórmula ni la agregación de la medida. Puede fallar si el servicio de IA no está disponible, está mal configurado, no tiene autorización o agota el tiempo de espera.

Mientras el modelo tenga medidas visibles sin vincular a una métrica, la pestaña muestra también **Generar métricas desde este modelo** a los administradores y a quienes tienen permiso para crear métricas. Esta acción registra las medidas seleccionadas como métricas en borrador y las vincula; consulte [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## Antes de usar el modelo

1. Resuelva todos los errores: estructurales, de referencias y de gobierno de métricas.
2. Compruebe las claves, el tipo de unión y la cardinalidad de todas las relaciones.
3. Revise las dimensiones y los grupos de medidas desconectados.
4. Compruebe las referencias y los formatos de las medidas calculadas.
5. Añada descripciones a las dimensiones y medidas que ven los usuarios.
6. Revise las vinculaciones con métricas empresariales y la coherencia de las definiciones.
7. Guarde y valide en un informe totales y rutas de exploración representativos.

## Temas relacionados

- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
