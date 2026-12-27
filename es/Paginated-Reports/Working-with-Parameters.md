---
source: 3299abd9e0
title: Trabajar con parámetros
description: "Guía práctica de los parámetros de un informe: cómo se decide un valor, cuándo usar Manual, Datos, Global o Usuario, qué hace el valor predeterminado currentUser y por qué no es un filtro de seguridad, y qué configuración conviene en los casos habituales."
---

# Trabajar con parámetros

Un parámetro es un valor que se elige antes de generar las páginas: un periodo, una lista de regiones, un número de pedido. Esta página ayuda a decidir de dónde debe tomar su valor cada parámetro. La lista completa de propiedades, la sintaxis SQL y las reglas del visor están en [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/#parameters).

:::: tip En pocas palabras
- El **Origen del valor** decide cómo se da valor al parámetro: se escribe (**Manual**), se elige en una lista desplegable (**Datos** o **Global**) o no hay que hacer nada, porque es el usuario con la sesión iniciada (**Usuario**).
- El **Valor predeterminado** es solo el valor inicial. Con `currentUser`, el parámetro empieza con el nombre de quien lee el informe, que lo puede cambiar.
- Para limitar las filas al usuario con la sesión iniciada, de modo que nadie vea las de otra persona, ponga el **Origen del valor** en **Usuario**; el valor predeterminado `currentUser` no sirve para eso.
::::

## Cómo se decide un valor

![El valor de un parámetro procede de uno de cuatro orígenes definidos en el diseñador, se decide al generar el informe en un orden fijo (primero un valor de usuario impuesto, después un valor recibido, después el predeterminado y por último la comprobación de obligatorio) y se usa en los filtros de los conjuntos de datos de modelo, en los marcadores de SQL, en el texto de la página y en las opciones de otros parámetros](./images/parameter-value-sources.svg)

Cada vez que se genera el informe (en el visor, en una exportación, en una suscripción o desde un enlace), el valor de cada parámetro se decide en este orden:

1. **Valor de usuario impuesto.** Un parámetro con el origen **Usuario**, o uno oculto cuyo valor predeterminado es `currentUser`, toma el valor del usuario con la sesión iniciada. Lo que llegue de fuera se ignora.
2. **Valor recibido.** El del panel de parámetros, la URL (`p_name=…`), una perforación o una suscripción. Un valor que el lector borra cuenta como recibido y vacío: significa “sin filtro”, y no se vuelve a poner el predeterminado.
3. **Valor predeterminado.** El del informe; si un parámetro **Global** no lo tiene, el del parámetro global.
4. **Comprobación de obligatorio.** Un parámetro obligatorio que sigue vacío detiene el informe. Uno opcional no filtra nada: los filtros de los conjuntos de datos de modelo que lo usan se omiten, y en SQL su condición se encierra entre `[[ … ]]`.

## Elegir de dónde salen los valores

Con los conjuntos de datos de modelo casi nunca hay que elegir: haga clic en **+** junto a **Parámetros**, elija el campo por el que quiere filtrar, y el parámetro se crea con sus opciones y sus filtros. Consulte [Añadir un parámetro](/documentation/Paginated-Reports/Datasets-and-Parameters/#add-a-parameter). En los demás casos, haga clic en un parámetro en la pestaña **Datos** y elija una de las cuatro opciones de **Origen del valor** en el panel de propiedades. Al cambiar de opción se borra la configuración de la anterior.

| Opción | Qué ve quien lee el informe | Indicada para |
| --- | --- | --- |
| **Manual** | Un cuadro para escribir; un selector de fecha para las fechas; **Todos / Sí / No** para los sí/no. | Valores sin una lista fija, o con una lista demasiado larga para elegir en ella. |
| **Datos** | Una lista desplegable con los valores de un campo de un conjunto de datos de este informe. | Una lista propia de este informe: regiones, familias de productos, tiendas. |
| **Global** | Una lista desplegable con los valores de un parámetro global de la gestión de parámetros. | Una lista que comparten muchos informes y que un administrador mantiene en un solo lugar. |
| **Usuario** | Nada; el parámetro está oculto. | Filtrar según quién lee: nombre de usuario, departamento, roles. |

### Manual: el valor se escribe

Es la opción adecuada cuando una lista sería inútil o imposible:

- **Texto de búsqueda**: parte del nombre de un cliente o de un producto, `where customer_name like '%${keyword}%'`.
- **Códigos**: un número de pedido, de contrato o de empleado. Hay demasiados para una lista, y quien busca uno ya lo conoce.
- **Umbrales**: un **Número**, como “importe superior a” o “los N primeros”, `where amount > #{minAmount}`.
- **Fechas**: un parámetro de tipo **Fecha** tiene siempre un selector de fecha, y su valor predeterminado puede ser una fecha relativa.
- **Interruptores**: un **Sí/No**, como “incluir los pedidos cancelados”.
- **Valores ocultos**: parámetros que se completan desde una URL, una perforación o una suscripción, y que nadie escribe.

![Parámetro con el origen del valor en Manual. La nota dice: Se escribe al visualizar; sin lista de opciones](./images/parameter-source-manual.png)

Si el valor pertenece a un conjunto conocido y limitado (regiones, departamentos, categorías, años), no use Manual: un error al escribir da un informe vacío. Con **Datos** o **Global**, el valor se elige en una lista.

### Datos: una lista tomada del propio informe

Elija el **Conjunto de datos**, el campo **Valor guardado** (el valor que filtra, por ejemplo un código) y, si quiere, un campo en **Se muestra como** (lo que se lee, por ejemplo un nombre). El cuadro **Valor predeterminado** ofrece entonces las mismas opciones.

![Parámetro region con el origen del valor en Datos: conjunto de datos Larkwood Retail Sales, valor guardado Store › Geography › Region, Se muestra como, Selección múltiple marcada y el cuadro Valor predeterminado](./images/parameter-source-dataset.png)

Un parámetro creado a partir de un campo del modelo recibe este origen automáticamente. Para una cascada de país a ciudad, haga que las opciones de la ciudad lean el parámetro del país y deje este por encima del de la ciudad en la lista.

### Global: una lista común a varios informes

Elija un parámetro global de la gestión de parámetros, que en la consola está en **Herramientas › Parámetros** (consulte [Crear parámetros](/documentation/Analysis/Creating-Parameters/#global-parameters)). El parámetro del informe toma su tipo, sus opciones aparecen debajo del selector y, si **Valor predeterminado** está vacío, vale el predeterminado global. Un cambio en la lista de la gestión de parámetros llega a todos los informes que la usan.

![Origen del valor en Global, con el selector Elija un parámetro global de la gestión de parámetros y el cuadro Valor predeterminado](./images/parameter-source-global.png)

Si después se elimina el parámetro global o se le cambia el nombre, el panel indica *No existe en la gestión de parámetros; no tiene efecto al visualizar*.

### Usuario: filtrar según quién lee

Elija una variable del sistema; de entrada está seleccionada `system.username`. El parámetro tiene siempre el valor de quien lee el informe, no aparece en el visor e ignora los valores que lleguen por una URL, una perforación o una suscripción. Las descargas en segundo plano usan el valor de quien las inicia; las suscripciones, el de su propietario, salvo con **Parámetros por persona**, donde se usa el nombre de usuario de cada destinatario.

![Parámetro con el origen del valor en Usuario, la variable del sistema system.username, la nota Toma el valor del usuario conectado; oculto en el visor, los valores de la URL se ignoran, y Su valor actual: admin](./images/parameter-source-user.png)

```sql
select order_id, customer, amount
from orders
where salesperson = #{login_user}
```

Otras variables útiles son `system.dept`, `system.company` y `system.business-roles-array`. Con **Selección múltiple** marcada, una variable con varios valores se convierte en una lista, y `where role in (#{my_roles})` funciona. Todas las variables están en [Crear parámetros](/documentation/Analysis/Creating-Parameters/#system-variables).

## Valores predeterminados

El **Valor predeterminado** es el que tiene el parámetro al abrir el visor y el que se usa cuando no se recibe ninguno. Debe ser del tipo del parámetro; si no lo es, aparece en rojo.

- **Valores fijos**: un número, un texto, una fecha como `2026-01-31` o varios valores con **Selección múltiple**.
- **Fechas relativas** en los parámetros de fecha, como `firstDayOfMonth` o `yesterday`, calculadas el día en que se abre o se genera el informe. Con la pareja `firstDayOfLastMonth` / `lastDayOfLastMonth`, una suscripción mensual abarca siempre el mes anterior. Todas las palabras clave están en [Fechas relativas](/documentation/Paginated-Reports/Datasets-and-Parameters/#relative-dates).
- **`currentUser`** en los parámetros de texto y de lista, que se explica a continuación.

![Parámetro de rango de fechas con la lista Predeterminado · desde abierta: Hoy · today, Ayer · yesterday, Lunes de esta semana · firstDayOfWeek y otras](./images/parameter-default-relative-dates.png)

### currentUser es un valor inicial, no un filtro

En un parámetro de tipo **Texto**, la lista **Valor predeterminado** ofrece `currentUser`, el nombre de usuario de quien lee el informe. Es adecuado para “primero mis filas, pero quiero poder ver otras”: un informe de ventas se abre con los pedidos de quien lo lee, y un gerente escribe el nombre de alguien de su equipo para ver los suyos.

Como el valor se puede reemplazar, `currentUser` no protege nada.

:::: warning Limitar las filas a quien lee el informe
Cuando un parámetro visible con el valor predeterminado `currentUser` alimenta un conjunto de datos, el diseñador advierte que se puede cambiar por otro usuario. Para que cada persona vea solo sus filas, ponga **Origen del valor** en **Usuario** (`system.username`). Lo que cada persona puede ver se sigue decidiendo en la seguridad a nivel de fila del modelo y en los permisos de la base de datos.
::::

| Configuración | ¿Se puede cambiar al leer? | Cuándo usarla |
| --- | --- | --- |
| **Manual**, valor predeterminado `currentUser` | Sí | De entrada, las filas propias; ver las de otros está permitido. |
| **Usuario**, `system.username` | No | Cada persona debe ver solo sus filas. |
| **Manual**, valor predeterminado `currentUser`, oculto | No | Informes antiguos. Funciona como **Usuario**; en los parámetros nuevos, use **Usuario**. |

## En el visor

El visor muestra todos los parámetros que no están ocultos, en el orden de la lista del diseñador y con sus valores predeterminados. Para aplicar otros valores, se cambian y se hace clic en **Ver**.

![Panel de parámetros del visor con Product family abierto: Seleccionar todo y Borrar arriba en la lista, y las opciones Drink, Food y Non-Consumable; el resumen de filtros de la página indica Product family: Todos](./images/viewer-parameter-list.png)

Un periodo se elige en un solo control, con **Este mes**, **Trimestre pasado** y otros rangos listos junto al calendario:

<img src="./images/viewer-date-range.png" alt="Selector de rango de fechas del visor: Esta semana, Semana pasada, Este mes, Mes pasado, Este trimestre, Trimestre pasado, Este año y Año pasado junto a un calendario de dos meses" width="640" />

Una lista vacía muestra **Todos** y no filtra. Ponga en la página un bloque de texto con `{_filters}` (el diseñador añade uno con el primer parámetro) para que las páginas impresas y exportadas indiquen con qué filtros se generaron. El límite de 1000 opciones, las cascadas y los valores que no están entre las opciones se explican en [Cómo se comportan los valores en el visor](/documentation/Paginated-Reports/Datasets-and-Parameters/#how-values-behave-in-the-viewer).

## Configuraciones habituales

| Para… | Tipo | Origen del valor | Valor predeterminado |
| --- | --- | --- | --- |
| Buscar por parte de un nombre | Texto | Manual | vacío |
| Consultar un pedido o un contrato | Texto | Manual | vacío, **Obligatorio** |
| Fijar un umbral o “los N primeros” | Número | Manual | un número razonable |
| Elegir un periodo | Fecha, **Rango de fechas** | Manual | `firstDayOfMonth` y `today` |
| Elegir una o varias regiones de este informe | **Selección múltiple** | Datos | vacío (todas) |
| Elegir en una lista común a toda la empresa | Texto, con o sin **Selección múltiple** | Global | vacío (el predeterminado global) |
| Ver los pedidos propios y ningún otro | Texto | Usuario, `system.username` | ninguno |
| Empezar por los pedidos propios y poder ver los de otros | Texto | Manual | `currentUser` |
| Ver los datos del propio departamento | Texto | Usuario, `system.dept` | ninguno |

## Temas relacionados

- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Crear parámetros](/documentation/Analysis/Creating-Parameters/) (parámetros globales y variables del sistema)
