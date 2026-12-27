---
source: 2e59a8be6f
title: Mapa de árbol
description: Muestre las proporciones de una jerarquía como rectángulos anidados cuyo tamaño depende del valor. Campos, contenido de las etiquetas, color según el nivel superior y unidades de visualización.
---

# Mapa de árbol

Muestra en rectángulos lo que aporta cada categoría. El área representa la medida, y el anidamiento da el contexto. Caben más categorías que en un gráfico de pastel, pero los valores parecidos se comparan mejor en un gráfico de barras.

## Crear un desglose por categoría

1. Añada **Componentes › Gráficos › Proporción › Mapa de árbol** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Serie** una categoría amplia, como Product Category.
3. Ponga en **Detalle** el nivel siguiente, como Product. Empiece con pocos miembros antes de añadir un nivel denso.
4. Ponga Net Sales en **Medida**. Añada campos en **Color** y **Tooltips** solo si ayudan a explicar los rectángulos.
5. Defina un periodo en **Filtros** y revise la jerarquía y los valores.

Los campos se pueden arrastrar entre **Serie** y **Detalle**; si el cuadro de destino ya tiene uno, los dos se intercambian. Use valores aditivos y no negativos. El tamaño de los rectángulos no sirve para representar juntos porcentajes, importes y recuentos. Si un nivel superior y sus elementos parecen incoherentes, revise en una tabla la relación entre los campos y la agregación de la medida.

## Hacer legible la jerarquía

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Series › Fuente** | Fuente de las etiquetas del nivel superior (la serie). | 12 px |
| **Etiquetas de datos › Contenido de etiqueta** | **Ninguno**, **Nombre** o **Nombre y valor** en cada bloque. Los bloques del nivel superior muestran solo el nombre. | Nombre y valor en los nuevos; Nombre en informes de versiones anteriores |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Unidad y decimales de los valores de las etiquetas; consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los nuevos; Según el formato de la medida en informes de versiones anteriores |
| **Etiquetas de datos › Color según el nivel superior** | Los bloques inferiores usan tonos del color de su nivel superior, de más oscuro a más claro, y así se ve a qué grupo pertenecen. Desactivado: cada bloque toma el color siguiente de la paleta. | Activado en los nuevos; desactivado en informes de versiones anteriores |
| **Etiquetas de datos › Fuente** | Fuente de las etiquetas de los bloques. | 10 px, blanco |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima, con el valor exacto; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

![Mapa de árbol en Vista previa: Category L1 en Serie y Category L2 en Detalle, con etiquetas de nombre y valor y Color según el nivel superior activado](../images/current/treemap-category.jpg)

No hay ajustes para la separación entre bloques ni para su tamaño mínimo. Elija **Nombre y valor** solo si en los bloques caben dos líneas, y deje los valores exactos en la información emergente. Cambie el tamaño del componente antes de ocultar las etiquetas. Un nivel superior grande con muchos elementos diminutos puede necesitar un filtro o una vista de detalle aparte.

Si muchos rectángulos tienen un tamaño parecido, ordénelos en un gráfico de barras para ver la clasificación. Si importa más la secuencia de los niveles de la jerarquía que mostrar muchos valores en poco espacio, use [Sunburst](/documentation/Visualization/Sunburst/).
