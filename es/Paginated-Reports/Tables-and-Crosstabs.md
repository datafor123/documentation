---
source: 7045470da6
title: Tablas y tablas cruzadas
description: Columnas, grupos, subtotales y total general de una tabla; tablas padre-hijo para balances y otros estados con sangría, también en forma de cuenta; filas, columnas, medidas y totales de una tabla cruzada; cómo se calculan los totales, en especial “Calculado por el modelo”; formatos condicionales y plantillas de estilo.
---

# Tablas y tablas cruzadas

El cuerpo de un informe paginado contiene **tablas** (listas de filas, con grupos o sin ellos) y **tablas cruzadas** (filas por columnas, con medidas en las celdas). Esta página trata de una sola; para poner varias en un informe, consulte [Secciones y varias tablas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). Un bloque se selecciona con un clic en una celda de datos del lienzo, y sus propiedades están en las pestañas **Datos** y **Estilo**.

## Tabla

<img src="./images/designer-table-data.png" alt="Pestaña Datos de una tabla: Fila de total general con su etiqueta, el aviso cuando no hay datos, el grupo Region con las marcas Encabezado y Subtotal, y cuatro columnas con sus totales, con Average Order Value en Calculado por el modelo" width="340" />

### Columnas

Para añadir una columna, arrastre un campo a la tabla o a **Columnas** en el panel, haga clic en **+** junto a **Columnas** o use el menú contextual del campo. En la lista, cada columna muestra su total (por ejemplo, **Σ Suma** o **Σ Calculado por el modelo**) y cuántos formatos condicionales tiene. Haga clic en una columna, en el lienzo o en la lista, para editarla:

