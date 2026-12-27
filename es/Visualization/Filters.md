---
source: d05b864109
title: Filtros
description: Elija un componente de filtro, vincúlelo a un campo del modelo o a un parámetro, defina los valores predeterminados y controle qué pueden restablecer o borrar los lectores.
---

# Filtros

Con los componentes de filtro, los lectores cambian lo que muestra un informe. Un filtro puede **filtrar los componentes vinculados por un campo del modelo** (por ejemplo, Region es East China) o **dar valor a un parámetro** que leen fórmulas, títulos y textos (por ejemplo, GrowthRate = 0.15).

![Página de informe con Fecha, Desplegable, Grupo de botones, Radio / Casilla (Member Tier) y Botón de filtros](./images/filters-page.png)

## Elegir un filtro

Todos los filtros están en **Componentes › Filtros**.

![Sección Filtros de la biblioteca de componentes](./images/filters-palette.png)

| Componente | Para qué sirve | Se puede vincular a un parámetro |
| --- | --- | --- |
| **Desplegable** | Selección única o múltiple en poco espacio, con búsqueda. | Sí |
| **Cuadro de lista** | Una lista siempre a la vista, con búsqueda y manejo con el teclado. | Sí |
| **Grupo de botones** | Pocos valores en forma de botones, como Online / Offline. | Sí |
| **Radio / Casilla** | Pocos valores con botones de opción o casillas. | Sí |
| **Filtro de tabla jerárquica** | Seleccionar miembros de una jerarquía, como Category › Subcategory › Product. | No |
| **Fecha** | Un solo periodo o un rango de fechas, fijo o relativo. | Sí, con **Filtrar por › Campo** |
| **Deslizador numérico** | Un rango de un campo numérico, o un valor numérico para un análisis de hipótesis. | Sí |
| **Paginación** | Recorrer los miembros de uno en uno con flechas. | No |
| **Buscar** | Escribir una palabra clave que se busca en los nombres de los miembros. | No |
| **Botón de filtros** | Restablecer o borrar todos los filtros, o aplicar varios cambios a la vez. | – |

Los informes antiguos pueden contener todavía los controladores de parámetros, el filtro de rango y los componentes de fecha separados de versiones anteriores. Siguen funcionando; para los filtros nuevos, use los componentes de la tabla.

## Campo del modelo o parámetro

Todos los filtros de lista, el componente Fecha y el Deslizador numérico empiezan por **Datos › Origen de datos**: **Campo del modelo** o **Parámetro**.

![Un filtro crea una condición para los componentes vinculados o da valor a un parámetro](./images/filter-data-source.svg)

- **Campo del modelo** filtra los componentes indicados en **Acciones › Interacciones › Componentes vinculados**: añade una condición a sus consultas.
- **Parámetro** escribe la selección en un parámetro del informe o global. No añade ninguna condición de filtro; solo vuelven a consultar los datos los componentes que usan el parámetro en su consulta, título o texto. Consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/).

