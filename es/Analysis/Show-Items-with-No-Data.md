---
source: b95ce2f87e
title: Mostrar ítems sin datos
description: Conserve en un gráfico o una tabla los miembros de una dimensión que no tienen valor en la medida. Qué efecto tiene la opción en todo el eje y qué otros ajustes hay para los valores vacíos.
---

# Mostrar ítems sin datos

Esta opción mantiene a la vista los miembros de una dimensión que no tienen resultado en la consulta actual, por ejemplo los meses sin ventas o los productos que no se han vendido.

1. Seleccione el gráfico o la tabla y abra **Datos**.
2. Sitúe el puntero sobre un campo de dimensión y elija **⋮ › Mostrar ítems sin datos**.

El campo muestra entonces en **Datos** un icono con la información emergente *Ajustes de datos cambiados: Mostrar ítems sin datos*. La opción está en el menú ⋮ de los campos de categoría, fila y columna de gráficos y tablas; si un grupo de campos no la admite, aparece atenuada.

## La opción vale para todo el eje

Normalmente, la consulta elimina las filas y columnas vacías. **Mostrar ítems sin datos** lo evita en todo el eje en el que está el campo, no solo en ese campo: al activarla en un campo de las filas aparecen también los miembros vacíos de los demás campos de las filas, y la opción se ve marcada en todos ellos.

Con dos o más campos en el eje se devuelven todas las combinaciones de sus miembros, incluidas las que nunca se dan. Por ejemplo, Region × Product con 8 regiones y 3000 productos da 24.000 filas, aunque la mayoría de los productos se venda en una sola región. Una consulta así puede detenerse en el **Máximo de registros de consulta** de la página (Página → **Configuraciones** › **Rendimiento**, 20.000 de forma predeterminada) y mostrar *Solo se muestran las primeras … de … filas*. Use la opción con un solo campo en el eje, o acote los demás con filtros. Consulte [Configuración de la página](/documentation/Visualization/Size-Display/).

Un filtro sobre el propio campo se sigue aplicando: un miembro excluido no vuelve a aparecer. Un filtro sobre otro campo, como Year = 2025, solo deja vacíos los valores, así que se muestran los miembros sin datos de 2025. La opción tampoco añade miembros que no existen en el modelo, como un mes que falta en la tabla de fechas.

En este gráfico, un filtro de componente conserva Region = East China y **Mostrar ítems sin datos** está activada en City: las ciudades de las demás regiones siguen en el eje, sin columnas.

![Net Sales por City con filtro en East China; las demás ciudades aparecen sin datos](./images/show-items-no-data.jpg)

## Cómo se ven los miembros vacíos

- En un gráfico, el miembro aparece en el eje o en la leyenda, sin columna, barra ni punto. El valor está vacío, no es cero.
- En una tabla o una tabla dinámica, la fila o la columna aparece con las celdas vacías.

| Ajuste | A qué se aplica |
| --- | --- |
| **Mostrar ítems sin datos** (dimensión) | Los miembros sin resultado siguen en el gráfico o la tabla. |
| **Valores vacíos como** (medida, en Tabla, Tabla dinámica y Tarjeta de medida) | Las celdas vacías muestran un texto sustituto, como `-`. |
| **Texto sin datos** (Estilo → Datos vacíos) | Todo el resultado está vacío. Consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). |
| **Valor vacío como** (Tarjeta de medida) | La tarjeta no tiene valor. |

En un eje de fechas continuo, los periodos que faltan ya se ven como huecos; consulte [Tipo de eje X](/documentation/Visualization/X-Axis-Type-Settings/).
