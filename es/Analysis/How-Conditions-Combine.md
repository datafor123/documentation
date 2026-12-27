---
source: 0ae2ebfdcb
title: Cómo se combinan filtros, clics, niveles y parámetros
description: De dónde salen las condiciones de un componente, cómo se combinan, qué deshacen Actualizar, Restablecer filtros, Borrar filtros y Aplicar, y cómo se lee la lista Condiciones.
---

# Cómo se combinan filtros, clics, niveles y parámetros

Las cifras de un gráfico pueden estar acotadas por varias cosas a la vez: los filtros fijos de la página, los suyos propios, los componentes de filtro, los clics en otros gráficos, la exploración por niveles y los valores que recibe el informe. La consulta del gráfico los aplica todos, y el botón **Condiciones** los muestra según su origen.

![Los filtros de página acotan toda la página, incluidos los valores que ofrecen los componentes de filtro; los componentes de filtro, los clics, la exploración por niveles, los valores recibidos y los filtros propios del componente añaden sus condiciones; la consulta del componente las aplica todas juntas, y la lista Condiciones las agrupa en Vínculo, Filtro, Recibido, Página y Propio](./images/how-conditions-combine.svg)

## De dónde salen las condiciones

| Origen | Qué acota | Cómo lo deshace el lector | Aparece en |
| --- | --- | --- | --- |
| [Filtro de página](/documentation/Visualization/Size-Display/#page-filters) (**Configuraciones › Filtros** de la página) | Todos los componentes de la página, incluidas las listas de miembros de los componentes de filtro | No puede | **Página** |
| [Filtro de componente](/documentation/Analysis/Component-Level-Filtering/) (**Datos › Filtros**) | Solo ese componente, siempre | No puede | **Propio** |
| [Componente de filtro](/documentation/Visualization/Filters/) con **Origen de datos › Campo del modelo** | Los componentes marcados en sus **Componentes vinculados**. Un componente Fecha con **Filtrar todos los componentes** (predeterminado) filtra todos los que la fecha puede filtrar. | Cambiando o borrando el filtro | **Filtro** |
| [Clic en un gráfico](/documentation/Analysis/Cross-Filtering/) | Los **Componentes vinculados** de ese gráfico | Con otro clic, o con **Quitar** en **Condiciones** | **Vínculo** |
| [Exploración por niveles](/documentation/Analysis/Drill-down/) | El gráfico muestra el siguiente nivel del miembro del clic, y sus **Componentes vinculados** se filtran por ese miembro | Con **Subir un nivel** o con la ruta de exploración | **Vínculo**, sin **Quitar** |
| [Perforación](/documentation/Analysis/Drill-through/) o URL del informe | Los componentes del informe abierto cuyo modelo tiene el campo | No puede | **Recibido** |
| [Parámetro](/documentation/Analysis/Creating-Parameters/) | Nada: no añade ninguna condición. Los componentes que lo usan en su fórmula, título, texto o SQL del modelo vuelven a consultar los datos con el valor nuevo. | Cambiando el filtro vinculado al parámetro | No aparece |

Un valor que llega en la URL como `default_<filter>=…` es la selección inicial de ese componente de filtro; por eso aparece en **Filtro** y no en **Recibido**.

## Cómo se combinan

Todas las condiciones se aplican a la vez: una fila cuenta solo si las cumple todas. Un gráfico filtrado por *Channel es Online* (componente de filtro) y por un clic en *East China* muestra las ventas en línea de East China.

Los clics tienen su propia regla: con **Ctrl**+clic, los puntos de un mismo gráfico se combinan con OR y las selecciones de gráficos distintos, con AND. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/#clicking-rules).

Las condiciones sobre un mismo campo se acotan entre sí; ninguna sustituye a otra. Ocurre también cuando un filtro de componente y un componente de filtro usan el mismo campo:

| Filtro de componente (Propio) | Componente de filtro | El componente muestra |
| --- | --- | --- |
| Region es East China, South China | Region es East China, North China | East China |
| Region no es East China | Region es East China, South China | South China |
| Region no es East China | Region es East China | Sin datos |

Un componente de filtro no puede mostrar, por tanto, más de lo que deja pasar el filtro de componente. Para que los lectores elijan con libertad en un gráfico, quite el filtro de componente de ese campo o deje el gráfico fuera de los **Componentes vinculados** del filtro.

Los filtros de página están por encima de todo lo demás. Un filtro de página *Channel es Online* quita los demás canales de todos los componentes y de las listas de los componentes de filtro: el lector no puede elegir *In-Store*, y ninguna otra condición los recupera. Use un filtro de página para el ámbito para el que se hizo la página, como un país o el año fiscal en curso, y un componente de filtro para lo que deben elegir los lectores.

Al cambiar el valor de cualquier componente de filtro se anulan los clics en los gráficos de la página. La exploración por niveles se mantiene, junto con el filtrado que produce.

## Componentes de otro modelo

Un filtro o un clic llega a un componente de otro modelo de análisis a través de un nivel que coincida: por el nombre único o, si no, por el nombre visible, sin distinguir mayúsculas de minúsculas. Los miembros se comparan después por su nombre visible, así que ambos modelos tienen que mostrarlos igual. Una condición sin nivel que coincida no se aplica a ese componente. Si un clic no tiene ninguno, el componente no vuelve a consultar los datos y su lista **Condiciones** no muestra ningún vínculo. Los filtros de página de un modelo llegan del mismo modo a los componentes de otros modelos. Consulte [Análisis con varios modelos](/documentation/Analysis/Cross-Model/).

## Modo Aplicar

Si la página tiene un [Botón de filtros](/documentation/Visualization/Filter-Button/) con **Acción › Aplicar**, los cambios en los componentes de filtro esperan a que el lector haga clic en **Aplicar**. Los clics en gráficos, la exploración por niveles, la paginación y los cambios de pestaña siguen siendo inmediatos y usan los valores de filtro del último **Aplicar**. Al hacer clic en **Aplicar** se anulan los clics en los gráficos y se conservan los niveles alcanzados, igual que al cambiar un filtro en una página sin ese botón. Los filtros vinculados a un parámetro no esperan.

## Qué deshace cada botón

**Actualizar**, en la barra de herramientas del informe, y las acciones **Restablecer filtros** y **Borrar filtros** de un Botón de filtros, con el informe abierto o en vista previa:

| | **Actualizar** | **Restablecer filtros** | **Borrar filtros** |
| --- | --- | --- | --- |
| Componentes de filtro | Vuelven al valor inicial, incluidos los valores `default_` de la URL | Vuelven al valor inicial | Pasan a **Todos**. Las selecciones únicas obligatorias y los componentes Fecha modificados vuelven al valor inicial. |
| Clics en gráficos (Vínculo) | Se anulan | Se anulan | Se anulan |
| Niveles alcanzados | Vuelven al nivel superior | Se conservan | Se conservan |
| Cambios a la espera de **Aplicar** | Se descartan | Se aplican al restablecer | Se aplican al borrar |
| Filtros de componente (Propio) | Se conservan | Se conservan | Se conservan |
| Filtros de página | Se conservan | Se conservan | Se conservan |
| Valores recibidos | Se conservan | Se conservan | Se conservan |
| Caché del servidor | Se borra, y todos los componentes vuelven a consultar los datos | Se conserva | Se conserva |

Para deshacer una sola condición:

| Para quitar | Haga esto |
| --- | --- |
| Un clic en un gráfico | **Quitar**, junto al clic, en **Condiciones**, o clic de nuevo en el punto |
| Todos los clics en gráficos | **Quitar todos los vínculos**, en **Condiciones** |
| La selección de un filtro | **Borrar selecciones** (la goma), en la barra del filtro, o **×** en un Desplegable; en un componente Fecha, **Restablecer valor predeterminado** |
| Una exploración por niveles | **Subir un nivel**, o clic en un tramo anterior de la ruta de exploración |

## Leer la lista Condiciones

Sitúe el puntero sobre el componente y haga clic en el embudo con un número de su barra. La lista **Condiciones aplicadas a este componente** agrupa las condiciones en este orden y omite los grupos vacíos:

| Grupo | Contenido |
| --- | --- |
| **Vínculo** | Los clics en otros gráficos y los miembros en los que se ha profundizado en otros gráficos. Cada clic tiene **Quitar**; **Quitar todos los vínculos** los elimina todos. Los vínculos creados al profundizar no tienen **Quitar**. |
| **Filtro** | Los componentes de filtro de la página que filtran este componente |
| **Recibido** | Los valores de una perforación o de la URL |
| **Página** | Los filtros de página, cada uno con *Origen: Filtro definido en la configuración de la página* |
| **Propio** | Los filtros del propio componente |

Cada fila dice *Campo es valor* o *Campo no es valor*. Los rangos se escriben *Campo es 10,000 ~ 39,696*, con *≥* o *≤* si un extremo queda abierto; un Filtro de tabla jerárquica muestra los miembros seleccionados en cada nivel, por ejemplo *Family · Department es Drink · Beverages*. Una regla como *contiene* o un periodo relativo aparece como *Campo cumple una condición personalizada*, y *Campo es (ninguno)* significa que las condiciones de ese campo no han dejado ningún miembro. Sitúe el puntero sobre una fila para ver la condición completa y su procedencia, por ejemplo *Origen: Recibido del salto*.

Los parámetros y la exploración por niveles del propio gráfico no figuran en la lista; el nivel se ve en la ruta de exploración. Un componente vacío muestra *No hay datos con las condiciones de vínculo actuales* o *No hay datos con los filtros actuales*. Su barra sigue apareciendo al situar el puntero sobre él, y **Condiciones** abre la misma lista, donde se pueden quitar los vínculos.

Ver también: [Análisis exploratorio](/documentation/Analysis/Exploratory-Analysis/) · [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/) · [Crear parámetros](/documentation/Analysis/Creating-Parameters/)
