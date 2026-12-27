---
source: 3b62683457
title: Deslizador numérico
description: Filtre por un rango de un campo numérico o cambie un parámetro numérico para un análisis de hipótesis.
---

# Deslizador numérico

El **Deslizador numérico** tiene dos funciones, que se eligen en **Datos › Origen de datos**:

| Origen de datos | Función | Tiradores | Filtra los componentes vinculados |
| --- | --- | --- | --- |
| **Campo del modelo** | Filtrar por un rango de un campo numérico, como el valor del pedido. (En versiones anteriores era el *Range filter*.) | Dos, o uno con ≤ / ≥ | Sí |
| **Parámetro** | Cambiar un dato numérico que leen las fórmulas, como una tasa de crecimiento. | Uno | No |

## Filtrar por un campo numérico

1. Añada **Componentes › Filtros › Deslizador numérico**.
2. En **Datos**, deje **Origen de datos › Campo del modelo** y elija el **Modelo de análisis** y un **Campo numérico**.
3. En **Estilo › Opciones › Tipo de filtro**, elija **Rango**, **Menor o igual** o **Mayor o igual**.
4. En **Acciones › Interacciones**, marque los **Componentes vinculados**.

La lista **Campo numérico** contiene solo los campos de dimensión que el modelo define como numéricos (cuantitativos); si no hay ninguno, muestra **Vacío**. Aquí no se puede filtrar por un rango de una medida, como un importe. Para eso, use un [filtro de componente](/documentation/Analysis/Component-Level-Filtering/) con una condición.

**Menor o igual** y **Mayor o igual** filtran solo por el extremo elegido. Los valores que quedan fuera del rango de datos que había al configurar el filtro, por ejemplo pedidos mayores cargados después, también se incluyen.

El paso se calcula a partir del rango de los datos, y los cuadros de entrada muestran separadores de miles. Los lectores pueden arrastrar los tiradores o escribir un valor, que se aplica al presionar Enter o al salir del cuadro. **Borrar selecciones**, en la barra del filtro, vuelve al rango completo.

## Cambiar un parámetro

Elija **Origen de datos › Parámetro** y un parámetro **Numérico** con **Cualquier valor**, por ejemplo `GrowthRate`, con el valor predeterminado `0.1`; las condiciones que debe cumplir están en [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/). Después defina **Valor mínimo**, **Valor máximo** y **Paso**, por ejemplo `-0.2`, `0.2` y `0.01`.

![Deslizador numérico vinculado al parámetro del informe GrowthRate, con Valor mínimo -0.2, Valor máximo 0.2 y Paso 0.01](./images/numeric-slider-growthrate.png)

Si deja el rango vacío, se calcula a partir del valor predeterminado del parámetro: con un valor positivo *v* va de 0 a 2*v*; con uno negativo, de 2*v* a 0; y con 0, de 0 a 20. El paso sigue los decimales de ese valor (0,1 → 0,1; 0,05 → 0,01; un entero → 1).

Un valor escrito fuera del rango se sustituye por el extremo más cercano: en un deslizador de 0 a 2,4, un 5 pasa a 2,4 y un −3, a 0. (En un deslizador de campo del modelo, un valor escrito fuera del rango de los datos se conserva y se usa para filtrar.)

Hay un ejemplo completo en [Análisis de hipótesis](/documentation/Analysis/What-if-Analysis/).

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/)
