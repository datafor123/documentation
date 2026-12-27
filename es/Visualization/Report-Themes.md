---
source: 56ada00fc8
title: Temas del informe
description: Dé un aspecto coherente a todo el informe con uno de los nueve temas, vea qué define un tema y qué deja como está, y haga que un componente vuelva a seguirlo.
---

# Temas del informe

Un tema es el aspecto predeterminado de todo el informe: el fondo de la página, la paleta de los gráficos y el fondo, el borde, el título y los colores de texto de los componentes. En lugar de dar estilo gráfico por gráfico, elija un tema y cambie después solo los componentes que lo necesiten.

## Elegir un tema

1. Haga clic en una zona vacía del lienzo para que el panel muestre **Página**.
2. Abra **Estilo › Tema** y haga clic en el botón del tema.
3. Elija un tema. La página y sus componentes cambian al momento; un solo **Deshacer** revierte todo el cambio.

![Lista de temas: en Claro, Clásico, Sencillo, Negocios, Verde azulado, Cálido y Suave; en Oscuro, Oscuro, Azul tecnológico y Grafito](./images/theme-picker.png)

El mismo informe con cuatro temas:

![Un informe de comercio minorista con los temas Clásico, Negocios, Sencillo y Azul tecnológico](./images/theme-examples.png)

| Tema | Aspecto |
| --- | --- |
| **Clásico** | Página blanca y componentes sin tarjeta, con el esquema de colores **Predeterminado**. Es el que usan los informes de versiones anteriores. |
| **Sencillo** | Página gris claro, tarjetas blancas con borde fino y esquinas redondeadas, títulos en negrita, esquema de colores **Predeterminado** y tablas sobrias. |
| **Negocios** | Página gris azulado, tarjetas blancas con una banda de título azul oscuro y texto blanco, títulos a la izquierda, tablas con encabezado destacado y una paleta en la que predomina el azul marino. |
| **Verde azulado** | Página verde azulado pálido, tarjetas redondeadas sin borde y con sombra, filas de tabla con bandas y una paleta en la que predomina el verde azulado. |
| **Cálido** | Página crema, tarjetas con borde beige fino, tablas de tres líneas y una paleta de tonos tierra. |
| **Suave** | Página gris cálido, tarjetas sin borde con esquinas muy redondeadas y una paleta suave de tonos grisáceos. |
| **Oscuro** | Página de un negro azulado, componentes sin tarjeta, la paleta Tableau 10 y tablas oscuras. |
| **Azul tecnológico** | Página azul marino intenso, tarjetas con borde azul, y valores y series en cian, para pantallas de pared. |
| **Grafito** | Página gris antracita, tarjetas gris oscuro, y valores y series en ámbar. |

## Qué define un tema

| Se aplica a | Qué definen todos los temas, salvo Clásico |
| --- | --- |
| Página | Color de fondo, paleta de los gráficos, estilo de tabla |
| Gráficos, tablas, tarjetas y filtros | Fondo, borde, radio de las esquinas y sombra de la tarjeta; tamaño, color, grosor y alineación del título; color del subtítulo y del texto; color del valor principal de las tarjetas de medida |
| Textos, imágenes, iconos, formas y botones | Solo el color del título y del texto. No llevan tarjeta, así que una forma conserva su relleno. |

Los temas oscuros dan color también a los ejes, las líneas de cuadrícula, las leyendas, las etiquetas de datos, los aumentos y las disminuciones, las listas desplegables, los cuadros de búsqueda, las pestañas, los relojes y el fondo de los mapas, para que todo se siga leyendo sobre la página oscura.

Clásico no define nada: todos los componentes usan el aspecto estándar del producto, como en versiones anteriores.

Un tema no cambia la fuente elegida en **Fuente predeterminada del informe**, el tamaño de la página, la posición de los componentes, los colores condicionales ni ningún interruptor que muestre u oculte una parte de un componente.

## Qué valor tiene prioridad

El tema solo aporta valores predeterminados. Lo que se define a mano tiene prioridad:

- En la página, el fondo, la paleta o el color de la información emergente que defina usted sustituyen a los del tema, hasta que vuelva a elegir uno.
- En un componente, cada color, fuente, borde o radio que cambie en su pestaña **Estilo** sustituye al del tema solo en ese componente.

Al cambiar de tema, el **Fondo de la página**, los colores de **Paleta de gráficos** y de **Información emergente** y el estilo de tabla de la página pasan a los valores del tema nuevo. Lo que se haya cambiado en cada componente se conserva.

La primera vez que un informe deja **Clásico**, los ajustes de los componentes que todavía tienen el valor estándar pasan a seguir el tema, de modo que un gráfico al que nunca se le dio estilo adopta el nuevo aspecto.

## Hacer que un componente vuelva a seguir el tema

Seleccione el componente y abra **Estilo**. El primer grupo empieza con **Estilo del tema** y el botón **Restablecer**, que borra los colores, las fuentes, los bordes, el fondo y el radio de las esquinas propios del componente para que vuelva a seguir el tema del informe. No cambia lo que se muestra o se oculta, la posición, los formatos condicionales ni los colores de los miembros.

**Restablecer** aparece solo en los componentes cuyo aspecto depende del tema, y no en los informes de solo lectura.

## Valores predeterminados de los informes nuevos

Los informes nuevos empiezan con el tema de **Configuraciones › General › Configuración del sistema › Informes › Tema predeterminado de informes**, que es **Clásico** si ningún administrador lo ha cambiado. Consulte [Configuración del sistema](/documentation/System/System-Configuration/). Cambiar ese ajuste no afecta a los informes existentes.

Si el administrador definió ahí también un **Esquema de colores predeterminado** o un **Estilo de información sobre herramientas predeterminado**, los informes nuevos empiezan con esa paleta o ese estilo en lugar de los del tema. Al elegir un tema en la página, se reemplazan por los valores del tema.

Los gráficos que el agente de IA añade a una página de informe usan el tema de esa página.

Ver también: [Configuración de la página](/documentation/Visualization/Size-Display/) · [Colores y esquemas de colores](/documentation/Visualization/Colors/) · [Modo TV y pantallas de pared](/documentation/Visualization/TV-Mode/)
