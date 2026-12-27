---
source: 0cd6b990ad
title: Mapa coroplético
description: Coloree según una medida las regiones de un mapa de la herramienta GeoJSON. Cómo se asocian los valores a las regiones, la barra de color (Selector de datos), las reglas de color y el recuadro del mapa de China.
---

# Mapa coroplético

Un mapa coroplético colorea regiones geográficas, como países, provincias o estados, según una medida. Usa los mapas de regiones que se mantienen en la [herramienta GeoJSON](/documentation/Tools/GeoJSON/) y no necesita ningún servicio de mapas en línea.

Las regiones grandes llaman la atención sea cual sea su valor. Decida si responde a su pregunta un total absoluto o una medida normalizada (por habitante, por tienda, una tasa). Para mostrar los valores con marcadores de distinto tamaño, use el [Mapa de marcadores](/documentation/Visualization/Marker-Map/).

## Asignar las regiones y elegir el mapa

1. Añada **Mapa coroplético** desde **Componentes › Gráficos › Mapas** (480 × 360 px) y elija un modelo de análisis.
2. Asigne **Campo geográfico** y **Medida**.
3. Elija el **Mapa** en la pestaña **Datos**. En la lista se puede buscar, y al principio está seleccionado **World**. Al cambiar de mapa se restablecen el centro y el zoom guardados.
4. Añada **Tooltips**, un **Eje temporal** y los **Filtros** que necesite.
5. Compare con los datos de origen algunas regiones que conozca.

![Pestaña Datos del mapa coroplético: Campo geográfico Country, Medida Parcels y la lista Mapa, con búsqueda, abierta en World, World/Argentina, World/Australia y otros submapas](./images/filled-map-data.png)

En el mapa **United States**, los códigos de estado de dos letras, como `CA`, `OR` y `WA`, se reconocen por los alias de región del mapa:

![Mapa coroplético con el mapa United States: Washington, Oregon y California coloreados según las ventas de las tiendas, con la barra de color de Bajo 270.88K a Alto 531.48K abajo a la izquierda](./images/filled-map-us-states-store-sales.jpg)

## Cómo se asocian los valores a las regiones

Cada valor del Campo geográfico se busca entre las regiones del mapa elegido: primero en todos los nombres, después en todos los códigos y por último en todos los alias.

1. El nombre de la región (`name` en el GeoJSON).
2. El código administrativo (`adcode`, el código de 6 dígitos de las divisiones administrativas chinas, por ejemplo 110000 para Beijing).
3. Los alias de la región (`aliases`, que se definen en la herramienta GeoJSON).

Se usa la primera coincidencia, que debe ser exacta, incluidos los espacios y las mayúsculas. Un valor vacío no coincide con nada.

![En el mapa World, Canada coincide por el nombre y CAN y CA por los alias, así que las tres filas se unen en Canada con 40 + 25 + 10 = 75; Georgia coincide con el país aunque los datos se refieran al estado de EE. UU.; Calif. no coincide con nada y aparece el aviso 1 de 3 regiones no coinciden con el mapa actual. En el mapa de China, el adcode 110000 prevalece sobre el mismo alias en Liaoning](./images/filled-map-region-matching.svg)

- **Varias formas de escribir una región**: las filas que corresponden a la misma región (por ejemplo `Canada`, `CAN` y `CA` en el mapa World) y tienen iguales los demás miembros se unen en un solo punto de datos. Sus valores se **suman**, la información emergente muestra todas las formas y el filtro cruzado usa el miembro de la primera fila. También se suman los promedios y las razones, así que, si la medida no es aditiva, use una sola forma por región.
- **Escala de color**: el mínimo y el máximo salen solo de las regiones que coinciden con el mapa, de modo que una fila mal escrita no amplía la escala. Si no coincide ninguna, se usan todas las filas.
- **Regiones sin coincidencia**: en modo de edición, un cuadro amarillo arriba a la izquierda dice *{count} de {total} regiones no coinciden con el mapa actual*; sitúe el puntero sobre él para ver los nombres (hasta 30). No aparece en modo de vista ni cuando todo coincide. Tampoco avisa si un valor coincide con una región distinta de la prevista: en el mapa World, “Georgia” es el país y “CA” es Canadá. Elija el mapa que corresponde a los datos.
- **Sin datos**: si la consulta no devuelve filas, el mapa gris permanece y encima se escribe el [mensaje de falta de datos](/documentation/Visualization/Empty-Data-and-Errors/). El mapa se puede seguir ampliando y desplazando, y el menú del componente sigue disponible, también para subir un nivel después de profundizar.

