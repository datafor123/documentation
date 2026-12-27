---
source: 1f7447a86b
title: Fecha
description: Un único componente Fecha para periodos sueltos y rangos, por campo o por eje temporal, con valores predeterminados fijos, relativos, de reglas personalizadas o tomados de un parámetro.
---

# Fecha

El componente **Fecha** filtra por un solo periodo o por un rango de fechas. Sustituye a los cuatro componentes de fecha de las versiones anteriores, que siguen funcionando en los informes antiguos.

## Configurar los datos

![Pestaña Datos de Fecha: un campo Day, Rango y un valor predeterminado relativo](./images/date-data.png)

| Ajuste | Opciones | Observaciones |
| --- | --- | --- |
| **Origen de datos** | **Campo del modelo**, **Parámetro** | Con Parámetro, la fecha se escribe en un parámetro en lugar de filtrar. Solo con **Filtrar por › Campo**. |
| **Filtrar por** | **Campo**, **Eje temporal** | *Campo*: elija un **Modelo de análisis** y un **Campo de tiempo**. *Eje temporal*: elija una **Granularidad** (Día, Semana, Mes, Trimestre, Año); cada componente se filtra por su propio campo de **Eje temporal**. |
| **Modo de selección** | **Período único**, **Rango** | Un día, una semana, un mes…, o un inicio y un fin. |
| **Formato de visualización** | Los formatos de la granularidad elegida | Se muestra un ejemplo en su idioma. No se ofrecen formatos con hora. |
| **Valor predeterminado** | **Todas (sin filtro)**, **Relativo**, **Fijo**, **Parámetro** | Los componentes Fecha nuevos empiezan con **Todas (sin filtro)**. |

Al cambiar **Filtrar por** o **Modo de selección**, el componente se convierte sin moverse de su sitio: conserva sus vínculos y referencias, adapta el valor predeterminado y todo se deshace en un solo paso.

Mientras no se elige un campo de tiempo, el componente muestra **Elegir un campo de fecha** en modo de edición y nada en modo de vista.

## Filtrar por el eje temporal

Con **Filtrar por › Eje temporal**, el componente Fecha no depende de un campo concreto del modelo. Filtra cada componente por el campo de **Eje temporal** que tenga asignado (**Datos › Eje temporal**). Una sola Fecha puede filtrar así gráficos con campos de fecha distintos, como Sales Date y Purchase Date, o con distintos niveles de tiempo.

El periodo elegido se aplica a cada eje temporal en su propio nivel, siempre que ese nivel sea tan detallado como la **Granularidad** de la Fecha o más. Por ejemplo, con **Granularidad › Año** y 1998 seleccionado:

| Eje temporal del componente | Condición que se aplica |
| --- | --- |
| Sales Month | De enero de 1998 a diciembre de 1998 |
| Purchase Year | 1998 |

Los niveles de hora y minuto cuentan como más detallados que el día: con **Granularidad › Día** y el 16 de diciembre seleccionado, un gráfico cuyo eje temporal es un nivel de hora muestra las 24 horas de ese día. La condición se envía a la base de datos como un rango sobre la columna de marca de tiempo.

