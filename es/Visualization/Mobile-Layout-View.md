---
source: e13f630918
title: Diseño móvil
description: Prepare el diseño de un informe para el teléfono, dele un formato adecuado a las pantallas pequeñas y compártalo.
---

# Diseño móvil

Además de su página de escritorio, un informe puede tener un diseño móvil. Usa los mismos componentes, con los mismos datos, filtros e interacciones, y usted decide cuáles aparecen en el teléfono, dónde y con qué tamaño. También puede darles un formato distinto solo para el móvil. Nada de lo que haga en el diseño móvil modifica la página de escritorio.

Un informe sin diseño móvil recibe uno automático: los teléfonos muestran sus componentes uno debajo de otro, en orden de lectura, y el diseñador móvil se abre con esa disposición ya en el lienzo. Consulte [Diseño móvil automático](#automatic-mobile-layout).

## Abrir el diseñador móvil

1. Abra el informe en modo de edición.
2. En la barra de herramientas, haga clic en **Diseño móvil** (el icono del teléfono).

Los cambios sin guardar no se pierden: puede alternar entre la página de escritorio y el diseño móvil las veces que quiera y guardar una sola vez, desde cualquiera de los dos. La excepción es un informe que nunca se ha guardado: **Diseño móvil** abre antes el cuadro de diálogo para guardar, y el diseñador se abre después. (En el caso poco frecuente de que los cambios no se puedan trasladar, por ejemplo porque el navegador bloquea el almacenamiento local, se le pide que guarde primero.)

El diseñador tiene tres zonas:

| Zona | Para qué sirve |
|---|---|
| Lienzo del teléfono (izquierda) | La página móvil. Se desplaza en vertical y no tiene una altura fija. |
| **Componentes** | Los componentes que todavía no están en el teléfono, cada uno en una tarjeta con su vista previa. Los que están dentro de un contenedor de pestañas en el escritorio muestran **Posición en escritorio: *pestañas / página***. En el encabezado, **Diseño automático** vuelve a generar el diseño móvil a partir de la página de escritorio. |
| Panel de formato (derecha) | Los ajustes de estilo del componente seleccionado, que se aplican solo al diseño móvil. |

En la barra de herramientas, **Diseño web** vuelve al diseñador de escritorio, **Limpiar todo** quita todos los componentes del lienzo del teléfono, el botón del código QR abre un enlace para ver el resultado en el teléfono y **Guardar** guarda el informe.

![Diseñador móvil de Retail Chain Performance: en el lienzo del teléfono, el título, cuatro tarjetas de medida en filas de dos y dos gráficos, con la tarjeta Net Sales seleccionada y sus grupos de Estilo en el panel de formato; en Componentes está la tarjeta Return Rate, que se quitó del teléfono](./images/mobile-layout-designer.png)

## Crear el diseño

- **Añadir**: sitúe el puntero sobre una tarjeta de **Componentes** y haga clic en **+**. El componente se coloca debajo del último del lienzo, a todo el ancho, y queda seleccionado. Si no lo ve, desplace el lienzo hacia abajo.
- **Mover**: arrastre el componente. No sale del ancho de la pantalla.
- **Cambiar el tamaño**: arrastre su esquina inferior derecha. La mayoría de los gráficos se leen mejor a todo el ancho.
- **Quitar**: seleccione el componente y haga clic en **×**, o presione **Supr**. Vuelve a **Componentes**; no se elimina nada del informe. Los componentes que tenía debajo suben el espacio que ocupaba; los demás huecos quedan como estaban.
- **Empezar de nuevo**: **Limpiar todo**, previa confirmación, devuelve todos los componentes a **Componentes**. **Diseño automático**, en cambio, genera otra vez el diseño completo a partir de la página de escritorio.

Las posiciones y los tamaños se guardan en relación con el ancho de la pantalla, así que un mismo diseño sirve para cualquier teléfono. Cada componente conserva sus proporciones: en una pantalla más ancha también es más alto.

## Diseño móvil automático

Para verse bien en el teléfono, un informe no necesita que nadie haya preparado un diseño móvil. Datafor ordena sus componentes a partir de la página de escritorio:

- Los componentes siguen el orden de lectura del escritorio: las filas de arriba abajo y, dentro de cada fila, de izquierda a derecha. Una columna de componentes situada a la izquierda, como unas tarjetas junto a una cuadrícula de gráficos, va antes que el resto.
- Los componentes colocados sobre una misma forma de fondo se mantienen juntos, de modo que una tarjeta conserva su encabezado y su texto.
- Los filtros y los controles de parámetros suben, con su rótulo, hasta quedar justo después del título de la página y antes del primer gráfico o tabla. Los filtros y las tarjetas pequeños, como las de KPI y los indicadores, van en filas de dos.
- Los gráficos, las tablas, los mapas y los textos ocupan todo el ancho. Las tablas y los mapas reciben altura suficiente para desplazarse por ellos; los gráficos, una altura de 0,6 a 1 veces el ancho.
- Las imágenes conservan su tamaño y se centran.
- Un contenedor de pestañas ocupa todo el ancho, y los componentes de cada pestaña van a la misma pestaña en el teléfono.
- Las formas con texto se convierten en rótulos; los rótulos cortos que en el escritorio están uno al lado del otro siguen así.
- Se omiten las formas sin texto, los iconos de un solo carácter, las líneas, los textos de color muy claro (solo se leían sobre una forma oscura) y las pestañas que están dentro de otro contenedor de pestañas.

Los teléfonos abren el informe con este diseño, que se calcula cada vez que se abre: refleja los cambios de la página de escritorio y no se guarda nada en el informe. El diseñador móvil se abre con el diseño generado ya en el lienzo y se lo indica. Ajústelo si quiere y guarde para que pase a ser el diseño móvil del informe. A partir de ese momento, los componentes que añada a la página de escritorio solo aparecen en los teléfonos después de añadirlos en el diseñador móvil.

El diseño se puede volver a generar en cualquier momento con **Diseño automático**, en el encabezado de **Componentes**. Si ya hay componentes en el lienzo se pide confirmación, porque el diseño móvil actual se reemplaza. Haga clic en **Guardar** para conservar el resultado.

### Mostrar la página de escritorio en los teléfonos

Si el informe se lee mejor como página de escritorio, quite todos los componentes del lienzo del teléfono, por ejemplo con **Limpiar todo**, y guarde. El lienzo indica entonces que los teléfonos mostrarán la página de escritorio, y en ellos el informe se abre como en un equipo. Para volver atrás, haga clic en **Diseño automático** en el lienzo vacío, o añada componentes, y guarde.

## Dar formato para el móvil

Seleccione un componente del lienzo. El panel de formato muestra sus ajustes de **Estilo**, sin las pestañas **Datos**, **Análisis** ni **Acciones**. Cada cambio se guarda como un valor propio del móvil, que desaparece si vuelve a poner el valor del escritorio.

Los ajustes que definen el contenido o el comportamiento se heredan de la página de escritorio y son de solo lectura, por ejemplo:

- El texto del título y los nombres de los ejes
- El mínimo y el máximo de los ejes
- Los formatos numéricos de las etiquetas de datos
- Los colores condicionales, los colores por campo y los de las series
- Los campos de la información emergente, las opciones de la barra de herramientas y de interacción, y los deslizadores de zoom

Cámbielos en el diseñador de escritorio. Lo que se suele adaptar para el móvil es el tamaño de las fuentes, la alineación del título, la posición de la leyenda, las etiquetas de datos, el relleno y los bordes.

## Pestañas en el teléfono

Añada al lienzo el propio contenedor de pestañas y después complete cada pestaña para el móvil:

1. Haga doble clic en el área de contenido del contenedor, o haga clic en **Editar contenido de la pestaña**. Aparece una barra con **Editando «*nombre de la pestaña*» | Listo**.
2. Haga clic en el nombre de una pestaña para elegir la página que va a completar.
3. Haga clic en **+** en una tarjeta de **Componentes**. El componente se añade a la página actual, a todo el ancho de la pestaña. Muévalo y cambie su tamaño dentro de la página.
4. Para terminar, haga clic en **Listo**, presione **Esc** o haga clic fuera del teléfono.

En los teléfonos, los nombres de las pestañas están siempre arriba y se desplazan en horizontal si no caben. En el diseño móvil no se pueden anidar pestañas. Al quitar del lienzo un contenedor de pestañas, los componentes que contiene vuelven también a **Componentes**.

## Previsualizar y compartir

- **Código QR**: escanéelo con un teléfono para abrir el informe con su diseño móvil. El enlace es temporal y deja de funcionar al cerrar el cuadro de diálogo. El teléfono debe poder conectarse al servidor: si abrió Datafor en `localhost`, el código también apunta a `localhost`; abra Datafor con su dirección de red antes de generarlo.
- **Vista previa en un equipo**: abra el informe en modo de vista y haga clic en el icono del teléfono de la barra de herramientas. El diseño móvil se muestra dentro del marco de un teléfono; con **Diseño web** se vuelve atrás.
- **Enlaces para usuarios de teléfono**: los teléfonos abren solos el diseño móvil, sea el guardado o el [automático](#automatic-mobile-layout). Para forzarlo en cualquier navegador, añada `__device=mobile` a la URL del informe o del enlace compartido, por ejemplo `.../api/open/<report>?__device=mobile`. El enlace del código QR ya lo incluye.

Un teléfono muestra solo los componentes colocados en el diseño móvil. Si el autor vació el lienzo del teléfono, o si el informe solo tiene formas y líneas, se abre la página de escritorio. En ese caso, un enlace con `__device=mobile` muestra un mensaje que indica que el informe se ve en los teléfonos como página de escritorio.

Las tabletas (iPad, tabletas Android) abren siempre la página de escritorio. Para ver el diseño móvil en una de ellas, use un enlace con `__device=mobile`.

## Cómo se comportan los informes en el teléfono

- Deslice el dedo para desplazarse por la página. Las tablas, los árboles de descomposición anchos y la barra de pestañas se desplazan dentro de su propia área.
- Toque una barra, un sector o un punto para ver su información emergente y filtrar los demás componentes; tóquelo otra vez para anular la selección. Los filtros funcionan como en el escritorio.
- Toque un componente para mostrar su barra, por ejemplo para activar la perforación, ampliarlo o abrir **Más**.
- Al girar el teléfono, la página se redistribuye según el nuevo ancho.

## Consejos para una página móvil legible

- Use todo el ancho para los gráficos y las tablas, y la mitad para tarjetas, KPI y filtros pequeños.
- Dé a los gráficos una altura de entre 0,6 y 0,8 veces su ancho, y limite las categorías para que las etiquetas se puedan leer.
- En un grupo de botones con muchas opciones, ajuste **Estilo › Diseño › Botones por fila** para que el texto quepa en cada botón.
- No deje que un mapa o una tabla larga llene toda la pantalla. Reserve espacio encima o debajo para que se pueda seguir bajando por la página.

Ver también: [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/)
