---
source: daba4a4907
title: Trabajar con las tablas y el lienzo
description: Añada, localice y previsualice las tablas de origen en el modelador, use el menú de las tablas, busque en el árbol del modelo y muévase por el lienzo.
---

# Trabajar con las tablas y el lienzo

En el panel **Datos** se decide qué objetos de la base de datos entran en el modelo. El lienzo muestra esos objetos y sus relaciones.

## Añadir y localizar tablas

1. Seleccione la **Fuente de datos** y el **Esquema**.
2. Busque la tabla.
3. Haga clic en su control para añadir, haga doble clic en ella o arrástrela al lienzo.

Si las columnas tienen comentarios en la base de datos, al añadir la tabla cada comentario pasa a la **Descripción** del atributo o la medida que se crea con la columna, y ahí lo lee el agente de IA (consulte [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)). Lo mismo ocurre al convertir una columna en atributo o medida desde el lienzo. Para ver el comentario, sitúe el puntero sobre un campo de una tabla del lienzo. Los comentarios que solo repiten el nombre de la columna se descartan, los largos se cortan a los 500 caracteres, y los atributos y medidas que ya existían no cambian.

La lista **Esquema** muestra cómo usa el modelo cada esquema. Primero, en **Usados en este modelo**, van los que ya aportan tablas, cada uno con el número de tablas que usa el modelo (*3 en uso*; una tabla añadida dos veces con dos alias cuenta una sola vez); los demás siguen en **Otros esquemas**. El cuadro muestra ese mismo número para el esquema seleccionado. Una tabla creada en el [editor de consultas](/documentation/Model/Query-Editor/) cuenta en el esquema de su tabla de origen. La línea inferior lo resume, por ejemplo *Este modelo: 2 esquema(s), 5 tabla(s)*, con una línea aparte para las vistas SQL escritas como SQL, que no pertenecen a ningún esquema, y para las tablas que no están en esta fuente de datos. Así se ve de un vistazo si un modelo mezcla esquemas.

![Lista Esquema de un modelo sobre SampleData: Usados en este modelo con public, 1 en uso; Otros esquemas con information_schema y pg_catalog; y la línea Este modelo: 1 esquema(s), 1 tabla(s)](./images/modeler-schema-list.png)

### Cambiar la fuente de datos

Un modelo lee de una sola fuente de datos. Si el lienzo ya tiene tablas y elige otra **Fuente de datos**, Datafor busca primero cada tabla en la nueva, con el mismo nombre de esquema y de tabla, y pregunta **¿Cambiar la fuente de datos del modelo?** El cuadro de diálogo indica que se encontraron todas las tablas, o bien *No se encuentran 2 de 5 tabla(s):* con sus nombres, y cuántas vistas SQL pasarán a ejecutarse en la fuente nueva. **Cambiar fuente de datos** hace el cambio; **Cancelar** mantiene la actual.

![¿Cambiar la fuente de datos del modelo? de foodmart a SampleData: No se encuentran 4 de 4 tabla(s), con la lista foodmart.sales_fact, product, product_class y time_by_day, el botón Cancelar y un botón rojo Cambiar fuente de datos](./images/modeler-change-data-source.png)

Nada se escribe hasta que guarde, así que basta con volver a la fuente anterior para deshacerlo. Con el lienzo vacío, la fuente de datos cambia sin preguntar.

Las tablas que no existen en la fuente nueva siguen en el lienzo y aparecen como errores en [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/). Para llevar un modelo guardado a una conexión que tiene otro nombre pero las mismas tablas, puede usar también **Cambiar fuente de datos** en la lista **Modelos**.

<div align="left"><img src="./images/analysis-model-data-panel-canvas.png" alt="Panel Datos con las tablas añadidas junto al lienzo de relaciones, ampliado en fact_sales_line y fact_store_month" width="80%" /></div>

Una marca de verificación indica que la tabla ya está en el modelo. Un número como **×2** significa que la misma tabla de origen se añadió con varios alias. Seleccione la entrada de la tabla para localizar en el lienzo un alias concreto.

## Previsualizar los datos de origen

