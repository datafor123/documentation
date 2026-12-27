---
source: d63945cbc2
title: Desplegable, Cuadro de lista, Grupo de botones y Radio / Casilla
description: Configure los cuatro filtros de lista, sus valores predeterminados (también periodos relativos en campos de tiempo), la exclusión de los miembros seleccionados, la búsqueda, la cascada y el evento Valor cambiado.
---

# Desplegable, Cuadro de lista, Grupo de botones y Radio / Casilla

Los cuatro filtros de lista muestran los miembros de un campo y filtran los componentes vinculados según lo que se seleccione. Los ajustes de **Datos** son los mismos en todos; cambia la forma de presentar los miembros.

| Componente | Cómo muestra los miembros | Búsqueda | Uso habitual |
| --- | --- | --- | --- |
| **Desplegable** | En una lista desplegable | Sí | Región, producto, tienda: muchos miembros en poco espacio. |
| **Cuadro de lista** | En una lista con desplazamiento | Sí | Una lista que conviene tener siempre a la vista, como Member Tier. |
| **Grupo de botones** | En una fila de botones | No | De dos a seis valores, como Online / Offline. |
| **Radio / Casilla** | Con botones de opción o casillas | No | Pocos valores en los que se vea con claridad cuáles están marcados. |

## Configurar los datos

1. Añada el filtro desde **Componentes › Filtros**.
2. En **Datos**, deje **Origen de datos › Campo del modelo**, compruebe el **Modelo de análisis** y elija el **Campo**.
3. Elija el **Valor predeterminado** (se explica a continuación), y si los lectores pueden seleccionar varios valores (**Selección múltiple**) y disponen de un elemento **Todos** (**Mostrar 'Todos'**).
4. En **Acciones › Interacciones**, marque los componentes en **Componentes vinculados**. El distintivo indica cuántos hay, por ejemplo **2 vinculados**.

![Ajustes de Datos de un Desplegable con el campo Region](./images/dropdown-data.png)

Para que el filtro dé valor a un parámetro en lugar de filtrar por un campo, elija **Origen de datos › Parámetro**. Consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/).

## Valor predeterminado

| Tipo | En un campo de tiempo (año, trimestre, mes, semana, día) | En cualquier otro campo |
| --- | --- | --- |
| **Fijo** | Los miembros que elija. | Los miembros que elija; si no elige ninguno, el filtro empieza en Todos. |
| **Relativo** | Un periodo como *Este mes*, *Último mes* o *Mismo mes del año pasado*, **Período más reciente** o una regla **Personalizado…** | El primer miembro (**Primero**) o el último (**Último**). |
| **Parámetro** | El valor actual de un parámetro (**Nombre del parámetro**). | Igual. |

Los periodos relativos se calculan de nuevo a partir de la fecha actual del lector cada vez que se abre o se actualiza el informe. Los componentes vinculados reciben un rango de fechas aunque la lista de miembros no se haya cargado todavía.

![Valores relativos que se ofrecen para un campo de mes](./images/dropdown-relative-default.png)

Los periodos disponibles dependen del nivel del campo:

| Nivel | Periodos |
| --- | --- |
| Año | Este año, Último año, El año anterior (el de hace dos años) |
| Trimestre | Este trimestre, Último trimestre, Mismo trimestre del año pasado |
| Mes | Este mes, Último mes, Mismo mes del año pasado, Mismo mes del trimestre pasado |
| Semana | Esta semana, Última semana |
| Día | Hoy, Ayer |

