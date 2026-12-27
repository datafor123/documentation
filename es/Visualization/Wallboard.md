---
source: 01b5b6e3f4
title: Crear una pantalla mural
description: Prepare un informe para una pantalla de pared, haga que las pestañas, la información emergente, las tablas, las listas y los textos avancen solos, y añada un reloj y una lista desplazable.
---

# Crear una pantalla mural

Una pantalla mural es un informe para una pantalla grande que nadie toca. Tiene el tamaño de la pantalla, actualiza sus datos y recorre su contenido por sí sola. Puede serlo cualquier informe; no hay un tipo de informe aparte. Esta página explica cómo crearla; [Modo TV y pantallas de pared](/documentation/Visualization/TV-Mode/) explica cómo mostrarla en la pantalla.

## Preparar la página

Cree un informe como siempre, haga clic en una zona vacía del lienzo y defina estos ajustes de la página. Consulte [Configuración de la página](/documentation/Visualization/Size-Display/).

| Ajuste | Valor recomendado | Por qué |
| --- | --- | --- |
| **Tamaño de página** | Full HD 1920×1080, o la resolución de la pantalla | Los textos y los gráficos se diseñan con el tamaño con el que se van a ver. |
| **Modo de visualización** | Ajustar a la página | La página entera llena la pantalla sin barras de desplazamiento. |
| **Actualización automática de página** | Activada, cada 60 segundos | Las cifras se mantienen al día sin que nadie recargue la página. |

Al [crear el enlace compartido](/documentation/Embedded/Share-link/) para la pantalla, marque **Abrir en modo TV**.

## Hacer que se reproduzca sola

Las pestañas, algunos gráficos, las tablas, los textos y la lista desplazable pueden recorrer su contenido por sí solos. Los ajustes están en el grupo **Reproducción** de la pestaña **Acciones** del componente.

