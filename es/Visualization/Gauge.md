---
source: c166f26fb6
title: Indicador
description: Muestre un valor sobre una escala, con un objetivo si lo hay. Cómo se elige el rango, cómo se dibuja el objetivo y las opciones de formato numérico, marcas e información emergente.
---

# Indicador

Es un medidor de aguja: muestra un valor sobre una escala, con un objetivo si lo hay. Resulta útil cuando la escala tiene un rango con sentido para el negocio, como el uso de la capacidad. Para comparar varias categorías, un gráfico [Bullet](/documentation/Visualization/Bullet-Chart/) suele aprovechar mejor el espacio.

## Crear un indicador de rendimiento

1. Añada **Componentes › Gráficos › Tarjetas y KPI › Indicador** (el nuevo mide 320 × 240 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Medida** la métrica real.
3. Defina la escala y el objetivo, con medidas o con números fijos (consulte más abajo).
4. Añada **Serie** solo si necesita un indicador por categoría, por ejemplo por Region.
5. Configure **Filtros** de modo que el valor real, los límites y el objetivo describan la misma población y el mismo periodo.

| Cuadro | Contenido |
| --- | --- |
| **Serie** | Dimensión opcional: un indicador por miembro. |
| **Medida** | El valor real (la aguja y el valor central). |
| **Valor mínimo**, **Valor máximo**, **Objetivo** | Medidas opcionales para los extremos de la escala y el objetivo, por ejemplo una medida de capacidad. No aparecen en el título automático. |
| **Eje temporal** | Campo de fecha opcional, para un filtro **Fecha** de la página que filtre por el eje temporal. |
| **Filtros** | Filtros del componente. |

El objetivo y el máximo de la escala son cosas distintas: el objetivo puede ser 80 en una escala de capacidad que llega a 100. En las medidas de porcentaje, use siempre las unidades en que están guardadas, por ejemplo 0.8 y 1 para una tasa guardada como decimal.

## Definir la escala y el objetivo

Los números fijos se escriben en la pestaña **Estilo**: **Configuración del eje › Valor mínimo** y **Valor máximo**, y **Valor objetivo › Objetivo**. Cada valor se toma del primer origen disponible:

| Valor | 1.º | 2.º | 3.º |
| --- | --- | --- | --- |
| Mínimo y máximo (cada extremo por separado) | Medida en **Datos** | Número en **Estilo › Configuración del eje** | Automático |
| Objetivo | Medida en **Datos › Objetivo** | Número en **Estilo › Valor objetivo › Objetivo** | Ninguno |

Se puede fijar un extremo y dejar el otro automático. Los extremos se redondean: a dos decimales si el rango abarca menos de 1, a un decimal si abarca menos de 5 y a números enteros en los demás casos. Un 0 guardado sigue siendo 0.

Si define un mínimo o un máximo (con un número o una medida) y el máximo no es mayor que el mínimo, el indicador no se dibuja y el componente muestra *El valor máximo debe ser mayor que el valor mínimo.* Con un rango automático, este mensaje no aparece nunca.

### Rango automático

El extremo que no se define se calcula una sola vez para todos los indicadores del componente:

| Datos | Rango |
| --- | --- |
| Valores positivos | De 0 al mayor de estos dos: (valor real más alto × 2) y (objetivo más alto × 1,1), redondeado hacia arriba a 1; 1,2; 1,5; 2; 2,5; 3; 4; 5; 6; 8 o 10 × una potencia de diez. Un valor real de 707.090 sin objetivo da 0–1.500.000. |
| Medida de porcentaje, con todos los valores y objetivos entre 0 y 1 | 0–100&nbsp;% |
| Valores negativos | Mínimo = −(2 × el valor absoluto del más bajo), redondeado; el máximo, como en la primera fila, o 0 si ningún valor es positivo. |
| Todos los valores son 0, o no hay números | 0–1 |

Como el cálculo incluye los objetivos, el objetivo queda siempre dentro del arco. Sin objetivo y sin máximo, la aguja suele quedar cerca del centro del arco. Defina **Valor máximo** cuando la escala tenga un significado de negocio, y dé el mismo rango a varios indicadores si los lectores los comparan: con escalas distintas, el ángulo de la aguja no es comparable. Que un valor se salga de un rango fijo es un motivo para revisar los datos y la escala elegida, no para ampliar el máximo sin más.

## Cómo se dibuja el objetivo

- Una línea corta cruza el arco en el objetivo, con el color definido en **Valor objetivo › Fuente**.
- El valor del objetivo se escribe justo fuera del arco, en su mismo ángulo. Si no hay sitio, todos los indicadores se reducen hasta un 15&nbsp;%; si tampoco basta, la etiqueta pasa al interior del arco.
- Un objetivo fuera del rango se dibuja en el extremo del arco como una línea atenuada, y su etiqueta lleva › (por encima del máximo) o ‹ (por debajo del mínimo).

![Indicador en Vista previa: Gross Margin Rate de 40.85% en una escala fija de 0 a 60 %, con la línea del objetivo de 45 % y su etiqueta fuera del arco](../images/current/gauge-target.jpg)
- Un objetivo escrito en **Estilo** toma el formato del valor principal: junto a 40.97%, un objetivo de 0.3 se muestra como 30.00%.
- Si hay un objetivo, su etiqueta se muestra siempre.

## Dar formato al indicador

| Grupo de Estilo | Opciones | Valores predeterminados |
| --- | --- | --- |
| **Tema** | **Tema predeterminado**, **Tema básico**, **Tema A**. El semicírculo del Tema predeterminado se centra en vertical en la zona de cada indicador. Es el estilo de dibujo del indicador, independiente del [tema del informe](/documentation/Visualization/Report-Themes/). | **Tema predeterminado** |
| **Posición y tamaño** | Desplazamiento **Horizontal** y **Vertical** (de −30 a 50&nbsp;%), **Escala** (90–300&nbsp;%). | 0, 0, 100&nbsp;% |
| **Nombre de la serie** | **Mostrar** el nombre de la serie, **Fuente**. | – |
| **Valor de la medida** | **Mostrar**, **Color del puntero**, **Fuente**. | – |
| **Valor objetivo** | **Objetivo** (número fijo), **Fuente** (también da el color de la línea del objetivo). | – |
| **Configuración del eje** | **Valor mínimo**, **Valor máximo**, **Color del eje**, **Marcas principales**, **Marcas secundarias**, **Etiquetas de marcas**, **Fuente**, **Unidades de visualización**, **Decimales**. | **Marcas principales** y **Marcas secundarias** desactivadas; **Etiquetas de marcas** activadas en los indicadores nuevos y desactivadas en informes anteriores |

### Formato numérico

El formato del valor central y del objetivo se define en el cuadro de diálogo del formato de datos: en **Datos**, haga clic en ⋮ en la medida de **Medida** (o de **Objetivo**) y elija **Formato**. Los indicadores nuevos empiezan con la unidad **Automático** y 2 decimales, de modo que 11.086.000 se muestra como *11.09M*; con **Automático**, todos los indicadores del componente comparten una unidad, elegida por el valor más alto. Un objetivo escrito en **Estilo** toma el formato del valor. Consulte [Formato de datos](/documentation/Visualization/Display-Units/#data-format).

**Configuración del eje › Unidades de visualización** y **Decimales** solo afectan a las etiquetas de las marcas. Con **Automático**, las marcas comparten una unidad elegida según el rango o conservan la del formato de datos, si la tiene. Los porcentajes no se abrevian nunca.

Un indicador de una versión anterior conserva las unidades y los decimales que tenía en la pestaña Estilo, y el cuadro de diálogo **Formato** se abre con ellos.

En una medida de porcentaje, las etiquetas de las marcas dicen 20%, 40%… Si con el tamaño actual se superpondrían, la escala usa menos segmentos (10 y, después, 5, 4, 2 o 1). En indicadores muy pequeños, las etiquetas pueden seguir tocando el valor central o la etiqueta de un objetivo que haya pasado al interior del arco.

## Información emergente

Al situar el puntero sobre un indicador se ve la medida y, después:

| Fila | Contenido |
| --- | --- |
| **Objetivo** | El objetivo, escrito o tomado de una medida, con “(fuera de rango)” si queda fuera de la escala. |
| **Tasa de cumplimiento** | Valor real ÷ objetivo, como porcentaje con un decimal. No aparece si el objetivo es 0. |
| **Diferencia** | Valor real − objetivo, con signo + o −, en el formato del objetivo. |

También aparecen las medidas asignadas a **Valor mínimo** y **Valor máximo**. Consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/).

## Falta de datos

Si ningún indicador tiene un número, por ejemplo porque los filtros lo excluyen todo, el componente muestra el mensaje de falta de datos en lugar de un indicador vacío de 0 a 1. Un indicador con valor 0 se dibuja con normalidad. Consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/).

::: details Abrir informes creados antes de la 10.00
- Los indicadores sin un rango definido usan el nuevo rango automático, así que cambian la posición de la aguja y el relleno.
- El objetivo se dibuja ahora como una línea que cruza el arco, con la etiqueta fuera.
:::