Después vienen **Período más reciente** y, al final, **Personalizado…**, donde se define **Actual** / **Atrás** / **Adelante**, un número y una unidad; por ejemplo, *12 meses atrás* para el mismo mes del año pasado. Consulte [Reglas personalizadas](/documentation/Analysis/Relative-Date-Filtering/#custom-rules).

### Periodo más reciente

**Período más reciente** selecciona el último periodo que tiene datos, por ejemplo el último mes cargado. Es lo adecuado cuando los datos llegan con retraso o una vez al mes: *Este mes* está vacío hasta que se cargan sus datos; *Período más reciente* siempre encuentra alguno.

- Un periodo tiene datos cuando las tablas de hechos del modelo contienen al menos una fila de ese periodo. Los que la tabla de fechas incluye por adelantado, como los meses que quedan hasta fin de año, se omiten. Si el modelo tiene varias tablas de hechos, basta una fila en cualquiera de ellas.
- Se respetan los filtros anteriores de la cascada y los permisos sobre los datos: con una tienda seleccionada en un filtro anterior, es el último mes con datos de esa tienda.
- Se elige por fecha, no por posición, así que sigue siendo el periodo más reciente aunque el campo esté en orden descendente u ordenado por una medida.
- El filtro comprueba los datos después de cargar la lista de miembros, por lo que la selección puede aparecer un momento más tarde que la lista.
- No se mueve con la fecha de hoy. Se busca otra vez cada vez que se abre el informe y al hacer clic en **Actualizar**, y así incorpora los datos recién cargados.
- Los campos de tiempo no ofrecen **Primero**, porque la fecha más antigua rara vez sirve como valor predeterminado. Los de hora, minuto y segundo conservan **Primero** y **Último**.
- Los informes anteriores que usaban **Último** en un campo de tiempo muestran ahora **Período más reciente**.

Si el periodo calculado no corresponde a ningún miembro de los datos, se aplica igualmente y aparece en rojo y tachado; consulte [Valores que ya no están en los datos](/documentation/Visualization/Filter-Subscriptions/#values-that-are-no-longer-in-the-data).

## Reglas de selección

- Con **Selección múltiple** desactivada se elige un solo valor. Si además **Mostrar 'Todos'** está desactivado, el filtro siempre tiene un valor: al vaciarlo toma el primer elemento.
- Con **Selección múltiple** y **Mostrar 'Todos'** activados, al marcar todos los miembros la selección se reduce a **Todos**.
- Los miembros que son números se ordenan como números: los meses se leen 1, 2 … 12 y no 1, 10, 11, 12, 2.
- Los miembros de fecha y hora se muestran sin la parte `00:00:00.0`.
- Un miembro con el nombre vacío aparece como **(En blanco)** y se puede seleccionar como cualquier otro.

## Excluir la selección

En un **Desplegable** o un **Cuadro de lista**, **Datos › Excluir selección** invierte el efecto: los miembros seleccionados se quitan de los componentes vinculados y queda todo lo demás. Sirve para casos como “todas las tiendas menos los outlets” o para dejar fuera los datos de prueba. Sin nada seleccionado, o con **Todos**, no se excluye nada. El filtro tiene el mismo aspecto que uno normal, así que indique en el título lo que hace, por ejemplo *Regions to leave out*. Al activar o desactivar la opción en un filtro que ya tiene una selección, los componentes vinculados vuelven a consultar los datos.

![Desplegable de Region con Excluir selección: Midwest y South están marcados y el gráfico Net sales by region muestra solo Northeast y West](./images/dropdown-exclude-selected.png)

## Búsqueda y listas largas

El Desplegable y el Cuadro de lista pueden mostrar un cuadro de búsqueda (**Estilo › Búsqueda**). La lista carga como máximo 1000 miembros; al escribir se busca en todos, en el servidor. Un miembro encontrado así conserva su nombre visible en el cuadro después de seleccionarlo, aunque no esté entre los 1000 primeros. Consulte [Listas de miembros largas](/documentation/Visualization/Filter-Subscriptions/#long-member-lists).

Al abrir la lista de un Desplegable de selección única, el cuadro de búsqueda contiene el nombre del miembro seleccionado, con todo el texto marcado: escriba para reemplazarlo o haga clic dentro para modificar una parte. La lista completa sigue visible hasta que empiece a escribir.

En un Cuadro de lista, la búsqueda filtra mientras se escribe (con un método de entrada, espera a que termine la composición) y el resultado vuelve al principio de la lista.

![Desplegable abierto con su cuadro de búsqueda](./images/dropdown-open.png)

## Interacciones y eventos

| Ajuste | Dónde | Efecto |
| --- | --- | --- |
| **Componentes vinculados** | Acciones › Interacciones | Los componentes que filtra este filtro. |
| **Filtrar en cascada otros filtros** | Acciones › Interacciones | Un solo interruptor que añade a Componentes vinculados todos los demás filtros del mismo modelo, salvo los que formarían un bucle y los vinculados a un parámetro. Consulte [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/). |
| **Valor cambiado** | Acciones (Desplegable, Cuadro de lista) | Una función de script, `changedEvent(value, old)`, que se ejecuta después de cambiar la selección. Un array vacío significa Todos. Consulte [Scripts de eventos](/documentation/Advanced/Event-Scripts-and-Custom-CSS/). |

![Interacciones de un Desplegable, con Filtrar en cascada otros filtros y Componentes vinculados](./images/dropdown-actions.png)

## Ajustes propios de cada componente

**Desplegable**
- La **×** del cuadro borra la selección, si está permitido vaciarla.
- **Alineación del contenido** y **Tamaño del control** mantienen fija la altura del cuadro al cambiar el tamaño del componente.

**Cuadro de lista**
- **Estilo › Cuadro de lista › Color de fondo seleccionado** (transparente de forma predeterminada) y **Color de fuente seleccionado**.
- Teclado: la lista es una sola parada del tabulador; las teclas de flecha, Inicio y Fin mueven el foco, y las filas que faltan se cargan al avanzar.
- Al abrirse el informe, la lista se desplaza hasta el valor seleccionado, por ejemplo un valor relativo *Ayer* muy abajo en una lista de días.

**Grupo de botones**
- Los grupos nuevos usan **Mismo tamaño**: botones de igual ancho, hasta seis por fila. Los nombres largos pueden quedar cortados; ensanche el componente o use un Desplegable.

**Radio / Casilla**
- La información emergente con el nombre completo aparece solo si el nombre está cortado.

Si un gráfico no responde al filtro, un valor aparece en rojo o no se encuentra un miembro, consulte [Diagnosticar un resultado inesperado](/documentation/Visualization/Filter-Subscriptions/#diagnose-an-unexpected-result).

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Fecha](/documentation/Visualization/Datepicker/) · [Filtrar por fechas relativas](/documentation/Analysis/Relative-Date-Filtering/)
