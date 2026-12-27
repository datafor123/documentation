---
source: 2a96462746
title: Qué es un modelo de análisis
description: Qué contiene un modelo de análisis, las zonas del modelador y el orden recomendado para construir un modelo.
---

# Qué es un modelo de análisis

El modelo de análisis es la capa semántica entre una fuente de datos y los informes de Datafor o el análisis con IA. Convierte tablas y columnas de la base de datos en objetos de negocio reutilizables, con uniones, nombres, cálculos, formatos y definiciones coherentes.

## Qué contiene un modelo

| Objeto | Para qué sirve |
| --- | --- |
| **Tabla** | Una tabla o vista de la base de datos, o una consulta definida en el propio modelo con el [editor de consultas](/documentation/Model/Query-Editor/). |
| **Relación** | Define cómo se unen dos tablas y la cardinalidad de cada lado. |
| **Dimensión** | Agrupa atributos descriptivos con los que se filtran, se agrupan y se exploran por niveles los datos. |
| **Atributo** | Un campo con nombre de negocio, como Store, Product, Status u Order Date. |
| **Jerarquía** | Ordena atributos en rutas de exploración, como Año → Mes → Día. |
| **Medida** | Agrega un campo de origen con un método como la suma, el recuento o el recuento distinto. |
| **Medida calculada** | Evalúa al ejecutar la consulta una expresión reutilizable del modelo, que puede hacer referencia a medidas. |
| **Semántica de negocio** | Añade descripciones, alias, roles, unidades, dirección y dimensiones recomendadas. |
| **Vinculación con una métrica empresarial** | Conecta una medida del modelo con una definición gobernada de la biblioteca de métricas. |

## El modelador

<div align="left"><img src="./images/analysis-model-designer-overview.png" alt="Modelador con el modelo Lakeview Plaza Stores: barra de herramientas con la información emergente de Nueva consulta, panel Datos con tres tablas, lienzo con dim_date, fact_shop_month y dim_shop, árbol Modelo de análisis con Date, Store y Operations, panel Atributos y barra de diagnóstico" width="100%" /></div>

| Zona | Qué se hace en ella |
| --- | --- |
| **Barra de herramientas** | Actualizar los metadatos de la conexión, deshacer o rehacer cambios del modelo, abrir **Configuración de seguridad de datos** (engranaje), abrir el editor de consultas con **Nueva consulta** y guardar el modelo. |
| Panel **Datos** | Seleccionar la fuente de datos y el esquema, buscar tablas, ver una vista previa de los datos y añadir tablas al modelo. |
| **Lienzo** | Revisar las tablas, organizar el modelo y crear o modificar relaciones. |
| **Modelo de análisis** | Administrar dimensiones, atributos, jerarquías, medidas y medidas calculadas. |
| **Atributos** | Modificar las propiedades principales del objeto seleccionado, su semántica de negocio, los ajustes avanzados y el gobierno de métricas. |
| Barra inferior del lienzo | Revisar, en las pestañas **Diagnóstico del modelo** y **Vinculaciones de métricas**, el diagnóstico y las vinculaciones con métricas empresariales. En **Cuestionario de negocio**, responder a las preguntas de la IA sobre las convenciones de negocio del modelo. |

## Orden recomendado

1. Añada solo las tablas que necesita el análisis previsto.
2. Defina todas las relaciones y compruébelas.
3. Quite los objetos semánticos que no corresponden a la función de cada tabla, a mano o con la vista previa de **Ordenar el modelo como esquema en estrella**, una vez revisada.
4. Prepare las dimensiones, los atributos, las jerarquías y las medidas que hagan falta.
5. Configure los roles de tiempo y añada descripciones de negocio y los demás metadatos semánticos.
6. Resuelva los problemas del diagnóstico del modelo.
7. Guarde el modelo y valide consultas o informes representativos.

El diagnóstico detecta muchos problemas estructurales y semánticos, pero no puede demostrar que una unión o una definición de negocio sean correctas. Antes de publicar el modelo, compare los totales importantes con una fuente fiable.

## Temas relacionados

- [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/)
- [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Crear jerarquías](/documentation/Model/Creating-Hierarchy/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Columnas calculadas](/documentation/Model/Calculated-Field/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
