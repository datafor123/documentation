---
source: fabc81256f
title: Crear un modelo de análisis
description: Cree un modelo de análisis paso a paso, desde elegir la fuente de datos y añadir las tablas hasta relacionarlas, definir el modelo semántico y guardar.
---

# Crear un modelo de análisis

Necesita permiso para crear modelos de análisis y permiso **Leer** sobre la fuente de datos que vaya a usar. Sin él, Datafor no deja guardar un modelo nuevo ni guardar un modelo con otra fuente de datos; los administradores están exentos.

## 1. Crear el modelo

Abra **Datos › Modelos** y haga clic en **Nuevo**. Las demás acciones de esta página, como subir, copiar y compartir modelos, se describen en [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/).

<div align="left"><img src="./images/analysis-model-list.png" alt="Encabezado de la página Modelos con los botones Nuevo y Subir" width="545px" /></div>

El modelo nuevo se abre sin tablas. Seleccione la **Fuente de datos** y el **Esquema** en el panel **Datos**, o haga clic en **Elegir fuente de datos** en el lienzo.

<div align="left"><img src="./images/analysis-model-empty-designer.png" alt="Modelador vacío: Fuente de datos y Esquema sin seleccionar, el mensaje Este modelo aún no tiene tablas en el lienzo con el botón Elegir fuente de datos, y Dimensiones y Medidas vacías" width="100%" /></div>

## 2. Añadir tablas

Busque la tabla en el panel **Datos** y añádala de una de estas formas:

- Haga clic en el control para añadir que aparece junto a la tabla.
- Haga doble clic en la tabla.
- Arrastre la tabla al lienzo.

Con cada tabla se crean de entrada:

- Una **dimensión** que contiene sus campos como atributos.
- Un **grupo de medidas** con los campos numéricos aptos como medidas de suma y la medida **Fact Count**.

Las claves primarias, las claves foráneas y los campos numéricos que parecen identificadores no se convierten en sumas automáticas. Estos objetos generados son un punto de partida: quite los que no correspondan a la función real de la tabla en el negocio.

Si la tabla necesita algún retoque antes de entrar en el modelo, como descartar los pedidos cancelados, cambiar el tipo de una columna, traer una columna de otra tabla o resumir a una fila por día, haga clic en **Nueva consulta** en la barra de herramientas. El [editor de consultas](/documentation/Model/Query-Editor/) añade el resultado como tabla del modelo, con su dimensión y su grupo de medidas generados igual que con cualquier otra.

## 3. Crear relaciones

Una las tablas por sus claves de negocio reales. Marque **Los valores clave son únicos** solo cuando la combinación de campos seleccionada sea única en ese lado de la relación.

Los detalles están en [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/).

## 4. Definir el modelo semántico

En el árbol **Modelo de análisis** y el panel **Atributos**:

- Deje los campos descriptivos en las dimensiones.
- Elija la agregación correcta de cada medida.
- Añada jerarquías solo donde el orden de los niveles tenga un sentido claro para el análisis.
- Añada descripciones, alias, roles semánticos, unidades y ajustes de tiempo.
- Cree medidas calculadas para los cálculos que deban reutilizarse en varios informes.

## 5. Revisar y guardar

Si aparece la barra inferior del lienzo, haga clic en su pestaña **Diagnóstico del modelo** y revise los resultados antes de guardar. La barra tiene las pestañas **Diagnóstico del modelo** y **Vinculaciones de métricas**, además de **Cuestionario de negocio** si tiene **Editar** sobre el modelo y la IA a su disposición. Sin el cuestionario, la barra se oculta cuando el modelo no tiene avisos de diagnóstico, medidas vinculadas ni medidas visibles sin vincular.

- Las advertencias y las sugerencias no impiden guardar.
- Con errores hay que decidir expresamente si se vuelve al modelo o se sigue guardando.
- Después del diagnóstico en el navegador, el servidor verifica el modelo.
- Un modelo sin tablas no se puede guardar.

Si continúa pese a un error del diagnóstico, puede quedar guardado un modelo incompleto o incoherente. Resuelva siempre que pueda los errores estructurales y de referencias.

Haga clic en **Guardar**. La primera vez, escriba el **Nombre del modelo de análisis**. Ese nombre se usa también como **ID del modelo de análisis**, y el cuadro de diálogo avisa de que el ID no se puede cambiar una vez guardado el modelo: *ID del modelo de análisis: … Este ID no se puede cambiar más tarde, Puedes Modificar*. Para poner otro ID, haga clic en **Modificar**. El ID debe ser único; **Guardar** permanece desactivado mientras el ID está vacío, se está comprobando o ya está en uso.

<div align="left"><img src="./images/analysis-model-first-save-id-notice.png" alt="Cuadro de diálogo del primer guardado con el Nombre del modelo de análisis escrito y el aviso de que el ID del modelo de análisis no se puede cambiar después de guardar, con el enlace Modificar" width="520px" /></div>

Si quiere un modelo aparte en lugar de cambiar el actual, use **Guardar como**.

Con acceso de solo lectura al modelo, **Guardar** está desactivado y su información emergente lo explica: *Solo tienes acceso de lectura a este modelo; no se pueden guardar los cambios.* **Guardar como** sí funciona y crea una copia propia.

## 6. Seguridad de datos y caché

Tras el primer guardado, el engranaje de la barra de herramientas abre **Configuración de seguridad de datos**. Los cambios se guardan al hacer clic en **Aceptar**.

| Ajuste | Significado |
| --- | --- |
| **Aplicar seguridad de datos** | Aplica a las consultas de este modelo la seguridad de datos configurada en la fuente de datos (políticas de filas y de objetos). Está activado de forma predeterminada. Consulte [Seguridad de datos](/documentation/Datasource/Data-Security/). |
| **Caducidad de la caché** | Durante cuántos segundos se conservan en caché los resultados de las consultas de este modelo. Los modelos nuevos toman el valor de **Configuraciones › General › Configuración del sistema › Caducidad de caché predeterminada de los modelos**; con `0` no hay caché y todas las consultas van a la base de datos. |

## Temas relacionados

- [Qué es un modelo de análisis](/documentation/Model/Analysis-Model-Overview/)
- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
