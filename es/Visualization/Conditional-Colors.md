---
source: c8850b0d78
title: Formato condicional
description: Coloree las celdas de una tabla según su valor con degradados o reglas, resalte filas completas y añada barras de datos e iconos a las medidas de Tabla, Tabla dinámica y Tabla padre-hijo.
---

# Formato condicional

El formato condicional cambia el aspecto de una celda según su valor. En las medidas de **Tabla**, **Tabla dinámica** y, desde la versión 10.03, **Tabla padre-hijo** hay cuatro clases, todas en el menú del campo de la medida (**Datos › Campos › ⋮**). Cómo compara sus filas una tabla padre-hijo se explica en [Tabla padre-hijo](/documentation/Visualization/Parent-Child-Table/#colors-data-bars-and-icons); la Tabla jerárquica no lo tiene.

| Opción | Resultado |
| --- | --- |
| **Color de fuente** | Colorea el texto. |
| **Color de fondo** | Rellena la celda o la fila completa. |
| **Barras de datos** | Dibuja bajo el número una barra proporcional al valor. |
| **Iconos** | Muestra una flecha, una bandera, una estrella u otro icono según unas reglas. |

![Barras de datos en Net Sales, iconos en Gross Margin Rate y fondo en la fila completa cuando Order Count supera 3,000](./Table/images/table-cell-elements.png)

Las tablas jerárquicas no tienen formato condicional. Los gráficos, los mapas, el árbol de descomposición y las tarjetas de KPI colorean los datos con el mismo editor de reglas, en su panel **Estilo**.

Los cuatro cuadros de diálogo empiezan con **Habilitar** y terminan con **Aplicar**, **Aceptar** y **Cancelar**. Si hace clic en **Cancelar** después de **Aplicar**, se recupera la configuración que había al abrir el cuadro.

## Color de fuente y Color de fondo

![Color de fondo con un degradado](./images/conditional-gradient-dialog.png)

| Ajuste | Opciones |
| --- | --- |
| **Estilo de formato** | **Degradado**: colores a lo largo de una escala. **Reglas**: un color por rango de valores. |
| **Aplicar a** | **Solo valores** (predeterminado), **Valores y totales**, **Solo totales**. Los degradados se aplican siempre solo a los valores. |
| **Basado en** | La medida que decide el color. De forma predeterminada es la de la propia columna; elija otra para colorear esta columna según ella. |
| **Valores vacíos** | **No formatear** (predeterminado), **Como 0** o **Color específico**. |
| **Ámbito** (solo con reglas) | **Esta columna** o **Fila completa**. |

### Degradado

- Defina **Mínimo** y **Máximo**: **Valor más bajo** / **Valor más alto** (de los datos), un **Número** fijo o un **Porcentaje** del rango. Cada extremo tiene su color.
- Active **Agregar un color intermedio** para una escala de tres colores; el punto medio queda, de forma predeterminada, a mitad de camino.
- **Predefinido** completa los colores: secuenciales, en azules, verdes, naranjas o morados, o divergentes, con un color intermedio: rojo–azul, naranja–morado, marrón–verde azulado y rosa–verde.

Si los extremos salen de los datos, los colores se reparten entre los valores que dejan los filtros, y un mismo color puede significar cosas distintas en cada selección. Para que un color signifique siempre lo mismo, use números fijos. Los valores que pasan de un extremo fijo toman el color de ese extremo.

### Reglas

![Reglas con Ámbito en Fila completa](./images/conditional-rules-whole-row.png)

- Haga clic en **Nueva regla**. Cada regla se lee así: *Si valor [es mayor que] [3000] [Número] y [es menor que] [ ] entonces [color]*. Cada límite es un **Número** o un **Porcentaje** del rango entre el valor más bajo y el más alto.
- Si dos reglas se superponen, se aplica la primera. Un icono de advertencia marca la regla que se superpone con una anterior; cambie el orden con las flechas. **Invertir orden de colores** da la vuelta a los colores, de arriba abajo.
- **Color de los demás valores** (desactivado de forma predeterminada) colorea los valores que no cumplen ninguna regla.
- Un límite de 0 es un límite de verdad: *es mayor que 0* no incluye los valores negativos.

Con **Fila completa**, si se cumple la regla se colorean todas las celdas de la fila, también las de las columnas de dimensión. La regla *Esta columna* de una celda prevalece sobre la de la fila completa. Los colores de fila completa se aplican a las filas de detalle, no a los subtotales ni a los totales.

Sobre un fondo de color sin regla de fuente, el texto pasa a blanco cuando así se lee mejor.

## Barras de datos

![Cuadro de diálogo Barras de datos](./images/conditional-data-bars-dialog.png)

- **Mínimo** y **Máximo**: **Valor más bajo** / **Valor más alto**, o un **Número** o **Porcentaje** fijo.
- Si todos los valores tienen el mismo signo, las barras empiezan en 0. Con valores positivos y negativos, el 0 es el eje: las barras positivas van a la derecha y las negativas a la izquierda, con **Color de barra positiva** y **Color de barra negativa**.
- **Mostrar solo la barra** oculta el número, que sigue apareciendo en la información emergente.
- **Dirección de la barra**: **De izquierda a derecha** o **De derecha a izquierda**.

Las barras se dibujan solo en las filas de detalle.

## Iconos

![Cuadro de diálogo Iconos con las tres reglas predeterminadas](./images/conditional-icons-dialog.png)

- **Conjunto de iconos**: **Flechas**, **Triángulos**, **Círculos**, **Marcas de verificación**, **Banderas** o **Estrellas**.
- **Posición del icono**: **A la izquierda del valor**, **A la derecha del valor** o **Solo icono**.
- Las reglas predeterminadas dividen el rango en tercios: el superior, flecha verde hacia arriba; el central, flecha amarilla hacia la derecha; el inferior, flecha roja hacia abajo. Haga clic en el icono de una regla para elegir otro icono o color. **Invertir orden de iconos** los intercambia.

## Rendimiento

**Valor más bajo**, **Valor más alto**, el punto medio y cualquier límite en **Porcentaje** necesitan el mínimo y el máximo generales, así que la tabla hace dos consultas más. Con extremos en **Número** fijo no hacen falta. Si solo cambia los colores o la dirección de las barras, la tabla se vuelve a dibujar sin otra consulta.

## Al exportar

**Exportar como Excel** escribe los colores de fuente y de fondo como colores fijos de celda, y las barras de datos, como barras de datos de Excel si **Basado en** es la propia medida. Los iconos no se exportan. Consulte [Exportar](/documentation/Visualization/Export/).

Ver también: [Tabla](/documentation/Visualization/Table/) · [Tabla dinámica](/documentation/Visualization/Pivot-Table/) · [Estilos de tabla](/documentation/Visualization/Table-Styles/)