Un eje temporal menos detallado no se filtra: con **Granularidad › Mes**, un componente cuyo eje es un campo Year aparece atenuado en [Interacciones](#interactions) con el aviso *Eje temporal menos detallado que la fecha: aún no se filtra*.

## Valores predeterminados

- **Todas (sin filtro)**: sin condición de fecha. El cuadro muestra **Todas las fechas** y tiene un botón para borrar; **Restablecer valor predeterminado** vuelve a dejarlo sin filtro.
- **Fijo**: las fechas del cuadro que aparece debajo. Elegir una fecha en el lienzo durante la edición también define un valor fijo, ajustado a la granularidad. Lo que elige un lector en el modo de vista o en la vista previa no cambia nunca el valor guardado, así que **Actualizar** y **Restablecer valor predeterminado** vuelven a él. Las fechas fijas se guardan como fechas de calendario: los lectores de todas las zonas horarias ven las mismas.
- **Relativo**: un periodo calculado a partir de la fecha del lector cada vez que se abre el informe. La lista está agrupada en **Período actual**, **Período anterior**, **Reciente** y **Personalizado**, y cada opción muestra el rango que le corresponde hoy.
- **Parámetro**: el valor del parámetro elegido en **Parámetro**, debajo. Si no tiene valor, se usa el periodo actual.

![Periodos relativos predefinidos, cada uno con el rango que le corresponde](./images/date-relative-presets.png)

*Últimos N días*, *Últimos N meses* y *Últimos N años* incluyen el día de hoy: el 9 de octubre de 2026, *Últimos 7 días* va del 3 al 9 de octubre.

### Período más reciente

Con **Filtrar por › Campo** y **Modo de selección › Período único**, el grupo **Período actual** ofrece también **Período más reciente**: el último periodo que tiene datos, en lugar del que contiene el día de hoy. Úselo si los datos llegan con retraso, por ejemplo con cargas mensuales: *Este mes* está vacío hasta que se cargan los datos del mes, mientras que *Período más reciente* siempre muestra datos.

![Período más reciente en la lista de periodos relativos de una Fecha de un solo periodo, junto a Hoy](./images/date-latest-period.png)

- Un periodo tiene datos cuando las tablas de hechos del modelo contienen al menos una fila de ese periodo. Se omiten los que la tabla de fechas contiene por adelantado, como los meses hasta fin de año. Si el modelo tiene varias tablas de hechos, basta una fila en cualquiera de ellas.
- Se busca cada vez que se abre el informe, antes de cargar los gráficos, que salen ya filtrados, y de nuevo con **Actualizar**. En la lista, junto a la opción, aparece el periodo encontrado la última vez.
- No se ofrece con **Filtrar por › Eje temporal** ni para un **Rango**. Al pasar a cualquiera de los dos se sustituye por el valor predeterminado de ese modo.
- Una fecha que llega en la URL del informe tiene prioridad sobre él, como sobre los demás valores predeterminados.

Los [filtros de lista](/documentation/Visualization/List-Box/#latest-period) siguen la misma regla.

### Reglas personalizadas

**Personalizado…**, al final de la lista de periodos relativos, crea una regla con una dirección (**Anteriores**, **Siguientes** o **Actual**; con un solo periodo, **Actual**, **Atrás** o **Adelante**), un número y una unidad, **Móvil** o **Calendario**, **Incluir hoy** o **Excluir hoy** y **Más › Desplazar atrás**. Cada parte se explica, con ejemplos, en [Reglas personalizadas](/documentation/Analysis/Relative-Date-Filtering/#custom-rules).

## Usar la Fecha como referencia

El filtro **Relativo** de un gráfico puede contar desde el periodo elegido en un componente Fecha en lugar de hacerlo desde hoy, por ejemplo *el mes anterior al mes seleccionado*. Elija la Fecha en el **Tiempo de referencia** del filtro; si es de rango, elija **Todo el rango de** ella (la opción predeterminada), **Inicio de** o **Fin de**. Consulte [Filtros relativos de componente](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).

## Interacciones

![Interacciones de Fecha: Filtrar todos los componentes, la lista de suscriptores y Escribir en el parámetro](./images/date-actions.png)

- **Filtrar todos los componentes** (activado de forma predeterminada) filtra todos los componentes que se pueden filtrar por la fecha, también los que se añadan más adelante. Desactívelo para elegirlos usted y marque los componentes en **Suscriptor**.
- Los componentes que todavía no se pueden filtrar aparecen atenuados, por ejemplo *Sin eje temporal: aún no se filtra* o *Eje temporal menos detallado que la fecha: aún no se filtra*. Aun así, se pueden marcar.
- Con **Filtrar por › Campo** también se pueden filtrar componentes de otro modelo; aparecen aparte en la lista.
- **Escribir en el parámetro** copia además la fecha elegida en un parámetro del informe o global: `YYYY-MM-DD` para una fecha única, `["start","end"]` para un rango. La lista muestra primero los parámetros de fecha y después los de texto; los globales llevan la marca *(global)*. Los numéricos aparecen, pero no se pueden elegir, porque no pueden contener una fecha.

## Vincular la Fecha a un parámetro

Con **Origen de datos › Parámetro** y un parámetro de tipo **Fecha** con **Cualquier valor**, el componente da valor al parámetro en lugar de filtrar. Consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/).

## Estilo

| Grupo | Estilos |
| --- | --- |
| **Título** | **Mostrar** y **Posición** (Arriba o Izquierda). |
| **Contenido** | **Alineación del contenido** (dónde queda el cuadro de entrada si el componente es más alto) y **Tamaño del control** (relleno Compacto, Estándar o Amplio). |
| **Marco del componente** | Fondo, borde, radio y sombra de todo el componente. De forma predeterminada es transparente y deja ver el tema de la página. |
| **Cuadro de entrada** | Fondo, borde, radio y sombra del propio cuadro de fecha. Aquí se conservan los ajustes que antes de la 10.00 estaban en el grupo *Efectos*. |

## Semanas

*Esta semana*, *Última semana* y los rangos de semanas empiezan el día definido en **Configuraciones › General › Configuración del sistema › Modelado › Primer día de la semana** (lunes, de forma predeterminada). Haga que coincida con la definición de semana de su modelo.

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Los gráficos muestran *No hay datos con los filtros actuales*. | El periodo relativo puede ser posterior a la última fecha cargada. Sitúe el puntero sobre el gráfico y abra **Condiciones** para ver el rango de fechas. |
| Un componente no se filtra. | Con el eje temporal, necesita un campo de **Eje temporal** con la granularidad de la Fecha o una más detallada; consulte [Filtrar por el eje temporal](#filter-by-time-axis). |
| *Últimos 7 días* difiere en un día de un informe anterior. | Desde la versión 10.00, los periodos *Últimos N* incluyen el día de hoy. |

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Filtrar por fechas relativas](/documentation/Analysis/Relative-Date-Filtering/) · [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
