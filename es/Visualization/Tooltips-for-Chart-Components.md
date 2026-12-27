---
source: c06b702d99
title: Información emergente
description: Decida qué muestra la información emergente de los gráficos (orden, total, proporción, campos adicionales) y qué aspecto tiene en toda la página.
---

# Información emergente

La información emergente de los datos aparece cuando el puntero se detiene medio segundo sobre una barra, un punto, un sector o una región. Muestra la categoría, la serie y los valores con su formato.

![Información emergente de un gráfico de columnas, ordenada por valor, con las proporciones y un total](./images/tooltip-total-share.png)

## Ajustes del componente

Seleccione el gráfico y abra **Estilo › Información emergente**.

![Ajustes de Información emergente en Columnas agrupadas](./images/tooltip-panel.png)

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Mostrar información emergente** | Activado | Activa o desactiva la información emergente de los datos. |
| **Orden** | Orden de las series | **Valor, de mayor a menor** ordena por valor las series de la categoría señalada. |
| **Mostrar total** | Desactivado | Añade una fila *Total* de la categoría. |
| **Mostrar porcentaje** | Desactivado | Añade la proporción de cada serie sobre el total de la categoría. |
| **Resaltar la serie señalada** | Activado | Pone en negrita la serie que está bajo el puntero cuando se enumeran todas. |

**Orden**, **Mostrar total**, **Mostrar porcentaje** y **Resaltar la serie señalada** están disponibles en columnas agrupadas, barras agrupadas, columnas apiladas, barras apiladas, línea, área y área apilada. El total y la proporción necesitan series que sean miembros de una misma medida, es decir, un campo en **Leyenda**. Con cualquiera de estas opciones activada, la información emergente de las columnas y barras enumera todas las series de la categoría, hasta 12 filas. En las proporciones, los valores negativos cuentan por su valor absoluto.

Indicador, Indicador circular y Nube de palabras no tienen el interruptor **Mostrar información emergente**. En Tabla y Tabla dinámica, el grupo Información emergente tiene en su lugar **Mostrar texto completo al pasar el cursor**, que muestra entero el texto de una celda cortada.

### Añadir campos a la información emergente

Los campos adicionales que ponga en **Datos › Tooltips** aparecen debajo de los valores, por ejemplo *Order Count* y *Gross Margin Rate* en un gráfico de ventas. Se añaden siempre que aparece la información emergente del gráfico. En un teléfono, esta solo se ve cuando el lector toca un punto de datos, así que lo que deba verse sin falta tiene que estar en el propio gráfico.

## Recorrido automático

En una pantalla de pared, un gráfico puede mostrar por sí solo su información emergente. Abra **Acciones › Reproducción**:

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Recorrer información sobre herramientas** | Desactivado | Al ver el informe, resalta los puntos de datos por turno, muestra su información emergente y vuelve a empezar después del último: por categorías en los gráficos de líneas y áreas, punto a punto en los de columnas, barras y combinados, por sectores en Pastel y por regiones en Mapa coroplético. |
| **Intervalo (s)** | 3 | Segundos que permanece resaltado cada punto, 1 como mínimo. |
| **Filtrar al recorrer** | Desactivado | Cada punto filtra los componentes vinculados como si se hiciera clic en él. Los componentes repiten la consulta en cada paso, así que el intervalo es de 10 segundos como mínimo. |

Está disponible en columnas agrupadas, columnas apiladas, barras agrupadas, barras apiladas, línea, combinado, área, área apilada, área apilada al 100&nbsp;%, pastel y [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/). Se saltan las líneas de referencia, los puntos vacíos y las series desactivadas en la leyenda. El recorrido se detiene mientras el puntero está sobre el gráfico y durante 30 segundos después de que un lector haga clic en un punto de datos. En el editor no funciona; use **Vista previa** para verlo. Consulte [Hacer que se reproduzca sola](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Estilo en toda la página

El aspecto de la información emergente de todos los datos de la página se define en **Página › Estilo › Información emergente**:

| Ajuste | Opciones |
| --- | --- |
| **Estilo** | **Oscuro** (predeterminado), **Claro**, o **Personalizado** cuando se cambia un color |
| **Fondo**, **Texto de etiqueta**, **Texto de valor** | Colores del cuadro, de los nombres de los campos y de los valores |
| **Tamaño de fuente** | De 10 a 16 px; predeterminado, 12 |

La información emergente usa la fuente predeterminada del informe y tiene esquinas redondeadas y sombra; el estilo Claro añade un borde fino. Los informes nuevos empiezan con el estilo definido en **Configuración del sistema › Informes › Estilo de información sobre herramientas predeterminado**.

Ver también: [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/) · [Leyendas](/documentation/Visualization/Legends/) · [Configuración de la página](/documentation/Visualization/Size-Display/)
