---
source: a38cfae956
title: Leyendas
description: Muestre, coloque y pagine la leyenda de un gráfico, ponga sus elementos en un orden propio y oculte o aísle series con un clic en la leyenda.
---

# Leyendas

La leyenda da nombre a las series de un gráfico. Las series proceden del campo de **Leyenda** (por ejemplo, *Channel Type*) o de varias medidas.

## Qué pueden hacer los lectores

| Acción | Resultado |
| --- | --- |
| Clic en un elemento | Oculta o muestra esa serie. |
| Doble clic en un elemento | Deja solo esa serie. Con otro doble clic se muestran todas. |

Los ejes de valores se ajustan a las series que quedan, salvo que tengan un mínimo o un máximo fijo, y los totales de las pilas se vuelven a calcular. Las series ocultas siguen ocultas al cambiar los filtros o el tamaño del gráfico, pero el informe se abre siempre con todas a la vista.

## Ajustes

Seleccione el gráfico y abra **Estilo › Leyenda**:

| Ajuste | Qué hace |
| --- | --- |
| **Mostrar** | Muestra u oculta la leyenda. |
| **Fuente** | Fuente, tamaño y color de los elementos. |
| **Paginación** | Activado (valor predeterminado): los elementos que no caben se pasan por páginas con flechas. Desactivado: la leyenda ocupa varias líneas. |
| **Posición** | Lugar de la leyenda alrededor del gráfico. |

![Estilo → Leyenda junto a un gráfico cuya serie Online se ha ocultado con un clic en la leyenda](./images/current/legend-series-hidden.jpg)

En un gráfico de pastel, los nombres largos de la leyenda se acortan para que quepan, y el nombre completo se ve en la información emergente. Si una leyenda de varias líneas ocupara más de la mitad del pastel, se pagina.

Los colores de la leyenda salen de la paleta de la página. Active **Colores de miembros coherentes** para que cada miembro tenga el mismo color en todos los gráficos, o defina el color de miembros concretos con **Color**, en el menú del campo de leyenda; consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).

## Orden de los elementos

La leyenda enumera los miembros en el orden del campo de **Leyenda**. Para cambiarlo, abra **Datos**, haga clic en ⋮ en el campo de leyenda y sitúe el puntero sobre **Orden de clasificación**:

![Menú del campo de leyenda con Orden de clasificación abierto: Sin ordenar, Ascendente, Descendente, Personalizado…](./images/legend-sort-custom-menu.png)

- **Sin ordenar**: el orden predeterminado que devuelve el modelo.
- **Ascendente**, **Descendente**: los miembros ordenados en un sentido o en el otro.
- **Personalizado…**: abre **Orden personalizado**, con todos los miembros del campo. Arrástrelos hasta dejarlos en el orden que quiera y haga clic en **Aceptar**.

![Cuadro de diálogo Orden personalizado con los cinco canales de captación y sus tiradores para arrastrar](./images/legend-custom-order-dialog.png)

El orden personalizado vale para la leyenda, la información emergente, el apilamiento (el primer miembro queda en la base de cada pila) y los sectores de un pastel, donde prevalece sobre la ordenación por tamaño. Los miembros que aparecen después, por ejemplo al cargar datos nuevos, se añaden al final. Si se elige **Sin ordenar**, **Ascendente** o **Descendente**, el orden personalizado se elimina.

Sin **Colores de miembros coherentes**, los colores dependen de la posición, así que al reordenar cambia también el color de cada miembro.

**Personalizado…** no se ofrece en los campos de fecha y hora, ni en las nubes de palabras, los diagramas de caja y las matrices de calor. **Copiar formato** no copia el orden, y el diseño móvil usa el del escritorio.

Ver también: [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Añadir componentes](/documentation/Visualization/Adding-Charts/)
