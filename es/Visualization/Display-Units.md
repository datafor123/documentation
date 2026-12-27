---
source: c446e85c73
title: Unidades de visualización y decimales
description: Dé formato a una medida en un componente con el cuadro de diálogo Formato (unidad, decimales, prefijo, sufijo) y use Unidades de visualización, en la pestaña Estilo, para abreviar etiquetas de datos, ejes y líneas de referencia.
---

# Unidades de visualización y decimales

Dos ajustes deciden cómo escribe un componente un número como 1.037.979,98:

| Ajuste | Dónde | A qué da formato |
| --- | --- | --- |
| Formato de datos | Pestaña **Datos** › ⋮ en la medida › **Formato** | A los valores de la medida en todo el componente: celdas de tabla, valores de tarjetas e indicadores e información emergente. Es también el punto de partida de las etiquetas |
| **Unidades de visualización**, **Decimales** | Pestaña **Estilo**, en el grupo del elemento | A un solo elemento del gráfico: las etiquetas de datos, un eje, la etiqueta de una línea de referencia, las marcas de un indicador o la leyenda de color de un mapa |

Ambos afectan a un solo componente. El formato de la medida en el modelo y en los demás componentes no cambia. Para que una medida tenga un formato predeterminado en todos los informes, defina su escala de visualización en el modelo; consulte [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/).

## Formato de datos

Seleccione el componente, abra **Datos**, haga clic en ⋮ en la medida y elija **Formato**. El cuadro de diálogo se abre con el formato en vigor: el que se ha guardado en este componente o, si no hay ninguno, el que la medida recibe del modelo.

![Cuadro de diálogo Formato de Net Sales en una tarjeta de medida: Número, Unidad Automático, 1 decimal, prefijo $, vista previa $11.1M](./images/data-format-dialog.png)

| Tipo | Ajustes |
| --- | --- |
| **Número** | **Unidad**, **Decimales** (0–8), **Separador de miles**, **Prefijo**, **Sufijo**. Con una unidad que no sea **Automático** ni **Ninguno**, **Mostrar símbolo de unidad** decide si se escribe K, M o B detrás del número. |
| **Porcentaje** | **Decimales**. El valor se multiplica por 100, así que 0,185 se escribe 18.5%. |
| **Personalizado** | **Formato personalizado**: una cadena de formato con la sintaxis del modelo, por ejemplo `#,##0.00;(#,##0.00)` para escribir los valores negativos entre paréntesis. |

**Unidad** ofrece **Ninguno**, **Miles (K)**, **Millones (M)** y **Miles de millones (B)**; las interfaces en chino y en japonés añaden sus propias unidades. Las tarjetas de medida y los indicadores ofrecen además **Automático**, que elige K, M o B según el tamaño del valor. En ese caso, **Decimales** cuenta las cifras que quedan tras abreviar: 11.086.000 con 2 decimales es *11.09M* y, con 1 decimal, *11.1M*.

**Vista previa** muestra con el formato elegido el valor actual de la medida en el componente o, si todavía no tiene ninguno, un número de ejemplo.

Si hace clic en **Aceptar** sin cambiar nada, no se guarda nada y la medida sigue el formato del modelo. **Restablecer valor predeterminado** aparece cuando los ajustes difieren de ese formato; haga clic ahí y después en **Aceptar** para quitar el formato propio del componente.

### Tarjetas de medida, KPI e indicadores

En una tarjeta de medida, el cuadro de diálogo da formato al valor principal y a cada comparación: ábralo en la medida de **Medida**, **Comparación #1** o **Comparación #2**. Una comparación sin formato propio se escribe como el valor principal. Los porcentajes de crecimiento usan siempre un formato de porcentaje.

En un indicador da formato al valor y al objetivo. La pestaña **Estilo** de estos componentes no tiene unidades ni decimales para esos valores; solo la **Configuración del eje** del indicador tiene sus propias **Unidades de visualización**, para las etiquetas de las marcas.