Sitúe el puntero sobre una tabla del panel **Datos** y haga clic en su botón **Previsualizar datos**, o elija **Previsualizar datos** en el menú **⋯** de una tabla del lienzo. La vista previa se abre en un panel acoplado debajo del lienzo, sin tapar el modelo. Muestra las primeras 50 filas que puede ver el usuario actual; en el encabezado están el nombre de la tabla, *Primeras 50 filas* (o el número de filas, si la tabla tiene menos) y el número de columnas.

<div align="left"><img src="./images/modeler-data-preview-pane.png" alt="Vista previa de PRODUCTS acoplada debajo del lienzo: encabezado PRODUCTS, Primeras 50 filas · 9 columnas, y las columnas BUYPRICE, MSRP, PRODUCTCODE, PRODUCTDESCRIPTION, PRODUCTLINE y PRODUCTNAME con sus iconos de tipo; en el panel Datos, el botón de vista previa de PRODUCTS está presionado" width="100%" /></div>

- Al previsualizar otra tabla, esta sustituye a la que había en el panel. El panel se cierra al hacer clic en el botón de la tabla que ya se muestra, con el botón **×** o con Esc.
- La altura se cambia arrastrando la barra del borde superior (**Arrastre para cambiar el tamaño**). El modelador la recuerda en este navegador.
- Los encabezados de columna, con su icono de tipo, permanecen a la vista al desplazarse. Los valores vacíos de la base de datos aparecen como `null`, y así se distinguen de un texto vacío.
- Si la tabla se creó en el editor de consultas, el panel muestra el resultado de sus pasos, y **Editar consulta**, en el encabezado, abre el [editor de consultas](/documentation/Model/Query-Editor/).

Compruebe en la vista previa que:

- Las claves de unión contienen los valores esperados.
- Las columnas de fecha y las numéricas tienen el tipo de origen esperado.
- Las posibles claves únicas no contienen duplicados ni nulos evidentes.

## Usar el menú de una tabla

<div align="left"><img src="./images/analysis-model-table-menu.png" alt="Menú de la tabla vllm_traffic_log_v1 en el lienzo: Administrar agregaciones, Editar consulta, Previsualizar datos, Clonar, Renombrar alias, Cambiar esquema y Eliminar" width="395px" /></div>

Según la tabla seleccionada, el menú puede contener:

| Acción | Resultado |
| --- | --- |
| **Añadir como dimensión** | Genera una dimensión a partir de la tabla, si no existe. |
| **Añadir como grupo de medidas** | Genera medidas con los campos numéricos aptos y añade Fact Count. |
| **Administrar agregaciones** | Configura las asignaciones de agregación de la tabla. Consulte [Usar tablas de agregación](/documentation/Model/Use-Aggregation-Tables/). |
| **Editar consulta** | Abre la tabla en el [editor de consultas](/documentation/Model/Query-Editor/) para filtrar, reorganizar, combinar o añadir columnas. No aparece a quienes no pueden ejecutar SQL en la conexión. |
| **Previsualizar datos** | Abre las primeras 50 filas en el panel acoplado. |
| **Editar** | En una tabla con el distintivo **SQL**: abre el editor de consultas si la tabla se creó con pasos, o el cuadro de diálogo **Editar vista SQL** si es una vista escrita como SQL. |
| **Clonar** | Añade al modelo otra instancia de la misma tabla de origen con un alias distinto. |
| **Renombrar alias** | Cambia el alias en el modelo sin renombrar la tabla de origen. Si el alias está vacío o ya lo usa otra tabla, se rechaza con un aviso debajo del cuadro (*Introduzca un alias*, *El alias ya existe*); los espacios de los extremos se eliminan. |
| **Unir a** | Inicia una relación con otra tabla. |
| **Cambiar esquema** | Cambia el esquema guardado de una tabla física; el actual lleva una marca. Compruebe que la misma tabla y los campos necesarios existen en el esquema de destino. |
| **Eliminar** | Quita la tabla y los objetos del modelo que dependen de ella. |

El cambio de esquema surte efecto sin pedir confirmación y no comprueba si la tabla o los campos son compatibles.

