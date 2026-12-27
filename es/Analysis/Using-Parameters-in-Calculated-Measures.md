---
source: 75a2b0e21e
title: Usar parámetros en medidas calculadas
description: Lea un parámetro en una medida calculada MDX con ParamRef() o con la sustitución de texto ${name}.
---

# Usar parámetros en medidas calculadas

En una medida calculada MDX, `ParamRef()` lee el valor que tiene un parámetro al ejecutar la consulta:

```mdx
ParamRef("ParameterName")
```

El nombre del parámetro va entre comillas, como constante de texto, y tiene que coincidir exactamente con la definición, incluidas las mayúsculas y los espacios. `ParamRef()` devuelve el valor actual; si no hay ninguno, usa el **Valor predeterminado** del parámetro.

## Ejemplo

Con un parámetro numérico `GrowthRate` que guarda una tasa decimal (`0.1` significa 10&nbsp;%):

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

Si guarda puntos porcentuales (`10` significa 10&nbsp;%), divida entre `100`:

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate") / 100)
```

## Sustitución de texto con `${name}`

Una fórmula puede contener también `${name}`. Antes de analizarla, Datafor lo sustituye por el valor del parámetro: el del filtro vinculado o, si no hay, el predeterminado. Es una simple sustitución de texto, así que las comillas de los valores de texto hay que escribirlas en la fórmula:

```mdx
IIf([Store].CurrentMember.Name = "${Region}", [Measures].[Net Sales], NULL)
```

```mdx
[Measures].[Net Sales] * (1 + ${GrowthRate})
```

Use `ParamRef()` si el valor es un número con el que se calcula, y `${name}` si lo necesita dentro de un texto o de una expresión MDX.

## Cambiar de medida con un grupo de botones

Para que los lectores elijan *qué* medida muestra un gráfico, cree un parámetro de tipo Texto llamado `Metric` con los valores de lista `Net sales`, `Orders` y `Avg rating`, vincúlele un **Grupo de botones** y ponga en el gráfico una sola medida calculada que elija la columna:

```mdx
IIf(ParamRef("Metric") = "Orders", [Measures].[Orders],
  IIf(ParamRef("Metric") = "Avg rating", [Measures].[Avg Rating], [Measures].[Net Sales]))
```

Cada una de las tres medidas necesita su formato. Desde la versión 10.03, el **Formato** de la medida también puede ser una expresión MDX, que se evalúa en cada celda:

```mdx
IIf(ParamRef("Metric") = "Orders", "#,##0", IIf(ParamRef("Metric") = "Avg rating", "0.0", "$#,##0"))
```

Con *Orders* elegido, el gráfico muestra 4,916 y no $4,916; la información emergente, los ejes y la exportación a Excel siguen el mismo formato. `Case` funciona igual que `IIf`. Un **Formato** que no es una cadena de formato válida ni una llamada a una función MDX no se aplica, y los valores se muestran sin formato.

Para cambiar el *campo* por el que se agrupa un gráfico, use un [parámetro de campo](/documentation/Analysis/Field-Parameters/).

## Crear la medida

Cree una medida del informe con **Nueva medida › Nueva medida** en el selector de medidas del componente; **Insertar parámetro** añade un `ParamRef()` con el parámetro que elija. Los pasos están en [Medidas calculadas](/documentation/Analysis/Calculated-Measures/), y en [Análisis de hipótesis](/documentation/Analysis/What-if-Analysis/) hay un ejemplo completo con un deslizador. Si el nombre no corresponde a ningún parámetro, la consulta del componente devuelve *Unknown parameter*.

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/)
