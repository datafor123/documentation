---
source: a87486fdc4
title: Texto enriquecido
description: Escriba párrafos y listas con formato e inserte en el texto valores de medidas y valores dinámicos que se actualizan solos.
---

# Texto enriquecido

**Texto enriquecido** (llamado *Text Box* antes de la 10.00) contiene párrafos con formato, títulos, listas, enlaces y valores que se actualizan solos, por ejemplo *Net Sales this year: 5.09M (+8.2%)*.

## Editar

1. En **Componentes › Asistentes**, haga clic en **Texto enriquecido** y después en el lienzo.
2. El primer clic selecciona el componente, que se puede arrastrar incluso desde encima del texto. Haga clic otra vez en el texto, o doble clic, para editar; el cursor se coloca donde hizo clic.
3. Use la barra de herramientas que aparece encima del componente y haga clic fuera para terminar.

Mientras edita, los atajos de la página, como Supr, las teclas de flecha y Ctrl+C/V/Z, actúan sobre el texto y no sobre el componente.

## Barra de herramientas

La barra tiene dos filas. En la primera están el estilo de párrafo, la fuente, el tamaño, **Negrita**, **Cursiva**, **Subrayado** y **Tachado**; en la segunda, los colores, el enlace, la alineación, las listas, la sangría, el separador, **Borrar formato** y los botones de valores.

| Grupo | Botones |
| --- | --- |
| Párrafo | **Estilo de párrafo** (Normal, Título 1–3), alineación, listas con viñetas y numeradas, **Aumentar sangría** / **Reducir sangría**, **Separador** |
| Caracteres | Fuente y tamaño, **Negrita**, **Cursiva**, **Subrayado**, **Tachado**, **Color del texto**, **Resaltar**, **Borrar formato** |
| Enlaces | **Enlace**: direcciones `http`, `https`, `mailto` y del propio sitio, con la opción **Abrir en una ventana nueva** |
| Valores | **Insertar valor dinámico** (fecha, usuario, nombre del informe, parámetro, selección de un filtro), **Insertar bloque de valor** (el valor actual de una medida) |

**Color del texto** y **Resaltar** recuerdan el último color: haga clic en la parte izquierda del botón para volver a aplicarlo.

![Barra de herramientas de edición encima de un componente Texto enriquecido con un bloque de valor que muestra el total de Net Sales](./images/rich-text-toolbar.png)

## Bloques de valor

**Insertar bloque de valor** añade el valor de una medida calculado con una consulta, por ejemplo el total de Net Sales con los filtros actuales. Elija la medida en los ajustes del bloque. Con **Igual que el texto**, activado en los bloques nuevos, el bloque toma la fuente, el tamaño y el color del párrafo. Un bloque vacío muestra *Elegir datos* en el editor y nada en el informe.

Al copiar un componente Texto enriquecido se copian también sus bloques de valor; al copiar texto seleccionado, los valores se copian tal como se muestran.

## Estilo

- **Texto predeterminado**: **Fuente predeterminada** (13 px), **Interlineado** (1,4), **Alineación vertical**, **Desbordamiento** (**Mostrar fuera**, **Barras de desplazamiento**, **Recortar**).
- **Efectos**: fondo, borde, relleno (5 px de forma predeterminada), opacidad y efecto al pasar el cursor.

Al pegar desde Word o desde una página web se conservan los colores, los tamaños y las fuentes de los párrafos, y también la negrita, la cursiva, el subrayado y el tachado; las tablas se convierten en un párrafo por fila.

## Acciones

Solo **Visibilidad**. Texto enriquecido no tiene acción al hacer clic; en su lugar, inserte un **Enlace** en el texto. Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).

Para rótulos con un solo estilo, [Texto](/documentation/Visualization/Text/) es más sencillo.
