---
source: f7a1ce4fb8
title: Crear jerarquías
description: Cree una ruta de exploración dentro de una dimensión, añada y reordene sus niveles y compruebe el orden antes de guardar.
---

# Crear jerarquías

Una jerarquía ofrece a quienes crean informes una ruta de exploración definida dentro de una dimensión, como **Category L1 → Category L2 → Product**. Ordene los niveles del más general al más detallado y use atributos que describan la misma entidad de negocio.

## Crear una jerarquía

1. Abra el modelo de análisis y despliegue la dimensión.
2. Abra el menú **Acciones** de un atributo y elija **Crear jerarquía**.
3. Seleccione la jerarquía nueva y sustituya el nombre generado en **Subtítulo** (Caption) por uno que se entienda en el negocio.
4. Si quiere, añada una **Descripción**, y active **Ocultar** mientras la jerarquía no esté lista para quienes crean informes.

El atributo seleccionado es el primer nivel. Hasta que se cambie, el nombre visible sigue el patrón `<attribute>_hierarchy`.

<div align="left"><img src="./images/analysis-model-create-hierarchy.png" alt="Acción Crear jerarquía en el atributo Category L1" width="70%" /></div>

## Añadir y ordenar niveles

Para añadir otro atributo al final, abra su menú **Acciones**, elija **Añadir a la jerarquía** y después la jerarquía de destino. La opción aparece solo si la dimensión ya tiene alguna jerarquía; para la primera, use **Crear jerarquía**.

<div align="left"><img src="./images/analysis-model-add-to-hierarchy-menu.png" alt="Menú Acciones del atributo category_l2 con Eliminar, Crear jerarquía, Convertir tipo y Añadir a la jerarquía, que muestra la jerarquía de destino category_l1_hierarchy" width="378px" /></div>

También se pueden arrastrar atributos y niveles en el árbol de dimensiones:

- Un atributo soltado sobre una jerarquía se inserta como primer nivel.
- Un atributo soltado sobre un nivel se inserta después de ese nivel.
- Un nivel arrastrado dentro de su jerarquía cambia de posición.

Un atributo solo puede aparecer una vez en la misma jerarquía. Los atributos y los niveles no se pueden mover de una dimensión a otra, y un nivel tampoco se puede pasar directamente a otra jerarquía.

Compruebe el orden final, del nivel más general al más detallado. En este ejemplo, **Product Hierarchy** baja de Category L1 a Category L2 y después a Product.

<div align="left"><img src="./images/analysis-model-hierarchy.png" alt="Product Hierarchy con los niveles Category L1, Category L2 y Product" width="70%" /></div>

## Mantener una jerarquía

- Seleccione la jerarquía para modificar su **Subtítulo**, su **Descripción** o la opción **Ocultar**.
- Seleccione un nivel para modificar su nombre visible y su descripción. El atributo de origen es de solo lectura.
- Con **Eliminar** se quita un nivel o una jerarquía. El efecto en el editor es inmediato y los atributos de origen se conservan.
- Haga clic en **Guardar** después de validar la jerarquía.

Si cambia el nombre de los niveles, los reordena o los elimina, pruebe un informe que use la jerarquía. Los controles del informe y la forma de volver al nivel inicial se explican en [Profundizar por niveles](/documentation/Analysis/Drill-down/).

## Jerarquías de tiempo

En una jerarquía de tiempo como **Año → Trimestre → Mes → Día**, cada atributo de origen necesita un nivel de tiempo. Defínalo en el **Rol semántico** del atributo o en el mismo menú **Acciones**, con **Convertir tipo → Fecha → Año**, **Trimestre**, **Mes**, **Semana**, **Día** o **Fecha y hora**, e indique el **Formato de columna fuente** que corresponda. Consulte [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

## Temas relacionados

- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Profundizar por niveles](/documentation/Analysis/Drill-down/)
