---
source: 5d6e0cce88
title: Análisis con varios modelos
description: Reúna en una página componentes de distintos modelos de análisis y haga que los clics y filtros de un modelo filtren los componentes de otro por el nombre visible de los niveles y de los miembros.
---

# Análisis con varios modelos

Cada componente elige su propio modelo de análisis. Una misma página puede mostrar así resultados de varios modelos y fuentes de datos, por ejemplo las ventas del modelo de tiendas junto a las existencias del modelo de almacén. Los clics y los componentes de filtro pueden pasar de un modelo a otro si ambos tienen campos en común.

## Preparar una página con varios modelos

1. Añada el primer componente y arrastre campos desde el panel **Modelo de análisis**.
2. Elija el otro modelo en la parte superior del panel **Modelo de análisis** (**Usados en este informe** o **Todos los modelos**) y añada con él el segundo componente.
3. En el componente de origen, revise los destinos en **Acciones › Interacciones › Componentes vinculados**. En un componente de filtro, esa misma lista decide a qué componentes filtra.
4. Abra la vista previa de la página, haga clic en un miembro de cada origen y compare cada destino con un valor conocido.

Poner dos modelos uno al lado del otro no une sus filas. Un filtro entre modelos solo acota la consulta propia de cada modelo.

## Cómo se busca un campo en el otro modelo

Cuando un clic o un filtro llega a un componente de otro modelo, Datafor busca el campo en ese modelo:

1. El mismo nivel (mismo nombre único). Así coinciden dos modelos creados a partir del mismo esquema.
2. Si no existe, un nivel con el mismo nombre visible, sin distinguir mayúsculas de minúsculas, por ejemplo *State* y *state*. Si varios niveles lo tienen, se elige aquel cuya dimensión también coincide en el nombre visible: *Order Date › Year* corresponde a *Order Date › Year* y no a *Ship Date › Year*.

Los nombres de las dimensiones y de las jerarquías no tienen que coincidir, y las jerarquías pueden ser distintas: un clic en *Midwest › Illinois* en una jerarquía Region › State filtra un modelo cuya jerarquía solo tiene State.

Después se busca el miembro en el nivel de destino por su nombre visible. *Illinois* coincide con *Illinois* en ambos modelos aunque las rutas de los miembros sean diferentes; si varios miembros del nivel de destino se llaman así, se usan todos. Los miembros de tiempo coinciden si los dos modelos los muestran igual, por ejemplo *2025-11* en ambos, aunque uno tenga un nivel Quarter y el otro no.

![Un clic en el modelo A llega al modelo B a través de un nivel con el mismo nombre visible, y el miembro se busca por su nombre visible](./images/cross-model-matching.svg)

## Si un destino no reacciona

| Qué se ve | Causa | Qué hacer |
| --- | --- | --- |
| El componente no cambia y su lista **Condiciones** no muestra ningún vínculo | Su modelo no tiene ningún nivel con el nombre visible del campo del clic | En el modelador, dé al nivel el mismo nombre visible en los dos modelos. |
| El componente no muestra datos | El nivel coincide, pero ningún miembro tiene el nombre visible del clic, por ejemplo *Northeast* frente a *North East*, o *2025-11* frente a *Nov 2025* | Iguale en los dos modelos los nombres visibles o los formatos de fecha de los niveles. |
| Las cifras son incorrectas | Dos niveles se llaman igual, pero significan cosas distintas, por ejemplo el *Year* de la fecha de pedido y el de la fecha de envío | Cambie el nombre de uno de ellos o quite el componente de **Componentes vinculados**. |

Como ahora se comparan los nombres visibles, en las páginas creadas antes de la versión 11.00 pueden filtrarse componentes que antes no reaccionaban. Donde no convenga, desactive la interacción del componente o desmárquelo en **Componentes vinculados**.

Ver también: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Cómo se combinan filtros, clics, niveles y parámetros](/documentation/Analysis/How-Conditions-Combine/) · [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/)
