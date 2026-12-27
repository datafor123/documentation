---
source: d569e67e6c
title: Conjuntos de datos y parámetros
description: "Conjuntos de datos de modelo y SQL, sintaxis #{} y ${} de los parámetros en SQL, cómo filtran los parámetros, de dónde salen sus valores, fechas relativas predeterminadas, listas de opciones, cascadas, parámetros ocultos y marcadores que se pueden poner en el texto."
---

# Conjuntos de datos y parámetros

Un informe paginado obtiene sus filas de los **conjuntos de datos**, y quien lo lee las acota con los **parámetros**. Un parámetro no filtra nada por sí solo: los conjuntos de datos de modelo llevan **filtros** que leen el valor del parámetro, y los de SQL contienen marcadores `#{parameter}`. Un mismo parámetro puede servir para varios conjuntos de datos.

## Conjuntos de datos

Los conjuntos de datos están en la pestaña **Datos**, debajo de los parámetros; con **+** se añade uno. Los de modelo llevan el nombre del modelo, y los de SQL, el de la conexión. Con un clic en un conjunto de datos se contrae o se despliega su árbol de campos. Cada fila tiene botones para editarlo y eliminarlo, y los de SQL también **Ejecutar**, que obtiene los campos y unas filas de ejemplo. La tabla o la tabla cruzada del informe, la lista de opciones de un parámetro y los campos del encabezado o del pie indican de qué conjunto de datos leen. Un conjunto de datos en uso no se puede eliminar; el mensaje nombra los elementos que lo usan.

![Cuadro de diálogo Añadir conjunto de datos: Tipo, con Conjunto de datos de modelo y Conjunto de datos SQL, y el modelo de análisis](./images/dataset-dialog-model.png)

### Conjunto de datos de modelo

Un conjunto de datos de modelo lee un **modelo de análisis** con el mismo motor que los gráficos de los paneles. Al elegir el modelo, el árbol de campos muestra sus dimensiones (con jerarquías, niveles y atributos), sus medidas y sus medidas calculadas. No hay que escribir ninguna consulta: el diseñador la forma con los campos que se colocan en el informe, y el conjunto de datos devuelve una fila por cada combinación de los campos de dimensión en uso.

