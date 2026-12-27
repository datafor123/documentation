---
source: e924c5a821
title: Usar tablas de agregación
---

# Usar tablas de agregación

Una tabla de agregación guarda resultados calculados de antemano con una granularidad más gruesa que la de la tabla de hechos de detalle. Una vez asignadas sus columnas al modelo de detalle, Datafor puede usarla automáticamente en las consultas compatibles de los informes. Las que necesitan datos fuera de la granularidad asignada pueden seguir usando las tablas de detalle.

Con estas tablas se puede reducir la cantidad de datos que se recorren para los totales más consultados. Datafor asigna y consulta una tabla física que ya existe; no la crea, no la carga ni la actualiza en la fuente de datos.

## Cuándo usar una tabla de agregación

Tiene sentido cuando:

- Una tabla de hechos tiene muchas filas.
- Los usuarios analizan una y otra vez las mismas dimensiones o la misma granularidad de tiempo.
- Las medidas necesarias se pueden guardar con agregaciones bien definidas, como suma, recuento, mínimo o máximo.
- La agregación física se puede actualizar cada vez que cambian los datos de detalle.

Por ejemplo, una tabla de hechos de ventas se puede resumir por cliente y día, con columnas ya calculadas de ventas, costo, unidades y número de filas.

## Antes de empezar

### Activar las tablas de agregación en el servidor

El motor de consultas se entrega con las tablas de agregación desactivadas. Mientras esté desactivado **UsarAgregados** (`mondrian.rolap.aggregates.Use`) o **LeerAgregados** (`mondrian.rolap.aggregates.Read`), el motor ignora todas las asignaciones de agregación y consulta siempre las tablas de detalle.

1. Como administrador, abra **Configuraciones › Datos › Motor de consultas** (consulte [Motor de consultas](/documentation/System/Query-Engine/)), active **UsarAgregados** y **LeerAgregados** y haga clic en **Guardar**.
2. Borre la caché del modelo o reinicie el servidor de Datafor. Hasta entonces, los modelos ya cargados siguen ignorando las tablas de agregación.

Otra posibilidad es modificar los archivos del servidor: en `bi-server/pentaho-solutions/system/datafor/mondrian.properties` y en `bi-server/pentaho-solutions/system/mondrian/mondrian.properties`, ponga las líneas siguientes y reinicie el servidor de Datafor. Ambos archivos se leen solo al arrancar.

```properties
mondrian.rolap.aggregates.Use=true
mondrian.rolap.aggregates.Read=true
```

El ajuste vale para todos los modelos de análisis del servidor.

### Preparar la tabla de agregación

Prepare la tabla física en la fuente de datos y compruebe:

- Su granularidad es clara. Cada fila debe representar una combinación única de las columnas de agrupación.
- Sus columnas de medidas usan las mismas definiciones que las medidas del modelo de detalle.
- La columna con el número de filas, si existe, contiene cuántas filas de detalle intervienen.
- Las tablas de detalle y la de agregación están añadidas al mismo modelo de análisis.
- La tabla de agregación no tiene relaciones normales en el lienzo del modelo. **Administrar agregaciones** no está disponible mientras la tabla seleccionada tenga alguna relación.

Las columnas de agrupación se pueden asignar a claves de cualquier tabla del modelo que no sea de agregación. Las columnas agregadas deben asignarse a una medida de detalle que use la misma columna de origen y el mismo tipo de agregación.

## Configurar la tabla de agregación

1. Abra el modelo de análisis y añada al lienzo la tabla física de agregación.
2. Abra el menú **Más** de la tabla y elija **Administrar agregaciones**.

<div align="left"><img src="./images/analysis-model-aggregation-menu.png" alt="Menú de la tabla con Administrar agregaciones seleccionado" width="100%" /></div>

3. Configure en el cuadro de diálogo las columnas necesarias.

| Campo | Qué seleccionar |
| --- | --- |
| **Columna de agregación** | La columna guardada en la tabla de agregación. |
| **Agregación** | Cómo se obtuvo el valor a partir de los datos de detalle. |
| **Tabla de detalle** | La tabla, que no sea de agregación, de la que procede la clave o la medida. |
| **Columna de detalle** | La columna de detalle que corresponde. No hace falta con **Contar filas de la tabla**. |

Las opciones de **Agregación** son:

| Opción | Para qué se usa |
| --- | --- |
| **Agrupar (Group by)** | Una columna que define la granularidad de la tabla, como la clave de cliente, de producto o de fecha. |
| **Suma** | La suma guardada de una medida de detalle. |
| **Contar** | Un recuento guardado que corresponde a una medida de recuento. |
| **Mínimo** / **Máximo** | Un mínimo o un máximo guardado que corresponde a la medida de detalle. |
| **Promedio** | Un promedio guardado, calculado con la misma definición que la medida de detalle. |
| **Conteo distinto** | Un recuento distinto guardado, calculado con la misma definición y granularidad que la medida de detalle. |
| **Contar filas de la tabla** | El número guardado de filas de detalle que intervienen. Seleccione una tabla de detalle y deje vacía la **Columna de detalle**. |

Una columna que no haga falta para dirigir las consultas a la tabla puede quedar sin asignar. Una fila a medio completar hay que terminarla o vaciarla antes de continuar.

### Ejemplo de asignación

En este ejemplo, `agg_l_03_sales_fact_1997` se asigna a `sales_fact_1997`:

