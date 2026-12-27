---
source: 303071e2d0
title: Editor de consultas
description: Convierta una tabla de origen en una tabla del modelo con pasos registrados (quitar columnas, cambiar tipos, filtrar, combinar, agrupar, añadir columnas), vea el SQL que generan, escriba SQL a mano y aplique el resultado sin perder relaciones ni medidas.
---

# Editor de consultas

El editor de consultas prepara una tabla de origen antes de que entre en el modelo. Los pasos, como quitar columnas, filtrar filas, combinar otra tabla o agrupar, se añaden con clics, y después de cada uno se ve el resultado. Datafor los convierte en una sola consulta SQL `SELECT` que se ejecuta en la fuente de datos del modelo, y **Cerrar y aplicar** añade el resultado al modelo como tabla con el distintivo **SQL**. No se escribe nada en la base de datos de origen, y sus tablas no cambian.

![Editor de consultas: los pasos aplicados se convierten en una consulta SQL y su resultado, en una tabla del modelo](./images/query-editor-steps-to-sql.svg)

Úselo cuando una tabla se acerque a lo que necesita el modelo, pero no del todo: tiene columnas que nadie debe usar, una columna con el tipo equivocado, filas que hay que descartar, una columna que está en otra tabla o más detalle del que piden los informes. Para una sola expresión por fila basta una [columna personalizada](/documentation/Model/Calculated-Field/), que también se añade aquí.

## Abrir el editor de consultas

