---
source: e291459838
title: Diagrama de Gantt
description: Dibuje cada tarea como una barra desde su fecha de inicio hasta la de fin, para planes de proyecto, producción y turnos. Los campos, cómo se leen las fechas y el avance, los hitos, los grupos, la escala de tiempo y el zoom.
---

# Diagrama de Gantt

Una fila por tarea, con una barra que va de su fecha de inicio a la de fin sobre un eje de tiempo. Sirve para planes de proyecto, programas de producción y turnos, ventanas de mantenimiento y todo lo que tenga un inicio y un fin. Si una tarea se repite, como una máquina que procesa varios pedidos, tiene varias barras en su propia fila.

El diagrama está en **Componentes › Gráficos › Otros**. El nuevo mide 720 × 360 px.

![Diagrama de Gantt con el programa de producción de una planta de galletas del 1 al 13 de septiembre de 2025: una fila por máquina, agrupadas en Line A - Sandwich, Line B - Crackers y Packing, una barra por día de producción coloreada según el producto y fines de semana sombreados; la información emergente de la barra de Oil Sprayer del 4 de septiembre muestra Inicio, Fin, Duración 1 día, Line y Product](./images/gantt-production-schedule.png)

## Crear el diagrama

1. Añada **Diagrama de Gantt** a la página.
2. Complete los cuadros de la pestaña **Datos**: arrastre los campos desde el panel **Modelo de análisis**, o haga clic en **+** debajo de un cuadro y elija un campo. El diagrama se dibuja en cuanto **Tarea** e **Inicio** tienen un campo.
3. Añada un filtro con el periodo que quiera ver. Cada fila de la consulta es una barra, así que un diagrama de varios años sin filtrar puede ser lento y difícil de leer.

