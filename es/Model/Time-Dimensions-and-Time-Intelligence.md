---
source: ff0f989e6f
title: Semántica de tiempo y ajustes predeterminados
---

# Semántica de tiempo y ajustes predeterminados

Datafor tiene tres ajustes de tiempo con fines distintos. Configure el que usa cada función, porque ninguno sustituye a otro.

| Ajuste | Dónde se configura | Qué controla |
| --- | --- | --- |
| **Rol semántico** de tiempo | En un atributo | Identifica los niveles de año, trimestre, mes, semana o fecha para las funciones de tiempo de los informes y de MDX. |
| **Campo de tiempo predeterminado** | En una medida o medida calculada | Indica al agente qué fecha usar con esa medida. |
| **Dimensión temporal predeterminada** | En las propiedades del modelo | La fecha de referencia de todo el modelo. El agente la usa con las medidas que no tienen **Campo de tiempo predeterminado**. No sustituye a los roles de tiempo de los atributos. |

## Configurar una dimensión de tiempo

1. Seleccione la dimensión en el árbol del modelo.
2. En **Categoría de dimensión**, elija **Tiempo**.
3. Incluya los atributos que necesita la estructura de calendario o de año fiscal prevista.
4. Cree una jerarquía del nivel más general al más detallado, como **Año → Trimestre → Mes → Día**, con **Tiempo: fecha** asignado al atributo de día.

<div align="left"><img src="./images/analysis-model-time-dimension.png" alt="Dimensión Date configurada con la categoría Tiempo y una jerarquía de fechas desplegada" width="60%" /></div>

Elija para cada atributo de tiempo el **Rol semántico** que le corresponde:

| Qué representa el atributo | Rol semántico |
| --- | --- |
| Año | **Tiempo: año** |
| Trimestre | **Tiempo: trimestre** |
| Mes | **Tiempo: mes** |
| Semana | **Tiempo: semana** |
| Fecha de calendario o día | **Tiempo: fecha** |

<div align="left"><img src="./images/analysis-model-time-semantic-roles.png" alt="Atributo Year configurado con el rol semántico Tiempo: año" width="60%" /></div>

Que un atributo se llame “Year” no lo convierte en un atributo de tiempo; hay que asignarle el rol semántico.

El nivel de tiempo se puede definir también desde el árbol del modelo: haga clic con el botón derecho en el atributo, o abra su menú **⋯**, y elija **Convertir tipo › Fecha › Año**, **Trimestre**, **Mes**, **Semana**, **Día**, **Hora**, **Minuto** o **Fecha y hora**. Con **Convertir tipo › Cadena** o **Número**, un atributo de tiempo deja de serlo.

<div align="left"><img src="./images/time-convert-type-hour-minute.png" alt="Menú del atributo de fecha y hora call_time en el árbol del modelo: Convertir tipo › Fecha abierto con Año, Trimestre, Mes, Semana, Día, Hora, Minuto y Fecha y hora, esta última marcada" width="505px" /></div>

### Niveles de hora y minuto

Un atributo de fecha y hora (una sola columna de tipo marca de tiempo) recibe en los informes una jerarquía de fechas: con **Fecha y hora**, **Año → Mes → Día → valor**. Para analizar por hora o por minuto, conviértalo a:

- **Hora**: la jerarquía pasa a ser **Año → Mes → Día → Hora → valor**.
- **Minuto**: la jerarquía pasa a ser **Año → Mes → Día → Hora → Minuto → valor**.

Los niveles adicionales llevan el nombre del atributo, por ejemplo *call_time(Hour)*, y agrupan los valores con `yyyy-MM-dd HH` y `yyyy-MM-dd HH:mm`. No aparecen como campos separados en el árbol del modelo. **Hora** y **Minuto** se ofrecen solo para atributos de fecha y hora de una sola columna; las columnas de fecha y las de texto no los tienen. Si la columna contiene texto, como `2026-09-01 08:01:23.510`, conviértalo antes en una marca de tiempo, por ejemplo con una columna personalizada `CAST([job_time] AS TIMESTAMP)` en el [editor de consultas](/documentation/Model/Query-Editor/).

