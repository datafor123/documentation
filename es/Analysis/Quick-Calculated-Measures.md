---
source: dce5184a7b
title: Medidas rápidas
description: Cree comparaciones de periodos, porcentajes, acumulados, medias móviles y posiciones a partir de plantillas, sin escribir MDX.
---

# Medidas rápidas

Una medida rápida es una medida calculada que parte de una plantilla: se eligen el cálculo y la medida, y Datafor escribe la fórmula.

![Nueva medida rápida con el grupo A lo largo de las filas](./images/quick-measure-along-rows.png)

## Crear una medida rápida

1. Empiece en uno de estos dos lugares:
   - En el panel **Modelo de análisis**, sitúe el puntero sobre el grupo **Medida** y haga clic en **+ › Nueva medida rápida**. No hace falta seleccionar ningún componente: la medida se crea para el modelo que aparece en la parte superior del panel y queda en **Medidas calculadas**, lista para arrastrarla a cualquier componente.
   - Con un componente seleccionado, abra **Datos**, haga clic en **+** debajo de un cuadro de medidas y elija **Nueva medida ▾ › Nueva medida rápida**, en la parte inferior del selector. La medida se coloca además en ese cuadro.
2. Elija una plantilla en un grupo o búsquela.
3. Escriba un **Nombre**, elija la **Medida** y complete las opciones de la plantilla.
4. Compruebe el **Formato**. Las plantillas de tasas y porcentajes empiezan con `0.0%`; las demás, con `#,##0.00`. Si escribe un formato, se conserva al cambiar de plantilla.
5. Haga clic en **Agregar**. La medida se guarda con el informe y la pueden usar todos sus componentes basados en el mismo modelo.

Las medidas rápidas son medidas calculadas del informe y se modifican o eliminan como las demás; consulte [Medidas calculadas](/documentation/Analysis/Calculated-Measures/#edit-or-delete).

## Grupos de plantillas

| Grupo | Plantillas |
| --- | --- |
| **Cálculo básico** | Suma, Resta, Multiplicación, División |
| **Valor del período comparable** | Valor comparable del año anterior, trimestral, mensual, semanal y diario; Valor comparable secuencial |
| **Tasa de cambio entre períodos** | YOY, QOQ, MOM, WOW, DOD; Tasa de cambio entre períodos |
| **Valor de cambio entre períodos** | ΔYOY, ΔQOQ, ΔMOM, ΔWOW, ΔDOD; Valor absoluto de cambio entre períodos |
| **Acumulado** | YTD, QTD, MTD, WTD |
| **Agregado por categoría** | Agregado, Promedio, Suma, Máximo y Mínimo por categoría; Correlación por categoría; Covarianza total y muestral |
| **Cálculo de porcentaje** | Porcentaje, Porcentaje por fila, Porcentaje por columna |
| **A lo largo de las filas** | Total acumulado, Media móvil, Posición, Diferencia con la fila anterior, Variación respecto a la fila anterior (%) |

Las plantillas de periodos necesitan una jerarquía de tiempo en el modelo; consulte [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

### Datos por horas: las plantillas de días

**Valor comparable diario**, **DOD(Tasa de cambio diaria)** y **ΔDOD(Valor de cambio diario)** solo aparecen si la jerarquía de tiempo del modelo llega a horas o minutos (consulte [Niveles de hora y minuto](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)). Comparan cada fila con la misma hora de un día anterior; **Número de días** indica cuántos días antes (1 para ayer, 7 para el mismo día de la semana anterior). Con horas en las filas, las 14:00 del 16 de diciembre se comparan con las 14:00 del 15 de diciembre; con días en las filas, cada día se compara con el anterior. **Valor comparable diario** devuelve el valor anterior, **DOD** el cambio en porcentaje y **ΔDOD** la diferencia.

En un modelo sin horas, compare los días con **Valor comparable secuencial** o **Tasa de cambio entre períodos**.

### Con qué periodo se compara

| Situación | Se compara con |
| --- | --- |
| Sin filtro de fecha | El periodo de cada fila, desplazado: con meses en las filas, cada mes se compara con el mismo mes del año anterior (YOY) o con el mes anterior (MOM). |
| Un filtro de rango de fechas y un nivel de tiempo más detallado en las filas | La parte del rango que corresponde a cada fila, desplazada. Antes de la versión 10.00, todas las filas se comparaban con el total desplazado del rango entero. |
| Un filtro de rango de fechas y ningún nivel de tiempo en las filas | El rango entero, desplazado. |
| Plantillas **Valor comparable secuencial**, **Tasa de cambio entre períodos** y **Valor absoluto de cambio entre períodos** | La ventana inmediatamente anterior, con la misma duración en periodos de calendario: abril–agosto se compara con noviembre–marzo. |
| Una ventana de meses completos | Meses completos: febrero se compara con todo enero, no con los días 1 a 28 de enero. |

Una fila sin periodo comparable queda con un valor vacío. Las funciones que usan las plantillas se describen en [Funciones MDX › Comparaciones de periodos](/documentation/Advanced/MDX-Functions/).

## A lo largo de las filas

Estas plantillas recorren las filas **en el orden en que se muestran**, después de ordenar, filtrar y aplicar los límites de filas:

| Plantilla | Resultado | Opciones |
| --- | --- | --- |
| **Total acumulado** | Suma la medida desde la primera fila hasta la actual. | – |
| **Media móvil** | Promedio de la fila actual y de las anteriores. | **Periodos** (3 de forma predeterminada). Las primeras filas, que tienen menos periodos, quedan vacías. |
| **Posición** | Lugar que ocupa la fila según la medida. Los empates comparten posición: 1, 2, 2, 4. | **Orden**: Descendente (predeterminado) o Ascendente |
| **Diferencia con la fila anterior** | La fila actual menos la de arriba. | – |
| **Variación respecto a la fila anterior (%)** | El cambio respecto a la fila de arriba, en porcentaje. Vacío si la fila de arriba está vacía o es 0. | – |

![Total acumulado de Net Sales en las 5 primeras provincias](./images/quick-measure-running-total.png)

- Si el campo exterior de las filas es otro campo, el cálculo vuelve a empezar en cada grupo exterior.
- Con varios niveles de la misma jerarquía en las filas, como el año y el mes de una fecha, el cálculo **no** vuelve a empezar en el año siguiente: el total acumulado de enero continúa desde diciembre del año anterior. Para que el acumulado empiece de nuevo cada año, use **YTD**, que siempre cuenta desde el 1 de enero.
- Las filas de total y subtotal quedan vacías en estas medidas.
- La *fila anterior* es la que está encima en pantalla, no el periodo de calendario anterior. Para el crecimiento de un mes a otro, use las plantillas de periodos.
- Para hacer un gráfico de Pareto (80/20) con un total acumulado, ordene por valor descendente y añada una plantilla de porcentaje.
- En Posición, cambie el **Formato** a `#,##0`; si no, se ve *1.00*.

Estas plantillas necesitan en el servidor el motor de consultas de la 10.00.

Las medidas que necesitan muchos informes deben estar en el modelo; consulte [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

Ver también: [Medidas calculadas](/documentation/Analysis/Calculated-Measures/) · [Límite de filas: los N primeros o últimos](/documentation/Analysis/Top-Bottom-N/)
