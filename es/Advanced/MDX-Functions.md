---
source: b834977f05
title: Funciones MDX
description: Dónde se escribe MDX en Datafor, una referencia rápida de las funciones MDX admitidas y las funciones que añade Datafor para cálculos a lo largo de las filas, comparaciones de periodos y parámetros.
---

# Funciones MDX

El motor de consultas de Datafor parte de Mondrian y evalúa MDX. Las expresiones MDX se escriben en dos lugares:

- **Medidas calculadas del modelo**, que comparten todos los informes basados en él: consulte [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).
- **Medidas calculadas del informe**, definidas en un solo informe: consulte [Medidas calculadas](/documentation/Analysis/Calculated-Measures/). Las [medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) generan la fórmula a partir de una plantilla.

Esta página resume las funciones estándar que admite el motor y describe después las que añade Datafor. Los nombres de las funciones no distinguen mayúsculas de minúsculas; los de miembros y medidas, sí. Los ejemplos usan nombres del estilo de FoodMart: sustitúyalos por las dimensiones, jerarquías y medidas de su modelo.

## Referencia rápida

### Conjuntos y agregación

| Función | Sintaxis | Ejemplo |
| --- | --- | --- |
| Sum, Avg, Min, Max | `Sum(<Set>[, <Numeric>])` | `Sum({[Time].[1997].[Q1], [Time].[1997].[Q2]}, [Measures].[Store Sales])` |
| Aggregate | `Aggregate(<Set>[, <Numeric>])` (usa la agregación propia de cada medida) | `Aggregate({[Time].[1997].[Q1], [Time].[1997].[Q2]})` |
| Count | `Count(<Set>[, EXCLUDEEMPTY \| INCLUDEEMPTY])` | `Count([Customers].[Name].Members, EXCLUDEEMPTY)` |
| Filter | `Filter(<Set>, <Condition>)` | `Filter([Store].[Store City].Members, [Measures].[Store Sales] > 1000)` |
| Order | `Order(<Set>, <Value>[, ASC \| DESC \| BASC \| BDESC])` | `Order([Product].[Brand Name].Members, [Measures].[Store Sales], BDESC)` |
| TopCount, BottomCount | `TopCount(<Set>, <Count>[, <Numeric>])` | `TopCount([Store].[Store City].Members, 5, [Measures].[Store Sales])` |
| Union, Intersect, Except | `Union(<Set1>, <Set2>)` | `Except([Store].[Store State].Members, {[Store].[USA].[WA]})` |
| Distinct | `Distinct(<Set>)` | `Distinct({[Store].[USA].[CA], [Store].[USA].[CA]})` |
| Crossjoin | `Crossjoin(<Set1>, <Set2>)` o `<Set1> * <Set2>` | `[Store].[Store State].Members * [Time].[Quarter].Members` |

No existe la función `DistinctCount()`: los valores distintos se cuentan con una medida cuya agregación sea **Contar distinto**. Los conjuntos sin elementos vacíos se escriben con `Filter(<Set>, NOT IsEmpty(<Numeric>))` o `NonEmptyCrossJoin(<Set1>, <Set2>)`.

### Miembros y navegación

Para moverse entre miembros se usan propiedades escritas detrás del miembro, no funciones:

| Propiedad o función | Devuelve | Ejemplo |
| --- | --- | --- |
| `.CurrentMember` | El miembro de la jerarquía en la celda actual | `[Store].CurrentMember` |
| `.Parent`, `.Children`, `.Siblings` | El padre, los hijos, los hermanos | `[Store].CurrentMember.Parent` |
| `.PrevMember`, `.NextMember`, `.Lag(<n>)` | Miembros vecinos del mismo nivel | `[Time].CurrentMember.PrevMember` |
| `.Name`, `.Caption` | El nombre o el nombre visible del miembro, como texto | `[Store].CurrentMember.Name` |
| `Ancestor(<Member>, <Level>)` | El antecesor en un nivel | `Ancestor([Time].CurrentMember, [Time].[Year])` |
| `Descendants(<Member>, <Level>)` | Los descendientes en un nivel | `Descendants([Time].[1997], [Time].[Month])` |