- **Nueva consulta**, en la barra de herramientas del modelador, lo abre con una tabla de la fuente de datos del modelo. Está disponible en cuanto se selecciona una **Fuente de datos**.
- **Editar consulta**, en el menú **⋯** de una tabla del lienzo o en el encabezado del [panel de vista previa](/documentation/Model/Working-with-Tables-and-the-Canvas/#preview-source-data), lo abre con una tabla que ya está en el modelo y con los pasos que tenga.
- **Limpiar este campo**, en el menú **⋯** de un campo, lo abre con la tabla del campo y esa columna seleccionada.

<div align="left"><img src="./images/query-editor-new-query.png" alt="Editor de consultas abierto con Nueva consulta en Larkwood Retail Demo: a la izquierda, la lista Tablas con el selector de esquema, Buscar tablas y siete tablas, con fact_sales seleccionada; la pestaña Inicio de la cinta; la vista previa de fact_sales con el tipo en cada encabezado; Propiedades con el nombre fact_sales y Pasos aplicados con Tabla de origen; y, en el pie, 16 columnas, más de 50 filas, Cancelar y Cerrar y aplicar" width="100%" /></div>

El editor tiene cinco zonas:

| Zona | Para qué sirve |
| --- | --- |
| **Tablas** (solo con **Nueva consulta**) | Elegir la tabla de origen. El esquema se cambia en la lista de arriba, y con **Buscar tablas** se filtran las tablas. Al pasar de una tabla a otra se conservan los pasos de cada una; un lápiz señala las que tienen cambios sin aplicar. |
| Cinta de opciones | Añadir pasos desde las pestañas **Inicio**, **Transformar** y **Agregar columna**. |
| Vista previa | Ver las primeras 50 filas después del paso seleccionado. El pie cuenta las columnas y las filas; *50+ FILAS* indica que hay más. |
| **Propiedades** › **Nombre** | Poner nombre a la tabla del modelo. Debe ser distinto del de las demás tablas del modelo. |
| **Pasos aplicados** | Seguir la receta desde **Tabla de origen** hacia abajo. Seleccione un paso para ver los datos en ese punto. |

La vista previa ejecuta en la fuente de datos el SQL del paso seleccionado: muestra datos reales según los permisos del usuario, y si el origen es lento, también lo es la vista previa. Para ejecutarla de nuevo, haga clic en **Actualizar vista previa**.

## Ejemplo paso a paso

La conexión SampleData tiene una tabla `ORDERFACT` con una fila por línea de pedido: 16 columnas, con los pedidos cancelados incluidos y con la línea de producto solo en `PRODUCTS`. Los informes necesitan las ventas por día y línea de producto, sin los pedidos cancelados. Con estos pasos se crea esa tabla; las capturas que siguen proceden de este ejemplo.

1. Haga clic en **Nueva consulta** y seleccione `ORDERFACT`.
2. Con la tecla Ctrl presionada, haga clic en los encabezados `PRICEEACH`, `ORDERLINENUMBER`, `REQUIREDDATE`, `SHIPPEDDATE`, `COMMENTS`, `TIME_ID`, `QTR_ID`, `MONTH_ID` y `YEAR_ID`, y después en **Quitar columnas › Quitar columnas**. Paso: **Quitar columnas**.
3. Haga clic en el icono de tipo del encabezado `ORDERNUMBER` y elija **Texto**: los números de pedido son etiquetas, no cantidades. Paso: **Tipo cambiado**.
4. Abra la lista del encabezado `STATUS`, desmarque **Cancelled** y haga clic en **Aceptar**. Paso: **Filtrar filas**.
5. Haga clic en **Combinar consultas**, elija `PRODUCTS`, haga clic en `PRODUCTCODE` en ambas tablas, mantenga **Externa izquierda** y, en **Columnas que agregar**, deje solo `PRODUCTLINE`. Paso: **Combinar consultas**.
6. Seleccione `ORDERDATE` y `PRODUCTLINE` y haga clic en **Agrupar por**. Añada las salidas **Orders** (**Recuento distinto sin nulos** de `ORDERNUMBER`), **Sales** (**Suma** de `TOTALPRICE`) y **Units** (**Suma** de `QUANTITYORDERED`). Paso: **Agrupar por**.
7. En **Nombre**, escriba `daily_product_line_sales` y haga clic en **Cerrar y aplicar**.

<div align="left"><img src="./images/query-editor-applied-steps.png" alt="Consulta terminada daily_product_line_sales: columnas ORDERDATE, PRODUCTLINE, Orders, Sales y Units, filas desde 2003-01-05 Vintage Cars 1 12133.25 151, y Pasos aplicados con Tabla de origen, Quitar columnas, Tipo cambiado, Filtrar filas, Combinar consultas y Agrupar por, este último seleccionado" width="100%" /></div>

En el lienzo aparece la tabla `daily_product_line_sales` con el distintivo **SQL**, una dimensión con sus cinco columnas como atributos y un grupo de medidas con **Fact Count**, **Orders**, **Sales** y **Units**. En el panel **Datos**, `ORDERFACT` lleva una marca de verificación, y el cuadro **Esquema** indica *public 1 en uso*. Si los informes no deben agrupar por `Orders`, `Sales` y `Units`, quítelos de la dimensión; después, guarde el modelo.

<div align="left"><img src="./images/query-editor-model-table.png" alt="Modelador después de Cerrar y aplicar: SampleData con el esquema public, 1 en uso; ORDERFACT marcada en la lista de tablas; en el lienzo, la tabla daily_product_line_sales con el distintivo SQL y los campos ORDERDATE, Orders, PRODUCTLINE, Sales y Units; y daily_product_line_sales en Dimensiones y Medidas" width="100%" /></div>

## Trabajar con las columnas

El encabezado de cada columna muestra un icono de tipo, el nombre de la columna y **▾**.

- **Seleccionar columnas**: haga clic en un encabezado; con Ctrl+clic o Mayús+clic se añaden otros. Muchos comandos actúan sobre las columnas seleccionadas y, mientras no haya ninguna, están desactivados con la información emergente *Seleccione primero una columna*. Los que necesitan dos, como **Combinar columnas**, indican *Seleccione dos o más columnas*.
- **Cambiar el tipo**: haga clic en el icono de tipo y elija **Decimal (28, 8)**, **Entero**, **Texto**, **Fecha** o **Fecha y hora**.
- **Cambiar el nombre**: haga doble clic en el nombre de la columna.
- **Filtrar**: haga clic en **▾**. Consulte [Filtrar filas](#filter-rows).
- **Menú del encabezado**: con el botón derecho en un encabezado aparecen **Quitar columnas**, **Quitar otras columnas**, **Duplicar columna**, **Tipo de datos**, **Formato** (columnas de texto), **Reemplazar valores**, **Agrupar por**, **Rellenar**, **Anular dinamización de columnas**, **Anular dinamización de otras columnas**, **Cambiar nombre** y **Mover**.
- **Menú de una celda**: con el botón derecho en una celda aparecen **Copiar**, un filtro por ese valor (**Filtros de texto**, **Filtros de número** o **Filtros de fecha**, según el tipo de la columna; **Es nulo** y **No es nulo** en una celda vacía) y **Reemplazar valores**.

### Filtrar filas

**▾** abre la lista de valores que tiene la columna en el paso actual, con **Quitar vacíos**, los filtros propios del tipo (**Filtros de texto**, **Filtros de número** o **Filtros de fecha**) y **Buscar**. Desmarque los valores que quiera descartar y haga clic en **Aceptar**.

<div align="left"><img src="./images/query-editor-filter-list.png" alt="Lista de valores de STATUS con Quitar vacíos, Filtros de texto, Buscar, (Seleccionar todo) marcado en parte, Cancelled desmarcado y Disputed, In Process, On Hold, Resolved y Shipped marcados, con Aceptar y Cancelar" width="80%" /></div>

- La lista contiene los valores distintos de toda la consulta, no solo los de las 50 filas de la vista previa, en tandas de 1.000. Si hay más, indica *Puede que la lista esté incompleta.* y ofrece **Cargar más**.
- Los valores vacíos aparecen como **(null)** y **(en blanco)**.
- Si desmarca menos de la mitad de los valores, el paso conserva todos salvo los desmarcados, incluidos los nulos y los que quedan más allá de la parte cargada de la lista. En los demás casos conserva exactamente los valores marcados.

### Cambiar tipos

Si un valor no se puede convertir al tipo nuevo, se convierte en NULL y la consulta no se detiene. Encima de la vista previa, **Comprobar muestra** compara la entrada y la salida del paso en las filas de la vista previa: *Filas de entrada 50 · Nulos originales 0 · Errores de conversión 0*. **Comprobar todas las filas** hace el recuento en la tabla completa y muestra ejemplos de valores con error. Revíselo antes de confiar en una columna convertida.

### Combinar otra tabla

**Combinar consultas** trae columnas de otra tabla de la misma fuente de datos según una o varias columnas de clave, como una búsqueda en otra tabla.

<div align="left"><img src="./images/query-editor-merge-queries.png" alt="Cuadro de diálogo Combinar consultas: arriba ORDERFACT con PRODUCTCODE seleccionada, debajo PRODUCTS con PRODUCTCODE seleccionada, Tipo de combinación Externa izquierda (todas de la primera, coincidencias de la segunda), el mensaje La selección coincide con 50 de las primeras 50 filas. y Columnas que agregar con (Seleccionar todas las columnas) y Usar el nombre de la tabla como prefijo" width="85%" /></div>

1. Elija el esquema y la **Otra tabla**. La lista admite búsquedas.
2. Haga clic en la columna de clave de la primera tabla y, después, en la que le corresponde en la otra. Con una clave compuesta, haga clic en más pares, en el mismo orden en ambos lados.
3. Elija el **Tipo de combinación**: **Externa izquierda** conserva todas las filas de la primera tabla y deja vacías las columnas nuevas donde no hay coincidencia; **Interna** conserva solo las filas con coincidencia.
4. Lea la línea de coincidencias, por ejemplo *La selección coincide con 50 de las primeras 50 filas.*
5. Marque las **Columnas que agregar**. Con **Usar el nombre de la tabla como prefijo** se llaman, por ejemplo, `PRODUCTS.PRODUCTLINE`; desmarque la casilla para dejar los nombres sin prefijo.

Si las dos tablas ya están relacionadas en el modelo, el cuadro de diálogo lo indica: *Estas tablas ya están relacionadas en el modelo.* Para filtrar o agrupar por columnas de la otra tabla suele bastar la relación.

Después de combinar, **Comprobar muestra** muestra *Filas de entrada · Filas izquierdas con coincidencia · Filas izquierdas sin coincidencia · Filas adicionales · Filas de salida*. Un valor de **Filas adicionales** mayor que 0 significa que una clave coincidió con varias filas de la otra tabla y duplicó filas de la primera, lo que infla las sumas. **Cerrar y aplicar** pregunta entonces *Se encontraron coincidencias múltiples. ¿Aplicar?* Corrija las claves o, si la duplicación es intencionada, elija **Aceptar coincidencias múltiples**.

**Anexar consultas** añade las filas de otras tablas debajo de la actual.

### Agrupar filas

**Agrupar por** reduce la tabla a una fila por cada combinación de las columnas de agrupación. Las columnas seleccionadas aparecen ya como grupos; con **Agregar agrupación** se añaden otras.

<div align="left"><img src="./images/query-editor-group-by.png" alt="Cuadro de diálogo Agrupar por con los grupos ORDERDATE y PRODUCTLINE, las salidas Orders como Recuento distinto sin nulos de ORDERNUMBER, Sales como Suma de TOTALPRICE y Units como Suma de QUANTITYORDERED, y los botones Agregar agrupación y Agregar agregación" width="70%" /></div>

Cada salida tiene un **Nombre de la nueva columna**, una **Operación** (**Suma**, **Promedio**, **Mínimo**, **Máximo**, **Recuento de filas**, **Recuento distinto sin nulos**) y una **Columna**. **Agregar agregación** añade otra salida. Las columnas que no se agrupan ni se agregan desaparecen.

La agrupación fija la granularidad de la tabla: `daily_product_line_sales` tiene una fila por día y línea de producto, así que sus informes no pueden filtrar por cliente ni por estado del pedido. Incluya entre los grupos todas las columnas por las que haya que analizar, o deje la tabla de detalle como está y agregue con medidas.

## Comandos de la cinta de opciones

**Inicio** reúne los comandos más usados: **Actualizar vista previa**, **Editor avanzado**, **Elegir columnas**, **Quitar columnas**, **Quitar duplicados**, **Tipo de datos**, **Reemplazar valores**, **Dividir columna**, **Agrupar por**, **Combinar consultas** y **Anexar consultas**. Las otras dos pestañas:

<div align="left"><img src="./images/query-editor-ribbon-transform.png" alt="Pestaña Transformar: grupo Tabla con Agrupar por y Contar filas; Cualquier columna con Tipo de datos, Cambiar nombre, Reemplazar valores, Rellenar, Columna dinámica, Anular dinamización de columnas y Mover; Columna de texto con Dividir columna, Extraer y Formato; Columna de número con Redondeo, Trigonometría y Científico; Columna de fecha y hora con Fecha y hora" width="100%" /></div>

| Grupo de Transformar | Comandos |
| --- | --- |
| **Tabla** | **Agrupar por**, **Contar filas** |
| **Cualquier columna** | **Tipo de datos**, **Cambiar nombre**, **Reemplazar valores**, **Rellenar** (**Hacia abajo**, **Hacia arriba**, **Rellenar valores nulos**), **Columna dinámica**, **Anular dinamización de columnas** (**Anular dinamización de columnas**, **Anular dinamización de otras columnas**), **Mover** (**Mover a la izquierda**, **Mover a la derecha**, **Al principio**, **Al final**) |
| **Columna de texto** | **Dividir columna**, **Formato** (**minúsculas**, **MAYÚSCULAS**, **Recortar**, **Quitar espacios iniciales**, **Quitar espacios finales**), **Extraer** (**Longitud del texto**, **Por posición**, **Antes del primer delimitador**, **Después del primer delimitador**) |
| **Columna de número** | **Redondeo** (**Redondear**, **Redondear hacia arriba**, **Redondear hacia abajo**), **Científico** (**Valor absoluto**, **Potencia**, **Raíz cuadrada**, **Exponencial**, **Logaritmo natural**, **Signo**), **Trigonometría** |
| **Columna de fecha y hora** | **Fecha y hora** (extrae una parte, desde el año hasta el segundo) |

Los comandos de Transformar cambian las propias columnas seleccionadas.

### Agregar columna

Los comandos de esta pestaña dejan como están las columnas seleccionadas y añaden una nueva.

<div align="left"><img src="./images/query-editor-ribbon-add-column.png" alt="Pestaña Agregar columna: grupo General con Columna personalizada, Columna condicional, Columna de índice, Duplicar columna, Columna constante, Columna de agregado por grupo y Hora actual; Desde texto con Combinar columnas y Extraer; Desde número con Estándar, Redondeo, Científico y Trigonometría; Desde fecha y hora con Fecha y hora y Diferencia de tiempo" width="100%" /></div>

| Grupo de Agregar columna | Comandos |
| --- | --- |
| **General** | **Columna personalizada** (una expresión SQL; consulte [Columnas calculadas](/documentation/Model/Calculated-Field/)), **Columna condicional**, **Columna de índice** (**Desde 0**, **Desde 1**, **Personalizado…**), **Duplicar columna**, **Columna constante**, **Columna de agregado por grupo**, **Hora actual** |
| **Desde texto** | **Combinar columnas**, **Extraer** |
| **Desde número** | **Estándar** (**Sumar**, **Restar**, **Multiplicar**, **Dividir**), **Científico**, **Redondeo**, **Trigonometría** |
| **Desde fecha y hora** | **Fecha y hora**, **Diferencia de tiempo** |

La división devuelve siempre decimales, también entre dos columnas de enteros, y una división entre cero devuelve NULL en lugar de un error.

Un comando está desactivado si no se puede aplicar a la columna seleccionada, con la información emergente *Tipo de columna incompatible*, o si la base de datos de la fuente no puede ejecutarlo, con *No disponible para este dialecto de base de datos*.

## Administrar los pasos aplicados

<div align="left"><img src="./images/query-editor-step-menu.png" alt="Pasos aplicados con Combinar consultas seleccionado y su menú abierto: Editar configuración, Eliminar, Eliminar hasta el final, Insertar paso después y Ver SQL; encima de la vista previa, Comprobar muestra con Filas de entrada 50 · Filas izquierdas con coincidencia 50 · Filas izquierdas sin coincidencia 0 · Filas adicionales 0 · Filas de salida 50" width="100%" /></div>

- Haga clic en un paso para ver los datos después de él. La vista previa, la lista de columnas y los comandos trabajan en ese punto.
- El engranaje (**Editar configuración**) vuelve a abrir el cuadro de diálogo del paso; **×** (**Eliminar paso**) o la tecla Supr lo eliminan. Las flechas de debajo de la lista suben o bajan el paso seleccionado.
- El menú contextual de un paso contiene **Editar configuración**, **Eliminar**, **Eliminar hasta el final**, **Insertar paso después** y **Ver SQL**.
- Los pasos nuevos se añaden después del último. Si está seleccionado uno anterior, Datafor pregunta primero *¿Seguro que quiere insertar un paso? Un paso intermedio puede afectar a los pasos siguientes.* Al eliminar un paso intermedio pregunta *¿Seguro que quiere eliminar este paso? Los pasos siguientes que dependen de él pueden fallar.*
- **Cerrar y aplicar** aplica siempre todos los pasos, sea cual sea el seleccionado.

### Cuando falla un paso

Un paso que deja de funcionar, por ejemplo un filtro sobre una columna que quitó un paso insertado, se pone rojo con una señal de advertencia. La vista previa muestra los datos del último paso que funciona, y el mensaje indica el paso y el motivo:

<div align="left"><img src="./images/query-editor-failed-step.png" alt="Paso con error · Filtrar filas · Columna no disponible · STATUS, con Último paso correcto y el botón Editar configuración" width="85%" /></div>

Haga clic en **Editar configuración** para repararlo, o elimine el paso.

## Ver y escribir el SQL

**Ver SQL**, en el menú de un paso, muestra el SQL hasta ese paso, con **Copiar**. Cada paso envuelve al anterior en una subconsulta; Datafor lo escribe en el dialecto SQL de la fuente de datos y entrecomilla los nombres como exige esa base de datos. Desde la versión 11.00 esto incluye BigQuery, Databricks, Redshift, SAP HANA y Dameng.

<div align="left"><img src="./images/query-editor-view-sql.png" alt="Ver SQL del paso Agrupar por: SELECT ORDERDATE, PRODUCTLINE, COUNT(DISTINCT ORDERNUMBER) AS Orders, SUM(TOTALPRICE) AS Sales y SUM(QUANTITYORDERED) sobre subconsultas anidadas con la lista de columnas, el CAST de ORDERNUMBER, WHERE STATUS NOT IN ('Cancelled') OR STATUS IS NULL, LEFT JOIN public.PRODUCTS por PRODUCTCODE y GROUP BY ORDERDATE, PRODUCTLINE, con Copiar y Cerrar" width="85%" /></div>

**Editor avanzado**, en la pestaña **Inicio**, abre el SQL de todos los pasos para modificarlo. Escriba un solo `SELECT` sin punto y coma final, en el dialecto SQL de la fuente de datos, y ponga un alias a cada columna calculada: los nombres de las columnas serán los campos de la tabla.

<div align="left"><img src="./images/query-editor-advanced-editor.png" alt="Editor avanzado de daily_product_line_sales con la nota Al editar el SQL, este reemplaza los pasos aplicados., el SQL generado en un cuadro editable, Cancelar y Listo" width="85%" /></div>

Si cambia el SQL y hace clic en **Listo**, el SQL sustituye a los pasos: **Pasos aplicados** muestra una sola entrada, **SQL editado manualmente**, y una barra indica *Esta consulta usa SQL escrito a mano.* La vista previa sigue funcionando, y **Cerrar y aplicar** aplica el SQL. Para cambiarlo otra vez, haga clic en **Editor avanzado** en esa barra. **Volver a los pasos visuales** pregunta *¿Regenerar el SQL a partir de los pasos visuales y reemplazar los cambios manuales?* y recupera los pasos tal como estaban antes de la modificación.

<div align="left"><img src="./images/query-editor-hand-written-sql.png" alt="Barra Esta consulta usa SQL escrito a mano. con Editor avanzado y Volver a los pasos visuales, y Pasos aplicados con la única entrada SQL editado manualmente" width="100%" /></div>

## Aplicar la consulta al modelo

**Cerrar y aplicar** ejecuta la consulta y escribe sus columnas en la tabla del modelo. **Cancelar** cierra el editor; si hay pasos sin aplicar, pregunta antes *¿Descartar los cambios sin aplicar?* Con **Nueva consulta**, **Cerrar y aplicar** aplica la tabla en la que está; si otras tablas de la lista tienen cambios sin aplicar, se abre la siguiente.

Si la tabla ya está en el modelo, se actualiza sin crear otra. Sus relaciones, sus atributos, sus medidas y las medidas calculadas que las usan se mantienen:

- **Las columnas nuevas** se añaden a la dimensión y al grupo de medidas, igual que al añadir una tabla.
- **Las columnas quitadas** se llevan consigo el atributo o la medida que Datafor generó con ellas, si nadie los modificó.
- **Las columnas quitadas que siguen en uso**, en un atributo o una medida modificados, una clave, una relación o un nivel de jerarquía, se enumeran antes: *El nuevo SQL ya no tiene N campo(s) en uso*. **Volver a editar** regresa al editor. **Guardar de todos modos** aplica la consulta y mantiene las referencias; aparecen como errores en [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/), donde hay que corregirlas o eliminarlas una por una antes de que los informes usen el modelo.

<div align="left"><img src="./images/query-editor-dropped-fields.png" alt="El nuevo SQL ya no tiene 1 campo(s) en uso: Units, medida Units sold, con la explicación de que las referencias se conservan y se marcan en el panel de diagnóstico, y los botones Volver a editar y Guardar de todos modos" width="520px" /></div>

- **Las columnas que cambian de tipo** y que usa una relación u otro objeto del modelo se enumeran en *Cambio de tipo en columnas utilizadas*, con *Revise las relaciones y los objetos afectados antes de aplicar.* Después de comprobarlas, haga clic en **Aplicar al modelo**.
- **Cambiar el nombre de una columna** equivale a quitar la antigua y añadir una nueva. Para cambiar el nombre de un campo en uso, deje el de la columna y cambie el nombre visible del atributo o de la medida.
- Si elimina todos los pasos, la tabla del modelo vuelve a ser la tabla de origen sin cambios.

Nada queda guardado hasta que haga clic en **Guardar** en el modelador.

## Quién puede usar el editor de consultas

Cada vista previa y cada comprobación ejecuta SQL en la fuente de datos. Por eso **Nueva consulta** y **Editar consulta** solo aparecen a quienes pueden hacerlo:

- Los administradores.
- Los demás usuarios con **Control total** sobre la conexión, si no es sensible. Son sensibles los motores que se ejecutan dentro de Datafor (DuckDB y similares), las conexiones JNDI y las conexiones al servidor de base de datos donde está el repositorio de Datafor si su cuenta puede llegar a él.
- En un conjunto de datos de archivo cargado, quienes pueden administrar el conjunto. El SQL sobre un conjunto de datos de archivo solo puede leer las tablas de ese conjunto.

Datafor rechaza el SQL que llama a funciones del servidor bloqueadas, como `dblink`, `pg_read_file`, `load_file`, `sleep` o `xp_cmdshell`. Quien no es administrador no puede guardar un modelo que tenga una tabla creada en el editor de consultas sobre una conexión sensible: el guardado falla con *Este modelo usa SQL personalizado (vistas SQL, columnas calculadas o scripts), que requiere permiso de SQL personalizado en su origen de datos.* Consulte [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

## Vistas SQL de versiones anteriores

Desde la versión 11.00, la barra de herramientas tiene **Nueva consulta** en lugar de **SQL**, y ya no se crean vistas SQL como tales. Las de los modelos existentes siguen funcionando y mantienen el distintivo **SQL**:

- **Editar consulta** abre la vista en el editor de consultas con su SQL como **Tabla de origen**, y se pueden añadir pasos a partir de ella.
- **Editar** abre el cuadro de diálogo de antes, **Editar vista SQL**: cambie el **Nombre de la vista** o la **Expresión SQL**, haga clic en **Ejecutar** para ver los campos y unas filas de muestra, y haga clic en **Aceptar**. Las columnas que el SQL nuevo ya no tiene y el modelo aún usa se enumeran como se explica en [Aplicar la consulta al modelo](#apply-the-query-to-the-model).

## Temas relacionados

- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Columnas calculadas](/documentation/Model/Calculated-Field/)
- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