Si algún informe usa ya el atributo, al cambiar entre **Fecha y hora**, **Hora** y **Minuto** se pregunta primero *¿Cambiar la granularidad temporal de «…»?* y se enumeran esos informes. Tras el cambio, los gráficos que usan un nivel de hora o minuto eliminado indican que falta un campo, y los filtros guardados sobre instantes concretos deben volver a elegirse; los años, meses y días no se ven afectados. **OK** aplica el cambio, y Ctrl+Z lo deshace. Si ningún informe usa el atributo, el cambio se aplica sin preguntar.

### Columnas que solo contienen la hora

Una columna que solo guarda la hora del día (el tipo `TIME` de la base de datos, sin fecha) se convierte, al añadir la tabla, en un atributo del nivel de hora del día con el **Formato de columna fuente** `HH:mm:ss`. No tiene niveles de año, mes ni día.

### Formato de la columna de origen

Todos los atributos de tiempo necesitan un **Formato de columna fuente**, en la sección **Avanzado** del atributo, que coincida con la forma en que el valor está guardado en la columna de origen. La lista ofrece los formatos del nivel de tiempo del atributo; también se puede escribir un patrón. Ejemplos:

| Valor guardado | Nivel de tiempo | Formato de columna fuente |
| --- | --- | --- |
| `2005` | Año | `yyyy` |
| `20051` | Trimestre | `yyyyq` |
| `Q1` | Trimestre | `'Q'q` |
| `200506` | Mes | `yyyyMM` |
| `2005-06` | Mes | `yyyy-MM` |
| `2005-27` (semana 27) | Semana | `yyyy-ww` |
| `20050615` | Día | `yyyyMMdd` |
| `2005-06-15` | Día | `yyyy-MM-dd` |
| `2005-06-15 14:30:05.250` | Fecha y hora, Hora o Minuto | `yyyy-MM-dd HH:mm:ss.SSS` |
| `14:30:05` | Hora del día | `HH:mm:ss` |

Si al guardar hay un atributo de tiempo sin formato, el modelo muestra *El … en la dimensión … no tiene formato de fecha*. Se puede elegir **Continuar para guardar**, pero defina el formato para que las funciones de tiempo y las fechas relativas se resuelvan bien.

Una columna de fecha y hora necesita un formato que incluya la hora. Si el formato del atributo no la incluye, como `yyyy-MM-dd`, **Diagnóstico del modelo** advierte: *El formato de fecha "yyyy-MM-dd" del atributo "…" no incluye la hora, pero el campo contiene fechas con hora, por lo que los formatos de hora definidos en los informes no se aplicarán. Cambie el formato de fecha a …*, con el formato que hay que usar. Al convertir un atributo de fecha y hora con **Convertir tipo** se asigna un formato que conserva la hora.

Los niveles de semana deben empezar el mismo día que indica **Configuraciones › General › Configuración del sistema › Primer día de la semana**; si no, “esta semana” puede corresponder a un miembro equivocado.

## Definir la dimensión temporal predeterminada del modelo

Sin ningún objeto seleccionado en el árbol del modelo, use **Propiedades del modelo › Dimensión temporal predeterminada** para señalar en los metadatos del modelo la dimensión de tiempo principal.

<div align="left"><img src="./images/analysis-model-default-time-dimension.png" alt="Propiedades del modelo con Date seleccionada como Dimensión temporal predeterminada" width="60%" /></div>

El agente toma esta dimensión como referencia de fecha para las medidas que no tienen un **Campo de tiempo predeterminado** propio: una pregunta como “ventas de este año” se interpreta con un campo de fecha de esta dimensión. Si más adelante se quita la dimensión seleccionada, el valor puede aparecer con la nota **ya no existe**; bórrelo o elija otro, y revise **Diagnóstico del modelo**.

