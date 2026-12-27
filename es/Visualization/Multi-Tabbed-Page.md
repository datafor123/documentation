---
source: 3fac3f5ef3
title: Pestañas
description: Reparta el contenido en pestañas, coloque componentes en ellas, decida cuál se abre de forma predeterminada o según el usuario, el rol o un parámetro, y dé estilo a la barra de pestañas.
---

# Pestañas

El componente **Pestañas** reúne varias páginas de contenido en una misma zona del informe. Los lectores pasan de una a otra con la barra de pestañas, o con los botones y las reglas que usted configure.

![Pestañas a la izquierda, con el estilo Píldora e iconos](./images/rn-tabs.png)

## Crear las pestañas

1. En **Componentes › Asistentes**, haga clic en **Pestañas** y después en el lienzo. Dé al componente el tamaño de la zona que debe ocupar.
2. En **Datos › Pestañas**, haga clic en **Añadir pestaña** por cada pestaña que necesite. Las nuevas se llaman *Pestaña 2*, *Pestaña 3*…
3. Haga clic en un nombre para cambiarlo; **Enter** conserva el cambio y **Esc** lo cancela.
4. Para cambiar el orden, arrastre las filas por su tirador.
5. En **Pestaña actual** se definen, para la pestaña seleccionada, un **Icono**, un **Tooltip** o la opción **Ocultar esta pestaña**.

![Lista de pestañas, con Pestaña predeterminada y los ajustes de la pestaña actual](./images/tabs-data.png)

Al situar el puntero sobre una fila aparecen el ojo (ocultar) y la papelera (eliminar). El componente necesita al menos una pestaña, y al menos una visible. Si la pestaña que va a eliminar contiene componentes, se pide confirmación y se indica cuántos se eliminarán con ella.

Al seleccionar una fila se muestra esa pestaña en el lienzo, y al hacer clic en una pestaña del lienzo se selecciona su fila.

## Colocar componentes en una pestaña

| Para | Haga esto |
| --- | --- |
| Añadir un componente nuevo a una pestaña | Muestre la pestaña, elija el componente en la biblioteca y haga clic dentro del área de contenido de la pestaña. |
| Mover un componente a una pestaña | Arrástrelo sobre el área de contenido hasta que aparezca *Soltar en «{pestaña}»* y suéltelo. Para cambiar de pestaña mientras lo arrastra, deténgase un momento sobre su nombre. |
| Sacarlo | Arrástrelo más allá del borde de la pestaña hasta que aparezca *Sacar a la página*. |
| Moverlo sin arrastrar | Haga clic con el botón derecho en el componente y elija **Mover a pestaña** y una pestaña, o **Sacar a la página**. Si hay varios componentes seleccionados, se mueven juntos. |
| Dejarlo encima de las pestañas sin incluirlo en ninguna | Mantenga presionada **Alt** al hacer clic o al soltar. |
| Pegar en una pestaña | Seleccione el componente Pestañas y pegue: la copia va a la pestaña actual. |

Mientras se trabaja dentro de una pestaña, encima del componente aparece una barra con *Editando «{pestaña}»* y **Listo**. Para volver a la página, haga clic en **Listo** o fuera del componente, o presione **Esc**. Al deshacer, un componente movido vuelve a donde estaba.

Las pestañas se pueden anidar: una pestaña puede contener otro componente Pestañas.

## Qué pestaña se abre

Al abrir el informe se aplica la primera de estas opciones que corresponda:

1. Las [reglas de pestaña predeterminada](#default-tab-rules) (por usuario, rol o parámetro), en **Acciones › Reglas de pestaña predeterminada**.
2. **Datos › Pestaña predeterminada**: una pestaña concreta o **La misma que al guardar**.
3. La pestaña que se veía al guardar el informe (las ocultas se omiten).
4. La primera pestaña visible.

## Reglas de pestaña predeterminada

Una regla de pestaña predeterminada abre una pestaña según el usuario con la sesión iniciada, su rol o el valor de un parámetro del informe o global.

1. Añada las pestañas y póngales nombre en **Datos**.
2. Abra **Acciones › Reglas de pestaña predeterminada** y haga clic en el botón de puntos suspensivos junto a **Configuración**. Se abre el cuadro de diálogo **Reglas de pestaña predeterminada**.
3. Elija **Tipo de parámetro › Parámetros del sistema** (**Usuario** o **Rol**) o **Parámetros personalizados**.
4. Seleccione el parámetro en **Parámetros**.
5. Escriba los **Valores de parámetro** de cada pestaña y haga clic en **Aceptar**.
6. Compruebe el resultado en la vista previa con el usuario o el valor previsto, y guarde el informe.

![Reglas de pestaña predeterminada: el parámetro del informe View, asignado a las pestañas Overview y Details](./images/current/default-tab-rules-view.png)

Cómo se comparan los valores:

| Parámetro | Pestaña que se abre |
| --- | --- |
| **Usuario** | La que contiene entre sus valores el nombre de inicio de sesión del usuario. |
| **Rol** | La primera que contiene entre sus valores alguno de los roles del usuario. |
| Parámetro personalizado | La que contiene entre sus valores el del filtro vinculado a ese parámetro; sin nada seleccionado, el **Valor predeterminado** del parámetro. Cuando el lector cambia el filtro, el informe pasa a la pestaña que corresponde. |

Si un filtro vinculado al parámetro permite la selección múltiple, solo se compara el primer valor seleccionado. Para navegar, use un parámetro de texto con una lista como *Overview* y *Details*, vincúlelo a un Desplegable o un Cuadro de lista de selección única y dé a cada pestaña valores distintos.

Las reglas y **Ocultar barra de pestañas** solo controlan la navegación. Para decidir quién puede ver los datos, use los permisos sobre los recursos.

## Estilo

**Estilo › Pestaña** define la barra de pestañas:

![Estilo → Pestaña](./images/tabs-style-tab.png)

| Ajuste | Opciones y valores predeterminados |
| --- | --- |
| **Estilo** | **Subrayado** (predeterminado), **Tarjeta**, **Píldora**, **Grupo de botones**, **Solo texto** |
| **Posición** | Arriba (predeterminado), abajo, izquierda o derecha. A la izquierda y a la derecha, las pestañas se apilan; **Ancho en vertical** define el ancho de la barra (0 = el del nombre más largo, como máximo el 40&nbsp;% del componente). |
| **Tamaño** | **Pequeño**, **Mediano** (predeterminado), **Grande**, **Personalizado**. **Altura de pestaña** (40 de forma predeterminada) y **Relleno lateral** (15); al cambiar cualquiera de los dos se pasa a Personalizado. |
| **Alineación** | Izquierda, centro o derecha |
| **Ancho de pestaña** | **Automático** (con **Ancho mínimo**), **Rellenar por igual**, **Fijo** (con **Ancho fijo**; los nombres largos se cortan) |
| **Separación entre pestañas** | Vacío = la propia del estilo |
| **Si sobran pestañas** | **Desplazar** (con flechas y con la rueda del ratón) o **Ajustar en filas** |
| **Posición del icono**, **Solo iconos** | Icono a la izquierda del nombre o encima de él; **Solo iconos** oculta el nombre de las pestañas que tienen icono y lo muestra como información emergente. |
| **Ocultar barra de pestañas** | Oculta la barra en el informe. En el editor sigue visible, semitransparente y con la indicación *Oculto en la vista previa*. |

![Estilos de pestañas](./images/tabs-style-types.png)

En **Colores** se definen la fuente, el **Color principal**, los colores de la pestaña activa y al pasar el cursor, los fondos de las pestañas y de la barra, la **Línea de la barra**, el **Grosor del indicador** y el **Radio de esquina**. Con **Color de texto activo automático** activado, Píldora y Grupo de botones eligen texto blanco u oscuro según el color principal. **Área de contenido** define el fondo y el relleno del contenido; **Borde del componente** enmarca todo el componente, barra de pestañas incluida.

::: details Abrir informes creados antes de la 10.00
- Las pestañas conservan su aspecto: el antiguo tema *Tema blanco* pasa a ser **Tarjeta**, y *Tema azul transparente* y *Tema rojo transparente*, **Subrayado** en azul o en rojo.
:::

## Rotar las pestañas

En una pantalla de pared, las pestañas pueden cambiar solas. Abra **Acciones › Reproducción**:

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| **Rotar pestañas** | Desactivado | Al ver el informe, abre la siguiente pestaña visible en cada intervalo y vuelve a empezar después de la última. |
| **Intervalo (s)** | 5 | Segundos que se muestra cada pestaña, al menos 2. |
| **Mostrar progreso** | Desactivado | Dibuja bajo la pestaña actual una línea fina que se va llenando hasta que se abre la siguiente. |

La rotación se detiene mientras el puntero está sobre las pestañas, y al hacer clic en una se cuenta de nuevo desde ella. En el editor no funciona; use **Vista previa** para verla. Consulte [Hacer que se reproduzca sola](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Cambiar de pestaña sin la barra

Con **Ocultar barra de pestañas** activado, los lectores necesitan otra manera de cambiar de pestaña:

- un [Botón de acción](/documentation/Visualization/Action-Button/), una Imagen, un Icono o una Forma con la acción al hacer clic **Cambiar pestaña**;
- [reglas de pestaña predeterminada](#default-tab-rules) con un parámetro que los lectores cambian desde un filtro.

En el informe, la barra de pestañas también se maneja con el teclado: teclas de flecha, **Inicio** y **Fin**.

## Diseño móvil

En los teléfonos, la barra de pestañas está siempre arriba, solo se aplican el tipo de estilo y los colores, y las pestañas no se pueden anidar. Consulte [Diseño móvil](/documentation/Visualization/Mobile-Layout-View/).

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/) · [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/)
