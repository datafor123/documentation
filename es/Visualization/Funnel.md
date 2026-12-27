---
source: 9b1b5b269f
title: Embudo
description: Muestre los volúmenes y la conversión en las etapas ordenadas de un proceso. Orden de las etapas, disposición, porcentajes y contenido de las etiquetas.
---

# Embudo

Muestra los valores de las etapas de un proceso, por ejemplo contactos comerciales, contactos validados, propuestas y ventas ganadas. Para que represente un proceso, las etapas deben tener un orden con sentido y los valores deben ser comparables. Un embudo con categorías que no son etapas de un mismo proceso no mide ninguna conversión, solo las ordena por tamaño. Para eso son mejores las [barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/).

## Asignar las etapas

1. Añada **Componentes › Gráficos › Flujo y desglose › Embudo** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga la dimensión de las etapas en **Campo** y el recuento o el importe de cada una en **Medidas**, por ejemplo Opportunity Count.
3. Configure **Filtros** para trabajar con una misma cohorte y un mismo periodo. Confirme que todas las etapas corresponden a la misma población que avanza por el proceso.
4. Ponga las etapas en el orden del negocio con **Orden de etapas › Ajustar**: arrastre las filas o use las flechas y confirme.

| Las etapas son | Asigne | Observaciones |
| --- | --- | --- |
| Miembros de una dimensión | Un campo en **Campo** y una medida en **Medidas** | Con un campo asignado, **Medidas** admite una sola medida. |
| Medidas distintas | Varias medidas en **Medidas** | **Campo** se oculta; cada medida es una etapa. Compruebe que todas tienen la misma unidad. |

No mezcle un recuento, una tasa y un importe para leer después sus razones como conversión.

![Pestaña Datos del embudo con medidas distintas como etapas: List Sales, Sales y Net Sales en Medidas; Campo está oculto](../images/current/funnel-measures-data.png)

![Embudo en Vista previa con las tres medidas como etapas, en Orden de etapas, y etiquetas con el nombre, el valor y el porcentaje frente a la primera](../images/current/funnel-stage-measures.jpg)

El cuadro de diálogo **Orden de etapas** enumera las etapas en su orden actual. **No está en los datos actuales** señala las que no devuelven los filtros actuales; no son etapas visibles con valor cero. **Restablecer orden predeterminado** recupera el orden de la consulta. Si el embudo está ordenado por valor, el botón dice **Usar orden de etapas**, y el interruptor **Cambiar a orden de etapas al confirmar** del cuadro de diálogo (activado de forma predeterminada) cambia la disposición al confirmar. Cuando las etapas son medidas distintas, el cuadro de diálogo enumera las medidas, y al confirmar se reordena el cuadro **Medidas**.

## Elegir la disposición antes de interpretar porcentajes

En **Estilo › Forma del embudo › Disposición** (Plot area › Arrangement en la imagen):

| Disposición | Resultado |
| --- | --- |
| **Orden de etapas** | Mantiene el orden de los miembros o las medidas y calcula los porcentajes en ese orden. Es la que sirve para analizar la conversión. Predeterminada en los embudos nuevos. |
| **Embudo (por valor, de mayor a menor)** | Ordena las etapas por valor. El orden que se ve puede no ser el del proceso. Predeterminada en informes de versiones anteriores. |
| **Pirámide (por valor, de menor a mayor)** | Ordena las etapas por valor y las dibuja de abajo arriba. Fíjese en el sentido al leerla. |

Una disposición por valor prevalece sobre el orden de etapas que haya ajustado. Con Orden de etapas y sin ajustarlo, las etapas siguen el orden de la consulta (a menudo alfabético) y la figura puede parecer un rombo en lugar de un embudo; ajuste el orden en vez de pasar a una disposición por valor.

Cada etapa conserva su color al cambiar la disposición: el color depende del lugar de la etapa en el orden de la consulta, no del lugar en que se dibuja, así que un miembro tiene el mismo color que en los demás gráficos de la página. Consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).

