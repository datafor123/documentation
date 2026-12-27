---
source: a084b9a463
title: Qué es el linaje
description: Qué registra el linaje de Datafor, de dónde sale la información, quién ve cada parte y qué no puede decirle.
---

# Qué es el linaje

El linaje registra qué objetos dependen de cuáles: un informe consulta modelos de análisis, un modelo lee de una fuente de datos y un archivo cargado está detrás de una fuente de datos en forma de tabla. Datafor mantiene ese registro y lo muestra en tres lugares:

- **Ver linaje del elemento**, en el menú de acciones de un informe, un modelo o una fuente de datos, abre un panel lateral que enumera lo que usa el elemento y lo que lo usa a él. Desde ahí, **Gráfico** dibuja toda la cadena. Consulte [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/).
- **Configuraciones › Operaciones › Comprobación de linaje** enumera, para los administradores, los informes con referencias rotas, los modelos que ningún informe usa y las métricas vinculadas a modelos eliminados. Consulte [Comprobación de linaje](/documentation/Lineage/Lineage-Check/).
- **Las listas de impacto** aparecen en la confirmación de cada eliminación o cambio que puede estropear informes: qué informes usan esta medida y qué deja de funcionar si se quita esta tabla. Consulte [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/).

Desde la versión 11.00 no hay una página **Linaje** en la navegación principal: sus listas están en la comprobación de linaje, y su gráfico se abre desde el panel lateral.

## Qué se registra

![El linaje enlaza un conjunto de datos con su fuente de datos, la fuente con los modelos que leen de ella, los modelos con los informes que los consultan y un informe con los que abre; las métricas y los índices de IA cuelgan del modelo. Los enlaces salen de las definiciones de los modelos, del contenido de los informes, que se lee al guardarlos, y de Reconstruir datos de linaje](./images/lineage-chain.svg)

| Objeto | De dónde sale | Qué sabe el linaje de él |
| --- | --- | --- |
| **Conjunto de datos** | Un archivo CSV o Excel cargado en **Conexión de datos › Conjuntos de datos de archivo** | La conexión en la que se cargó, cuántos archivos y tablas tiene y qué modelos usan esas tablas |
| **Fuente de datos** | Una conexión de **Conexión de datos** | El tipo de base de datos, los modelos que leen de ella, los informes paginados cuyos conjuntos de datos SQL la consultan directamente y los conjuntos de datos cargados en ella |
| **Modelo** | Un modelo de análisis de **Modelos** | Su fuente de datos, sus tablas y columnas, todas sus medidas, miembros calculados y atributos, las métricas vinculadas y su índice de conocimiento para la IA |
| **Informe** | Un panel (`.datafor`) en **Público** o en una carpeta personal | Los modelos que consulta, los campos que usa cada gráfico y cada filtro, y los informes que abre por perforación o tiene incrustados como página |
| **Informe paginado** | Un archivo `.pagereport` en **Público** o en una carpeta personal | Los modelos que consultan sus conjuntos de datos de modelo, con los campos que usan, y las conexiones que consultan directamente sus conjuntos de datos SQL |
| **Métrica** | Una métrica de la **Biblioteca de métricas** | Los modelos a cuyas medidas está vinculada y su estado (Certificada o Borrador) |
| **Índice de IA** | Un índice de conocimiento construido con **Agregar al índice** | El modelo que indexa y su estado |

Solo cuentan los componentes que ejecutan una consulta. Un cuadro de texto, una imagen o un botón de navegación no hacen que el informe dependa de un modelo, así que una página que no contiene otra cosa no tiene ningún modelo en su linaje. Un informe paginado que usa solo conjuntos de datos SQL tampoco tiene modelo, pero sí está enlazado con sus conexiones.

## De dónde salen los enlaces

El registro se alimenta de tres fuentes, y no todas son igual de completas.

1. **Las definiciones de los modelos.** Datafor lee la fuente de datos, las tablas, las medidas y las vinculaciones directamente del modelo guardado. Esta parte está siempre al día.
2. **El contenido de los informes, que se lee al guardarlos.** Cada vez que se guarda un informe (versión 10.01 y posteriores), se extraen los modelos que usa, los campos que hay detrás de cada gráfico (medidas, jerarquías, filtros, miembros calculados) y los informes a los que enlaza, y se almacenan junto con el archivo. Al importar ocurre lo mismo. Solo los informes con ese registro cuentan en las respuestas a nivel de campo, como “qué gráficos usan Net Sales”. Los informes paginados se leen directamente de su contenido y no necesitan ninguna reconstrucción.
3. **Reconstruir datos de linaje.** Los informes guardados con una versión anterior a la 10.01 no tienen registro a nivel de campo. Un administrador ejecuta una vez **Reconstruir datos de linaje**, en **Configuraciones › Operaciones › Comprobación de linaje › Más (⋯)**; así se analizan todos los informes y se escribe el registro sin modificarlos. Hasta entonces, las listas de impacto indican cuántos informes no se pudieron valorar. Consulte [Reconstruir los datos de linaje](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).

Los enlaces siguen al archivo, no a su nombre. Si un informe enlazado cambia de nombre o de carpeta, el enlace se mantiene, y el gráfico muestra **Antes \<ruta anterior\>** en el destino hasta que se guarda otra vez el informe de origen.

## Quién ve qué

El linaje nunca muestra detalles de un objeto que usted no podría abrir:

- **Los informes** se toman de **Público** y de su propia carpeta personal. Para los administradores, el panel lateral y la comprobación de linaje cuentan además los informes de las carpetas personales de todos los usuarios; el gráfico tiene para ello una casilla, **Incluir las carpetas personales de otros usuarios**.
- **Los modelos y las fuentes de datos** que usted no puede leer aparecen igualmente si los usa un informe que sí ve, con la marca **Sin permiso**; sus detalles quedan ocultos y no se pueden abrir. Un modelo eliminado aparece como **Eliminado**.

Por eso, quien no es administrador no puede concluir nunca que un modelo no se usa: quizá lo use un informe de la carpeta personal de otra persona. A esos usuarios, el panel lateral les muestra al final *Según los informes que puede ver*, y la lista **Modelos que ningún informe usa** la tienen solo los administradores.

## Cuándo se actualiza el registro

- El linaje se lee de una copia que Datafor conserva unos minutos. Al guardar, cambiar de nombre, mover o eliminar un informe o un modelo, se renueva de inmediato.
- Las listas de impacto del modelador se basan en la última versión guardada del modelo. Una medida añadida que aún no se ha guardado no la puede usar ningún informe.
- La reconstrucción de los datos de linaje es un trabajo en segundo plano. Puede cerrar el cuadro de diálogo y volver más tarde; solo se ejecuta una a la vez.

## Qué no hace el linaje

- No sigue las columnas de las vistas SQL, las consultas ni las columnas calculadas hasta la tabla física. Una tabla “se usa” cuando se usa alguna medida o algún atributo construido sobre ella.
- No sigue una perforación por URL hasta un sitio externo, solo los enlaces entre informes de este Datafor.
- No impide eliminar nada. Las listas de impacto dicen qué dejará de funcionar; la decisión es de usted. La única excepción es un modelo que todavía usan informes que usted no puede ver: solo un administrador puede eliminarlo; consulte [Eliminar un modelo](/documentation/Model/Managing-Analysis-Models/#deleting-a-model).

## Temas relacionados

- [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Comprobación de linaje](/documentation/Lineage/Lineage-Check/)
- [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Obtener el linaje (API)](/api/Lineage/Get-lineage/)
