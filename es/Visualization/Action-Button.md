---
source: 69c73d3ee7
title: Botón de acción
description: Añada un botón que abre un informe, cambia de pestaña, restablece los filtros o ejecuta otra acción, con estados, iconos y reglas de desactivación y visibilidad.
---

# Botón de acción

Un **Botón de acción** hace una sola cosa al hacer clic en él: abrir una página de informe o un enlace, cambiar de pestaña, restablecer los filtros, exportar la página, etc. No necesita datos. El antiguo *Image Button*, que sí estaba vinculado a datos, es ahora el [Botón de datos (antiguo)](#data-button-legacy).

## Añadir un botón

1. En **Componentes › Asistentes**, haga clic en **Botón de acción** y después en el lienzo. El botón nuevo mide 120 × 36 px y lleva el texto *Botón*.
2. En **Estilo › Contenido**, escriba el **Texto del botón** y elija la fuente y, si lo desea, un icono.
3. En **Acciones › Acción al hacer clic**, elija la acción y complete sus ajustes.
4. Pruebe el botón con un clic, también en el editor: ahí las páginas de informe y los enlaces se abren en una pestaña nueva, mientras que **Restablecer filtros** y **Borrar filtros** solo funcionan en la vista previa o con el informe abierto.

![Estilo → Contenido de un botón de acción](./images/button-content.png)

## Estilo

| Grupo | Ajustes |
| --- | --- |
| **Contenido** | **Texto del botón** con **Insertar valor dinámico** (`{{filter.Region}}`, `{{param.Year}}`, `{{date}}`, `{{user.name}}`; consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/)), **Fuente**, **Mostrar icono**, **Icono** (de la biblioteca de iconos), **Posición del icono** (Izquierda, Derecha, Arriba, Abajo) y **Tamaño del icono** |
| **Apariencia** | **Tipo de estilo**: **Relleno**, **Borde**, **Texto** o **Imagen**. El **Color principal** es el del fondo o, en los botones de tipo Borde y Texto, el del texto y el borde; los botones nuevos toman el primer color de la paleta del informe. Con **Colores automáticos** activado, de él salen los colores al pasar el puntero, al presionar y con el botón deshabilitado. Desactívelo para definir **Fondo**, **Color del texto** y **Borde** en cada **Estado**: Predeterminado, Al pasar, Pulsado y Deshabilitado. El tipo Imagen añade **Imagen del botón** (archivo, ajuste, opacidad), **Mostrar texto** y **Desplazamiento X del texto** / **Desplazamiento Y del texto**. |
| **Efectos** | Fondo, borde, radio de las esquinas, sombra, Opacidad, Efecto al pasar el cursor |

## Acciones

| Grupo | Ajustes |
| --- | --- |
| **Acción al hacer clic** | Ninguna, Ir a informe, Abrir enlace, Cambiar pestaña, Restablecer filtros, Borrar filtros, Actualizar página, Exportar PDF, Pantalla completa, Abrir análisis con IA |
| **Condición de desactivación** | **Nunca**, **Según parámetro del informe** |
| **Visibilidad** | Siempre, Oculto en vista previa, según un parámetro del informe, el usuario o el rol |
| **Script personalizado** | **Ejecutar script al hacer clic**: se ejecuta con cada clic; si devuelve `false`, la acción se cancela |

![Lista Acción al hacer clic de un botón de acción](./images/button-click-action-list.png)

Cada acción y cada regla se explican en [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).

## Pasar filtros al informe de destino

Con **Ir a informe › Ajustes de salto**, la página de destino se abre con las selecciones actuales de los filtros de la página y con los parámetros del informe:

- **Pasar filtros**: la columna izquierda muestra los filtros de la página. Seleccione uno para ver qué campo recibe su valor en cada modelo de análisis del informe de destino. Los cuadros ya vienen completados con el mismo campo, así que con un destino del mismo modelo no hay que asignar nada. Si usa otro modelo, elija usted el campo; para no pasar el filtro, vacíe todos los cuadros. El cuadro de diálogo funciona como el de la [perforación](/documentation/Analysis/Drill-through/#pass-filters).
- **Pasar parámetros del informe** (activado de forma predeterminada): los valores actuales de los parámetros se pasan a los que tienen el mismo nombre en el informe de destino.
- También se pasan los miembros que el lector ha seleccionado en un gráfico de la página (filtro cruzado), por ejemplo la barra en la que hizo clic. El botón puede llevar así el valor por el que está filtrada la página en ese momento. Los campos de gráficos aparecen con la marca **(vinculación)** y se asignan o se omiten igual que los demás; los niveles a los que se ha llegado al profundizar no se pasan.
- De los filtros de fecha se pasan el inicio y el fin. No se pasan los filtros de árbol jerárquico con varias rutas seleccionadas, los rangos numéricos ni las expresiones de filtro avanzado.

## Botón de datos (antiguo)

Los botones que en versiones anteriores estaban vinculados a un campo del modelo de análisis siguen funcionando como **Botón de datos (antiguo)**: el texto muestra el primer valor del campo, y ese valor puede asociarse a una imagen y pasa al informe de destino con la configuración de perforación del campo. Este botón ya no está en la biblioteca de componentes. Si no tiene datos vinculados, se cambia al componente nuevo con **Estilo › Contenido › Convertir en botón de acción**, y conserva su estilo y sus acciones. Para mostrar un valor del modelo en un mosaico en el que se pueda hacer clic, use un **Campo de dimensión** (Gráficos → Tarjetas y KPI) con perforación.
