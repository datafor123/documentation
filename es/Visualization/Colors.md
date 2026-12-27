---
source: 38917d6b16
title: Colores y esquemas de colores
description: Elija el esquema de colores del informe, edite la paleta, mantenga el mismo color para cada miembro en todos los gráficos, dé un color propio a un miembro y coloree los puntos de datos según una medida.
---

# Colores y esquemas de colores

Los colores de los gráficos salen de la paleta de la página: **Página › Estilo › Paleta de gráficos**. Cada gráfico los usa en orden, salvo que tenga colores propios para miembros o medidas, una medida en su cuadro **Color** o colores condicionales.

La paleta inicial depende del [tema del informe](/documentation/Visualization/Report-Themes/). **Clásico** y **Sencillo** usan el esquema **Predeterminado** de la tabla siguiente; los demás temas traen su propia paleta. Al elegir otro tema, su paleta reemplaza a la actual.

![Paleta de gráficos con la lista Esquema de colores](./images/color-scheme-list.png)

## Esquema de colores

| Esquema | Colores | Para qué sirve |
| --- | --- | --- |
| **Predeterminado** | 20 | La paleta estándar de Datafor. |
| **Clásico** | 10 | Tonos conocidos y equilibrados. |
| **Apto para daltonismo** | 8 | Colores que también distinguen los lectores con daltonismo. |
| **Pastel** | 12 | Páginas claras y de poco contraste. |
| **Emparejado** | 12 | Pares de un tono claro y otro oscuro, para series relacionadas. |
| **Oscuro** | 8 | Colores saturados. No oscurece la página; para eso, use un [tema](/documentation/Visualization/Report-Themes/) oscuro. |
| **Personalizado** | – | Aparece cuando se editan los colores a mano. |

Al elegir un esquema se completa la paleta **Colores**, de 20 muestras; los esquemas más cortos se amplían con tonos más claros. Después se puede cambiar cualquier muestra por separado.

![Un gráfico con el esquema Apto para daltonismo](./images/color-scheme-chart.png) ![La paleta completada por el esquema](./images/color-scheme-palette.png)

Los informes nuevos empiezan con el tema definido en **Configuraciones › General › Configuración del sistema › Informes › Tema predeterminado de informes**. Si un administrador ha elegido ahí también un **Esquema de colores predeterminado**, empiezan con ese esquema en lugar de la paleta del tema, hasta que el autor elija un tema.

## Colores de miembros coherentes

Con **Colores de miembros coherentes** activado, cada miembro tiene el mismo color en todos los gráficos de la página, también después de filtrar y ordenar: *Online* es del mismo azul en el gráfico de columnas, en el pastel y en el de líneas.

- Está activado de forma predeterminada en los informes nuevos y desactivado en los creados antes de la 10.00.
- Los colores se registran mientras se edita, en el orden en que aparecen los miembros por primera vez, hasta 50 por campo. Los que pasan de ese número reciben un color fijo que se obtiene de su nombre y que tampoco cambia con los filtros.
- Al cambiar el esquema o una muestra, los miembros registrados pasan al color nuevo de la misma posición.
- Tienen prioridad los colores definidos en el propio componente y los condicionales.

## Dar un color a un solo miembro

Para que un miembro tenga su propio color en un gráfico, por ejemplo *Referral* en naranja:

1. Seleccione el gráfico y abra **Datos**.
2. Haga clic en ⋮ en el campo de **Leyenda** y elija **Color**. En los gráficos sin leyenda, **Color** está en el campo de categoría: pastel, mapa de árbol, nube de palabras y los de columnas o barras con una sola medida.
3. El cuadro de diálogo muestra los miembros con los colores que tienen ahora en el gráfico. Haga clic en una muestra para cambiarla y después en **Aceptar**.

![Cuadro de diálogo Color con los cinco canales de captación y sus colores actuales](./images/member-colors-dialog.png)

Solo se guardan los miembros que haya cambiado, ahora o antes. En este gráfico, y solo en él, sus colores prevalecen sobre los de miembros coherentes de la página. Los demás miembros siguen la paleta.

## Colores de las medidas

En un gráfico con varias medidas, cada una es una serie. Para cambiar su color, haga clic en ⋮ en la medida y elija **Color**. Si hace clic en **Aceptar** sin cambiar nada, no se guarda ningún color y la serie sigue la paleta y el tema.

## Colorear según una medida

El cuadro **Color** de la pestaña **Datos** recibe una medida. Si el gráfico tiene una sola medida, cada punto de datos se colorea según el valor de la medida de color, con un degradado. Las barras de ventas por región, por ejemplo, pueden llevar un tono según el margen.

- El degradado predeterminado va de un tono claro del primer color de la paleta al color completo. Sigue los cambios de la paleta o del tema mientras no lo edite en el cuadro de diálogo **Color** de la medida.
- La información emergente muestra el valor de la medida de color en una fila más.
- Para colorear los miembros uno por uno, use el menú **Color** del campo, descrito más arriba, y no este cuadro.

Los informes de versiones anteriores que tienen una dimensión en el cuadro **Color** la conservan y siguen coloreando por sus miembros. Se puede quitar, pero no volver a poner una dimensión ahí. Los degradados guardados en esos informes no siguen los cambios de tema.

## Degradados predefinidos

Los cuadros de diálogo de colores condicionales tienen la lista **Predefinido** para los degradados: azules, verdes, naranjas y morados y, en tablas y tablas dinámicas, otros cuatro divergentes. Consulte [Formato condicional](/documentation/Visualization/Conditional-Colors/).

Ver también: [Temas del informe](/documentation/Visualization/Report-Themes/) · [Configuración de la página](/documentation/Visualization/Size-Display/) · [Leyendas](/documentation/Visualization/Legends/)
