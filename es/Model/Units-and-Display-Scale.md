---
source: 87ddcde228
title: Unidades y escala de visualización
description: Defina la unidad y la escala de visualización predeterminada de las medidas, entienda cuándo prevalece el formato del informe y use las mismas definiciones en varios idiomas.
---

La **Unidad** dice qué representa una medida; la **Escala de visualización** hace más legibles los valores grandes. Ambas se definen en la medida, en el modelador, y después se comprueba cómo la muestra un informe.

Por ejemplo, un importe de ventas puede tener la unidad **USD** y la escala **M**. El importe se sigue midiendo en dólares estadounidenses; el informe lo muestra en millones.

## Entender los tres ajustes

| Ajuste | Qué controla | Ejemplo |
| --- | --- | --- |
| **Unidad** | El significado de negocio del valor. | USD, pedidos, días o kilogramos. |
| **Escala de visualización** | La magnitud con la que los informes muestran la medida de forma predeterminada. | **M** muestra un valor numérico dividido entre 1.000.000, con el sufijo M en los informes en inglés. |
| **Formato de datos** | El formato numérico de la medida. | `#,##0.00` para un número con dos decimales, o `0.0%` para un porcentaje. |

Ninguno de los tres convierte los datos de origen ni cambia una fórmula o una agregación. Cambiar **USD** por **EUR** no convierte dólares en euros. Si el origen ya guarda los importes en miles, al elegir **mil** se volverían a dividir. Defina la medida en la unidad base prevista antes de elegir la escala de visualización.

### Números negativos y cero

Un **Formato de datos** puede tener hasta cuatro secciones separadas por punto y coma: positivo; negativo; cero; vacío. El formato contable `#,##0;(#,##0);-` muestra -1234 como **(1,234)** y 0 como **-**.

- La sección del cero puede ser un formato numérico o un texto simple como `-`. La usa también un valor negativo que se redondea a cero.
- La cuarta sección (vacío) se ignora; las celdas vacías siguen el ajuste **Valores vacíos como** del componente.
- Si la sección negativa o la del cero está vacía, se usa la positiva.

Antes de la versión 10.03, un formato de tres o cuatro secciones hacía fallar la carga de todos los componentes que usaban la medida.

## Definir la unidad y la escala de una medida

Necesita permiso para editar y guardar el modelo de análisis.

1. Abra **Modelos** en la consola y abra el modelo.
2. En **Modelo de análisis › Medidas**, despliegue el grupo de medidas y seleccione una, como **Net Sales**. También sirve una medida calculada.
3. En **Semántica de negocio › Unidad**, busque la unidad y seleccione la opción que corresponde. Si el importe ya está en dólares estadounidenses, busque **USD** y seleccione el **dólar estadounidense**.
4. En **Configuración principal**, revise el **Formato de datos** y elija la **Escala de visualización**, que está justo debajo.
5. Haga clic en **Guardar**. Para comprobar el resultado, abra o vuelva a cargar un informe que use el modelo.

Los ejemplos de esta guía usan un modelo aparte llamado *Units and Scale Example*. Use una medida equivalente de su propio modelo.

### Elegir una unidad

El selector admite códigos y nombres habituales. La etiqueta que se ve puede ser distinta del código guardado: **USD**, por ejemplo, aparece como **$** en la interfaz en inglés.

![Net Sales seleccionada, con USD escrito en el selector de Unidad y el dólar estadounidense como opción coincidente](./images/units-picker-en.png)

| Busque | Unidad estándar | Medida típica |
| --- | --- | --- |
| USD o dólar | Dólar estadounidense (`USD`) | Net Sales |
| EUR o euro | Euro (`EUR`) | Operating Cost |
| pedidos | Pedidos (`{order}`) | Order Count |
| días | Días (`day`) | Delivery Time |
| kg o kilogramo | Kilogramos (`kilogram`) | Shipment Weight |
| MB o megabyte | Megabytes (`megabyte`) | Data Volume |
| porcentaje o % | Porcentaje (`%`) | Gross Margin Rate |

Las unidades que ya se han empleado aparecen en **Ya usadas**. Las demás se agrupan en **Moneda**, **Proporción**, **Recuento**, **Tiempo**, **Cantidad** y **Datos**. Si una moneda no está en la lista inicial, búsquela por su código.

Para una unidad de negocio que no esté entre las estándar, escriba un término descriptivo, como **pallets**, y seleccione **Unidad personalizada: «pallets»**. El texto personalizado no se traduce. Escríbalo siempre igual y explique en la **Descripción** de la medida las unidades poco conocidas.

