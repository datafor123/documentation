---
source: bc4f9966ae
title: Tabla
description: Cree una tabla con dimensiones y medidas, configure las columnas, los totales y el diseño, destaque valores con colores, barras de datos e iconos, y haga que una tabla larga se desplace sola en una pantalla de pared.
---

# Tabla

Una **Tabla** muestra los campos de **Campos** como columnas, con una fila por cada combinación de miembros de las dimensiones. Si una dimensión debe repartirse también por las columnas, use una [Tabla dinámica](/documentation/Visualization/Pivot-Table/); si las filas deben desplegarse nivel por nivel, una [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/).

![Tabla con barras de datos en Net Sales, iconos en Gross Margin Rate y la fila completa resaltada donde Order Count supera 3000](./images/table-cell-elements.png)

## Crear una tabla

1. En **Componentes › Gráficos › Tablas**, haga clic en **Tabla** y después en el lienzo. La tabla nueva mide 480 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**.
3. Añada los campos a **Campos** en el orden en que deben aparecer las columnas, por ejemplo *Region, Net Sales, Gross Margin Rate, Order Count*. Se pueden mezclar dimensiones y medidas.
4. Añada **Filtros** si la tabla debe mostrar solo una parte de los datos.

Las filas están agregadas: cada una es una combinación de miembros de las dimensiones, y cada medida usa su propia agregación. La tabla enumera registros sueltos solo si las dimensiones los identifican.

El título es, de forma predeterminada, *{medidas} por {dimensiones}*, y sigue los cambios de los campos hasta que usted lo edite.

## Menú del campo

Sitúe el puntero sobre un campo de **Campos** y haga clic en **⋮**. En una medida, el menú ofrece:

![Menú del campo de una medida en una Tabla](./images/field-menu-measure.png)

| Opción | Qué hace |
| --- | --- |
| **Renombrar** | Cambia el encabezado de la columna. |
| **Top/Bottom N** | Conserva las N primeras o últimas filas según una medida. En una dimensión, **Agrupar el resto como «Otros»** añade una fila con los demás miembros. |
| **Orden de clasificación** | Ordena por la columna. Los lectores también pueden hacer clic en el encabezado. |
| **Mostrar total** | **Visible** u **Oculto**: si la medida aparece en la fila de total. |
| **Agregación** | Cambia la agregación, por ejemplo *Avg* en lugar de *Sum*. |
| **Valores vacíos como** | Muestra un texto, como `-`, en las celdas vacías. Un 0 real no está vacío. |
| **Formato** | Define el formato numérico de la columna. |
| **Color de fuente**, **Color de fondo**, **Barras de datos**, **Iconos** | Formato condicional. Consulte [Formato condicional](/documentation/Visualization/Conditional-Colors/). |
| **Perforación** | Abre otro informe o una URL desde una celda. |

Un icono de controles deslizantes en un campo indica que tiene ajustes de datos, como otra agregación, un límite de filas o **Valores vacíos como**; sitúe el puntero sobre él para verlos.

## Estilo

La pestaña **Estilo** empieza con **Estilo de tabla**, que define todo el aspecto con un clic. Consulte [Estilos de tabla](/documentation/Visualization/Table-Styles/). Los demás grupos cambian cada parte por separado:

| Grupo | Ajustes principales |
| --- | --- |
| **Cuadrícula** | **Dirección de las líneas de cuadrícula** (Todas, Solo horizontales, Solo verticales, Ninguna), **Líneas superior e inferior**, fondo de las filas pares e impares, color al pasar el cursor, **Altura de fila**, **Ancho de columna predeterminado**, **Ajustar columnas al ancho** |
| **Encabezado** | **Alineación del encabezado**, fondo, fuente, **Línea bajo el encabezado**, **Ajuste de texto** |
| **Contenido** | Fuente, **Ajuste de texto**, **Alineación de columna**, **Números de fila**, **Fijar columnas** |
| **Gran total** | **Gran total** activado o desactivado, **Nombre del total general** (predeterminado, *Gran total*), fondo, fuente, **Línea sobre el total** |
| **Datos vacíos** | El mensaje que se muestra si la consulta no devuelve filas |
| **Información emergente** | **Mostrar texto completo al pasar el cursor**: muestra el texto entero de una celda cuando está cortado |