Al eliminar una tabla, desde su menú o con la tecla Supr en el lienzo, se abre la confirmación **¿Eliminar tabla?** con lo que se va a quitar: la tabla y el número de relaciones, dimensiones y grupos de medidas creados sobre ella. Debajo aparecen, en cuanto termina la comprobación, los informes y las métricas que usan la tabla (consulte [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/#impact-lists-before-you-delete-or-change-something)). La eliminación se deshace con Ctrl+Z. Revise después las medidas calculadas y las vinculaciones con métricas empresariales: **Deshacer** recupera el estado del editor, pero no los cambios ya escritos en el registro externo de la biblioteca de métricas.

## Preparar datos con el editor de consultas

**Nueva consulta**, en la barra de herramientas, abre el editor de consultas con una tabla de origen; **Editar consulta**, en el menú de una tabla, lo abre con una que ya está en el modelo. Los pasos, como filtrar filas, cambiar tipos, combinar otra tabla o agrupar, se convierten en una sola consulta SQL, y **Cerrar y aplicar** pone el resultado en el lienzo con el distintivo **SQL**. Si más adelante modifica la consulta, la tabla conserva sus relaciones y medidas. Consulte [Editor de consultas](/documentation/Model/Query-Editor/).

## Seleccionar tablas y campos en el lienzo

Al hacer clic en el lienzo se seleccionan los objetos del modelo creados sobre ese elemento, y el panel de propiedades los muestra:

| Se hace clic en | Queda seleccionado |
| --- | --- |
| La tarjeta de una tabla | Las dimensiones y el grupo de medidas creados sobre esa tabla. |
| Un campo | El atributo que lo usa como clave, título u ordenación, o la medida creada con él. Si el campo es ambas cosas, se muestra la medida, con un aviso de ese doble papel. |
| Una tabla o un campo sin modelar | Un panel de solo lectura, **Propiedades de la tabla** o **Propiedades del campo**, con el **Alias de la tabla** y el **Campo**, y la nota *Esta tabla no está modelada como dimensión ni como grupo de medidas.* o *Este campo no está modelado como atributo de dimensión ni como medida.* Con un campo sin modelar, además, se resaltan en el árbol del modelo los objetos de su tabla. |

Las columnas de clave llevan un distintivo **PK** gris detrás del nombre (*Clave primaria (definida en la base de datos)*). Una línea más oscura marca el final de una clave compuesta.

## Buscar en el árbol del modelo

El cuadro **Buscar**, encima de **Dimensiones** y **Medidas**, filtra el árbol del modelo. Busca en el nombre visible, el nombre interno, el nombre de la columna de origen y el nombre de la tabla. Por eso un atributo se encuentra por su columna aunque se haya cambiado su nombre visible, y con el nombre de una tabla aparecen todas las dimensiones y los grupos de medidas creados sobre ella. Las coincidencias se resaltan y sus ramas se despliegan.

<div align="left"><img src="./images/modeler-model-tree-search.png" alt="Árbol del modelo de análisis con la búsqueda productline: la dimensión daily_product_line_sales desplegada hasta el atributo PRODUCTLINE resaltado y la lista Medidas vacía" width="255px" /></div>

## Moverse por un lienzo grande

Con los controles de la esquina inferior derecha se puede:

- Acercar o alejar.
- Volver al tamaño real.
- Ajustar todo el modelo al espacio disponible.
- Mostrar u ocultar el minimapa.

El minimapa sirve para saltar entre partes alejadas de un modelo grande.

## Ordenar los roles semánticos

**Ordenar el modelo como esquema en estrella** parte de las cardinalidades de las relaciones y de los objetos semánticos actuales y muestra una vista previa de la limpieza:

- Una tabla que parece de hechos puede perder su dimensión.
- Una tabla que parece de dimensión puede perder su grupo de medidas.
- Las tablas ambiguas quedan como están.

La operación no vuelve a comprobar si las claves son únicas, no crea relaciones, no elige campos de unión ni reorganiza el lienzo. Puede quitar medidas vinculadas o dejar medidas calculadas con referencias inexistentes, así que revise todo lo que se propone quitar y valide el resultado antes de guardar.

Si la limpieza quita medidas vinculadas, el modelador solicita que se desvinculen sus métricas empresariales. Compruebe **Vinculaciones de métricas** después de aplicar o deshacer la limpieza: **Deshacer** puede recuperar el modelo del editor, pero no los cambios en el registro externo de la biblioteca de métricas.

Las comprobaciones necesarias antes y después se explican en [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/).

## Temas relacionados

- [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Columnas calculadas](/documentation/Model/Calculated-Field/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