## Reglas de color

De forma predeterminada, las regiones se colorean con un degradado que va del azul claro (valor más bajo) al azul (más alto). Para cambiarlo, abra **Color** en el menú del campo de **Medida** y active **Habilitar**:

- **Estilo de formato › Degradado**: **Color mínimo**, **Color máximo** o un **Predefinido**, como *Azules (secuencial)*.
- **Estilo de formato › Reglas**: el editor de reglas común ([Formato condicional](/documentation/Visualization/Conditional-Colors/)), con **Nueva regla**, **Invertir orden de colores** y **Color de los demás valores**.

En el mapa:

- Si dos reglas se superponen, se aplica la primera. Una regla cubierta en parte muestra en la barra de color solo el tramo que le queda; una cubierta por completo no aparece.
- El 0 es un límite de verdad; un límite vacío significa que no hay límite; un texto que no es un número no coincide con nada.
- Mayor que, mayor o igual a, menor que y menor o igual a se aplican de forma exacta: “menor que 100” no incluye el 100. Los límites en porcentaje se calculan entre el mínimo y el máximo de la escala de color.
- Las regiones cuyo valor no cumple ninguna regla toman **Color de los demás valores**, si está activado, o **Estilo › Región › Color sin datos**.
- Al desactivar **Habilitar** vuelve de inmediato el degradado predeterminado.

## Selector de datos (barra de color)

**Estilo › Selector de datos** controla la barra de color.

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Mostrar** | Muestra la barra de color. Arrastre sus tiradores redondos para limitar el rango de valores que se colorea. | Activado |
| **Orientación** | **Horizontal** o **Vertical**. | Vertical |
| **Posición** | Superior izquierda, Centro superior, Superior derecha, Centro izquierda, Centro derecha, Inferior izquierda, Centro inferior, Inferior derecha. | Inferior izquierda |
| **Mostrar texto de los extremos** | Texto en los dos extremos de la barra. | Activado |
| **Texto del extremo alto** / **Texto del extremo bajo** | Sus propios textos; vacíos, se muestra “Alto” / “Bajo”. | Vacío |
| **Mostrar valores** | Valores junto a los tiradores. | Activado |
| **Unidades de visualización** | **Según el formato de la medida**, **Automático** o una unidad fija ([Unidades de visualización](/documentation/Visualization/Display-Units/)). | Mapas nuevos: Automático. Informes anteriores: Según el formato de la medida |
| **Decimales** | **Automático** o 0–4. | Automático |
| **Fuente** | Fuente de los textos de los extremos y de los valores. | 12 px, fuente del informe |

- **Según el formato de la medida** usa el formato propio de la medida, con unidades, decimales, prefijo y sufijo.
- Con reglas de color no hay textos en los extremos: cada regla lleva escrito su rango, con las **Unidades de visualización** y los **Decimales** elegidos.
- En modo de edición, al arrastrar un tirador se mueve el tirador, no el componente.

::: details Abrir informes creados antes de la 10.00
- Los antiguos ajustes de posición horizontal y vertical pasan a ser **Posición**: una barra centrada en medio del mapa pasa a Centro inferior; si no había posición, queda en Inferior izquierda.
- El texto de la barra pasa a la fuente predeterminada del informe, y los textos de los extremos se separan un poco más de la barra para no taparse con los tiradores.
:::