| Columna de agregación | Agregación | Tabla de detalle | Columna de detalle |
| --- | --- | --- | --- |
| `customer_id` | Agrupar (Group by) | `sales_fact_1997` | `customer_id` |
| `fact_count` | Contar filas de la tabla | `sales_fact_1997` | (vacía) |
| `store_cost` | Suma | `sales_fact_1997` | `store_cost` |
| `store_sales` | Suma | `sales_fact_1997` | `store_sales` |
| `time_id` | Agrupar (Group by) | `sales_fact_1997` | `time_id` |
| `unit_sales` | Suma | `sales_fact_1997` | `unit_sales` |

<div align="left"><img src="./images/analysis-model-aggregation-mappings.png" alt="Cuadro de diálogo Administrar agregaciones con asignaciones de agrupación, de número de filas y de suma" width="100%" /></div>

4. Haga clic en **Aceptar**. La tarjeta de la tabla muestra el distintivo **Agregación** y un resumen junto a cada columna asignada.
5. Revise el árbol del modelo de análisis y guarde el modelo.

<div align="left"><img src="./images/analysis-model-aggregation-configured.png" alt="Tabla de agregación en el lienzo del modelo con el distintivo Agregación y los resúmenes de las asignaciones" width="100%" /></div>

Una vez aplicada la asignación, la tabla de agregación no ofrece dimensiones ni un grupo de medidas propios. Los informes siguen usando las dimensiones y medidas del modelo de detalle, y el motor de consultas elige la tabla física de agregación cuando la consulta es compatible.

## Validar la configuración en un informe

Antes de confiar en una tabla de agregación, valide siempre dos cosas: que las consultas la usan y que los resultados de negocio son correctos.

1. Cree un informe y añada una **Tabla dinámica**.
2. Seleccione el modelo de análisis que contiene la asignación.
3. Añada solo dimensiones representadas por las columnas asignadas con **Agrupar (Group by)**.
4. Añada una o varias medidas asignadas.
5. Confirme que el resultado coincide con un total esperado o con una consulta a los datos de detalle.

<div align="left"><img src="./images/analysis-model-aggregation-query-results.png" alt="Tabla dinámica agrupada por cliente con las medidas asignadas de ventas, recuento, costo y unidades" width="100%" /></div>

Para confirmar que la consulta usó la tabla de agregación, seleccione la tabla dinámica en modo de edición, abra **Más (…)** y elija **Coste de ejecución**. Si el SQL menciona la tabla física de agregación, esa consulta usó la asignación. El menú no está disponible en la vista previa de solo lectura.

## Cuándo se usa la tabla de agregación y cuándo el detalle

El motor puede usar la tabla de agregación si las dimensiones, los filtros y las medidas que se piden se pueden resolver con su granularidad y sus columnas asignadas. Comprueba las condiciones en este orden, y la primera que no se cumple lleva la consulta a las tablas de detalle. Si sirven varias tablas de agregación, lee la más pequeña.

![El motor lee una tabla de agregación solo si UsarAgregados y LeerAgregados están activados, todos los niveles pedidos tienen una asignación de agrupación, todas las medidas están asignadas con la misma columna y la misma agregación y todos los filtros están dentro de la granularidad; de lo contrario, lee la tabla de hechos de detalle. Con agg_l_03_sales_fact_1997, Store Sales por Customer lee la tabla de agregación y Store Sales por Store lee sales_fact_1997](./images/aggregation-table-routing.svg)

Si un informe añade una dimensión, un filtro o una medida que la tabla de agregación no puede resolver, el motor puede recurrir a las tablas de detalle. Es lo previsto, y así el resultado sigue siendo correcto. Por ejemplo, una agregación agrupada solo por cliente y tiempo no puede responder a una consulta agrupada por tienda, salvo que la tienda esté también en sus asignaciones.

No dé por hecho que todas las consultas al modelo usarán la tabla de agregación. Compruebe consultas de informes representativas después de cambiar el modelo o la agregación física.

## Mantener las tablas de agregación

Datafor no actualiza la tabla física. Vuelva a cargarla cada vez que cambien los datos de detalle, y actualice la asignación si cambia una columna de origen o un alias de tabla.

## Solución de problemas

### Administrar agregaciones no está disponible

La tabla seleccionada tiene una o varias relaciones normales. Quite las que no correspondan a la tabla de agregación y vuelva a abrir el menú de la tabla.

### El cuadro de asignación no se puede confirmar

Complete o vacíe las filas a medio configurar. Todos los tipos de asignación necesitan una agregación y una tabla de detalle. Todos salvo **Contar filas de la tabla** necesitan además una columna de detalle.

### Un informe usa la tabla de detalle

Compruebe que:

- Las dimensiones necesarias tienen una asignación **Agrupar (Group by)**.
- Cada columna agregada está asignada a la tabla de detalle, la columna y el tipo de agregación correctos.
- Los filtros del informe no necesitan una columna fuera de la granularidad de la agregación.
- El modelo se guardó después de cambiar la asignación.

Si la asignación parece correcta, pida a un administrador que confirme que `mondrian.rolap.aggregates.Use` y `mondrian.rolap.aggregates.Read` valen `true` y que después se borró la caché del modelo o se reinició el servidor (consulte [Activar las tablas de agregación en el servidor](#enable-aggregation-tables-on-the-server)).

### Los resultados agregados no coinciden con los de detalle

Compruebe cuándo se actualizó la tabla física, las claves de agrupación, las definiciones de las medidas, los filtros, el tratamiento de los nulos, la lógica del recuento distinto y la columna con el número de filas. Reconstruya o actualice la agregación física y compare de nuevo con los datos de detalle, con la misma granularidad.

## Temas relacionados

- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
