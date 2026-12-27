---
source: c63aff73c0
title: Cambiar de dimensión con parámetros de campo
description: Deje que los lectores cambien el campo por el que se agrupa un gráfico o una tabla dinámica, como Region, Channel o Category, con una lista desplegable o un grupo de botones.
---

# Cambiar de dimensión con parámetros de campo

Con un parámetro de campo, los lectores eligen por qué campo se agrupa un componente. Un solo gráfico muestra las ventas netas por *Region*, por *Channel* o por *Category*, según la opción elegida en un desplegable o un grupo de botones, y no hacen falta tres gráficos en paralelo.

![El desplegable Show by está vinculado al parámetro de campo Breakdown; al elegir Category, el gráfico Net sales se agrupa por categoría](./images/field-parameter-switch.png)

Los parámetros de campo existen desde la versión 10.03.

## Cómo funciona

![El parámetro Breakdown tiene tres opciones, cada una con un campo del modelo; el desplegable escribe la opción elegida en el parámetro, y el eje X del gráfico, que contiene el parámetro, se agrupa por ese campo](./images/field-parameter-flow.svg)

- Las opciones del parámetro son campos del modelo, cada uno con un nombre visible. Su valor es una de esas opciones.
- El componente lleva el parámetro en un cuadro de campo (eje X, leyenda, filas, columnas) en lugar de un campo. Antes de ejecutar la consulta, el parámetro se sustituye por el campo de la opción actual.
- Un desplegable o un grupo de botones vinculado al parámetro muestra los nombres visibles y escribe en él la opción que elige el lector.

## 1. Crear el parámetro

1. En el editor de informes, haga clic en **Gestionar parámetros** en la barra de herramientas y después en **Nuevo parámetro**.
2. Escriba un **Nombre**, por ejemplo `Breakdown`.
3. En **Valores sugeridos**, elija **Campo**. **Tipo** pasa a ser **Texto** y queda bloqueado.
4. Elija el **Modelo**: el modelo de análisis de los componentes que van a usar el parámetro.
5. En **Campos**, elija los campos entre los que podrán cambiar los lectores. Pueden ser de dimensiones distintas.
6. En **Nombres visibles**, cambie el nombre de una opción si el del campo no es el que deben ver los lectores, y ordénelas con las flechas. Ese orden es el de los botones o el de la lista desplegable.
7. Elija el **Valor predeterminado**, es decir, el campo con el que se abre el informe, y haga clic en **Guardar**. Guarde el informe.

![Cuadro de diálogo Nuevo parámetro: Valores sugeridos Campo, modelo Larkwood Retail Sales, campos Region, Channel y Category con sus nombres visibles, valor predeterminado Region](./images/field-parameter-dialog.png)

**Campo** solo se ofrece en los parámetros del informe. Los parámetros globales de **Herramientas › Parámetros** no lo tienen.

Si más adelante se quita un campo del modelo, su opción aparece en rojo en el cuadro de diálogo (*Ya no está en el modelo*). Quítela o elija otro campo.

## 2. Colocarlo en un componente

1. Seleccione el gráfico o la tabla dinámica y abra **Datos**.
2. Haga clic en el cuadro del eje X, la leyenda, las filas o las columnas (o en **+** para añadir uno).
3. En el árbol de campos, abra **Parámetros**, al final, y elija el parámetro. Solo aparecen los parámetros de campo del modelo del componente.

![Árbol de campos de un gráfico con el grupo Parámetros y el parámetro Breakdown seleccionado](./images/field-parameter-field-tree.png)

El cuadro muestra entonces **Parámetro: Breakdown**, y el componente se agrupa por el campo predeterminado del parámetro.

| Componente | Dónde admite un parámetro de campo |
| --- | --- |
| Columnas, barras, línea, áreas y gráficos similares | Eje X (eje de categorías), leyenda |
| Pastel y donut | El campo por el que se agrupan los sectores |
| Tabla dinámica | Filas, columnas |
| Tabla (tabla simple) | Todavía no |

Cada eje admite un parámetro de campo. Se puede combinar con campos normales en otros ejes, por ejemplo el parámetro en el eje X y *Year* en la leyenda.

## 3. Dejar que los lectores cambien el campo

Añada un **Desplegable** o un **Grupo de botones**, elija **Datos › Origen de datos › Parámetro** y seleccione el parámetro de campo. El control muestra los nombres visibles y toma un solo valor; no hay selección múltiple. Consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/).

Todos los componentes que contienen el parámetro cambian juntos: un mismo grupo de botones puede reagrupar un gráfico y una tabla dinámica a la vez.

Si el valor del parámetro no es ninguna de sus opciones, por ejemplo porque se quitó una, el componente usa la primera.

## Los ajustes van con el campo

El orden, los formatos de número y los subtotales se guardan para cada campo. Si ordena el gráfico por Net sales descendente mientras muestra Region, y después cambia a Category y ordena alfabéticamente, al volver a Region encontrará de nuevo el orden descendente. Configúrelos en cada opción: cambie el control en el editor y ajuste el componente.

Si se ha profundizado en el componente, vuelva al primer nivel antes de cambiar de campo: en esta versión, el cambio no restablece el nivel alcanzado.

## Qué comprobar

| Síntoma | Causa |
| --- | --- |
| El parámetro no está en el árbol de campos. | El componente usa un modelo distinto del que se eligió en el parámetro, o los valores del parámetro no proceden de **Campo**. |
| Un filtro de la página no acota el gráfico tras el cambio. | Un filtro de lista filtra por su propio campo, sea cual sea el campo por el que se agrupa el gráfico; un filtro de *Region* sigue acotando un gráfico agrupado por *Category*. Es lo esperado. |
| Tras el cambio, una perforación desde el gráfico abre el destino sin filtrar. | El miembro del clic pertenece al campo que se muestra ahora. El destino solo lo recibe a través de un campo con el mismo nombre o de una asignación para ese campo; consulte [Perforación: abrir otro informe desde un dato](/documentation/Analysis/Drill-through/). |

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/) · [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) (para cambiar la *medida* en lugar del campo)