`.PrevMember` en el primer miembro de un nivel, `.NextMember` en el último y `.Lag` más allá de cualquiera de los extremos devuelven el miembro nulo, cuyos `.Name` y `.Caption` son `#null`. Compruébelo antes de mostrar un nombre:

```text
IIf([Date].[year].CurrentMember.PrevMember IS NULL, "", [Date].[year].CurrentMember.PrevMember.Caption)
```

### Tiempo

| Función | Uso | Ejemplo |
| --- | --- | --- |
| `ParallelPeriod(<Level>, <n>, <Member>)` | El mismo periodo, `<n>` periodos antes | `([Measures].[Store Sales], ParallelPeriod([Time].[Year], 1, [Time].CurrentMember))` |
| `PeriodsToDate(<Level>, <Member>)` | Los periodos desde el comienzo del nivel hasta el miembro | `Sum(PeriodsToDate([Time].[Year], [Time].CurrentMember), [Measures].[Store Sales])` |
| `Ytd()`, `Qtd()`, `Mtd()` | Lo que va de año, de trimestre o de mes | `Sum(Ytd(), [Measures].[Store Sales])` |
| `LastPeriods(<n>, <Member>)` | Los últimos `<n>` periodos hasta el miembro | `Avg(LastPeriods(3, [Time].CurrentMember), [Measures].[Store Sales])` |

Para comparar periodos en un informe son preferibles `FilteredParallelPeriod` y `FilteredLoopPeriod`, de Datafor (más abajo), porque siguen el filtro de fecha del informe.

### Condiciones, textos y números

| Elemento | Sintaxis | Ejemplo |
| --- | --- | --- |
| IIf | `IIf(<Condition>, <Value1>, <Value2>)` | `IIf([Measures].[Store Sales] > 5000, "High", "Low")` |
| AND, OR, NOT | Operadores que se escriben entre los operandos | `[Measures].[Store Sales] > 5000 AND [Measures].[Unit Sales] > 100` |
| IsEmpty, CoalesceEmpty | `IsEmpty(<Value>)`, `CoalesceEmpty(<Value>, <Default>)` | `CoalesceEmpty([Measures].[Store Sales], 0)` |
| Concatenación de textos | `<String> \|\| <String>` | `[Store].CurrentMember.Name \|\| " store"` |
| Replace, Left, Right, Len, InStr, UCase, LCase | Funciones de texto de VBA | `Replace([Store].CurrentMember.Name, "Store", "Shop")` |
| Abs, Round, Int | Funciones matemáticas de VBA | `Round([Measures].[Store Sales] / 1000, 1)` |
| Format | `Format(<Value>, <Format String>)` | `Format([Measures].[Store Sales], "#,##0.00")` |
| CInt, CDbl, CDate, Cast | Conversión de tipos | `CDbl([Measures].[Unit Sales])`, `Cast([Measures].[Unit Sales] AS String)` |
| Now, DateAdd, DateDiff | Funciones de fecha de VBA; el intervalo es `"yyyy"`, `"q"`, `"m"`, `"ww"`, `"d"` y similares | `DateDiff("d", CDate("2026-01-01"), Now())` |

`DateAdd` y `DateDiff` trabajan con valores de fecha, no con miembros de una jerarquía de tiempo. Para pasar de un miembro a otro, use `ParallelPeriod`, `Lag` o `FilteredParallelPeriod`.

## Funciones de Datafor

El motor de consultas de Datafor añade funciones propias al MDX estándar. Las [medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) generan la mayoría, y también se pueden escribir a mano en una [medida calculada](/documentation/Analysis/Calculated-Measures/). Lo que sigue vale para Datafor 10.00 y posteriores.

### Cálculos a lo largo de las filas

Estas funciones recorren las filas de la tabla o del gráfico en el orden en que se muestran:

| Función | Sintaxis | Resultado |
| --- | --- | --- |
| FilteredRunningTotal | `FilteredRunningTotal(<Numeric Expression>)` | Total acumulado desde la primera fila del grupo hasta la actual. Se saltan los valores vacíos; el resultado está vacío hasta el primer valor que no lo esté. |
| FilteredMovingAvg | `FilteredMovingAvg(<Numeric Expression>, <Count>[, <Min Periods>])` | Promedio de los valores no vacíos de la fila actual y de las `<Count>` − 1 filas anteriores. Queda vacío si hay menos de `<Min Periods>` valores no vacíos (valor predeterminado: `<Count>`), de modo que las primeras `<Count>` − 1 filas están vacías. |
| FilteredRank | `FilteredRank(<Numeric Expression>[, <Order>])` | Posición dentro del grupo. `<Order>` es `"DESC"` (valor predeterminado, primero el mayor) o `"ASC"`; también se aceptan `"BDESC"` y `"BASC"`. Los valores iguales comparten posición (1, 2, 2, 4); los vacíos no tienen ninguna. |
| FilteredPrev | `FilteredPrev(<Numeric Expression>[, <Count>])` | El valor de `<Count>` filas antes en el grupo (valor predeterminado: 1). Vacío si esa fila no existe. |

- **Orden de visualización.** Las filas se toman después de aplicar el orden, los filtros y el límite de filas (incluida la fila “Otros”) y antes de las filas de totales. La “fila anterior” depende, por tanto, del orden en pantalla y no del calendario; para comparar un periodo con otro, use las funciones de periodo de más abajo.
- **Grupos.** Si el campo exterior es otro campo, el cálculo vuelve a empezar en cada grupo exterior; por ejemplo, con el país fuera y la categoría de producto dentro.
- **Los niveles de una misma jerarquía no forman grupos.** Con varios niveles de la misma jerarquía en las filas, como el año y el mes de una fecha, el cálculo no vuelve a empezar al pasar al siguiente miembro superior: el total acumulado de enero continúa desde diciembre del año anterior, la “fila anterior” de enero es ese diciembre y las posiciones abarcan todos los meses. Para que el acumulado empiece de nuevo cada año, use la [medida rápida](/documentation/Analysis/Quick-Calculated-Measures/) **YTD**, que siempre cuenta desde el 1 de enero, aunque el filtro de fecha del informe empiece más tarde.
- **Columnas y filtros.** El cálculo se hace por separado para cada miembro de las columnas y con los filtros actuales.
- **Totales.** Las filas de total y subtotal quedan vacías.
- **Solo en informes.** Las funciones leen el conjunto de filas oculto `[~ROWS]` que Datafor añade a la consulta de un informe. En una consulta MDX escrita a mano que no lo tenga, fallan con el error `<function> requires hidden named set [~ROWS]`.

El grupo **A lo largo de las filas** de las medidas rápidas genera, por ejemplo:

```text
FilteredRunningTotal([Measures].[Sales Amount])
FilteredMovingAvg([Measures].[Sales Amount], 3)
FilteredRank([Measures].[Sales Amount], "BDESC")
IIF(IsEmpty(FilteredPrev([Measures].[Sales Amount], 1)), NULL, [Measures].[Sales Amount] - FilteredPrev([Measures].[Sales Amount], 1))
```

Una posición creada como medida rápida recibe el formato `#,##0.00` y se ve como “1.00”. Cambie el formato a `#,##0` para que salgan números enteros.

### Comparaciones de periodos

`FilteredParallelPeriod` y `FilteredLoopPeriod` devuelven el periodo de comparación de la celda actual en una jerarquía de tiempo, y `Aggregate` agrega la medida en ese periodo. Las medidas rápidas las generan así:

```text
Aggregate(FilteredParallelPeriod([Time].[Year Hierarchy], -1, "yyyy"), [Measures].[Sales Quantity])
Aggregate(FilteredLoopPeriod([Time].[Time Hierarchy], -1), [Measures].[Sales Quantity])
```

`FilteredParallelPeriod(<Hierarchy>, <Count>, <Interval>)` desplaza `<Count>` intervalos: las plantillas de año, trimestre, mes y semana usan `"yyyy"`, `"q"`, `"m"` y `"ww"`. `FilteredLoopPeriod(<Hierarchy>, <Count>)` toma el periodo contiguo anterior de la misma duración. `EnhancedParallelPeriod` y `EnhancedLoopPeriod` siguen las mismas reglas:

- **Sin filtro de fecha** en la jerarquía, cada celda se compara a partir del periodo que muestra. Con meses en las filas, por ejemplo, una medida interanual compara cada mes con el mismo mes del año anterior.
- **Si no hay un periodo comparable, la celda queda vacía.** Ocurre cuando ni la celda ni el filtro de fecha indican un periodo concreto: la celda está en el miembro All, en un miembro vacío o en un total calculado, y el filtro de fecha no existe o selecciona solo el miembro All. El resultado no es 0.00&nbsp;% ni un error, ni tampoco una comparación con todo el historial. Las versiones anteriores mostraban en esas celdas 0.00&nbsp;% o un valor engañoso.
- **Con un filtro de rango de fechas** y un nivel de tiempo más detallado en las filas (por ejemplo, el mes), se desplaza la parte del rango que corresponde a cada fila; sin un nivel de tiempo en las filas, se desplaza el rango entero.
- `FilteredLoopPeriod` con un número negativo retrocede tantos periodos de calendario como dura la ventana: una ventana de cinco meses se compara con los cinco anteriores.
- Una ventana de meses completos se desplaza a meses completos: febrero, un mes atrás, es todo enero.
- Un miembro de fecha que no se puede interpretar como fecha sigue dando un error.

### Los N primeros y últimos con empates

`TopCount` y `BottomCount` aceptan un cuarto argumento, `WITH_TIES`:

```text
TopCount([Store].[Store Name].Members, 5, [Measures].[Net Sales], WITH_TIES)
```

El resultado incluye además todos los miembros cuyo valor es igual al del quinto. Los miembros con valor vacío no entran en la clasificación ni ocupan lugar. `WITH_TIES` necesita la expresión de orden y no se puede combinar con un desplazamiento. El agente de IA lo usa en las preguntas sobre los N primeros.

### Agregar un conjunto vacío

`Aggregate` sobre un conjunto vacío devuelve una celda vacía. En las versiones anteriores se veía 0.00, `IsEmpty` devolvía falso y `NON EMPTY` conservaba la fila. Ahora, una medida de comparación cuyo periodo de comparación no tiene datos queda vacía y su fila se puede suprimir.

### Filtros de página en las fórmulas

Un filtro de la página (o del área de filtros del componente) se aplica a todos los cálculos del componente, incluidas las medidas calculadas y los valores que leen mediante tuplas:

- **Un miembro concreto sustituye al filtro de su jerarquía.** Con Year = 2025 seleccionado, `([Measures].[Sales], [Date].[year].[2024])` devuelve las ventas de 2024, y `([Measures].[Sales], [Date].[year].CurrentMember.PrevMember)`, las del año anterior.
- **El miembro All no quita el filtro.** Con Region = West seleccionado, `([Measures].[Sales], [Region].[region].DefaultMember)` sigue devolviendo West, no todas las regiones. Lo mismo ocurre con `[All …]` y `Levels(0).Members.Item(0)`.

Para comparar un valor filtrado con el total general (por ejemplo, “esta tienda frente a todas”), deje el total fuera del filtro: modélelo como una medida o tabla aparte que no se una con la dimensión filtrada, o muéstrelo en un componente al que el filtro no esté vinculado.

### Parámetros en las fórmulas

| Forma | Cómo funciona |
| --- | --- |
| `ParamRef("name")` | Devuelve el valor actual del parámetro o, si no tiene, su valor predeterminado. La lista **Insertar parámetro** del editor de medidas calculadas la inserta donde está el cursor. Es la forma recomendada. |
| `${name}` | En las fórmulas de medidas y miembros calculados se sustituye como texto, antes de analizar la fórmula, por el valor del filtro vinculado o el predeterminado del parámetro. Las comillas de los valores de texto hay que escribirlas en la fórmula; las comillas dobles dentro de un valor se duplican. |

Ejemplos con `${name}`:

```text
[Measures].[Net Sales] * (1 + ${rate} / 100)
IIf([Store].CurrentMember.Name = "${region}", 1, 0)
```

Consulte [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