### Elegir una escala de visualización

![Propiedades de Net Sales con el Formato de datos y las opciones de Escala de visualización de la interfaz en inglés: None, Auto, K, M y B](./images/units-display-scale-en.png)

| Opción en la interfaz en español | Efecto en los informes | Cuándo usarla |
| --- | --- | --- |
| **Ninguna** | No añade ninguna escala predeterminada del modelo. Los demás formatos del informe siguen aplicándose. | Precios unitarios, importes detallados y valores que deben conservar su magnitud completa. |
| **Automática** | No añade al informe una escala fija predeterminada. Siguen aplicándose el formato numérico existente y la escala automática de los ejes de los gráficos. | Para que cada informe decida cómo presentar los valores. |
| **mil** (K) | Divide entre 1.000. | Volúmenes de pedidos o importes en miles. |
| **M** | Divide entre 1.000.000. | Ingresos o costos en millones. |
| **mil M** | Divide entre 1.000.000.000. | Totales muy grandes, en miles de millones. |

La lista incluye ejemplos en las etiquetas, como **M (1.23M)** en la interfaz en inglés. El ejemplo que acompaña a **Automática** no garantiza que todas las tarjetas o tablas usen la notación compacta.

Con una escala fija en el modelo, los informes usan al menos dos decimales; si el formato numérico del modelo tiene más, se respeta esa precisión. Por ejemplo, 1,234,567.89 con **M** y un formato de dos decimales se muestra como **1.23M**.

## Entender el resultado en un informe

La escala del modelo es el valor predeterminado para las medidas que no tienen un formato numérico propio en el componente del informe. Si lo tienen, prevalece el del informe.

En el ejemplo siguiente, las dos tarjetas usan **Net Sales = 5,094,084.39** del mismo modelo:

- La tarjeta izquierda hereda **M** y muestra **5.09M**.
- La tarjeta derecha tiene en el informe un formato propio sin escala y muestra **5,094,084.39**.

![Dos tarjetas con el mismo valor de Net Sales: 5.09M con el valor predeterminado del modelo y 5,094,084.39 con un formato propio del informe](./images/units-report-comparison-en.png)

El texto **USD** de los títulos se añadió para identificar la moneda. Definir la **Unidad** en el modelo no añade automáticamente un símbolo de moneda a cada valor del gráfico. Cuando el valor necesite ese contexto, use un título claro o el **Prefijo** o **Sufijo** del formato en el informe.

### Cambiar la escala en un solo componente

Para mostrar el importe completo en una tarjeta de medida:

1. Seleccione la tarjeta y abra **Datos**.
2. En la medida asignada, haga clic en **Más (⋮) › Formato**.
3. Seleccione **Número**.
4. En **Unidad**, elija **Ninguno**, y en **Decimales**, **2**. Active **Separador de miles** para que se lea mejor.
5. Haga clic en **Aceptar** y guarde el informe.

![Cuadro de diálogo Formato de Net Sales en una tarjeta de medida: Número, Unidad Automático, 1 decimal, prefijo $ y vista previa $11.1M](../Visualization/images/data-format-dialog.png)

**En este cuadro de diálogo, Unidad es la magnitud con la que se muestra el valor.** No es la unidad de negocio del modelo, como USD o pedidos.

El cuadro de diálogo se abre con el formato en vigor, así que muestra la escala del modelo hasta que la cambie. Si hace clic en **Aceptar** sin cambiar nada, no se guarda nada. Para quitar el formato propio del informe, vuelva a abrir **Formato**, haga clic en **Restablecer valor predeterminado** y después en **Aceptar**; se aplica de nuevo el valor predeterminado del modelo.

### Revisar los gráficos con un eje compartido

En los gráficos de barras, de líneas, de áreas y de dispersión, la escala predeterminada del modelo se aplica solo si las medidas sin formato propio en el informe coinciden en la misma escala. Por ejemplo, **Revenue = M** y **Order Count = mil** no dan un valor predeterminado común para un eje compartido.

Use componentes separados para medidas con significados distintos, o defina a propósito sus formatos en el informe. Las tablas y las tarjetas de medida aplican los valores predeterminados a cada medida por separado.

### Unidades de visualización de los componentes

Las etiquetas de datos, los ejes, las etiquetas de las líneas de referencia, las marcas de los indicadores y las franjas de color de los mapas tienen **Unidades de visualización** en la pestaña **Estilo**. Actúan sobre la escala del modelo:

