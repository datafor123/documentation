---
source: b0888b642f
title: Texto
description: Añada títulos y textos cortos con un solo estilo, inserte valores que se actualizan solos, como la región seleccionada o la fecha de hoy, y haga que un aviso se desplace por una pantalla de pared.
---

# Texto

**Texto** muestra un título, un rótulo o una nota con un solo estilo. Para combinar formatos, usar listas o incluir valores de medidas dentro del texto, use [Texto enriquecido](/documentation/Visualization/TextBox/).

## Añadir y editar

1. En **Componentes › Asistentes**, haga clic en **Texto** y después en el lienzo.
2. Seleccione el componente y haga doble clic en él para escribir. En el editor, un Texto vacío muestra *Escriba el texto aquí*.
3. Haga clic fuera para terminar.

## Estilo → Contenido

| Ajuste | Opciones |
| --- | --- |
| **Alineación**, **Alineación vertical** | Izquierda / centro / derecha; Arriba / Centro / Abajo |
| **Fuente**, **Decoración** | Fuente, tamaño, color, negrita, cursiva; Ninguna / Subrayado / Tachado |
| **Interlineado**, **Espaciado entre letras** | 1–3 (predeterminado, 1,4); 0–10 px |
| **Ajustar texto** | Activado en los componentes Texto nuevos; en los informes anteriores el texto no se ajusta |
| **Desbordamiento** | **Barra de desplazamiento** (predeterminado), **Recortar**, **Puntos suspensivos** |
| **Insertar valor dinámico** | Fecha de hoy, Usuario actual, Nombre del informe, el valor de un parámetro del informe o la selección de un filtro |

![Insertar valor dinámico](./images/text-dynamic-values.png)

El valor se inserta donde estaba el cursor, como un marcador del tipo `{{filter.Region}}` o `{{date:YYYY-MM-DD}}`. Los lectores ven el valor actual, que se actualiza cuando cambian los filtros o los parámetros. Consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/).

En **Estilo › Efectos** se definen el fondo (sólido o degradado), el borde, el relleno (5 px de forma predeterminada), la opacidad y el efecto al pasar el cursor.

## Texto desplazable

**Acciones › Reproducción › Texto desplazable** mueve el texto en un bucle sin fin, por ejemplo un aviso en la parte inferior de una pantalla de pared. De forma predeterminada está desactivado.

| Ajuste | Valor predeterminado | Opciones |
| --- | --- | --- |
| **Dirección** | **Hacia la izquierda** | **Hacia la izquierda** desplaza el texto en una sola línea, también cuando es corto. **Hacia arriba** es para textos de varias líneas y solo los mueve si son más altos que el componente. |
| **Velocidad** | **Media** | **Lenta**, **Media**, **Rápida**. La velocidad depende del tamaño de la fuente, así que un texto grande en una pantalla de pared se lee al mismo ritmo que uno pequeño. |

<div align="left"><img src="./images/text-scrolling-settings.png" alt="Pestaña Acciones de un texto con el grupo Reproducción abierto: Texto desplazable activado, Dirección en Hacia la izquierda y Velocidad en Media" width="280" /></div>

Los valores dinámicos funcionan también en el texto desplazable: `Data as of {{date:YYYY-MM-DD}} · Region: {{filter.Region}}`. En el editor el texto no se mueve; use **Vista previa** para verlo en movimiento. Se detiene mientras el puntero está sobre él. Consulte [Crear una pantalla mural](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Acciones

**Visibilidad**: muestre el texto solo con determinados valores de los parámetros, usuarios o roles. Texto no tiene acción al hacer clic; para que se pueda hacer clic en un texto, use un enlace de [Texto enriquecido](/documentation/Visualization/TextBox/) o un [Botón de acción](/documentation/Visualization/Action-Button/).

Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).

El texto se muestra tal como se escribe: el HTML que contenga no se ejecuta.