Sobre el diseño de la tabla conviene saber que:

- **Ajustar columnas al ancho** (activado en las tablas nuevas) ensancha las columnas cuyo tamaño no se ha cambiado hasta que la tabla llena el componente. Las que haya ajustado arrastrando conservan su ancho. Las tablas más anchas que el componente no cambian.
- **Fijar columnas** (0–20) mantiene en su sitio las primeras columnas al desplazarse en horizontal. Si el número supera las que se pueden fijar, o el componente es demasiado estrecho, se fijan menos.
- **Alineación de columna** enumera las columnas con la ruta completa de su encabezado. Las que oculta el filtro actual conservan la alineación guardada.
- Si las filas no llenan el componente, la fila de total queda justo debajo de la última; si lo llenan, permanece en la parte inferior.
- Los cambios de estilo mantienen la posición del desplazamiento.
- El texto de las celdas se muestra como texto sin formato: el HTML que haya en los datos no se interpreta.

## Desplazamiento automático

En una pantalla de pared nadie se desplaza por la tabla, así que las filas que no caben quedan ocultas. Active **Acciones › Reproducción › Desplazamiento automático** y la tabla bajará sola al ver el informe. Las [tablas dinámicas](/documentation/Visualization/Pivot-Table/) tienen los mismos ajustes.

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| **Desplazamiento automático** | Desactivado | Baja paso a paso. Al llegar al final, las últimas filas permanecen durante un intervalo y la tabla vuelve a empezar desde arriba. |
| **Intervalo (s)** | 3 | Tiempo entre dos pasos, al menos 1. |
| **Desplazar por** | **Fila** | **Fila** avanza una fila cada vez. **Página** avanza una pantalla completa; una fila que quedaba cortada abajo pasa a ser la primera de la pantalla siguiente. |

<div align="left"><img src="./images/table-auto-scroll.png" alt="Pestaña Acciones de una tabla con el grupo Reproducción abierto: Desplazamiento automático activado, Intervalo (s) en 3 y Desplazar por en Fila" width="280" /></div>

- Una tabla en la que caben todas las filas no se mueve.
- Las filas que aún no se han cargado se piden sobre la marcha, así que la tabla recorre todas hasta el **Máximo de registros de consulta** de la página. En una clasificación, un **Top/Bottom N** en el campo acorta la vuelta: 60 filas, con 10 visibles y un paso por fila cada 3 segundos, tardan unos dos minutos y medio.
- La tabla se detiene mientras el puntero está sobre ella. Si alguien se desplaza o hace clic en ella, espera 30 segundos y continúa desde donde está.
- En el editor no se desplaza; use **Vista previa**. Cuándo se detiene y dónde no funciona es igual para todas las opciones de reproducción; consulte [Crear una pantalla mural](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Totales y límites

- **Totales.** En la fila de total, las proporciones y los recuentos distintos se calculan de nuevo, así que no coinciden con la suma de las filas. Es correcto; revise la definición de la medida.
- **Resultados cortados.** Si el **Máximo de registros de consulta** de la página corta el resultado, un icono de advertencia en la esquina inferior derecha muestra *Solo se muestran las primeras … de … filas*. Añada un filtro o un límite de filas.
- **Formato numérico.** Defínalo en el campo o en el modelo. Los textos de *Valores vacíos como* no se exportan.

Ver también: [Estilos de tabla](/documentation/Visualization/Table-Styles/) · [Formato condicional](/documentation/Visualization/Conditional-Colors/) · [Exportar](/documentation/Visualization/Export/)