Si la dimensión que busca no está en la lista, confirme que es visible y contiene al menos un atributo, y elija **Tiempo** en su **Categoría de dimensión**. Los roles semánticos de tiempo se asignan aparte, para que sus atributos funcionen bien en las consultas con tiempo.

## Definir el campo de tiempo de cada medida para el agente

Seleccione una medida o medida calculada, despliegue **Semántica de negocio** y elija el **Campo de tiempo predeterminado**: el atributo o el nivel de jerarquía que representa cuándo ocurre lo que mide.

<div align="left"><img src="./images/analysis-model-measure-default-time-field.png" alt="Semántica de negocio de una medida con la lista Campo de tiempo predeterminado abierta" width="60%" /></div>

Ejemplos:

- Las ventas netas suelen usar la fecha del pedido o de la transacción.
- Las medidas de reembolsos pueden usar la fecha de devolución en lugar de la del pedido.
- Las existencias en un momento dado usan la fecha de esa instantánea.

Defina este valor por separado en las medidas cuya fecha significa cosas distintas. El ajuste propio de una medida tiene prioridad sobre la **Dimensión temporal predeterminada** del modelo, y una fecha que el usuario nombre en la pregunta prevalece sobre ambos. Las medidas sin ajuste usan la dimensión temporal predeterminada del modelo. Si no hay ninguno de los dos, el agente juzga qué fecha describe la medida, y la respuesta declara esa suposición.

![El agente usa lo primero que encuentra en este orden: una fecha nombrada en la pregunta, el Campo de tiempo predeterminado de la medida, la Dimensión temporal predeterminada del modelo y, sin ningún ajuste, su propio criterio, que la respuesta declara. El Rol semántico o Convertir tipo definen el tipo de nivel de cada atributo para las plantillas de tiempo de las medidas rápidas y las fechas relativas, y no eligen la fecha del agente](./images/agent-date-precedence.svg)

## Modelos con varios roles de fecha

Cuando una misma tabla de fechas cumple varios roles:

1. Clone la tabla de fechas y dé a cada alias un nombre propio de su rol, como **Order Date** o **Ship Date**.
2. Cree una relación independiente desde cada alias hasta la clave correcta de la tabla de hechos.
3. Ofrezca dimensiones y jerarquías específicas de cada rol.
4. Asigne el **Campo de tiempo predeterminado** de cada medida al rol correcto.

Los alias para varios roles se explican en [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/).

## Comprobaciones de inteligencia de tiempo

- Ordene los niveles de la jerarquía desde el periodo más amplio hasta la fecha concreta.
- Asigne expresamente un rol semántico de tiempo a todos los niveles que se usan en cálculos.
- Compruebe el formato de la columna de origen cuando el origen no guarda un valor de fecha nativo.
- Pruebe los cálculos acumulados del año y del trimestre y las comparaciones de periodos en más de un nivel de la jerarquía.
- Si hay varias jerarquías de tiempo, elija campos de tiempo explícitos en las medidas y en las plantillas de cálculo. Las funciones YTD y QTD sin argumentos usan la primera jerarquía de tiempo apta; la **Dimensión temporal predeterminada** del modelo no influye en esa elección.
- Revise **Diagnóstico del modelo** después de cambiar de nombre o quitar una dimensión, un atributo, una jerarquía o un nivel de tiempo.

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Falta una dimensión de tiempo en **Dimensión temporal predeterminada** | Que sea visible, que tenga al menos un atributo y que su categoría sea **Tiempo**; después, sus roles semánticos de tiempo. |
| El agente usa una fecha equivocada | El **Campo de tiempo predeterminado** de la medida afectada, no solo el ajuste del modelo. |
| Los cálculos de tiempo usan una jerarquía equivocada | Los roles semánticos de tiempo, el orden de la jerarquía y los campos de tiempo elegidos expresamente. |
| Un ajuste muestra **ya no existe** | Elija otro valor o borre la referencia obsoleta y revise el diagnóstico. |

## Temas relacionados

- [Crear jerarquías](/documentation/Model/Creating-Hierarchy/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/)
- [Funciones MDX](/documentation/Advanced/MDX-Functions/)
