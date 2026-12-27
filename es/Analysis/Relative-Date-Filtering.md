---
source: a2807812b1
title: Filtrar por fechas relativas
description: Filtre por periodos que se mueven con la fecha de hoy o con un componente Fecha, en el propio componente Fecha, en los filtros de lista y en los filtros de componente, y cree reglas relativas personalizadas.
---

# Filtrar por fechas relativas

Un periodo relativo, como *Último mes* o *Año hasta hoy*, se calcula a partir de la fecha actual del lector cada vez que se abre o se actualiza el informe. No hay que ir cambiando la fecha a mano.

Los periodos relativos se usan en tres lugares:

| Dónde | Ajuste | Para qué sirve |
| --- | --- | --- |
| Componente **Fecha** | **Valor predeterminado › Relativo** | Un rango de fechas o un periodo que los lectores todavía pueden cambiar. |
| **Desplegable**, **Cuadro de lista**, **Grupo de botones**, **Radio / Casilla** con un campo de año, trimestre, mes, semana o día | **Valor predeterminado › Relativo** | Dejar preseleccionado en una lista de miembros el periodo actual, el anterior o el más reciente. |
| [Filtro de componente](/documentation/Analysis/Component-Level-Filtering/#relative-dates) | **Datos › Filtros › +** y después **Tipo de filtro › Relativo** | Una regla fija en un gráfico, como *los últimos 12 meses*, contados desde hoy o desde el periodo elegido en un componente Fecha. Consulte [Filtros relativos de componente](#relative-component-filters). |

## Periodos predefinidos

El nombre de cada periodo predefinido corresponde a un rango exacto:

| Grupo | Periodos (al seleccionar un rango) |
| --- | --- |
| Período actual | Hoy, Semana hasta hoy, Mes hasta hoy, Trimestre hasta hoy, Año hasta hoy, Este año hasta el mes pasado |
| Reciente | Ayer, Últimos 7 días, Últimos 15 días, Últimos 30 días, Último mes, Últimos 2 meses, Últimos 6 meses, Últimos 365 días |
| Meses y años de calendario | Este mes, Este trimestre, Este año hasta este mes, Últimos 2/3/6/12/24/36 meses naturales, Este año, Último año, Últimos 2/3/10 años |

- **Los últimos N días, meses o años** incluyen el día de hoy: el 9 de octubre de 2026, *Últimos 7 días* va del 3 al 9 de octubre, y *Últimos 365 días*, del 10 de octubre de 2025 al 9 de octubre de 2026.
- **Los últimos N meses naturales** son meses de calendario completos, mientras que *Últimos 365 días* es una ventana móvil y *Mes hasta hoy* es el mes en curso hasta hoy. Compruebe el rango que aparece junto a cada periodo.
- La lista del componente Fecha muestra a qué rango corresponde hoy cada periodo, así que se puede comprobar antes de guardar.

![El 9 de octubre de 2026: Últimos 7 días va del 3 al 9 de octubre; con Excluir hoy, del 2 al 8; Mes hasta hoy, del 1 al 9; Último mes es septiembre; Últimos 3 meses naturales, de julio a septiembre; Últimos 365 días empieza el 10 de octubre de 2025, y los últimos 7 días desplazados 1 año atrás van del 3 al 9 de octubre de 2025](./images/relative-date-windows.svg)

![Periodos relativos predefinidos con los rangos calculados](../Visualization/Filters/images/date-relative-presets.png)

## Reglas personalizadas

Al final de todas las listas de periodos relativos, **Personalizado…** crea una regla por partes:

- **Dirección**: **Anteriores**, **Siguientes** o **Actual** para un rango; **Actual**, **Atrás** o **Adelante** para un solo periodo.
- **Número y unidad**: de 1 a 9999 días, semanas, meses, trimestres o años; la unidad nunca es más detallada que el campo.
- **Móvil** (exactamente N unidades hacia atrás desde hoy) o **Calendario** (unidades completas). No se ofrece con los días, que siempre se cuentan hacia atrás desde hoy. Con **Actual**: **Hasta hoy** o **Período completo**.
- **Incluir hoy** / **Excluir hoy** (o la semana, el mes… en curso, con unidades de calendario).
- **Más › Desplazar atrás**: mueve todo el rango hacia atrás, por ejemplo *los últimos 7 días, hace un año*.

![Regla personalizada: los últimos 7 días, Incluir hoy, Desplazar atrás 1 año](../Visualization/Filters/images/date-custom-shift-back.png)

Ejemplos:

| Pregunta | Regla |
| --- | --- |
| Los tres últimos meses completos | Anteriores · 3 · meses · Calendario · Excluir período actual |
| El mismo mes del año pasado | Atrás · 12 · meses (un solo periodo) |
| Los últimos 7 días, hace un año | Anteriores · 7 · días · Incluir hoy · Desplazar atrás 1 año |

## Filtros relativos de componente

Un filtro de componente **Relativo** (**Datos › Filtros › +** y después **Tipo de filtro › Relativo**) conserva un periodo contado desde una referencia: el día de hoy o el periodo elegido en un componente **Fecha** de la misma página. Elija una **Condición de tiempo relativo** (**está en el último**, **está en este**, **está en el siguiente**), un número y una unidad, y haga clic en **Aplicar**.

### Tiempo de referencia

![Tiempo de referencia ofrece la hora actual, todo el rango de un componente Fecha o solo su inicio o su fin](./images/relative-filter-reference-time.png)

| Tiempo de referencia | La referencia es |
| --- | --- |
| **(Hora actual)** | El día de hoy. Con la unidad hora, minuto o segundo, la hora, el minuto o el segundo actual. |
| Un componente **Fecha** de un solo periodo | El periodo seleccionado en él: un día, o una semana, un mes, un trimestre o un año completos, según la granularidad del componente. |
| **Todo el rango de** un componente **Fecha** de rango | El rango seleccionado entero, por ejemplo del 1 al 31 de agosto. Es la opción predeterminada con una Fecha de rango. |
| **Inicio de** / **Fin de** un componente **Fecha** de rango | Solo el primer o el último periodo del rango. |

Los lectores cambian el resultado al cambiar el componente Fecha; la regla del gráfico no varía. Los informes anteriores que hacían referencia a una Fecha de rango sin elegir su inicio o su fin muestran **Todo el rango de** ese componente.

### Cómo se cuenta el periodo

| Condición | Resultado |
| --- | --- |
| **está en el último**, N unidades | Las N unidades inmediatamente anteriores a la referencia. |
| **está en el último**, N unidades, con **Incluir tiempo de referencia** | N unidades que terminan donde termina la referencia. |
| **está en el siguiente**, N unidades | Las N unidades inmediatamente posteriores a la referencia. |
| **está en el siguiente**, N unidades, con **Incluir tiempo de referencia** | N unidades que empiezan donde empieza la referencia. |
| **está en este**, con una unidad | La semana, el mes, el trimestre o el año completo que contiene la referencia. |
| **está en el último**, N unidades *de calendario* | N unidades completas anteriores a la que contiene la referencia. Con **Incluir el período actual**: N unidades completas que terminan con la actual, hasta el final de la referencia. |
| **está en el siguiente**, N unidades *de calendario* | N unidades completas posteriores a la que contiene la referencia. Con **Incluir el período actual**: desde el principio de la referencia hasta el final de la unidad número N−1 después de ella. |

**Incluir tiempo de referencia** nunca añade un periodo: la ventana tiene siempre N unidades y solo se desplaza para terminar o empezar con la referencia. Las unidades de calendario ofrecen en su lugar **Incluir el período actual**.

![Con la Fecha en 1–31 de agosto de 2025: el último mes es julio; con Incluir tiempo de referencia, agosto; el mes siguiente es septiembre; los últimos 3 meses de calendario con Incluir el período actual van de junio a agosto; el trimestre actual, de julio a septiembre; y el mes siguiente desde el inicio de la Fecha, del 2 de agosto al 1 de septiembre](./images/relative-reference-period.svg)

Con **(Hora actual)** el 30 de octubre de 2026:

| Regla | Periodo |
| --- | --- |
| está en el último · 7 · día | Del 23 al 29 de octubre |
| está en el último · 7 · día, Incluir tiempo de referencia | Del 24 al 30 de octubre |
| está en el último · 1 · mes | Del 30 de septiembre al 29 de octubre |
| está en el último · 1 · mes, Incluir tiempo de referencia | Del 1 al 30 de octubre |
| está en el último · 3 · mes calendario | De julio a septiembre |
| está en el último · 3 · mes calendario, Incluir el período actual | Del 1 de agosto al 30 de octubre |

- Un componente Fecha con granularidad **Mes** y agosto seleccionado da los mismos resultados que una Fecha de rango con granularidad **Día** del 1 al 31 de agosto.
- Las unidades disponibles dependen del campo y nunca son más detalladas que él. Un campo de año, trimestre, mes, semana o día ofrece días y unidades mayores; no ofrece horas, minutos ni segundos, porque no puede acotar por debajo de un día completo. Un campo de hora ofrece horas y unidades mayores (horas, de forma predeterminada), y uno de minuto, minutos y mayores (minutos, de forma predeterminada). Un campo de fecha y hora ofrece todas las unidades.
- Los finales de mes se cuentan desde el propio día, como en los periodos predefinidos: *está en el siguiente · 1 · mes*, con el 29 de enero de 2024 como referencia, va del 30 de enero al 29 de febrero.
- El número de unidades es como mínimo 1.

![Condición está en el último, 3, mes calendario, con Incluir el período actual](./images/relative-filter-include-current-period.png)

### Horas y minutos

En una jerarquía de tiempo que llega a horas o minutos, un filtro relativo de componente sobre el nivel de hora o de minuto conserva una ventana móvil, como *las últimas 6 horas* o *los últimos 30 minutos*. Con **(Hora actual)**, la referencia es la hora o el minuto actual: a las 14:20, *está en el último · 6 · hora* abarca de 08:00 a 13:59 y, con **Incluir tiempo de referencia**, de 09:00 a 14:59. El filtro se envía a la base de datos como un rango sobre la columna de marca de tiempo, así que se usa el índice de esa columna.

Un componente Fecha con granularidad **Día** filtra también los componentes cuyo eje de tiempo es un nivel de hora o de minuto: al elegir el 16 de diciembre quedan las horas de ese día. Consulte [Filtrar por el eje temporal](/documentation/Visualization/Datepicker/#filter-by-time-axis).

## Qué comprobar

- **Todavía no hay datos.** Un periodo relativo posterior a la última fecha cargada no devuelve datos. En un filtro de lista, el periodo aparece en rojo y tachado, pero se aplica igualmente. Los gráficos muestran *No hay datos con los filtros actuales*, y su botón **Condiciones** indica el rango.
- **Semanas.** Empiezan el día definido en **Configuraciones › General › Configuración del sistema › Modelado › Primer día de la semana**.
- **Informes anteriores.** *Últimos 7 días* y los demás periodos de *últimos N* abarcan un día menos que antes de la versión 10.00. En *Último año*, *Último mes*, *Último trimestre*, *Este año hasta el mes pasado* y *Año hasta hoy* se han corregido casos límite.
- **Filtros relativos de componente anteriores.** Pueden devolver un periodo algo distinto: *Incluir tiempo de referencia* abarca ahora exactamente N unidades (un día menos que antes); una unidad de calendario ya no se desplaza por un ajuste de inclusión que no se mostraba con esas unidades; un número 0 cuenta como 1, y *últimas N horas* respecto a la hora actual termina en la hora actual y no a medianoche.
- **Unidades de hora en campos de día.** Las que se guardaron en informes anteriores siguen funcionando, pero filtran días completos, como siempre han hecho. Cámbielas a días.
- **Zonas horarias.** Las fechas fijas de un componente Fecha se guardan como fechas de calendario, así que los lectores de otras zonas horarias ven las mismas. Las de informes guardados anteriormente se convierten al abrir el informe; guárdelo una vez para que queden en el formato nuevo.
- **La URL tiene prioridad.** Un valor predeterminado que llega en la URL sustituye al relativo en la primera carga.
- **Filtros de lista.** Estos filtros, y los componentes **Fecha** de un solo periodo que filtran por un campo, ofrecen además **Período más reciente**: el último periodo que tiene datos. No se mueve con la fecha de hoy; consulte [Periodo más reciente en los filtros de lista](/documentation/Visualization/List-Box/#latest-period) y [en el componente Fecha](/documentation/Visualization/Datepicker/#latest-period).

Ver también: [Fecha](/documentation/Visualization/Datepicker/) · [Desplegable, Cuadro de lista, Grupo de botones y Radio / Casilla](/documentation/Visualization/List-Box/) · [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
