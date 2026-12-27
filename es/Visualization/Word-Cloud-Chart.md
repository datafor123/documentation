---
source: b2012de8ba
title: Nube de palabras
description: Dé a cada palabra un tamaño según su valor para ver de un vistazo el peso de las categorías. Los campos Palabra y Medida, el rango de fuentes, la orientación del texto, las formas y por qué faltan palabras.
---

# Nube de palabras

El tamaño de cada palabra da una idea rápida del peso de su categoría, por ejemplo los temas más mencionados o los productos de más volumen. Si los lectores necesitan una clasificación exacta, use un gráfico de barras. En versiones anteriores, este componente se llamaba *WordArt*.

## Asignar las palabras y su peso

1. En **Componentes › Gráficos › Otros**, añada **Nube de palabras** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Palabra** una categoría de texto corto y en **Medida** un peso no negativo, por ejemplo Topic y Mention Count.
3. Limite **Filtros** al periodo o a la población que interesen.
4. Sitúe el puntero sobre algunas palabras, o consulte una tabla complementaria, para confirmar sus valores antes de ocuparse del estilo.

El campo de Palabra debe contener ya las categorías que quiere mostrar. Si asigna un párrafo, no se extraen los temas ni se cuentan las palabras: prepare esa agrupación en el origen o en el modelo. Para mostrar solo las primeras palabras, defina un [límite de filas](/documentation/Analysis/Top-Bottom-N/) en **Palabra**; la palabra “Otros”, que agrupa el resto, se dibuja en gris neutro.

![Nube de palabras en Vista previa: City en Palabra y Net Sales de 2025 en Medida, forma Círculo y tamaño máximo de fuente de 54 px](../images/current/word-cloud-city.jpg)

## Ajustar la nube

Todo está en **Estilo › Nube de palabras**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Forma** | Contorno de la nube: **Círculo**, **Cardioide**, **Diamante**, **Triángulo**, **Estrella** o **Pentágono**. Las formas conservan sus proporciones y quedan centradas. Las palabras se colocan solo dentro, así que en una estrella o un diamante caben menos que en un círculo. | Círculo |
| **Orientación del texto** | **Horizontal y vertical**: las palabras van en horizontal o en vertical (0° o 90°), alrededor de un tercio en vertical. **Horizontal**: se lee mejor. | Horizontal y vertical |
| **Tamaño mínimo de fuente** | Tamaño de la palabra con el valor más bajo: 6, 8, 10, 12, 14 o 16 px. Las palabras que no caben se reducen hasta este tamaño. | 10 px |
| **Tamaño máximo de fuente** | Tamaño de la palabra con el valor más alto: de 18 a 106 px. | 24 px |

Con los valores positivos, el tamaño de las palabras varía entre **Tamaño mínimo de fuente** y **Tamaño máximo de fuente**. Los nombres largos ocupan más que los cortos: use nombres breves y dé espacio al componente. El área que se ve no es una escala numérica precisa.

## Cómo se colocan las palabras

- Primero se colocan las palabras de más valor. Si una no cabe en ningún sitio, se prueba de nuevo a tres cuartas partes de su tamaño, y así hasta el **Tamaño mínimo de fuente**. Si tampoco cabe, se omite. Solo se omiten palabras de menos valor, y no se avisa de cuántas.
- Los mismos datos dan siempre la misma disposición, y cada palabra conserva su orientación al volver a dibujar el gráfico o al cambiar los filtros.
- El clic en una palabra para aplicar un filtro cruzado solo atenúa las demás; la nube no se recoloca.
- Al cambiar el tamaño del componente, las palabras se recolocan, centradas en el nuevo tamaño.
- Los colores son por miembro. Con **Colores de miembros coherentes** activado, una palabra tiene el mismo color que ese miembro en los demás gráficos; si no, cada miembro conserva igualmente un color estable. Consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).
- La información emergente no tiene el interruptor **Mostrar información emergente** ni campos de **Tooltips**, y los valores usan el formato de la medida (sin unidades de visualización).

## Palabras que faltan o no se leen

Las palabras sin valor, con valor cero o con un valor negativo no se muestran. Si falta una palabra que esperaba, revise primero su peso y los filtros del componente, y después el espacio disponible y el rango de fuentes.

Si con el tamaño previsto del informe no se leen palabras importantes, dé más espacio a la nube o reduzca el número de palabras. Al subir **Tamaño mínimo de fuente**, las palabras pequeñas crecen, pero caben menos. Si hacen falta valores exactos, deje disponible una tabla o un gráfico de barras ordenado.

::: details Abrir informes creados antes de la 10.00
- Las palabras ya no se giran en ángulos al azar: **Horizontal y vertical** usa solo 0° y 90°, así que las nubes existentes se ven distintas.
:::

Ver también: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Añadir componentes](/documentation/Visualization/Adding-Charts/)
