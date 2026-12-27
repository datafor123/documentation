---
source: 4f7f711984
title: Sankey
description: Muestre cómo fluye una cantidad desde unas categorías de origen hasta otras de destino. Campos, etiquetas de datos y respuesta al puntero y al clic.
---

# Sankey

Muestra cómo fluye una cantidad entre categorías. El ancho de cada enlace representa la medida que pasa de un origen a un destino. Sirve para transiciones, repartos o traspasos; si la relación es solo de niveles superiores e inferiores, use un gráfico de jerarquía.

## Preparar el origen, el destino y el peso

1. Añada **Componentes › Gráficos › Flujo y desglose › Sankey** (el nuevo mide 480 × 320 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga la dimensión de origen en **Fuente**, la de destino en **Destino** y la cantidad que fluye en **Medida**. Cada cuadro admite un campo.
3. Limite **Filtros** a la población y al periodo que necesite.
4. Antes de confiar en el diagrama, revise una tabla de orígenes y destinos con la misma medida.

Para invertir el sentido, arrastre el campo de **Fuente** a **Destino**: los dos campos se intercambian y conservan sus ajustes.

![Pestaña Datos de Sankey: Channel Type en Fuente, Region en Destino y Net Sales en Medida](../images/current/sankey-data.png)

![Sankey en Vista previa: las Net Sales de 2025 fluyen de los tipos de canal Offline y Online a las cinco regiones](../images/current/sankey-channel-region.jpg)

Un conjunto de datos sobre cambios de canal, por ejemplo, podría contener Previous Channel, Current Channel y Customer Count. Son solo campos de muestra; use los equivalentes de su modelo. Cada par de origen y destino necesita un peso con sentido y no negativo.

No use porcentajes con denominadores distintos como si fueran flujos que se suman. Decida si un mismo cliente puede contar en varios enlaces: las transiciones repetidas y el número de clientes únicos responden a preguntas distintas.

## Hacer legibles los recorridos

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Etiquetas de datos › Mostrar** | Nombres de los nodos. | Activado |
| **Etiquetas de datos › Fuente** | Fuente de los nombres de los nodos. | |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Unidad y decimales de los valores; consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los nuevos; Según el formato de la medida en informes de versiones anteriores |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima, con el valor exacto; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

No hay ajustes para el ancho de los nodos, la separación entre ellos, la orientación ni el color de los enlaces, y los nodos no se reordenan para reducir los cruces. Dé al gráfico ancho suficiente para las etapas y altura suficiente para el número de nodos. Si las etiquetas y los enlaces se superponen, filtre los recorridos de poco valor o céntrese en una parte del proceso.

Si un mismo nombre puede aparecer en varias etapas, haga que se distinga: una Fuente llamada Other y un Destino llamado Other son difíciles de interpretar sin saber a qué etapa pertenecen.

## Puntero y clic

- **Puntero sobre un enlace o un nodo**: resalta solo ese enlace o nodo; el resto del diagrama no se atenúa.
- **Clic en un nodo**: atenúa todos los nodos y enlaces que no están conectados con él y filtra por ese nodo los demás componentes de la página; consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Leer el flujo

Siga unos cuantos recorridos de izquierda a derecha y compruebe que su sentido corresponde a la definición del negocio.

Las cantidades que entran y las que salen no tienen por qué coincidir si los datos cubren solo una parte del proceso o usan poblaciones distintas. Averigüe qué abarcan antes de llamar pérdida al flujo que falta. Si no se obtiene un flujo útil, busque enlaces de un nodo consigo mismo, ciclos, extremos que faltan y valores negativos; después simplifique el modelo o use una tabla.

::: details Abrir informes creados antes de la 10.00
- Al situar el puntero ya no se atenúan los demás flujos, y el resaltado ya no permanece cuando el puntero sale del gráfico.
:::

Para comparar los totales de etapas sucesivas, use [Embudo](/documentation/Visualization/Funnel/); para una jerarquía, [Sunburst](/documentation/Visualization/Sunburst/); para un desglose interactivo por dimensiones, [Árbol de descomposición](/documentation/Visualization/Decomposition-Tree/).
