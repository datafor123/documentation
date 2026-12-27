---
source: 8953bca085
title: Indicador circular
description: Muestre en un anillo cuánto ha avanzado una medida hacia su objetivo. Objetivo tomado de una medida o fijo, ajustes del anillo, etiquetas y colores condicionales.
---

# Indicador circular

Es un anillo de progreso: muestra cuánto ha avanzado una medida hacia un objetivo. Sirve para el grado de avance o de cumplimiento, siempre que el denominador tenga sentido. Si los lectores necesitan además una escala con valores, use el [Indicador](/documentation/Visualization/Gauge/) de aguja.

## Definir el valor real y el objetivo

1. Añada **Componentes › Gráficos › Tarjetas y KPI › Indicador circular** (el nuevo mide 260 × 240 px, con un anillo y una línea para el nombre) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga el importe real en **Métrica de progreso** y el objetivo en **Métrica objetivo**.
3. Si el objetivo es un número fijo y no una medida, escríbalo en **Estilo › Área de trazado › Valor objetivo**.
4. Configure **Filtros** de modo que el valor real y el objetivo abarquen el mismo periodo y la misma población.

Por ejemplo, 75 elementos terminados frente a un objetivo de 100 son un cumplimiento del 75&nbsp;%. Una tasa decimal de 0,75 se compara con un objetivo de 1, no de 100. Evite un objetivo de cero: sin un denominador válido, el porcentaje de avance no significa nada.

Sin objetivo, una medida con formato de porcentaje se compara con el 100&nbsp;%. Las demás medidas no tienen con qué compararse: el anillo se llena hasta la mitad y la etiqueta muestra el propio valor. Antes de la 11.00, en ese caso el anillo mostraba siempre *50.00%*.

El título automático nombra solo la Métrica de progreso, no el objetivo.

![Indicador circular en Vista previa: Net Sales de 2025 al 86.94% de un Valor objetivo fijo de 3,500,000, con el nombre debajo del porcentaje](../images/current/ring-progress-target.jpg)

## Hacer visible el significado

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Área de trazado › Diámetro** | Tamaño del anillo, del 10 al 100&nbsp;%. | 95&nbsp;% |
| **Área de trazado › Grosor del anillo** | Grosor del anillo, del 1 al 30&nbsp;%. | 10&nbsp;% |
| **Área de trazado › Espacio interno** | Espacio interior del anillo, como porcentaje de su ancho (de −50 a 100&nbsp;%). | 0&nbsp;% |
| **Área de trazado › Extremos redondeados** | Redondea los extremos del anillo de progreso. | Desactivado |
| **Área de trazado › Fondo del anillo** | Color de la parte sin completar. | #E0E0E0 |
| **Área de trazado › Valor objetivo** | Objetivo fijo, que se usa si no hay una medida en Métrica objetivo. | Vacío |
| **Área de trazado › Dirección del progreso** | **Horario** o **Antihorario**. | Horario |
| **Colores de los datos › Color condicional** | Color del anillo según condiciones; consulte más abajo. | |
| **Etiquetas de datos › Contenido de la etiqueta** | **Ocultar**, **Valor** o **Porcentaje**, en el centro. | Porcentaje |
| **Etiquetas de datos › Decimales** | Decimales del porcentaje. | 2 |
| **Etiquetas de datos › Mostrar nombre**, **Nombre**, **Fuente del nombre** | Una línea con el nombre debajo del valor. Si **Nombre** está vacío, se muestra el de la Métrica de progreso. | Mostrar nombre, activado en los nuevos y desactivado en informes de versiones anteriores |
| **Etiquetas de datos › Subetiqueta**, **Fuente de la subetiqueta** | Añade el valor de la Métrica de progreso, el de la Métrica objetivo o los dos, para que los lectores vean los importes que hay detrás del porcentaje. | Ninguna |

Use un nombre breve, como Order completion. El anillo no tiene el interruptor **Mostrar información emergente**.

**Color condicional** abre un cuadro de diálogo en el que se elige el **Tipo de configuración**, **Valor** o **Porcentaje**, y se añaden rangos con un **Valor inicial**, un **Valor final** (en blanco significa −∞ o +∞) y un **Color**. Una condición sobre el porcentaje no es lo mismo que una sobre el valor: compruebe el tipo elegido y pruebe los valores límite. Use colores condicionales solo si los umbrales tienen un significado claro.

## Por encima del objetivo, valores vacíos y clics

Por encima del 100&nbsp;%, el anillo está lleno sin más, así que no indica en cuánto se ha superado el objetivo. Lea la etiqueta con el número y, si importa, muestre los importes con **Subetiqueta**.

Si el porcentaje no es el esperado, revise las unidades, si el objetivo es cero o falta, y si la medida de objetivo se repite con una granularidad más fina.

Si el valor real está vacío, el anillo muestra el mensaje de falta de datos en lugar de 0.00%, también con un objetivo fijo. **Estilo › Datos vacíos** cambia solo el texto; consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/).

El clic en el anillo no filtra, profundiza ni resalta nada, pero sí ejecuta el script que haya en **Acciones › Eventos › Clic en el área de trazado**.

::: details Abrir informes creados antes de la 10.00
- **Fondo del anillo** ahora se aplica. Las versiones anteriores dibujaban la parte sin completar con el segundo color de la paleta (a menudo rojo), así que esos anillos se ven distintos.
- Un anillo sin valor real muestra el mensaje de falta de datos en lugar de 0.00%.
- El título automático ya no incluye la medida de objetivo.
:::