![Opciones de disposición del embudo con una clasificación de regiones por valor](../images/current/funnel-arrangement.jpg)

La configuración de este ejemplo ordena las ventas por región y usa **Sin porcentajes**. Las regiones no son etapas de un proceso, así que no es un embudo de conversión.

## Configurar los porcentajes de etapas

**Estilo › Forma del embudo › Porcentajes de etapas** decide si se calculan las razones:

| Opción | Efecto |
| --- | --- |
| **Automático** (predeterminado) | Sin porcentajes si la medida es un porcentaje o una estadística de tipo promedio, o si las etapas usan monedas o unidades distintas. En los demás casos se calculan, pero no se verifica la base del cálculo. |
| **Calcular siempre** | Omite esa comprobación. Úselo solo después de confirmar que las etapas son comparables. |
| **Sin porcentajes** | Para etapas que no son comparables, como una clasificación por valor. |

Los porcentajes aparecen siempre en la información emergente. Para verlos en el gráfico, marque **vs. anterior** o **vs. primera** en **Estilo › Etiquetas de datos › Contenido de la etiqueta**. **vs. anterior** compara con la etapa anterior; **vs. primera**, con la inicial. Con etapas de 1000, 600 y 300, de la segunda a la tercera hay un 50&nbsp;%, pero de la primera a la tercera, un 30&nbsp;%: el denominador es distinto. La primera etapa no tiene línea “vs. anterior”.

Si un porcentaje no se puede calcular, la información emergente muestra “—” y el motivo, por ejemplo *La etapa de referencia es 0*, *Con valores negativos no se puede calcular un porcentaje* o *Los porcentajes están desactivados*. No lo lea como un 0&nbsp;%. Si la conversión supera el 100&nbsp;%, revise la definición de la cohorte, las entidades repetidas, el orden de las etapas y los filtros de fecha antes de atribuirlo a un error del producto.

## Etiquetas de datos

| Opción (Estilo › Etiquetas de datos) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Mostrar** | Muestra las etiquetas. | Activado |
| **Fuente** | Tamaño, color y estilo. | Gris oscuro |
| **Posición** | **Izquierda**, **Centro** o **Derecha** de la etapa. | Izquierda |
| **Contenido de la etiqueta** | Cualquier combinación de **Nombre**, **Valor**, **vs. anterior** y **vs. primera**; al menos uno. | Nombre y Valor en los embudos nuevos; Nombre, Valor y vs. primera en informes de versiones anteriores |
| **Unidades de visualización**, **Decimales** | Unidad y decimales de los valores; consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los embudos nuevos; Según el formato de la medida en informes de versiones anteriores |

Las etiquetas ocupan el espacio que necesitan en su lado, y el embudo conserva al menos el 40&nbsp;% del ancho. Si aun así una no cabe, se corta y el texto completo queda en la información emergente; las que se superponen se ocultan. Con **Posición › Centro** y el color de fuente predeterminado, las etiquetas pasan a texto blanco con contorno para que contrasten.

Para quitar la información emergente, desactive **Estilo › Información emergente › Mostrar información emergente** (activado de forma predeterminada); consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/).

::: details Abrir informes creados antes de la 10.00
- Las etiquetas son gris oscuro y no del color de la etapa. Para recuperar un color, defina el de **Fuente**.
- **Porcentajes de etapas › Automático** oculta las razones si las etapas son promedios o porcentajes, o si usan monedas o unidades distintas. Para verlas de todos modos, elija **Calcular siempre**.
- Los colores de las etapas ya no cambian con la disposición.
- La primera etapa ya no muestra “vs. anterior: —”.
:::

Ver también: [Sankey](/documentation/Visualization/Sankey-Chart/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Añadir componentes](/documentation/Visualization/Adding-Charts/)