| Propiedad | Observaciones |
| --- | --- |
| **Campo**, **Título** | El campo del conjunto de datos y el texto del encabezado, que también se cambia con doble clic en el encabezado del lienzo. |
| **Ancho** (mm) | Vacío, la columna comparte a partes iguales con las demás columnas automáticas el ancho que queda. La suma de los anchos no debe pasar del ancho útil de la página; si lo supera, el informe tiene un problema y no se puede abrir. |
| **Alineación** | Izquierda, centro o derecha. Los números van a la derecha de forma predeterminada. |
| **Formato** | Un patrón de número, como `#,##0.00` o `0.0%`, o de fecha, como `yyyy-MM-dd`. |
| **Orden** | Sin orden, ascendente o descendente. Las filas se ordenan dentro de su grupo; si hay varias columnas ordenadas, se aplican en el orden de las columnas. |
| **Agregación** | Cómo se totaliza la columna en los subtotales y en el total general; consulte [Totales](#totals). |
| **Fuente y color** | Fuente, tamaño, negrita, cursiva, subrayado, color del texto y fondo de las celdas de detalle. |
| **Formatos condicionales** | Reglas que colorean las celdas de la columna; consulte [Formatos condicionales](#conditional-formats). |

En el encabezado del panel, las flechas mueven la columna, el icono de la papelera la quita y **Agrupar por esta columna** la convierte en grupo. En el lienzo, arrastre el encabezado para cambiar el orden, arrastre su borde derecho para cambiar el ancho y haga clic en la marca de orden para cambiar la ordenación. Una columna cuyo campo ya no está en el conjunto de datos aparece en rojo; consulte [Cuando desaparecen campos](/documentation/Paginated-Reports/Datasets-and-Parameters/#when-fields-disappear).

### Grupos

Un grupo divide las filas según un campo. El orden de los grupos es el de la franja **Grupos**, encima de la tabla, y el de la lista **Grupos** del panel. Para añadir uno, suelte un campo en cualquiera de las dos o haga clic en **+**. Las marcas de la lista indican qué opciones están activas (**Encabezado**, **Subtotal**, **Salto de página**), y **Cambiar a columna** convierte un grupo de nuevo en columna. Cada grupo tiene:

<img src="./images/designer-group-props.png" alt="Grupo Region: Campo, Título, Encabezado del grupo, Mostrar también en el encabezado del grupo, Fila de subtotal, Etiqueta del subtotal, Salto de página tras el grupo y Espacio tras el grupo de 4 mm" width="300" align="right" />

| Propiedad | Observaciones |
| --- | --- |
| **Encabezado del grupo** | Una fila `Region: East China` antes de las filas del grupo. La forma de los dos puntos depende del idioma del informe. |
| **Mostrar también en el encabezado del grupo** | Más campos en esa fila, tomados de la primera fila del grupo: `Customer: Ann Lee • Account: 1042 • Address: …`. Para campos cuyo valor no cambia dentro del grupo. |
| **Fila de subtotal**, **Etiqueta del subtotal** | Una fila después del grupo con los totales de las columnas que tienen **Agregación**. Etiqueta predeterminada: *Subtotal*. |
| **Salto de página tras el grupo** | Cada grupo empieza en una página nueva; en Excel con formato, cada grupo es una hoja con el nombre del valor del grupo. |
| **Reiniciar la numeración en cada grupo** | Con salto de página: los números de página (y el total) empiezan en 1 en cada grupo. No está disponible si el informe tiene varias tablas. |
| **Espacio tras el grupo** | Espacio en blanco, en milímetros, después de la fila de subtotal. El grupo exterior empieza con 4 mm. |

<br clear="all" />

Una tabla de detalle sin grupos es una tabla con la franja vacía.

### Total general y aviso de falta de datos

- **Fila de total general** añade una última fila con los totales de toda la tabla; **Etiqueta del total general** cambia su texto (de forma predeterminada, *Total*). Si la primera columna tiene total, la etiqueta y el valor comparten la primera celda.
- **Mostrar un aviso cuando no haya datos** imprime un texto en lugar de una tabla vacía cuando el conjunto de datos no devuelve filas; el texto predeterminado depende del idioma del informe.
- **Repetir el encabezado en cada página**, en la pestaña **Estilo**, está activado de forma predeterminada: los encabezados de columna se imprimen al principio de cada página en la que continúa la tabla.

### Totales

La **Agregación** de una columna, o de una medida de una tabla cruzada, decide cómo se calculan los subtotales y el total general:

| Opción | Cálculo |
| --- | --- |
| **Sin total** | Las filas de total no muestran ningún valor. |
| **Suma**, **Recuento**, **Promedio**, **Mín.**, **Máx.** | Los calcula el motor del informe con las filas de detalle del grupo o de toda la tabla. Las columnas de texto solo admiten recuento. Un campo colocado en dos columnas se puede totalizar de forma distinta en cada una, por ejemplo con la suma en una y el máximo en la otra. |
| **Calculado por el modelo** | Solo con conjuntos de datos de modelo. El informe pide el valor al modelo de análisis en el nivel del grupo, de modo que se aplica la agregación del propio modelo. En un conjunto de datos SQL queda en blanco. |

Use **Calculado por el modelo** con las medidas que no se pueden sumar: promedios, recuentos distintos, ratios y otras medidas calculadas. La suma de una columna *Average Order Value* no significa nada; **Calculado por el modelo** devuelve el promedio de todos los pedidos de la región, la misma cifra que muestra una tabla dinámica en un panel. Al añadir un campo del modelo, el diseñador elige la opción predeterminada (Suma para sumas y recuentos, Mín. y Máx. como en el modelo, Calculado por el modelo para lo demás), y advierte si se elige Suma, Recuento o Promedio para una medida de ese tipo. En las filas de total, el lienzo muestra **Σ**; las cifras se ven en la vista previa.

### Formatos condicionales

Los formatos condicionales son de cada columna: selecciónela y haga clic en **+** junto a **Formatos condicionales**. Una regla tiene una condición y un aspecto: color del texto, fondo, negrita y cursiva, con combinaciones listas como *Texto rojo* o *Fondo verde claro*. Las reglas se aplican a las celdas de detalle, y vale la primera que se cumple.

| Condición | Se compara con |
| --- | --- |
| **Menor que**, **Menor o igual**, **Mayor que**, **Mayor o igual**, **Igual a**, **Distinto de**, **Entre** | Un valor que usted escribe u **otra columna de la misma fila**, que se elige en *Valor, o elija una columna*. *Net Sales* menor que *Target* señala las filas por debajo del objetivo sin necesidad de otra columna. |
| **Por encima del promedio**, **Por debajo del promedio** | El promedio de la columna |
| **N superiores**, **N inferiores** | Los N valores más altos o más bajos, como número de elementos o como porcentaje |
| **En**, **Contiene** (columnas de texto), **Está vacío** | Una lista separada por comas, una parte del texto, nada |

Para el promedio, los superiores y los inferiores, elija **En toda la tabla** o **En cada grupo**: la mejor tienda de la empresa, o la mejor de cada región.

![Gross Margin % con la regla Por debajo del promedio y texto rojo: los márgenes bajos están en rojo en el lienzo y la regla está abierta en el panel de propiedades, a la derecha](./images/conditional-format-below-average.png)

## Tabla padre-hijo

En lugar de grupos, una tabla puede ordenar sus filas en forma de árbol: cada fila tiene su propio ID y el de su padre, las filas aparecen con sangría debajo de su padre y los padres se totalizan con las filas que tienen debajo. Así se componen los balances, los estados de flujos de efectivo, los estados de resultados con totales intermedios, las listas de la organización y las listas de materiales, con ramas de distinta profundidad en una misma columna con sangría.

![Balance Sheet en el diseñador: Assets, Current Assets y Non-current Assets con sangría y las filas Total Current Assets y Total Assets; a la derecha, la pestaña Datos de la tabla con el apartado Jerarquía padre-hijo](./images/designer-tree-table.png)

### Configurarla

Lo más rápido es la opción **Jerarquía** del asistente (consulte [Crear un informe paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/#build-the-first-table-with-the-wizard)). En una tabla que ya existe, selecciónela, marque **Datos › Jerarquía padre-hijo › Ordenar las filas como jerarquía padre-hijo** y elija los campos del nodo y del padre, que empiezan vacíos. Los grupos y la jerarquía padre-hijo no se pueden combinar; quite antes los grupos.

<img src="./images/designer-tree-panel.png" alt="Ajustes de Jerarquía padre-hijo: conjunto de datos de estructura ds2, campos del nodo y del padre en la estructura, Orden dentro de un nivel con Line No, el campo del número en el conjunto de datos de la tabla, Totales en una fila aparte después de los hijos, etiqueta de la fila de total Total {name}, sangría por nivel de 5 mm, Mostrar niveles hasta con Todos y Lado a lado (forma de cuenta)" width="300" align="right" />

| Ajuste | Observaciones |
| --- | --- |
| **Campo del nodo** | El ID de cada fila, por ejemplo el código de la cuenta. |
| **Campo del padre** | El ID del padre de la fila, con la misma numeración que el campo del nodo. Una fila cuyo padre está vacío o no figura en los datos va al primer nivel. |
| **Orden dentro de un nivel** | Un campo para ordenar los hijos de un mismo padre, por ejemplo un número de línea, u **Orden del conjunto de datos**. |
| **Totales** | **En una fila aparte después de los hijos** (predeterminado), **En la fila del padre** o **Sin totales**. |
| **Etiqueta de la fila de total**, **Etiqueta de la fila de total del primer nivel** | El texto de las filas de total. `{name}` es el nombre del padre, así que `Total {name}` imprime *Total Current Assets*. El texto predeterminado depende del idioma del informe. |
| **Sangría por nivel** | Milímetros por nivel en la primera columna; el valor predeterminado es 5. |
| **Mostrar niveles hasta** | Imprime solo los primeros niveles, para una versión resumida. Las filas más profundas no se imprimen, pero siguen contando en los totales. |
| **Conjunto de datos de estructura** | De dónde sale el árbol cuando los padres no tienen filas de datos propias; se explica más abajo. |

Los dos campos de ID se comparan por su valor. En un modelo, use niveles que no tengan un nombre visible aparte y añada el nombre como otra columna; un nivel que muestra nombres visibles devuelve los nombres, no los códigos. Cuando no se puede situar una fila debajo de su padre, una nota lo indica encima del lienzo y debajo del campo del padre, por ejemplo *17 filas tienen padres (A1, A2, L1…) que no están en los datos y se colocan en el primer nivel*.

Cada ID de nodo puede aparecer una sola vez. Si el conjunto de datos tiene varias filas con el mismo ID, solo se usa la primera, y la nota lo dice: *3 filas repiten un número de nodo ya usado (1001, 1002, 2001). Solo se conserva la primera fila; las repetidas no se muestran ni se suman en los totales*. Suele ocurrir cuando el conjunto de datos tiene una granularidad más fina que el árbol, por ejemplo saldos por cuenta y mes. Agrúpelo para que haya una fila por ID, o añada un filtro que deje solo una, como un parámetro de periodo.

<br clear="all" />

### Columnas y totales

La primera columna lleva sangría según el nivel; las demás, no. La **Agregación** de cada columna decide qué muestran las filas de los padres y las de total:

| Agregación | Qué muestra la fila del padre o de total |
| --- | --- |
| **Suma**, **Recuento**, **Promedio**, **Mín.**, **Máx.** | El resultado de todas las filas del **último nivel** que tiene debajo. Un valor guardado en la propia fila del padre se ignora. |
| **Sin total** | El valor propio de la fila del padre. Úselo cuando los datos ya traen los totales en los elementos padre. |
| **Calculado por el modelo** | Queda vacío. |

Por eso, una columna de ratio, como una variación en porcentaje, necesita **Sin total** y un valor en los datos para cada fila. Un marcador de texto como `{=Sum(amount)}` suma todas las filas del conjunto de datos: no lo use para una cifra que la tabla ya totaliza.

Las filas de los padres usan el estilo **Encabezado del grupo** del [estilo de tabla](#table-style); las de total, el estilo **Subtotal**, y el total del primer nivel, el estilo **Total**. Las plantillas y los colores de acento se aplican como en cualquier tabla.

### Cuando los padres no tienen datos: el conjunto de datos de estructura

![Un conjunto de datos de estructura enumera todas las cuentas con ID, padre y nombre; el de la tabla solo tiene saldos de las cuentas de último nivel; la tabla impresa toma el árbol de la estructura, cruza los saldos por ID y añade Total Current Assets 1490, Total Non-current Assets 800 y Total Assets 2290](./images/parent-child-structure.svg)

Un libro mayor solo tiene saldos en las cuentas de último nivel. Como un conjunto de datos de modelo devuelve únicamente filas con datos, *Current Assets* o *Assets* no aparecen nunca y todos los saldos quedan en el primer nivel. La solución es un **conjunto de datos de estructura**: un segundo conjunto de datos que enumera todos los nodos con su ID, su padre y su nombre. De él sale el árbol, y las filas de la tabla se cruzan con él por el ID.

- En **Conjunto de datos de estructura**, elija **Nuevo desde el mismo modelo**, o haga clic en **Nuevo conjunto de estructura desde el mismo modelo** debajo de la nota. El diseñador añade un conjunto de datos del mismo modelo, solo con los niveles de la jerarquía y sin medidas, y completa **Campo del nodo en la estructura**, **Campo del padre en la estructura** y **Campo del número en el conjunto de datos de la tabla**. Con SQL, añada primero, con **+** junto a **Conjuntos de datos**, un conjunto de datos SQL que devuelva los ID, los padres y los nombres, y después elíjalo aquí.
- En el modelo, ponga el ID, el ID del padre, el nombre y el número de línea en **una** sola jerarquía de varios niveles. Las jerarquías de atributos separadas se unen a través de la tabla de hechos, y entonces vuelven a perderse los padres sin datos.
- Las columnas también pueden tomar campos del conjunto de datos de estructura, como el nombre: **+** junto a **Columnas** › **Añadir un campo del conjunto de datos de estructura**.
- Las filas del conjunto de datos de la tabla cuyo ID no está en la estructura no se imprimen, y una nota indica cuántas son.

### Forma de cuenta: dos mitades en paralelo

**Lado a lado (forma de cuenta)** pone unos nodos del primer nivel a la izquierda y el resto a la derecha. Es la disposición legal de un balance: el activo a la izquierda, y el pasivo y el patrimonio a la derecha. Las dos mitades se alinean para que ambos totales queden en la misma última fila.

![Balance en forma de cuenta en el visor: Assets a la izquierda, Liabilities y Equity a la derecha, y en la última fila Total Assets y Total Liabilities and Equity, ambos con 3.010.284](./images/tree-account-form-viewer.png)

- **Números del primer nivel a la derecha**: los ID de los nodos del primer nivel que van en la mitad derecha, separados por comas. Vacío significa la segunda mitad de los nodos del primer nivel.
- **Espacio entre las mitades**, en milímetros; el valor predeterminado es 6.
- Las columnas se imprimen dos veces, así que sus anchos cuentan el doble en el ancho útil de la página. Use papel horizontal; el asistente cambia a él cuando se marca allí esta opción.
- En esta disposición no hay fila de total general.

### Qué muestran el lienzo y las exportaciones

El lienzo dibuja el árbol real con las primeras 60 filas y los valores predeterminados de los parámetros, y lo vuelve a dibujar medio segundo después de cada cambio. En una tabla padre-hijo, los encabezados de columna del lienzo se pueden seleccionar, pero no arrastrar, ensanchar ni cambiar de nombre; use el panel de propiedades. El PDF, el HTML y el Excel con formato conservan la sangría (en Excel, como niveles de sangría de la celda). El CSV y el Excel plano escriben las filas en el orden del árbol, con una columna **Nivel** más y sin sangría en los nombres.

Los ejemplos *Halden Group - Balance Sheet*, en **Público › Samples › Paginated Reports**, muestran las dos disposiciones con un conjunto de datos de estructura.

## Tabla cruzada

![Tabla cruzada en el visor: regiones en las filas, trimestres en las columnas, Net Sales y GM % en cada celda, columnas de subtotal y de total y una fila de total](./images/viewer-crosstab.png)

Una tabla cruzada tiene **Dimensiones de fila**, **Dimensiones de columna** y **Medidas**. Se añade con **Insertar › Tabla** y la forma **Tabla cruzada**. Suelte los campos en las tres zonas del lienzo o en las listas de la pestaña **Datos**, o use **+** junto a cada lista. La flecha de una dimensión (**Mover a dimensiones de columna** / **Mover a dimensiones de fila**) la pasa al otro eje; **Mostrar fila de total** y **Mostrar columna de total** activan los totales.

| Ajuste | Observaciones |
| --- | --- |
| **Total** en una dimensión de fila o de columna | Añade una fila o columna *Total* para ese nivel; los niveles interiores reciben *Subtotal*. Con varias dimensiones de fila, la etiqueta del total ocupa todas las columnas de encabezado interiores. Las filas de total de la dimensión de fila exterior usan el estilo **Total**, y las de los niveles interiores, el estilo **Subtotal**, como en las tablas. |
| **Agregación** de una medida | Suma, Recuento, Promedio, Mín., Máx. o **Calculado por el modelo**, con el mismo significado que en las columnas de una tabla. **Recuento** cuenta las filas que tienen valor, así que una combinación de fila y columna sin datos queda vacía. Los totales de ratios deben ir en **Calculado por el modelo**. |
| **Formato** de una medida | Patrón de número. |
| **Ancho del encabezado de fila** (mm), **Ancho de celda** (mm) | En la pestaña **Estilo**. Vacíos, las columnas tienen el ancho que necesita su contenido. Los encabezados de fila largos ocupan hasta tres líneas. |
| **Ajustar al ancho de la página** | Desactivado en las tablas cruzadas nuevas: las columnas de valores mantienen el ancho de celda y el diseño es previsible. Activado, se estrechan hasta 8 mm cuando hay muchas columnas. En ambos casos, si la tabla es más estrecha que el papel, las columnas de valores se ensanchan hasta ocuparlo. |

Otros detalles:

- Una tabla cruzada nunca se reparte a lo ancho en varias páginas. Si con los datos de ejemplo es más ancha que la página, el lienzo lo indica (*la tabla cruzada mide unos N mm, más que el ancho útil*) y ofrece **Ensanchar el papel a N mm**, que cambia a un papel personalizado en el que cabe. El número de columnas depende de los datos, así que valore también filtrar la dimensión de columna o intercambiar filas y columnas. En el PDF y en la impresión, las columnas que sobresalen del papel se cortan.
- Los valores de las dimensiones de columna se repiten al principio de cada página; el título de la dimensión de columna se imprime una sola vez.
- Con una sola medida, su título no se repite debajo de cada miembro de columna. Con varias, cada miembro tiene una subcolumna por medida.
- Los miembros se ordenan de forma natural: `2`, `10`, `11`, y no `10`, `11`, `2`. Las fechas de una jerarquía de fechas van en orden cronológico.
- El Excel con formato conserva todas las celdas; la exportación plana escribe una fila por cada combinación de miembro de fila, miembro de columna y medida.

## Estilo de tabla

La pestaña **Estilo** da a las tablas y tablas cruzadas el mismo sistema de aspecto que la tabla dinámica de los paneles: una **plantilla**, un **color de acento** y una **densidad**, seguidos de los elementos de estilo uno a uno.

![Pestaña Estilo con el selector de plantillas abierto: Clásico, Minimalista, Con bandas, Encabezado destacado, Encabezado destacado con bandas, Bandas de contraste, Cuadrícula, Tres líneas y Sin estilo](./images/designer-table-style-templates.png)

- **Plantillas:** Clásico, Minimalista, Con bandas, Encabezado destacado, Encabezado destacado con bandas, Bandas de contraste, Cuadrícula, Tres líneas y Sin estilo. Los informes nuevos empiezan con **Minimalista**.
- **Color de acento:** ocho colores (azul marino, azul, verde azulado, verde, ámbar, rojo, violeta y grafito) o uno personalizado. Clásico, Tres líneas y Sin estilo no lo usan.
- **Densidad:** Compacta, Estándar o Amplia, que fijan el alto de fila (5, 6 o 7,5 mm).
- Los apartados siguientes (**Cuadrícula**, **Encabezado**, **Contenido**, **Encabezado del grupo** o **Encabezados de fila**, **Subtotal** y **Total**) muestran los valores que produce la plantilla, y todos se pueden cambiar: ancho, color y dirección de las líneas (todas, solo horizontales, solo verticales, ninguna), líneas superior e inferior, fondo de las filas pares e impares, fondo del encabezado, tamaño de fuente, color, negrita, cursiva y alineación, las líneas bajo el encabezado y sobre el total, y el relleno. El alto de fila sigue la densidad. Un elemento modificado muestra ↺ para volver al valor de la plantilla; **Restablecer estilo de la plantilla** los restablece todos.

Las plantillas afectan solo a los colores, las líneas y el alto de fila. Al cambiar de plantilla se conservan los anchos de columna, la alineación, los formatos de número, las fuentes y los formatos condicionales. El Excel con formato sale con ese mismo aspecto.

## Temas relacionados

- [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Página, encabezado y pie de página](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Estilos de tabla en los paneles](/documentation/Visualization/Table-Styles/)
