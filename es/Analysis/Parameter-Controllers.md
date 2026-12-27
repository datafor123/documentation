---
source: 07cb18f2ad
title: Vincular filtros a parámetros
description: Use un Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla, Deslizador numérico o Fecha para dar valor a un parámetro, y vea qué cambia al vincular un filtro.
---

# Vincular filtros a parámetros

Cualquier filtro de lista, el Deslizador numérico y el componente Fecha pueden dar valor a un parámetro en lugar de filtrar por un campo del modelo. Sustituyen a los controladores de parámetros de las versiones anteriores; los informes que todavía los contienen siguen funcionando.

## Vincular un filtro

1. Cree el parámetro (consulte [Crear parámetros](/documentation/Analysis/Creating-Parameters/)), o créelo desde el filtro en el paso 3.
2. Añada el filtro y elija **Datos › Origen de datos › Parámetro**.
3. Seleccione el parámetro en la lista, que contiene **Parámetros del informe** y **Parámetros globales**. **+ Nuevo parámetro**, al final, abre el cuadro de diálogo del parámetro con un tipo adecuado.
4. Guarde, abra la vista previa y cambie el valor. Compruebe la fórmula, el título o el texto que usa el parámetro.

![Desplegable en modo Parámetro; el parámetro GrowthRate, de tipo Cualquier valor, aparece atenuado y su información emergente explica el motivo](../Visualization/Filters/images/dropdown-parameter-reason.png)

## Qué parámetros puede usar cada filtro

Los parámetros que un filtro no puede usar no se ocultan: aparecen atenuados. Sitúe el puntero sobre uno para ver el motivo.

| Filtro | Parámetro que necesita | Motivo que se muestra si no lo cumple |
| --- | --- | --- |
| Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla | **Lista de valores** o **SQL**, de cualquier tipo | *Los parámetros de valor libre no tienen origen de valores, por lo que los filtros de lista, desplegable y botones no pueden mostrar opciones; cambie el tipo a lista o SQL* |
| Desplegable, Grupo de botones | **Campo** (un [parámetro de campo](/documentation/Analysis/Field-Parameters/)) | El control muestra los nombres visibles de las opciones y toma un solo valor. |
| Deslizador numérico | **Numérico** con **Cualquier valor** | *Tipo de parámetro no compatible* |
| Fecha (**Filtrar por › Campo**) | **Fecha** con **Cualquier valor** | *Un componente de fecha solo puede vincular un parámetro de valor libre de tipo fecha…* |

El Filtro de tabla jerárquica, Buscar y Paginación no se pueden vincular a parámetros. Las variables del sistema no aparecen en la lista porque son de solo lectura.

## Qué cambia al vincular un filtro

- Las opciones salen de la lista o de la consulta SQL del parámetro, y la selección inicial es su valor predeterminado. **Valor predeterminado** y **Mostrar 'Todos'** se ocultan.
- El título es, de forma predeterminada, el nombre del parámetro.
- La selección se escribe en el parámetro y no añade ninguna condición de filtro a otros componentes. Solo vuelven a consultar los datos los que usan el parámetro en su consulta, título o texto.
- **Selección múltiple** escribe un array JSON como `["Base","Optimistic"]`. Solo `${name}` en el SQL de un modelo lo convierte en una lista; `ParamRef()` y los títulos reciben el texto.
- Si hay varios controles vinculados al mismo parámetro, muestran siempre el mismo valor.
- Sin nada seleccionado, se usa el valor predeterminado del parámetro.
- Si se elimina el parámetro, el filtro muestra *El parámetro … ya no existe. Elija otro parámetro en la pestaña Datos*.

Al volver a **Origen de datos › Campo del modelo** reaparece el cuadro del campo y se conserva el modelo de análisis; el campo hay que elegirlo de nuevo.

Si quiere ver un ejemplo completo, un Deslizador numérico vinculado a un parámetro *GrowthRate* que mueve una medida de escenario, consulte [Análisis de hipótesis](/documentation/Analysis/What-if-Analysis/). Los ajustes de rango y paso del deslizador están en [Deslizador numérico](/documentation/Visualization/Number-Range-Filter/#drive-a-parameter).

## Escribir en un parámetro el valor de una Fecha

Un componente Fecha que filtra por un campo puede además copiar su valor en un parámetro: **Acciones › Interacciones › Escribir en el parámetro**. Una fecha única se escribe como `YYYY-MM-DD` y un rango, como `["start","end"]`, así que el parámetro tiene que ser de tipo fecha o texto.

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| El parámetro aparece atenuado. | Sitúe el puntero sobre él y ajuste su tipo o el origen de sus valores, o use el filtro que le corresponde. |
| El valor cambia, pero ningún componente vuelve a consultar los datos. | Ningún componente usa el parámetro, o el nombre está escrito de otra manera o con otras mayúsculas. |
| Una selección múltiple rompe una fórmula. | `ParamRef()` recibe el texto de un array JSON; use una selección única o use el parámetro en el SQL del modelo. |

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Parámetros en los títulos de los componentes](/documentation/Analysis/Creating-Parameters/#component-titles)
