---
source: c71a51710e
title: Agregación de las medidas
description: Cambie cómo se resume una medida en un componente. Qué agregaciones admite cada medida y cada base de datos, y cómo se calculan los totales.
---

# Agregación de las medidas

La agregación determina cómo se resumen los valores de origen. El modelo define la predeterminada de cada medida; un componente puede usar otra para uno de sus campos.

1. Seleccione el componente y abra **Datos**.
2. Sitúe el puntero sobre la medida y elija **⋮ › Agregación**.
3. Elija un método. El que está en uso aparece marcado.

![Opciones de agregación en el menú del campo](../Visualization/images/current/measure-aggregation.jpg)

El cambio afecta solo a este campo en este componente. Para volver atrás, elija de nuevo la agregación del modelo. Si la definición de negocio debe ser común a todos, use la predeterminada del modelo; consulte [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

## Métodos disponibles

El menú contiene **Promedio**, **Suma**, **Máximo**, **Mínimo**, **Conteo**, **Conteo distinto**, **Mediana**, **Desviación estándar de la población**, **Desviación estándar de la muestra**, **Varianza de la población** y **Varianza** (de la muestra). Las opciones que no se pueden usar aparecen atenuadas:

| Medida o fuente de datos | Disponible |
| --- | --- |
| Medida del modelo sobre una columna de una tabla | **Promedio**, **Suma**, **Máximo**, **Mínimo**, **Conteo** y **Conteo distinto**, con cualquier base de datos |
| La misma, con una base de datos que las admite | También **Mediana** y las opciones de desviación estándar y varianza. **Mediana** se ofrece en PostgreSQL y las bases de datos derivadas de él, Oracle, ClickHouse, Snowflake, BigQuery, Databricks, MariaDB, SAP HANA, DB2, KingbaseES, Dameng, MonetDB y DuckDB. No se ofrece en MySQL, SQL Server, Apache Doris, Vertica, Hive ni Impala. DuckDB tiene **Mediana**, pero no desviación estándar ni varianza. |
| Medida calculada creada en el informe | Ninguna: **Agregación** aparece atenuada. El resultado lo decide la fórmula. |
| Medida en el grupo de campos **Color** | Ninguna |

La lista no comprueba el tipo de datos de la columna. En una columna de texto, use **Conteo** o **Conteo distinto**; **Suma** o **Promedio** fallan o dan resultados sin sentido, según la base de datos.

**Mediana** funciona en PostgreSQL desde la versión 10.00 (antes fallaba con el mensaje *function median(numeric) does not exist*). Necesita el motor de consultas de la 10.00; consulte [Notas de actualización](/release/10.00/#upgrade-notes). Desde la 11.00 ya no se ofrece en SQL Server, Doris, Vertica y Hive, donde devolvía errores o valores incorrectos.

El **Promedio** de una columna de números enteros conserva los decimales con cualquier base de datos. Antes de la 11.00, SQL Server y Redshift los cortaban: el promedio de 1 y 2 era 1.

## Totales y subtotales

Los totales, los subtotales y el elemento **Otros** de un límite de filas se recalculan a partir de los datos subyacentes con la agregación elegida; no son la suma de las filas que se ven:

- **Promedio**: el total es el promedio de todas las filas de origen, no el de los promedios de cada fila.
- **Conteo distinto**: un valor que aparece en varias filas se cuenta una sola vez en el total, que por eso suele ser menor que la suma de las filas.
- **Máximo**, **Mínimo**, **Mediana**: el total es el máximo, el mínimo o la mediana de todas las filas de origen.

Para una razón o un resultado ponderado, no promedie una tasa: use una [medida calculada](/documentation/Analysis/Calculated-Measures/) con el numerador y el denominador explícitos.

Si los totales salen más altos de lo esperado, revise, además de la agregación, si alguna relación del modelo duplica filas.
