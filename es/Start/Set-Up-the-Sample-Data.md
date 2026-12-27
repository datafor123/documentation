---
source: 35ab11713a
title: Cargar los datos de ejemplo
description: Descargue el libro de Excel y el modelo Retail Chain Operations, cárguelos en Datafor y compruebe las cifras antes de seguir los tutoriales.
---

# Cargar los datos de ejemplo

Los tutoriales y la mayoría de los ejemplos de esta documentación usan **Retail Chain Operations**, una cadena de tiendas ficticia con 20 tiendas en cinco regiones de China, 54 productos y unas 31.700 líneas de pedido, de enero de 2025 a agosto de 2026. Con los datos cargados una vez, todos los ejemplos se pueden repetir en su propio servidor.

Hace falta permiso para cargar conjuntos de datos de archivo y modelos de análisis; una cuenta de administrador lo tiene.

## Descargar los archivos

| Archivo | Contenido |
| --- | --- |
| [retail-chain-operations.xlsx](/downloads/retail-chain-operations.xlsx) (3,7 MB) | Una hoja por tabla: `dim_date`, `dim_store`, `dim_product`, `dim_customer`, `dim_channel`, `dim_employee`, `fact_sales_line`, `fact_store_month`, `fact_service_ticket`, y además una hoja `_README` con un diccionario de campos y los totales de comprobación. |
| [retail-chain-operations-model.zip](/downloads/retail-chain-operations-model.zip) | El modelo de análisis **Retail Chain Operations** (tablas, relaciones, jerarquías y 23 medidas, como Net Sales y Gross Margin Rate), vinculado a la fuente de datos **retail_chain_operations**. |

Los importes están en yuanes (CNY). Todos los nombres son generados: los datos no describen a ninguna empresa ni persona real.

## 1. Cargar el libro como conjunto de datos de archivo

1. Abra **Datos › Conexión de datos** y seleccione la pestaña **Conjuntos de datos de archivo**.
2. Haga clic en **Cargar archivo** y elija `retail-chain-operations.xlsx`.
3. En el cuadro de diálogo **Cargar archivo**:
   - **Nombre del conjunto de datos**: sustituya el nombre propuesto por `retail_chain_operations`, con guiones bajos. Con ese nombre se refiere el modelo a sus tablas.
   - **Hojas**: desmarque `_README` y deje marcadas las otras nueve. Cada hoja se convierte en una tabla con el nombre de la hoja.
4. Haga clic en **Crear**. Al terminar la importación se abre el conjunto de datos nuevo, con las nueve tablas y su número de filas; `fact_sales_line` tiene 31.673.

Las demás opciones del cuadro de diálogo se explican en [Conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/).

## 2. Subir el modelo

1. Abra **Modelos** y haga clic en **Subir**.
2. En **Seleccione archivo para cargar**, elija `retail-chain-operations-model.zip` y haga clic en **Guardar**.

El modelo aparece en la lista como **Retail Chain Operations** y usa la fuente de datos **retail_chain_operations**. Por eso el conjunto de datos del paso 1 debe llamarse exactamente así: el modelo también nombra las tablas como `retail_chain_operations.<table>`. Si el nombre es otro, elimine el conjunto de datos y vuelva a cargar el libro con el nombre correcto. Si ya existe un modelo con el mismo ID, se reemplaza; consulte [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/#upload-and-download).

## 3. Comprobar las cifras

Cree un informe rápido sobre el modelo, por ejemplo con una **Tarjeta de medida** o una **Tabla**, sin filtros, y compare estos totales de todas las fechas (la hoja `_README` trae más):

| Medida | Total esperado |
| --- | --- |
| **Net Sales** | 5.094.084,39 |
| **Sales** | 5.797.364,69 |
| **Order Count** | 13.596 |
| **Paid Order Count** | 12.388 |

Cuando un total no coincide, la causa más común es una hoja sin marcar: compruebe que el conjunto de datos tiene las nueve tablas.

## Opcional: registrar las métricas

El modelo trae medidas, pero no vinculaciones con la biblioteca de métricas. Para probar las métricas gobernadas y las respuestas del agente de IA basadas en ellas, abra el modelo en el modelador, vaya a la pestaña **Vinculaciones de métricas**, en la parte inferior, y haga clic en **Generar métricas desde este modelo**; consulte [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## Siguiente paso

En [Crear su primer informe de análisis](/documentation/Start/Create-Your-First-Analysis-Report/) se construye un gráfico sobre este modelo.
