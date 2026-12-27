---
source: 87e2136f7c
title: Configuración de la página
description: Defina el tema, el tamaño de la página, el modo de visualización, la fuente predeterminada, el esquema de colores, la información emergente, el mensaje sin datos, los filtros de página, el límite de filas, las interacciones y la actualización automática de los datos.
---

# Configuración de la página

La configuración de la página se aplica a toda la página del informe. Haga clic en una zona vacía del lienzo: el título del panel pasa a ser **Página** y aparecen tres pestañas, **Componentes**, **Estilo** y **Configuraciones**.

## Pestaña Estilo

![Pestaña Estilo de la página, con los grupos Tema, Paleta de gráficos e Información emergente abiertos](./images/page-style-palette-tooltip.png)

| Grupo | Ajustes | Observaciones |
| --- | --- | --- |
| **Tema** | Uno de los nueve temas del informe | Define el aspecto predeterminado de la página y de sus componentes. Consulte [Temas del informe](/documentation/Visualization/Report-Themes/). |
| **Tamaño de página** | **Personalizado**, **Tamaño** (Teléfono, Tableta, Pantalla (4:3), Pantalla (16:9), Full HD 1920×1080, 4K 3840×2160, Doble Full HD 3840×1080), ancho y alto | Consulte [Tamaño de página](#page-size) más abajo. |
| **Fuente predeterminada del informe** | **Predeterminada del sistema** o una fuente de la lista | La usan todos los elementos de los gráficos sin fuente propia, también la información emergente. |
| **Fondo de la página** | **Color de fondo**, **Imagen** | El tema define un color de fondo predeterminado. |
| **Paleta de gráficos** | **Esquema de colores**, **Colores**, **Colores de miembros coherentes** | Consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/). |
| **Información emergente** | **Estilo** (Oscuro, Claro, Personalizado), **Fondo**, **Texto de etiqueta**, **Texto de valor**, **Tamaño de fuente** (10–16 px, 12 de forma predeterminada) | Se aplica a la información emergente de todos los gráficos de la página. Consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). |
| **Datos vacíos** | **Mostrar mensaje**, **Texto sin datos**, **Fuente** | Es el valor predeterminado de todos los componentes; cada uno puede tener el suyo. Consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). |
| **CSS personalizado** | CSS de la página | Consulte [CSS personalizado](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#custom-css). |

Los informes nuevos toman el tema, la fuente, el esquema de colores y el estilo de la información emergente de **Configuraciones › General › Configuración del sistema › Informes**; cambiar esos ajustes no afecta a los informes existentes. El mensaje sin datos es distinto: todos los informes que no tienen un texto propio siguen el de ahí cada vez que se abren.

Al elegir otro tema, el **Fondo de la página**, los colores de **Paleta de gráficos** y de **Información emergente** y el estilo de tabla de la página pasan a los valores del tema nuevo.

## Pestaña Configuraciones

![Pestaña Configuraciones de la página, con un filtro de página por Store Format y Máximo de registros de consulta en 20000](./images/page-settings-tab.png)

| Grupo | Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- | --- |
| **Filtros** | Un cuadro de campos por modelo de análisis | Vacío | Condiciones que se aplican a todos los componentes de la página. Consulte [Filtros de página](#page-filters). |
| **Barra de herramientas del gráfico** | **Mostrar** | Activado | Muestra en los componentes su barra (ampliar, exportar, condiciones…). |
| **Rendimiento** | **Máximo de registros de consulta** | 20.000 | Máximo de filas que devuelve la consulta de un componente, de 100 a 200.000. Consulte [Límite de filas](#row-limit). |
| **Interacción** | **Interacciones entre gráficos** | Activado | El clic en un gráfico filtra los demás. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/). |
| **Actualización de página** | **Actualización automática de página**, **Intervalo (s)** | Desactivado, 60 | Mientras el informe está abierto, vuelve a consultar los datos de los componentes de la página en cada intervalo. **Intervalo (s)** aparece con la actualización automática activada. Consulte [Actualización de datos](#data-refresh). |
| **Evento de página** | **Evento de carga de página completa** | Vacío | Un script que se ejecuta cuando termina de cargarse el archivo del informe. En ese momento es posible que los datos de los componentes todavía se estén cargando. Consulte [Scripts de eventos](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#events). |

## Filtros de página

Un filtro de página limita todos los componentes de la página, por ejemplo para excluir un formato de tienda de todo el informe. Los lectores ven su efecto, pero no pueden cambiarlo. Si deben poder elegir, use un [componente de filtro](/documentation/Visualization/Filters/).

1. Haga clic en una zona vacía del lienzo y abra **Configuraciones**.
2. En **Filtros**, haga clic en **+** y elija un campo.
3. Defina la condición igual que en el cuadro de filtros de un componente, por ejemplo una lista de miembros con **Exclusión**, y haga clic en **Aplicar**.

El grupo **Filtros** aparece cuando algún componente de la página usa un modelo de análisis. Con un solo modelo hay un cuadro de campos; si los componentes usan varios, hay uno por modelo, con su nombre.

Así se combinan las condiciones con el resto del informe:

- El filtro de página se suma, con AND, a los filtros propios del componente, a los componentes de filtro y a las condiciones que llegan por filtro cruzado o por enlaces.
- Una condición definida en el cuadro de un modelo se aplica también a los componentes de otros modelos que tienen un campo con el mismo nombre. Los que no lo tienen la ignoran.
- Los componentes de filtro ofrecen solo los valores que permite el filtro de página.
- En un gráfico, la lista **Condiciones** de su barra muestra los filtros de página en **Página**:

![Lista Condiciones de un gráfico de columnas, con el filtro de página “Store Format no es Outlet” en Página](./images/page-filter-conditions.png)

## Límite de filas

**Máximo de registros de consulta** limita las filas que devuelve la consulta de cada componente. La página empieza con el **Límite predeterminado de filas de consulta de los gráficos** de [Configuración del sistema](/documentation/System/System-Configuration/), que es 20.000 si ningún administrador lo ha cambiado. Para usar otro valor en este informe, escríbalo en la página.

Una tabla, un gráfico de líneas o uno de columnas que llega al límite muestra las primeras filas con un icono de advertencia; otros gráficos pueden mostrar un error. Consulte [Resultados cortados](/documentation/Visualization/Empty-Data-and-Errors/#truncated-results).

## Tamaño de página

1. Abra **Estilo › Tamaño de página**.
2. Elija un **Tamaño**, o active **Personalizado** y escriba el ancho y el alto.
3. Compruebe el resultado en **Vista previa**.

![Tamaño de página](./images/current/page-size.jpg)

Los cuadros **Ancho(px)** y **Altura(px)** de la barra de herramientas muestran el tamaño de lo que esté seleccionado: el componente o, sin nada seleccionado, la página.

Los informes nuevos empiezan en 1440 × 810, una página 16:9 que cabe en las pantallas habituales de los portátiles. Los que se guardaron sin tamaño de página conservan los 1366 × 765 que tenían.

Para una pantalla de pared, elija la resolución de la pantalla. **Full HD 1920×1080** y **4K 3840×2160** sirven para la mayoría de los televisores; **Doble Full HD 3840×1080**, para dos pantallas Full HD, una junto a otra. Consulte [Modo TV y pantallas de pared](/documentation/Visualization/TV-Mode/).

## Actualización de datos

Active **Configuraciones › Actualización de página › Actualización automática de página** para consultar de nuevo los datos de la página en un intervalo fijo mientras está abierta, por ejemplo en una [pantalla de pared](/documentation/Visualization/TV-Mode/). Todos los componentes que muestran datos siguen el **Intervalo (s)** de la página, 60 segundos de forma predeterminada. Los textos, las imágenes, las formas y los demás componentes sin datos no se actualizan. La actualización funciona solo al ver el informe, no al editarlo, y no muestra ningún indicador de carga.

Un componente puede ir por su cuenta. Selecciónelo y abra **Acciones › Actualización de datos › Actualización automática**:

| Opción | Resultado |
| --- | --- |
| **Seguir la página** | Es la predeterminada. Se actualiza con la página; no hace nada mientras la actualización de la página está desactivada. |
| **Intervalo personalizado** | Se actualiza con su propio **Intervalo de actualización (s)**, 10 de forma predeterminada, esté activada o no la actualización de la página. En el editor, el componente muestra la etiqueta *Actualización automática · 10s*. |
| **Desactivado** | No se actualiza por sí solo. |

Los filtros ofrecen solo **Intervalo personalizado** y **Desactivado**, y empiezan en **Desactivado**. En los informes de versiones anteriores, un componente que tenía activada la actualización automática muestra **Intervalo personalizado** con el mismo intervalo. Los demás siguen la página, cuya actualización empieza desactivada, así que esos informes se comportan como antes.

Cómo se reparten las actualizaciones:

- Ningún intervalo es más corto que el **Intervalo mínimo de actualización automática** de [Configuración del sistema](/documentation/System/System-Configuration/), 2 segundos de forma predeterminada.
- Los componentes que siguen la página añaden al intervalo hasta un 10&nbsp;%, para que no consulten todos a la vez.
- Mientras la pestaña del navegador está en segundo plano, los componentes que siguen la página esperan, y se actualizan una vez cuando la pestaña vuelve a mostrarse. Los que están en una pestaña del informe que no se ve se actualizan al pasar a ella.
- Si alguien tiene el puntero sobre un componente que sigue la página, tiene abierto el menú de uno de sus puntos de datos o lo está viendo ampliado, su actualización espera. Espera como máximo un intervalo de la página o 30 segundos, lo que sea mayor.
- Los filtros con el valor predeterminado **Período más reciente** buscan el último periodo una vez por intervalo de la página. Si un lector ha elegido un periodo, se conserva.

## Modo de visualización

La lista de la barra de herramientas del editor, **Ajustar a la página** de forma predeterminada, define cómo se adapta la página a la ventana del lector. Se guarda con el informe.

| Modo | Resultado |
| --- | --- |
| **Ajustar a la página** | La página entera cabe en la ventana. |
| **Ajustar al ancho** | La página ocupa el ancho de la ventana; las páginas altas se desplazan. |
| **Estirar** | La página llena la ventana; las proporciones pueden cambiar. |
| **Tamaño real** | La página se muestra con el tamaño con el que se diseñó. |

![Modos de visualización](./images/current/display-mode.jpg)

Los controles de zoom de la parte inferior derecha del lienzo solo cambian cómo ve usted la página mientras la edita. El porcentaje se refiere al tamaño real, y los tres botones de al lado ajustan la página, ajustan el ancho o la muestran a 1:1. No cambian el modo de visualización guardado.

Para los teléfonos, prepare un [diseño móvil](/documentation/Visualization/Mobile-Layout-View/) aparte.

Ver también: [Añadir componentes](/documentation/Visualization/Adding-Charts/) · [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/)
