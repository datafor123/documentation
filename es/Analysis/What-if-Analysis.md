---
source: 349d965391
title: Análisis de hipótesis
description: Cree un escenario de crecimiento con un parámetro del informe, una medida calculada con ParamRef y un Deslizador numérico, y compruebe después los valores.
---

# Análisis de hipótesis

El análisis de hipótesis vuelve a calcular una medida existente con un supuesto explícito. Es un análisis de escenarios determinista, no una previsión.

Este ejemplo compara **Net Sales** con un escenario que aplica la misma tasa de crecimiento a todas las regiones. Use el modelo **Retail Chain Operations**, con **Region** y **Net Sales** y un filtro de componente **Year = 2025**. El escenario cambia la escala del resultado existente; no simula cambios en la demanda, los costos ni la combinación de productos.

Parta de un gráfico de **Columnas agrupadas** con **Region** en **Eje X** y **Net Sales** en **Medidas**. Si es la primera vez que usa el editor, siga antes [Crear su primer informe de análisis](/documentation/Start/Create-Your-First-Analysis-Report/).

## 1. Crear la entrada del escenario

Abra **Gestionar parámetros** en la barra de herramientas del informe, haga clic en **+** y use estos ajustes:

| Campo | Valor |
| --- | --- |
| **Nombre** | `GrowthRate` |
| **Tipo** | **Numérico** |
| **Valores sugeridos** | **Cualquier valor** |
| **Valor predeterminado** | `0.1` |

El valor es una tasa decimal: `0.1` es un aumento del 10&nbsp;% y `-0.2`, una reducción del 20&nbsp;%. Guarde el parámetro y cierre el cuadro de diálogo **Parámetros**.

![Configuración del parámetro del informe](../Visualization/images/current/parameter-editor.jpg)

El procedimiento completo está en [Crear parámetros](/documentation/Analysis/Creating-Parameters/).

## 2. Crear la medida del escenario

En el selector de medidas del componente de destino, elija **Nueva medida › Nueva medida**. Cree una medida del informe llamada `Scenario Net Sales` con esta fórmula MDX:

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

Use **Formato › #,##0.00** y haga clic en **Agregar**. Deje **Net Sales** y **Scenario Net Sales** en **Medidas** del gráfico para que los lectores puedan compararlas.

![Fórmula de la medida del escenario con GrowthRate](../Visualization/images/current/scenario-measure.jpg)

Parta de una medida de negocio agregada y válida. No la sustituya por una expresión como el precio unitario agregado multiplicado por la cantidad agregada: normalmente no da lo mismo que sumar las ventas de cada transacción.

Si prefiere guardar puntos porcentuales, como `10`, divida el valor del parámetro entre `100` en la fórmula.

## 3. Añadir el control y el resultado

1. Añada un **Deslizador numérico** desde **Componentes › Filtros**.
2. En **Datos**, elija **Origen de datos › Parámetro** y seleccione **GrowthRate**.
3. En el mismo panel, ponga **Valor mínimo** en -0.2, **Valor máximo** en 0.2 y **Paso** en 0.01.
4. En **Estilo › Título** del gráfico, escriba `Sales Scenario (rate: ${GrowthRate})`.
5. Guarde y abra la **Vista previa**. Mueva el deslizador, o escriba un valor en su cuadro y presione **Enter**.

![Deslizador numérico vinculado a GrowthRate con un rango decimal, junto al gráfico cuyo título muestra la tasa](../Visualization/images/current/scenario-slider-growthrate.jpg)

## 4. Validar el resultado

Use el valor de partida de **Net Sales** como caso de control:

| Valor del parámetro | Resultado esperado |
| --- | --- |
| `-0.2` | `0.80 × Net Sales` |
| `0` | `1.00 × Net Sales` |
| `0.2` | `1.20 × Net Sales` |

Compare los valores exactos con **⋮ › Vista previa de los datos** del gráfico. Por ejemplo, si Net Sales de Central China es de **372,226.37**, los tres resultados son **297,781.10**, **372,226.37** y **446,671.64**. Sus valores pueden ser otros si cambian los datos de origen o los filtros.

![Valores del escenario con una tasa de crecimiento de 0.2](../Visualization/images/current/scenario-data-preview.jpg)

Vuelva a `0.1` y compruebe que el título dice **Sales Scenario (rate: 0.1)**. Abra de nuevo el informe guardado para comprobar su estado inicial.

![Escenario de ventas guardado con una tasa de crecimiento de 0.1](../Visualization/images/current/scenario-result.jpg)

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Aparece `Unknown parameter` cuando el componente consulta los datos. | Escriba el nombre del parámetro exactamente igual, con las mismas mayúsculas y espacios. |
| El parámetro no aparece en el Deslizador numérico. | Elija **Origen de datos › Parámetro** y revise el tipo del parámetro; en este ejemplo es **Numérico / Cualquier valor**. |
| El resultado no cambia. | Compruebe que el deslizador y `ParamRef()` usan el mismo parámetro y que el componente usa `Scenario Net Sales`. |

Las reglas de `ParamRef()` están en [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