Las tarjetas de medida y los indicadores nuevos empiezan con **Automático** y dos decimales, así que 11.086.000 se muestra como *11.09M*. Los de un informe anterior conservan la unidad y los decimales que tenían en la pestaña Estilo, y el cuadro de diálogo se abre con ellos.

La tarjeta de tendencia KPI es distinta: el formato de su valor se define con **Unidad** y **Decimales** en **Estilo › Valor de marcador**. Consulte [Tarjeta de tendencia KPI](/documentation/Visualization/KPI-Trend-Card/).

## Unidades de visualización en la pestaña Estilo

![Etiquetas de datos con Unidades de visualización en Automático: 1.04M, 0.58M](./images/display-units-labels.png)

| Elemento | Ruta |
| --- | --- |
| Etiquetas de datos de los gráficos de columnas, barras, líneas, áreas, combinado, pastel, donuts agrupados, embudo, mapa de árbol, Sankey y matriz de calor | Estilo › **Etiquetas de datos** |
| Información emergente del diagrama de caja | Estilo › **Valores atípicos** |
| Etiquetas de las marcas de un indicador | Estilo › **Configuración del eje** |
| Mapa coroplético | Estilo › **Selector de datos** |
| Etiquetas de las líneas de referencia | **Análisis** › seleccione la línea › **Etiqueta** |
| Ejes de valores | Estilo › **Eje Y › Escala**; consulte [Unidades del eje de valores](#value-axis-units) |

Los gráficos al 100&nbsp;%, la cascada, el diagrama de dispersión, la columna de rango, el histograma, el Bullet, el radar y las tablas no tienen **Unidades de visualización**; use en ellos el formato de datos.

![Opciones de Unidades de visualización](./images/display-units-list.png)

| Unidades de visualización | Resultado |
| --- | --- |
| **Según el formato de la medida** | Escribe el valor exactamente como el formato de datos. |
| **Automático** | Conserva la unidad y los decimales del formato de datos si este tiene unidad, por ejemplo M por la escala de visualización del modelo o K por el cuadro de diálogo. Si no, elige según el valor más alto: K desde 1000, M desde 1.000.000 o B desde 1.000.000.000. |
| **Ninguno** | Números completos, sin unidad. |
| **Miles (K)**, **Millones (M)**, **Miles de millones (B)** | Siempre esa unidad. |

**Decimales**: **Automático** o de 0 a 4. Con **Automático** y una unidad elegida por el tamaño, las etiquetas de datos tienen unas tres cifras significativas (*1.04M*, *0.58M*, *12.5K*). Sin unidad, **Automático** usa los decimales del formato de datos. La unidad o los decimales que elija aquí sustituyen a los del formato de datos en este elemento.

Aunque el formato de datos sea **Número** con la unidad **Ninguno**, **Automático** puede añadir una unidad a las etiquetas. Para que muestren números completos, elija **Ninguno** o **Según el formato de la medida** en **Unidades de visualización**.

Los porcentajes no se abrevian nunca. Las etiquetas de datos eligen una unidad por medida, de modo que en un gráfico combinado se leen bien tanto una cantidad de 35 como unas ventas de 2.5M.

Los gráficos, los mapas coropléticos y las líneas de referencia nuevos empiezan con **Automático**; los Donuts agrupados nuevos, con **Según el formato de la medida**. Los componentes de informes creados antes de la 10.00 conservan **Según el formato de la medida** y se ven como antes.

## Unidades del eje de valores

Los ejes tienen un ajuste aparte: Estilo › **Eje Y › Escala** (en los gráficos de barras, **Eje X › Escala**; en los combinados, **Unidad del eje izquierdo** y **Unidad del eje derecho**). Opciones: **Automático** (predeterminado), **K**, **M**, **B**, **T**, **%**.

Con **Automático**, la unidad depende del intervalo entre marcas: en un eje de 0 a 2 millones con pasos de 500K se lee *0, 0.5M, 1.0M, 1.5M, 2.0M*. Con una unidad fija, todas las marcas tienen el mismo número de decimales. El eje va en porcentaje solo si todas sus medidas son porcentajes.

Ver también: [Configuración de la página](/documentation/Visualization/Size-Display/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/)