## Región, zoom y desplazamiento, información emergente

| Grupo | Opción | Efecto | Valor predeterminado |
| --- | --- | --- | --- |
| **Etiquetas de datos** | **Mostrar**, **Fuente** | Valores sobre las regiones. | Desactivado |
| **Región** | **Mostrar nombre de la región** | Escribe los nombres de las regiones. | Desactivado |
| | **Fuente** | Fuente de los nombres de las regiones. | 10 px |
| | **Color sin datos** | Relleno de las regiones sin datos. | Gris claro |
| | **Borde** | Ancho, color y tipo de línea de los bordes de las regiones. | 1 px, blanco, continua |
| **Zoom y desplazamiento** | **Zoom y desplazamiento** | **Desactivado**, **Zoom**, **Desplazar** o **Zoom y desplazamiento** para los lectores. | Zoom y desplazamiento |
| **Información emergente** | **Mostrar información emergente** | Datos al situar el puntero encima ([Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)). Se cierra cuando el puntero sale del mapa. | Activado |
| **Datos vacíos** | **Mostrar mensaje**, **Texto sin datos**, **Fuente** | El mensaje que se escribe cuando la consulta no devuelve filas. | Activado |

Desplace y amplíe el mapa en modo de edición y guarde el informe para conservar esa vista.

**Rueda del ratón en el editor**: si **Zoom y desplazamiento** incluye el zoom, la rueda desplaza la página del informe; para ampliar o reducir el mapa, mantenga presionada **Ctrl** (**⌘** en Mac) y gire la rueda, o use el gesto de pellizco en el panel táctil. Durante 1,5 s aparece un aviso: *Mantén pulsada la tecla Ctrl y desplázate para hacer zoom en el mapa*. En modo de vista y en la vista ampliada, la rueda actúa directamente sobre el zoom del mapa.

Dentro del componente, el mapa conserva la forma del mapa GeoJSON; no se estira a las proporciones del componente.

## Mapa de China

En el mapa de China, las islas del mar de China Meridional se dibujan a menor escala en un recuadro, abajo a la derecha del mapa. El recuadro lleva el rótulo en el idioma de la interfaz (*Islas del Mar de China Meridional* en español) y no responde al puntero. Las islas toman en él el color de Hainan. Como ya no alargan el mapa hacia el sur, el territorio continental se dibuja más grande en un componente del mismo tamaño. El Mapa de marcadores dibuja el mismo recuadro sobre los contornos de regiones de China.

::: details Abrir informes creados antes de la 10.00
- Si un mapa de China se había desplazado o ampliado y esa vista está guardada, se ve distinto después de la actualización: aparece más grande y puede quedar cortado en parte. Abra el informe en modo de edición, ajuste la posición y el zoom del mapa y guárdelo de nuevo. Los mapas sin una vista guardada no cambian.
:::

## Profundizar y cambiar de gráfico

- Para [profundizar](/documentation/Analysis/Drill-down/) de una región a sus subregiones, la herramienta GeoJSON debe tener un submapa de esa región. Un clic en una región sin submapa, o en un punto fuera de las regiones del mapa, no profundiza: cuenta como un clic normal, así que la región se resalta y aplica un filtro cruzado a otros componentes. Solo si el submapa no se puede cargar por un error del servidor aparece arriba un mensaje breve: *No se pudo cargar el mapa de esta región*.
- **Cambio de gráfico**, en la barra de herramientas, ofrece los gráficos de datos (tablas, tarjetas, columnas, líneas, pastel, etc.), no el Mapa de marcadores ni el Mapa de calor. Un gráfico de datos se puede cambiar a Mapa coroplético.
- El clic en una región puede aplicar un [filtro cruzado](/documentation/Analysis/Cross-Filtering/) a otros componentes.