| Cuadro | Qué poner | Para qué sirve |
| --- | --- | --- |
| **Tarea** | Una dimensión, como Task, Order o Machine | Una fila por miembro. Los datos con la misma tarea (y los mismos grupos) comparten fila, con una barra por periodo. |
| **Inicio** | Un campo de fecha | Dónde empieza cada barra. Obligatorio. |
| **Fin** | Un campo de fecha | Dónde termina cada barra. Sin él, todas las tareas se dibujan como hitos. |
| **Grupo** | Hasta dos dimensiones, como Project y Phase | Las tareas aparecen bajo su grupo, con una fila de grupo que se puede contraer. |
| **Avance** | Una medida | La parte terminada de cada barra, en un tono más oscuro. Consulte [Avance](#progress). |
| **Color** | Una dimensión, como Status u Owner | Colorea las barras según el miembro y añade una leyenda encima del diagrama. Sin él, todas usan el primer color de la paleta. |
| **Columnas adicionales** | Dimensiones, como Owner o Status | Aparecen como columnas a la derecha del nombre de la tarea. |
| **Tooltips** | Campos | Se añaden a la información emergente de cada barra. |
| **Eje temporal** | Un campo de fecha | Opcional. Con él, un filtro **Fecha** de la página configurado con **Eje temporal** filtra el diagrama; consulte [Fecha](/documentation/Visualization/Datepicker/). No se dibuja. |
| **Filtros** | Campos | Limitan los datos de este diagrama. Consulte [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/). |

![Pestaña Datos del diagrama de Gantt del programa de producción: Tarea es Machine, Inicio y Fin son el campo Date, Grupo es Line, Color es Product y Filtros contiene Date](./images/gantt-data-tab.png)

## Cómo se leen las fechas

Inicio y Fin se leen como días del calendario. La zona horaria no desplaza las fechas: una tarea que empieza el 3 de marzo empieza el 3 de marzo para todos los lectores.

| El campo contiene | Inicio | Fin |
| --- | --- | --- |
| Días | Ese día | Ese día, incluido en la barra |
| Meses, trimestres o años | El primer día del periodo | El último día del periodo |
| Texto con aspecto de fecha: `2025-03-01`, `2025/3/1`, `20250301`, `2025-03`, `2025 Q1`, `2025` | Como en las filas anteriores | Como en las filas anteriores |

- Una fila cuyo inicio no se puede leer (un valor vacío, *TBD* o el 30 de febrero, por ejemplo) no se dibuja. Si faltan barras, compruebe en una tabla cuántas filas hay.
- Una fila cuyo fin está vacío o no se puede leer se dibuja como un hito en su día de inicio.
- Un fin anterior al inicio se intercambia con él.
- Una tarea que empieza y termina el mismo día ocupa un día. La **Duración** de la información emergente cuenta el primer día y el último: del 1 al 3 de marzo son 3 días.

Ponga en **Inicio** y **Fin** los campos tal como están. Si el modelo tiene solo una fecha de inicio y una duración en días, añada antes al modelo una columna con la fecha de fin: los cuadros admiten campos de fecha, no medidas.

## Hitos

Un hito se dibuja como un rombo en su día. Para mostrar juntos hitos y tareas, deje vacía la fecha de fin en las filas de los hitos: cada fila sin fin se convierte en un rombo y las demás siguen siendo barras. Para dibujar solo hitos, deje vacío el cuadro **Fin**.

## Avance

Ponga en **Avance** una medida como *% Complete*. La parte clara de la barra es el tiempo previsto; la más oscura, desde la izquierda, lo terminado. El porcentaje se escribe después de la barra.

El valor se lee según el formato de la medida:

| Formato de la medida | El valor 0.6 significa | El valor 60 significa |
| --- | --- | --- |
| Porcentaje (muestra *60%*) | 60&nbsp;% | 6000&nbsp;%, dibujado como 100&nbsp;% |
| Cualquier otro | 0,6&nbsp;% | 60&nbsp;% |

Los valores menores que 0 se dibujan como 0&nbsp;% y los mayores que 100&nbsp;%, como 100&nbsp;%. Si todas las barras parecen llenas o vacías, revise el formato de la medida con **Editar formato**, en su menú. Las filas de grupo no muestran avance.

## Eje de tiempo

**Estilo › Diagrama de Gantt › Escala de tiempo** determina cómo se reparten las fechas:

| Escala de tiempo | Comportamiento |
| --- | --- |
| **Automática** (predeterminado) | Todo el periodo cabe en el ancho del diagrama. El encabezado muestra días, semanas, meses, trimestres o años, lo que quepa, con los meses o los años encima. |
| **Día**, **Semana**, **Mes**, **Trimestre**, **Año** | Todas las celdas tienen el mismo ancho. Si el periodo no cabe, la zona de tiempo se desplaza en horizontal y se abre en la fecha de hoy, si está dentro del periodo. |

- Mantenga presionada **Ctrl** y gire la rueda, con el puntero sobre la zona de tiempo, para acercar o alejar. Haga doble clic en el encabezado de tiempo para volver a ver todo el periodo. El zoom no se guarda.
- Las semanas empiezan el lunes. Cuando el encabezado muestra días, los fines de semana aparecen sombreados.
- La **Línea de hoy** es una línea roja discontinua en la fecha de hoy, según el equipo del lector. Solo aparece si esa fecha está dentro del periodo del diagrama.
- Con muchas filas, el diagrama se desplaza en vertical; el encabezado y las columnas de las tareas quedan fijos.

## Filas, grupos y columnas

- Las tareas se ordenan por fecha de inicio, y los grupos, por el inicio más temprano de sus tareas. Para ordenar las tareas por nombre, elija **Orden de clasificación › Ascendente** o **Descendente** en el menú del campo de **Tarea**.
- La fila de un grupo muestra su nombre en negrita y una línea gris fina desde el inicio más temprano hasta el fin más tardío del grupo. Haga clic en el nombre para contraerlo o expandirlo. El estado se mantiene hasta que se recarga la página.
- La columna de tareas y las adicionales tienen el ancho de su texto más largo y, entre todas, ocupan como máximo el 40&nbsp;% del ancho del diagrama. El texto más largo se corta con puntos suspensivos; sitúe el puntero encima para leerlo.

## Ajustes de estilo

En **Estilo › Diagrama de Gantt**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Escala de tiempo** | Consulte [Eje de tiempo](#time-axis). | **Automática** |
| **Línea de hoy** | Línea roja discontinua en la fecha de hoy. | Activado |
| **Etiquetas de datos** | Porcentaje de avance después de cada barra. Sin un campo en **Avance** no se muestra nada. | Activado |
| **Alto de fila** | Altura de cada fila, de 16 a 80 px. Las barras ocupan el 60&nbsp;%. | 28 |
| **Fuente** | Fuente, tamaño y color de los nombres de las tareas, las columnas y el encabezado de tiempo. | 12 px |

El título, el fondo, el borde y la barra del componente se configuran como en los demás gráficos.

## Interacción

- **Información emergente**: sitúe el puntero sobre una barra para ver la tarea, el inicio, el fin, la duración y el avance, después los campos de grupo y color y por último los de **Tooltips**. Cuando **Inicio** y **Fin** usan campos con el mismo nombre, como en el ejemplo, las filas se llaman *Inicio* y *Fin*. Un hito no tiene fin ni duración.
- **Clic en una barra**: filtra los demás componentes de la página por esa tarea y ese periodo, y atenúa las demás barras. Otro clic en la misma barra quita el filtro. Con **Ctrl** presionada se seleccionan varias. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).
- **Exportar**, en el menú del componente, guarda el diagrama como imagen o los datos en Excel.

## Límites

- Cada tarea y periodo es una fila de la consulta, y la consulta se corta en el **Máximo de registros de consulta** de la página. Consulte [Configuración de la página](/documentation/Visualization/Size-Display/).
- El diagrama de Gantt no está en **Cambio de gráfico**, y otros gráficos no se pueden convertir en él.
- No hay flechas de dependencia ni ruta crítica, y las fechas no se cambian arrastrando las barras: el diagrama muestra los datos tal como están en el origen.

Ver también: [Elegir un gráfico](/documentation/Visualization/Choose-a-Chart/) · [Lista desplazable](/documentation/Visualization/Wallboard/#scroll-list) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