- La seguridad a nivel de fila y los permisos del modelo se aplican a quien genera el informe.
- Los niveles de una jerarquía de fechas llegan como texto, por ejemplo `2025`, `2025-Q3`, `2025-08` o `2025-08-15`.
- Las medidas conservan la agregación del modelo. El informe puede volver a totalizar las sumas y los recuentos; los promedios, los recuentos distintos y las medidas calculadas deben totalizarse con **Calculado por el modelo** (consulte [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/#totals)).
- Es adecuado para resúmenes. El conjunto de datos se calcula y se mantiene en memoria como un solo resultado, y exporta 100.000 filas como máximo; los listados de detalle largos van mejor en un conjunto de datos SQL.
- Necesita el complemento de paneles en el servidor; sin él, el cuadro de diálogo indica *Visualizer no está instalado; los conjuntos de datos de modelo no están disponibles*.

#### Filtros

La forma más rápida de filtrar es un [parámetro creado a partir de un campo](#add-a-parameter), que filtra todos los conjuntos de datos de modelo del informe que tengan ese campo. La tabla **Filtros** del cuadro de diálogo del conjunto de datos muestra esas condiciones y admite otras, con valores fijos o con parámetros:

| Filtro | Valor | Comportamiento |
| --- | --- | --- |
| **Es uno de** | Nombres de miembros fijos, o un parámetro | Conserva los miembros indicados. Los nombres deben coincidir exactamente. Sirve igual para niveles de texto y de número. |
| **Rango de fechas** | Inicio y Fin, cada uno con una fecha o un parámetro | Conserva los días entre las dos fechas, ambas incluidas; uno de los extremos puede quedar vacío. |

Un filtro cuyo parámetro no tiene valor se omite: un parámetro opcional vacío significa “sin filtro”, no “sin filas”.

Un rango de fechas abarca días completos, desde el comienzo del primero hasta el final del último, en la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino.

### Conjunto de datos SQL

Un conjunto de datos SQL ejecuta el SQL que usted escribe sobre una **conexión de base de datos** de **Conexión de datos**. **Ejecutar** lo lanza con los valores actuales de los parámetros y muestra los campos y unas filas de ejemplo; los nombres de los campos son los de las columnas del resultado.

![Conjunto de datos SQL con una condición sobre #{startDate} y otra opcional sobre #{regions}, la ayuda de sintaxis bajo el SQL, los campos de valor de los dos parámetros y el botón Ejecutar](./images/dataset-dialog-sql.png)

```sql
select region, city, order_date, amount
from sales
where order_date >= #{startDate}
  [[ and region in (#{regions}) ]]
```

Los parámetros se escriben igual que en las vistas SQL de un modelo:

| Sintaxis | Qué ocurre | Cuándo usarla |
| --- | --- | --- |
| `#{name}` | Parámetro preparado: se reemplaza por `?` y se vincula con el tipo del parámetro. Uno de selección múltiple se expande a `?, ?, ?`, así que `in (#{regions})` funciona. Va sin comillas. | Casi siempre: fechas, números, textos, listas. |
| `'${name}'` | Reemplazo de texto dentro de unas comillas que escribe usted. Las comillas simples del valor se duplican, y los valores con barra invertida se rechazan. Varios valores se convierten en `a','b`, así que `in ('${regions}')` funciona; sin valor queda una cadena vacía. | Para formar parte de una cadena, por ejemplo `like '${prefix}%'`. |
| `${name}` sin comillas | Un número se escribe tal cual en el SQL (uno negativo, como `(-5)`); cualquier otro valor se vincula como `#{name}`. | Informes escritos para una versión anterior y operaciones aritméticas como `time_id = ${t}`. |

Si el SQL usa un parámetro que el informe todavía no tiene, aparece en **Parámetros** como *Usados en SQL, aún sin definir*; haga clic en él para crearlo.

Al guardar se comprueban estas reglas. Si no se cumple alguna, el informe se guarda, pero no se puede abrir en el visor hasta que se corrija:

- Un parámetro solo puede ocupar el lugar de un valor. Ninguna de las dos sintaxis reemplaza un nombre de tabla o de columna, y no se admite un parámetro escrito justo después de `order by` o `group by`, o seguido de `asc`/`desc`.
- `#{name}` entre comillas no se admite.
- Todos los parámetros usados deben estar definidos en el informe; si un nombre difiere solo en mayúsculas o minúsculas, el mensaje indica la forma correcta.
- La instrucción debe ser un único `select` de solo lectura: sin `select … into`, sin `for update` y, para quien no es administrador, sin funciones que lean o escriban archivos del servidor o que se ejecuten en otras bases de datos. Además, la consulta se ejecuta en una transacción de solo lectura que después se revierte.
- Los parámetros dentro de comentarios no cuentan, y `[[ ]]` entre comillas o en un comentario es texto normal.

Encierre una condición entre `[[ … ]]` para que se omita cuando alguno de sus parámetros no tenga valor. Sin los corchetes, un parámetro `#{}` vacío se vincula como `NULL`, y `region in (NULL)` no devuelve ninguna fila.

Un parámetro de selección múltiple se vincula con el tipo de su campo de opciones: si las opciones proceden de una columna de enteros, `in (#{storeIds})` compara enteros. Si el conjunto de datos de las opciones está sin ejecutar, el diseñador lo ejecuta una vez en segundo plano para conocer los tipos de sus campos.

**Bases de datos.** Los conjuntos de datos SQL están probados con PostgreSQL (y Greenplum), MySQL, SQL Server, Oracle, ClickHouse y, desde la versión 11.00, BigQuery, Databricks y Vertica. En todas ellas los parámetros de fecha y de fecha y hora se vinculan como fechas, así que `order_date >= #{startDate}` no necesita conversión. Un punto y coma al final se quita antes de ejecutar la consulta, y en una conexión de SQL Server se aceptan nombres entre corchetes, como `[Order Date]`. Los valores que un controlador devuelve en un tipo propio (matrices, tuplas) llegan como texto.

**Fechas en los resultados.** **Ejecutar**, las filas de ejemplo del lienzo y las listas de opciones muestran las fechas como `yyyy-MM-dd` y las fechas con hora como `yyyy-MM-dd HH:mm:ss` (con `.SSS` si el valor tiene milisegundos). En el informe, una columna de fecha sin **Formato** se imprime de la misma manera; para imprimirla de otra, dele un patrón de fecha como `dd.MM.yyyy` o `MMM yyyy`. Una dimensión de fecha de una tabla cruzada se imprime como `yyyy-MM-dd`, o con la hora si alguno de sus valores la tiene. Las fechas siguen siendo fechas: la ordenación, las comparaciones y las celdas de fecha de Excel usan el valor, no el texto.

**Permisos.** Escribir SQL es una acción con privilegios:

- Para añadir un conjunto de datos SQL, cambiar su SQL o su conexión, o ejecutarlo en el diseñador, hace falta el permiso de *SQL nativo* sobre la conexión, es decir, el permiso para administrarla. La lista de conexiones del cuadro de diálogo solo muestra aquellas en las que usted puede escribir SQL. Un conjunto de datos SQL que no puede editar permanece sin cambios en el informe, y el resto del informe sí se puede editar.
- Hacer menos estricto un parámetro del que depende un conjunto de datos SQL (por ejemplo, mostrar un parámetro oculto cuyo valor predeterminado es `currentUser`) equivale a cambiar ese SQL.
- A quien lee el informe le bastan el permiso de lectura sobre el informe y el permiso para ver la conexión. Sin este, el panel de parámetros indica *sin acceso a la conexión de datos*.
- Un error de SQL aparece como *Dataset X failed:* seguido de la primera línea del mensaje de la base de datos, con una indicación cuando los tipos no coinciden (un texto vinculado a una columna numérica, un valor sí/no vinculado a una columna 0/1).
- De un conjunto de datos SQL se pueden exportar hasta 200.000 filas.

### Cuando desaparecen campos

Si asigna otro conjunto de datos a una tabla o tabla cruzada, o cambia el modelo, el cubo o el SQL de un conjunto de datos, el diseñador muestra primero los campos que usa el informe y que el nuevo conjunto de datos no tiene. **Conservar campos** los deja en su sitio, marcados en rojo en el lienzo, en el esquema y en las listas de campos, para que los reemplace uno a uno. **Quitar estos campos** los elimina de la tabla, la tabla cruzada, el encabezado y el pie. Al guardar, los campos que faltan en un conjunto de datos de modelo aparecen como advertencias y se omiten en la consulta, así que el resto del informe se sigue generando.

## Parámetros

Los parámetros están al principio de la pestaña **Datos**, con su etiqueta y su tipo. Haga clic en uno para editarlo en el panel de propiedades.

### Añadir un parámetro

Haga clic en **+**, junto a **Parámetros**, y responda a *¿Filtrar por qué campo?*:

<img src="./images/parameter-add-by-field.png" alt="El botón + junto a Parámetros abre el cuadro ¿Filtrar por qué campo?, con una lista de campos en la que se puede buscar y Parámetro manual al final" width="420" />

- **Un campo como Region** crea un parámetro de selección múltiple cuyas opciones son los miembros del campo.
- **Un campo de fecha** crea un rango de fechas: dos parámetros, por ejemplo `date_from` y `date_to`, que se eligen en un único selector de rango.
  <img src="./images/parameter-date-range.png" alt="Propiedades de un parámetro de rango de fechas: Selección en Rango de fechas, con Predeterminado · desde y Predeterminado · hasta" width="300" />

- **Parámetro manual** crea uno vacío. Úselo para conjuntos de datos SQL, textos de búsqueda y umbrales.

Un parámetro creado a partir de un campo filtra **todos** los conjuntos de datos de modelo del informe que tienen ese campo, también los que se añadan después; el diseñador indica cuáles. Cada campo tiene un solo parámetro: si vuelve a elegir el campo, se selecciona el que ya existe. En el árbol, el menú contextual de un campo hace lo mismo con **Filtrar por parámetro** o **Filtrar por parámetros de rango de fechas**:

![Menú contextual del campo Region: Añadir como columna, Filtrar por parámetro](./images/designer-field-context-menu.png)

### Propiedades de un parámetro

<img src="./images/designer-parameter-props.png" alt="Parámetro region: Nombre, Etiqueta, Origen del valor en Datos con Larkwood Retail Sales y el valor guardado Store › Geography › Region, Se muestra como, Selección múltiple, Valor predeterminado, Obligatorio, Ocultar en el panel de parámetros y Filtra, con Region del campo de opciones y Filtrar un campo" width="300" align="right" />


| Propiedad | Significado |
| --- | --- |
| **Nombre** | Se usa en `#{name}`, `${name}`, `{name}`, las URL (`p_name`) y las listas. Letras, dígitos y guiones bajos; empieza por una letra. Un nombre nuevo se aplica al salir del campo o presionar **Enter**, y cambia también en todas las referencias (filtros de conjuntos de datos, SQL, texto, campos del encabezado y del pie). |
| **Etiqueta** | Lo que se ve en el panel de parámetros y en `{_filters}`. |
| **Tipo** | **Texto**, **Número**, **Fecha**, **Fecha y hora** o **Sí/No**. Aparece cuando el tipo no se deduce del campo o del origen. Al cambiarlo, se borra el valor predeterminado que ya no encaje. |
| **Selección múltiple** | Se pueden elegir varios valores. |
| **Selección** | Para fechas: **Fecha única** o **Rango de fechas**, con inicio y fin. Un rango son dos parámetros, `<name>_from` y `<name>_to`, cada uno con su valor predeterminado (**Predeterminado · desde**, **Predeterminado · hasta**); en el SQL se usan por separado, cada uno con su nombre. |
| **Valor predeterminado** | El valor que se usa cuando no se pasa ninguno. Debe ser del tipo del parámetro; si no, el informe se guarda, pero no se puede abrir en el visor hasta que se corrija. Las fechas admiten una fecha relativa (se explican más abajo) o una fija como `2026-01-31`; el texto admite `currentUser`; si hay opciones, se elige entre ellas. |
| **Obligatorio** | El informe no se genera hasta que el parámetro tiene un valor. Se comprueba en el visor y de nuevo en el servidor para vistas previas, exportaciones y suscripciones. |
| **Ocultar en el panel de parámetros** | El parámetro no se muestra. Su valor viene de la URL (`p_name`), de una suscripción o del valor predeterminado, y no aparece en `{_filters}`. Un parámetro oculto y obligatorio sin valor predeterminado da una advertencia al validar. |
| **Origen del valor** | De dónde salen las opciones; se explica más abajo. |
| **Filtra** | Los campos del modelo que filtra este parámetro. **Filtrar un campo** añade otro, por ejemplo cuando dos modelos llaman de forma distinta a lo mismo; **×** lo quita. Un rango de fechas filtra campos de fecha. |

<br clear="all" />

Al eliminar un parámetro que todavía se usa, aparece antes la lista de referencias. Al guardar, una advertencia señala los parámetros que no usa ningún conjunto de datos, texto ni campo.

### Origen del valor

| Opción | Qué ve quien lee el informe |
| --- | --- |
| **Manual** | Un campo para escribir el valor. Las fechas, con o sin hora, tienen siempre un selector de fecha. |
| **Datos** | Una lista desplegable con los valores de un conjunto de datos: **Conjunto de datos**, **Valor guardado** (el campo cuyo valor se pasa) y, si se quiere, **Se muestra como** (el campo que se ve). |
| **Global** | Un parámetro de la gestión de parámetros (**Herramientas › Parámetros**). Su valor predeterminado y sus opciones se usan cuando el informe no define los suyos; si el parámetro global es de tipo consulta, se ejecuta su SQL de solo lectura (la primera columna es el valor; la segunda, la etiqueta). |
| **Usuario** | Una variable del sistema, siempre con el valor del usuario con la sesión iniciada. El parámetro no aparece en el visor, y los valores que lleguen por una URL, una solicitud o una suscripción se ignoran: nadie puede hacerse pasar por otra persona. Las descargas en segundo plano usan el valor de quien las inicia; las suscripciones, el de su propietario, salvo con **Parámetros por persona**, donde se usa el nombre de usuario de cada destinatario. |

Para limitar los datos a la persona que ve el informe, use **Usuario**. Un parámetro visible con el valor predeterminado `currentUser` solo *propone* el nombre de usuario, y quien lee el informe lo puede cambiar; el diseñador advierte cuando un parámetro así alimenta un conjunto de datos. Un parámetro oculto con el valor predeterminado `currentUser` también acepta solo al usuario con la sesión iniciada.

### Fechas relativas

Los parámetros de fecha y de fecha y hora pueden tener como valor predeterminado una fecha que se calcula cada vez que se abre o se genera el informe. Elíjala en la lista **Valor predeterminado**; la indicación de debajo muestra a qué fecha equivale hoy.

![Parámetro de rango de fechas con la lista Predeterminado · desde abierta: Hoy, Ayer, Lunes de esta semana, Domingo de esta semana y las demás fechas relativas con sus palabras clave](./images/designer-date-parameter.png)

| Palabra clave | Fecha |
| --- | --- |
| `today`, `yesterday` | Hoy, ayer |
| `firstDayOfWeek`, `lastDayOfWeek` | Lunes y domingo de esta semana |
| `firstDayOfLastWeek`, `lastDayOfLastWeek` | Lunes y domingo de la semana pasada |
| `firstDayOfMonth`, `lastDayOfMonth`, `firstDayOfLastMonth`, `lastDayOfLastMonth` | Primer y último día de este mes y del mes pasado |
| `firstDayOfQuarter`, `lastDayOfQuarter`, `firstDayOfLastQuarter`, `lastDayOfLastQuarter` | Primer y último día de este trimestre y del trimestre pasado |
| `firstDayOfYear`, `lastDayOfYear`, `firstDayOfLastYear`, `lastDayOfLastYear` | Primer y último día de este año y del año pasado |

La semana empieza el lunes. En un parámetro de fecha y hora, `today` es el momento actual, las fechas `lastDayOf…` terminan a las 23:59:59 y las demás empiezan a las 00:00. Las palabras clave sirven también en una URL (`p_startDate=firstDayOfLastMonth`) y en las suscripciones, que las recalculan en cada ejecución; así, un informe diario, semanal o mensual abarca siempre el periodo correcto.

“Hoy” es la fecha en la [zona horaria](/documentation/System/System-Configuration/#time-zone) del inquilino, no la del servidor ni la de quien lee el informe. Por eso coinciden la vista previa, el visor, las exportaciones y las suscripciones: si alguien en Nueva York abre a las 10 de la noche un informe de un inquilino configurado en Asia/Shanghai, `today` es el día siguiente.

### Cómo se comportan los valores en el visor

- **No pasar un valor y borrarlo no es lo mismo.** Un parámetro que no se pasa toma su valor predeterminado; uno que el lector borra queda vacío. Así, un parámetro con valor predeterminado se puede volver a poner en **Todos**. Las cadenas vacías, las listas vacías y los elementos vacíos de una lista cuentan como falta de valor.
- Los parámetros **Sí/No** ofrecen **Todos / Sí / No**; los obligatorios, solo **Sí / No**.
- Los de **selección múltiple con opciones** tienen **Seleccionar todo** y **Borrar**; después de buscar, **Seleccionar coincidencias (n)** selecciona lo encontrado. Vacíos muestran **Todos** y no filtran.
- Los **rangos de fechas** ofrecen junto al calendario **Esta semana**, **Semana pasada**, **Este mes**, **Mes pasado** y lo mismo para el trimestre y el año.
- **Listas largas.** Se cargan 1000 opciones como máximo; cuando la lista está completa, indica *Solo se muestran los primeros 1000; puede escribir otros valores*, y no aparece **Seleccionar todo**.
- **Cascada.** Las opciones de un parámetro solo dependen de los que están por encima en la lista. Cuando cambia un valor anterior, la lista se vuelve a cargar y se quitan los valores seleccionados que ya no se ofrecen; los demás permanecen.
- **Valores no válidos.** Un valor de la URL que no es del tipo del parámetro se descarta con un mensaje. Uno que no figura entre las opciones se conserva con la marca *No está entre las opciones*. Si el inicio de un rango es posterior al fin, se intercambian.
- En una URL, repita la clave para pasar varios valores de una lista: `p_region=East&p_region=North`.

## Marcadores en el texto

Los bloques de texto y los textos del encabezado o del pie pueden mostrar valores de parámetros y totales. **Insertar**, debajo del texto, los añade por usted: un parámetro, `{_filters}`, la hora actual, el usuario actual, un total o el número de filas del conjunto de datos principal.

| Escriba | Muestra |
| --- | --- |
| `{region}` | El texto visible del parámetro (la etiqueta de la opción, si la tiene). Varios valores van separados por comas, y si está vacío se muestra **Todos**. Las fechas salen como `2026-10-27`, las fechas con hora como `2026-10-27 09:30` y los sí/no como Sí/No. |
| `{_filters}` | Todos los parámetros visibles, como `Label: value; Label: value`. Un par de fechas desde/hasta se muestra como un solo elemento: `Date: 2026-06-01 – 2026-06-30`, o `from 2026-06-01` o `until 2026-06-30` (en español, *desde* y *hasta*) si solo se fija un extremo. El diseñador añade un bloque de texto con `{_filters}` encima de la tabla al crear el primer parámetro; muévalo al encabezado si lo quiere en todas las páginas. |
| `{_user}` | El usuario con la sesión iniciada. En un enlace compartido abierto sin iniciar sesión, *Visitante anónimo*. En una suscripción, su propietario; con **Parámetros por persona**, el destinatario. |
| `{=Sum(amount)}`, `{=Count()}`, `{=Avg(x)}`, `{=Min(x)}`, `{=Max(x)}` | Un total de todo el conjunto de datos, así que puede ir encima de la tabla o en el encabezado. En los informes con varias tablas o con secciones, consulte [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/#totals-and-texts). |
| `{=Now()}` | La fecha y la hora en que se genera el informe, en la zona horaria del inquilino, `yyyy-MM-dd HH:mm`. |
| `{=Format(Sum(amount), "#,##0.00")}` | Un valor con formato; también existen `If(cond, a, b)`, `Param("name")`, `Field("name")` y `User()`. |

Un total sin nada más se muestra como `#,##0.##`, y un `Now()` sin nada más, como `yyyy-MM-dd HH:mm`; para otros formatos, use `Format()`. Una expresión que no se puede interpretar aparece al validar y se imprime tal como está escrita. Los nombres de campo se escriben como figuran en el conjunto de datos, sin corchetes ni comillas, también los que tienen espacios o caracteres no latinos: `{=Sum(Net Sales)}`, `Field(Store Name)`. Un nombre no puede contener paréntesis, comas ni comillas dobles.

Si una expresión falla al generar el informe, por ejemplo por una división por cero o un valor de tipo incorrecto, esa parte `{=…}` no imprime nada; el resto del texto y las demás expresiones se imprimen con normalidad. Antes de la 10.02, toda la línea mostraba un error como `LibFormulaErrorValue{…}`. Para imprimir otra cosa, compruebe el caso en la propia expresión: `{=If(Sum(sales_ly) > 0, Format(Sum(sales) / Sum(sales_ly) - 1, "+0.0%"), "n/a")}`.

## Parámetros que llegan de fuera del visor

- **URL:** `…/viewer?p_region=East%20China&p_startDate=2026-01-01`. Consulte [Parámetros de la URL del visor](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#viewer-url-parameters).
- **Perforación desde un panel:** en el cuadro de diálogo se asignan los campos del clic a los parámetros del informe. Consulte [Perforación e incrustación](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).
- **Suscripción:** los valores se guardan con la suscripción o salen de su tabla de destinatarios. Consulte [Suscripciones a informes paginados](/documentation/Paginated-Reports/Subscriptions/).

Los valores que llegan de fuera se convierten con el mismo rigor que los predeterminados: fechas `yyyy-MM-dd` o una palabra clave de fecha relativa, fechas con hora `yyyy-MM-dd HH:mm:ss` (también se acepta una `T`) y sí/no solo como `true`, `false`, `1` o `0`. Lo demás, como `2026-02-30` o `yes`, se rechaza con un error que nombra el parámetro por su etiqueta.

## Temas relacionados

- [Crear un informe paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/)
- [Tablas y tablas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/)
