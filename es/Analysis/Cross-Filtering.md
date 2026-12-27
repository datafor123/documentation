---
source: 5ff1439b71
title: Filtro cruzado
description: Haga clic en una barra, un sector o una fila para filtrar los componentes vinculados, combine selecciones con Ctrl y vea o quite las condiciones de los vínculos.
---

# Filtro cruzado

Al hacer clic en un punto de datos se filtran los componentes vinculados al gráfico: un clic en *East China* en el gráfico de ventas por región hace que el gráfico de pastel de canales muestre solo East China. El gráfico del clic conserva sus datos y resalta la selección.

![East China seleccionado; la lista Condiciones del gráfico de pastel muestra el vínculo con Quitar y Quitar todos los vínculos](./images/cross-filter-conditions.png)

## Configurarlo

1. Seleccione el gráfico de origen y abra **Acciones › Interacciones › Componentes vinculados**.
2. Elija los componentes que deben responder a los clics.
3. Compruebe **Página › Configuraciones › Interacción › Interacciones entre gráficos** (activado de forma predeterminada). Activa o desactiva el filtro cruzado en toda la página.

El filtro cruzado funciona también en el editor, así que se puede probar sin pasar por la vista previa.

## Qué hace cada clic

| Acción | Resultado |
| --- | --- |
| Clic en un punto | Filtra los componentes vinculados solo por ese punto. Se anulan las selecciones de los demás gráficos. |
| **Ctrl**+clic (**Cmd** en Mac) | Añade el punto a la selección. Los puntos de un mismo gráfico se combinan con OR; las selecciones de gráficos distintos, con AND. |
| Otro clic en el punto seleccionado, o clic en una zona vacía del gráfico | Anula la selección. |
| Clic derecho › **Filtrar otros gráficos** | Igual que un clic. En un punto que ya filtra, la opción dice **Dejar de filtrar otros gráficos** y anula la selección. |
| Cambiar el valor de cualquier componente de filtro | Anula todas las selecciones de los gráficos. El filtrado que procede de una [exploración por niveles](/documentation/Analysis/Drill-down/#what-a-drill-down-survives) se mantiene. |

![Gráfico de columnas apiladas en el que 2025Q4 In-Store filtra la página; el clic derecho en ese segmento muestra Dejar de filtrar otros gráficos y Copiar valor](./images/cross-filter-stop-menu.png)

En una tabla, el clic resalta solo la fila. En un árbol de descomposición, un segundo clic en el nodo seleccionado anula la selección; **Borrar selección**, en la raíz, anula los vínculos en los demás componentes.

## Ver y quitar las condiciones de los vínculos

Un componente filtrado por un clic muestra en su barra un embudo azul con un número: **Condiciones aplicadas a este componente**. Haga clic en él para ver las condiciones agrupadas por origen:

| Grupo | Contenido |
| --- | --- |
| **Vínculo** | Los clics en otros gráficos. Cada uno tiene **Quitar**; **Quitar todos los vínculos** los elimina todos. Los que se crean al profundizar aparecen en la lista, pero no se pueden quitar aquí. |
| **Filtro** | Los componentes de filtro de la página, como Fecha o Desplegable. |
| **Recibido** | Los valores de la URL o de una perforación. |
| **Página** | Los [filtros de página](/documentation/Visualization/Size-Display/#page-filters) fijos que define el autor. |
| **Propio** | Los filtros del propio componente (Datos › Filtros). |

Si con un vínculo no queda ninguna fila, el componente muestra *No hay datos con las condiciones de vínculo actuales*. Sitúe el puntero sobre él y abra **Condiciones** para quitar el vínculo.

## Componentes de otro modelo

Un clic en un gráfico del modelo A filtra un componente vinculado del modelo B si B tiene un nivel con el mismo nombre visible, por ejemplo *State* en ambos, aunque las dimensiones se llamen de otra manera o uno de los modelos tenga niveles que faltan en el otro. El miembro del clic se busca en el modelo B por su nombre visible. Los campos del clic que B no tiene se omiten; si no tiene ninguno, el componente no vuelve a consultar los datos. Consulte [Análisis con varios modelos](/documentation/Analysis/Cross-Model/).

Si los lectores deben ver la elección de forma explícita, use un [componente de filtro](/documentation/Visualization/Filters/).

Ver también: [Profundizar por niveles](/documentation/Analysis/Drill-down/) · [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/)