Una condición que los lectores no deben cambiar, como *Country es Germany* en la página de un país, no necesita un componente de filtro: defínala como [filtro de página](/documentation/Visualization/Size-Display/#page-filters). Los componentes de filtro muestran entonces solo los miembros que la cumplen.

## Añadir un filtro

1. En **Componentes › Filtros**, haga clic en un mosaico y después en el lienzo, o haga doble clic en el mosaico para colocar el filtro en el siguiente hueco libre. El filtro nuevo usa el último modelo de análisis que se utilizó en la página.
2. En **Datos**, deje **Origen de datos › Campo del modelo** y elija el **Campo** (en Fecha, el **Campo de tiempo**).
3. En los filtros de lista, defina **Valor predeterminado**, **Selección múltiple** y **Mostrar 'Todos'**.
4. En **Acciones › Interacciones**, marque los destinos en **Componentes vinculados**. Active **Filtrar en cascada otros filtros** si los demás filtros del mismo modelo deben mostrar solo los valores que siguen disponibles.
5. Haga clic en **Vista previa** y pruebe una selección, un resultado vacío y la vuelta a los datos completos.

## Valores predeterminados

| Valor predeterminado | Disponible en | Comportamiento |
| --- | --- | --- |
| **Fijo** | Filtros de lista, Filtro de tabla jerárquica, Paginación, Fecha | Los miembros o fechas que elija. Sin ninguno, el filtro empieza en Todos. |
| **Relativo** | Filtros de lista, Fecha | En un campo de año, trimestre, mes, semana o día: un periodo como *Último mes*, calculado a partir de la fecha actual del lector cada vez que se abre el informe (consulte [Filtrar por fechas relativas](/documentation/Analysis/Relative-Date-Filtering/)), o **Período más reciente**, el último que tiene datos. En los demás campos, el **Primero** o el **Último** miembro. |
| **Todas (sin filtro)** | Fecha | Sin condición de fecha. Es el valor de los componentes Fecha nuevos. |
| **Parámetro** | Filtros de lista, Fecha | El valor actual de un parámetro. |

Si un filtro se queda sin selección, por ejemplo porque otro en cascada le ha quitado el último valor, filtra según lo que muestra: con selección múltiple o con **Mostrar 'Todos'** no filtra nada, y con una selección única obligatoria toma el primer elemento.

## Qué pueden hacer los lectores

| Acción | Dónde | Efecto |
| --- | --- | --- |
| **Borrar selecciones** | Barra del filtro (icono de goma), al situar el puntero encima | Pone el filtro en Todos. No se ofrece en una selección única obligatoria. |
| **Restablecer valor predeterminado** | Barra de Fecha, en modo de vista | Devuelve la fecha al valor que tenía al abrir la página. |
| **×** | Dentro de un Desplegable | Borra la selección. |
| **Actualizar** | Barra de herramientas del informe | Devuelve todos los filtros a su valor inicial y anula los vínculos y la exploración por niveles. |
| **Restablecer filtros** / **Borrar filtros** / **Aplicar** | [Botón de filtros](/documentation/Visualization/Filter-Button/) | Restablece o borra todos los filtros, o aplica varios cambios a la vez. |
| **Condiciones** | Barra del gráfico (icono de embudo con un número) | Muestra todas las condiciones aplicadas a ese gráfico, agrupadas por su origen. |

![Barra del filtro con Borrar selecciones](./images/filter-toolbar-clear.png)

Un valor recibido en la URL del informe como `default_<component title or id>=value1;value2` se aplica en la primera carga y tiene prioridad sobre los valores predeterminados Relativo, Período más reciente, Primero y Último. **Actualizar** vuelve a él.

## Listas largas y valores que faltan

Los filtros de lista cargan como máximo 1000 miembros (para buscar en todos, escriba en el cuadro de búsqueda). Un valor guardado que ya no está en los datos se sigue aplicando y aparece en rojo y tachado. Consulte [Listas de miembros largas](/documentation/Visualization/Filter-Subscriptions/#long-member-lists) y [Valores que ya no están en los datos](/documentation/Visualization/Filter-Subscriptions/#values-that-are-no-longer-in-the-data).

Si un gráfico no reacciona o está vacío, o si un valor aparece en rojo, siga los pasos de [Diagnosticar un resultado inesperado](/documentation/Visualization/Filter-Subscriptions/#diagnose-an-unexpected-result).

## Diseño

- **Estilo › Título › Posición**: **Arriba** o **Izquierda**, en Desplegable, Grupo de botones, Radio / Casilla, Buscar, Fecha y Paginación. Cuadro de lista, Filtro de tabla jerárquica y Deslizador numérico muestran siempre el título arriba. Un título a la izquierda ocupa como máximo la mitad del ancho y, si es más largo, termina en puntos suspensivos.
- Desplegable y Fecha tienen un cuadro de entrada de altura fija, que depende del tamaño de la fuente y ya no se estira con el componente. Si el componente es más alto, **Estilo › Contenido › Alineación del contenido** (Arriba / Centro / Abajo) sitúa el cuadro dentro de él; **Tamaño del control** (Compacto / Estándar / Amplio) define su relleno. En el editor, estos componentes no se pueden hacer más bajos que el cuadro.
- Los filtros nuevos empiezan con el título arriba y Alineación del contenido en **Arriba**. Los de informes creados antes de la 10.00 conservan el título a la izquierda, y su cuadro queda donde estaba el texto: en el centro en Fecha y en un Desplegable de selección única, y arriba en un Desplegable de selección múltiple.
- Los filtros nuevos tienen un tamaño acorde con su tipo, por ejemplo Desplegable 240×60, Fecha 320×48, Cuadro de lista 200×240 y Botón de filtros 120×40.

## Temas relacionados

- [Desplegable, Cuadro de lista, Grupo de botones y Radio / Casilla](/documentation/Visualization/List-Box/)
- [Fecha](/documentation/Visualization/Datepicker/) · [Deslizador numérico](/documentation/Visualization/Number-Range-Filter/) · [Filtro de tabla jerárquica](/documentation/Visualization/Hierarchy-Table-Filter/) · [Búsqueda y paginación](/documentation/Visualization/Search-and-Paginate/) · [Botón de filtros](/documentation/Visualization/Filter-Button/)
- [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/)
- [Cómo se combinan filtros, clics, niveles y parámetros](/documentation/Analysis/How-Conditions-Combine/): qué muestra un gráfico cuando se aplican varias condiciones y qué deshace cada botón
- [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/), para las condiciones propias de un solo gráfico