| Unidades de visualización del componente | Resultado con la escala **M** en el modelo |
| --- | --- |
| **Según el formato de la medida** | Muestra el texto con la escala del modelo, como *5.09M*. |
| **Automático** | Mantiene la **M** del modelo. Si el modelo no tiene escala, elige K, M o B según el tamaño de los valores. |
| **Miles (K)**, **Millones (M)**, **Miles de millones (B)**, **Ninguno** | Sustituye en este componente la escala del modelo. |

Los valores de las tarjetas de medida y de los indicadores no tienen unidades de visualización en la pestaña **Estilo**: su unidad se define en **Formato**, como se explicó antes. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/).

## Dar un formato correcto a los porcentajes

Use **Unidad = %** para identificar una proporción y un **Formato de datos** de porcentaje para mostrarla. Por ejemplo, un margen de **0.185** con el formato `0.0%` se muestra como **18.5%**.

El formato de porcentaje ya multiplica por 100 el valor que se muestra. Un valor de origen de **18.5** no se convierte automáticamente en **0.185** al elegir la unidad de porcentaje. Compruebe la fórmula de la medida y cómo está representado el valor en el origen.

En los porcentajes, deje la **Escala de visualización** en **Ninguna**. La escala del modelo no se aplica a los formatos numéricos de porcentaje.

## Usar el modelo en varios idiomas

Las unidades estándar se guardan como códigos comunes, y sus etiquetas siguen el idioma de la interfaz del usuario. Una etiqueta distinta no significa que hayan cambiado la unidad o los datos. Las unidades personalizadas quedan como se escribieron.

Las escalas disponibles dependen también del idioma. Las interfaces en chino y japonés ofrecen también diez mil (**万**) y cien millones (**亿**, en japonés **億**), además de los miles, los millones y los miles de millones. Los informes en inglés no aplican esas dos escalas fijas predeterminadas del modelo; en ellos siguen mandando el formato existente del informe y el comportamiento de los ejes.

En los informes que se usan en varios idiomas son preferibles **mil**, **M** o **mil M**; revise el resultado en el idioma en que se van a leer. No ponga una expresión como “millones de dólares” en una unidad nueva si puede elegir **USD** y **M** por separado.

Los modelos antiguos pueden contener textos combinados, como **million USD**. El modelador sabe interpretar las combinaciones que reconoce como una unidad más una escala. Compruebe ambos campos antes de guardar un cambio, sobre todo si el propio origen ya contiene importes escalados.

## Usar las unidades en la biblioteca de métricas y con la IA

**Biblioteca de métricas › Nueva métrica** y el editor de métricas usan el mismo selector de unidades. La biblioteca tiene un campo **Unidad**, pero no uno de **Escala de visualización**; los valores predeterminados para los informes se definen en la medida del modelo.

En las unidades estándar, las exportaciones JSON conservan el código. Las CSV incluyen **Unidad** para el código y **Unidad (visualización)** para la etiqueta en el idioma del usuario. Al importar, si se indica un código, prevalece sobre la etiqueta. Las unidades personalizadas y las combinadas antiguas pueden quedar como texto; revíselas al intercambiar definiciones.

Para comparar la unidad del modelo con la de la métrica empresarial vinculada se usa el código normalizado. Una diferencia solo en la escala de visualización no se considera discrepancia de unidad.

Con unidades precisas, el agente de IA tiene además contexto para interpretar las medidas. Explique en la **Descripción** la unidad base y cómo se guardan las proporciones, sobre todo si la unidad es personalizada. Los demás metadatos del modelo se describen en [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).

## Resolver una visualización inesperada

| Síntoma | Qué comprobar |
| --- | --- |
| Un informe no aplica la escala del modelo. | Compruebe si la medida tiene en el componente un **Formato** propio, guarde el modelo y vuelva a cargar el informe. |
| Una tarjeta muestra un total redondeado. | Use una escala menor o un formato propio con más decimales. El valor subyacente no cambia. |
| Un gráfico con varias medidas no se escala. | Compruebe si en el eje compartido hay medidas con escalas distintas, incluida alguna sin escala. |
| La escala automática no pone el sufijo M o K. | No impone un formato compacto en todos los componentes del informe. Elija una escala fija o defina un formato en el informe. |
| Un porcentaje es 100 veces mayor de lo debido. | Compruebe si el origen guarda una proporción, como 0.185, o un porcentaje, como 18.5. |
| A un compañero no le aparece traducida una unidad. | Puede ser un texto personalizado. Seleccione una unidad estándar si alguna corresponde al significado de negocio. |

## Temas relacionados

- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