| Componente | Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- | --- |
| [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/#rotate-tabs) | **Rotar pestañas** | Desactivado | Abre la siguiente pestaña visible en cada intervalo y vuelve a empezar después de la última. |
| | **Intervalo (s)** | 5 | 2 como mínimo. |
| | **Mostrar progreso** | Desactivado | Una línea fina se va llenando bajo la pestaña actual hasta que se abre la siguiente. |
| Gráficos | **Recorrer información sobre herramientas** | Desactivado | Resalta los puntos de datos por turno y muestra su información emergente. Consulte [Recorrido automático](/documentation/Visualization/Tooltips-for-Chart-Components/#cycle-tooltips). |
| | **Intervalo (s)** | 3 | 1 como mínimo; 10 como mínimo con **Filtrar al recorrer**. |
| | **Filtrar al recorrer** | Desactivado | Cada punto filtra los componentes vinculados como si se hiciera clic en él. |
| [Tabla](/documentation/Visualization/Table/#auto-scroll), Tabla dinámica | **Desplazamiento automático** | Desactivado | Baja si las filas no caben y después vuelve a empezar desde arriba. |
| | **Intervalo (s)** | 3 | 1 como mínimo. |
| | **Desplazar por** | Fila | **Fila** avanza una fila cada vez; **Página**, una pantalla completa. |
| [Texto](/documentation/Visualization/Text/#scrolling-text) | **Texto desplazable** | Desactivado | Mueve el texto en bucle, por ejemplo un aviso. |
| | **Dirección**, **Velocidad** | Hacia la izquierda, Media | **Hacia la izquierda** para una línea, **Hacia arriba** para varias líneas que no caben; **Lenta**, **Media** o **Rápida**. |
| [Lista desplazable](#scroll-list) | **Desplazamiento automático** | Activado | Sube la lista y, al terminar, vuelve al principio. |
| | **Intervalo (s)** | 3 | 1 como mínimo. |
| | **Desplazar por** | Fila | **Fila** avanza una fila cada vez; **Página**, una pantalla completa. |

La reproducción funciona al ver el informe, en la vista previa y en modo TV. No funciona en el editor (use **Vista previa** para verla), en el diseño móvil ni en las imágenes exportadas o las suscripciones. Se detiene, y después continúa donde se quedó, mientras:

- el puntero está sobre el componente. Un puntero que lleva 10 segundos sin moverse no cuenta, así que un ratón olvidado sobre una pantalla de pared no la detiene;
- el componente está en una pestaña que no está abierta, o la pestaña del navegador no se ve;
- hay un cuadro de diálogo abierto, por ejemplo el de compartir;
- no han pasado 30 segundos desde que un lector usó el componente, es decir, desde que hizo clic en un punto de datos o en una fila, o se desplazó por una tabla. Al hacer clic en una pestaña, la rotación vuelve a empezar desde ella.

### ¿Tabla o lista desplazable?

Use la [Lista desplazable](#scroll-list) para una clasificación con pocos valores: muestra la posición y una barra de progreso, y en ella cabe un número fijo de filas. Use una Tabla con **Desplazamiento automático** cuando hagan falta varias columnas, formato condicional o una fila de total.

## Reloj

El **Reloj** muestra la fecha y la hora actuales y se actualiza cada segundo. No necesita datos.

| Ajuste | Valor predeterminado | Opciones |
| --- | --- | --- |
| **Formato** | `23:04:05` | `23:04:05`, `2026-12-11 23:04:05`, la fecha y la hora completas en el idioma de la interfaz (por ejemplo, en inglés, *Friday, December 11, 2026 at 11:04 PM*) o **Personalizado** |
| **Patrón** | | Aparece cuando **Formato** es **Personalizado**. Consulte la tabla siguiente. |
| **Zona horaria** | **Dispositivo de visualización** | Cualquier zona horaria, por ejemplo la de una sede central en otro país |
| **Fuente** | 32 px | Fuente, tamaño y color |
| **Alineación** | Centro | Izquierda, centro o derecha |

La hora es la del reloj del equipo o el televisor que muestra el informe, no la del servidor. Si ese reloj está mal, la hora que se muestra también lo estará; configure el dispositivo para que ponga su reloj en hora automáticamente.

| En un formato personalizado | Escribe |
| --- | --- |
| `YYYY`, `YY` | Año: `2026`, `26` |
| `MM`, `M` | Mes: `03`, `3` |
| `DD`, `D` | Día: `09`, `9` |
| `HH`, `H` | Hora, reloj de 24 horas: `08`, `8` |
| `hh`, `h` | Hora, reloj de 12 horas: `08`, `8` |
| `mm`, `ss` | Minutos, segundos: `05` |
| `A` | AM o PM, en el idioma de la interfaz |
| `dddd`, `ddd` | Día de la semana, en el idioma de la interfaz; en inglés, *Friday*, *Fri* |
| `LLLL` | La fecha y la hora completas en el idioma de la interfaz |
| `[text]` | El texto entre corchetes, tal cual |

Por ejemplo, con la interfaz en inglés, `dddd, MM/DD/YYYY [at] h:mm A` escribe *Friday, 12/11/2026 at 11:04 PM*.

## Lista desplazable

La **Lista desplazable** muestra una clasificación o una lista que avanza sola, por ejemplo los últimos pedidos o las mejores tiendas. Cada fila contiene una posición, un nombre, una barra de progreso y los valores.

**Datos**

| Grupo de campos | Qué se pone en él |
| --- | --- |
| **Nombre** | Una dimensión: el nombre que se muestra en cada fila. |
| **Valores** | Una o más medidas. La barra de progreso usa la primera. Las filas se ordenan y se limitan (Top N) desde el menú **⋮** del campo. |
| **Tooltips** | Opcional. Otros campos que se muestran al situar el puntero sobre una fila. |
| **Color** | Opcional. Da color a las barras de progreso, por ejemplo con formato condicional. |

**Estilo › Lista**

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Filas visibles** | 5 | Cuántas filas caben en el componente (1–50). Su altura se reparte por igual entre ellas. |
| **Encabezado** | Activado | Muestra los nombres de los campos encima de la lista. |
| **Filas alternas** | Desactivado | Sombrea una fila de cada dos. |
| **Fuente** | 16 px | Fuente, tamaño y color de la lista. |
| **Mostrar posición** | Activado | Un número de posición al principio de cada fila, en el orden del resultado de la consulta. Los tres primeros puestos tienen colores propios. |
| **Mostrar barra de progreso** | Activado | Dibuja el primer valor de cada fila en proporción al mayor de todos, con el color elegido aquí en **Color** o con los del campo asignado a **Color** en **Datos**. |

El clic en una fila filtra los demás componentes de la página, igual que el clic en un gráfico. La lista no se desplaza si todas las filas caben; en ese caso, y en el editor, los lectores pueden desplazarla a mano. Después de una actualización automática de los datos, continúa desde la fila que mostraba.

Ver también: [Modo TV y pantallas de pared](/documentation/Visualization/TV-Mode/) · [Configuración de la página](/documentation/Visualization/Size-Display/) · [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)
