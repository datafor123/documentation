---
source: 57f08c10db
title: Ver el linaje de un elemento
description: Abra el panel lateral de linaje de un informe, un modelo o una fuente de datos, lea sus secciones, abra los objetos relacionados y pase al gráfico para ver toda la cadena.
---

# Ver el linaje de un elemento

**Ver linaje del elemento** abre un panel lateral que enumera, para un informe, un modelo o una fuente de datos, lo que usa y lo que lo usa a él. Sirve para encontrar el modelo y los datos que hay detrás de un informe, o los informes que dejarán de funcionar si cambia o elimina un modelo o una conexión. **Gráfico**, en la parte superior del panel, dibuja toda la cadena.

## Abrirlo

| Punto de partida | Dónde |
| --- | --- |
| Un informe de una carpeta | Menú de acciones del archivo (**⋮**) › **Ver linaje del elemento**. Las carpetas no lo tienen. |
| Un informe que está viendo o editando | **Ver linaje del elemento**, en la barra de herramientas del informe. En un informe nuevo está desactivado hasta que se guarda, y no lo ven los visitantes de un enlace compartido. |
| Un modelo de análisis | **Modelos** › menú de acciones del modelo › **Ver linaje del elemento** |
| Una conexión | **Conexión de datos › Fuentes de base de datos** › menú de acciones de la conexión › **Ver linaje del elemento** |
| Un conjunto de datos de archivo | **Conexión de datos › Conjuntos de datos de archivo** › menú de acciones del conjunto › **Ver linaje del elemento** |

Hay un solo panel abierto a la vez: al abrir el linaje de otro elemento se reemplaza el contenido. Se cierra con **×**.

## El panel lateral

![Ver linaje del elemento, para el informe Larkwood - Sales Overview: Origen de datos contiene la conexión Larkwood Retail Demo (PostgreSQL) y el conjunto de datos Larkwood Retail Demo, con 7 tablas; Modelos contiene Larkwood Retail Sales; Enlaza a contiene un informe con la marca Eliminado, y Enlazado desde contiene Larkwood - Store Performance, en Public / Samples / Drill-through Pages](./images/lineage-panel-report.png)

Las secciones dependen de lo que haya abierto. Cada una aparece solo si tiene contenido, salvo las dos que avisan cuando están vacías (*No se encontró el origen de datos*, *Ningún informe lo usa todavía*).

| Abierto desde | Secciones |
| --- | --- |
| **Informe** | **Origen de datos**: las conexiones y los conjuntos de datos cargados que hay detrás de los modelos del informe, y las conexiones que consultan directamente los conjuntos de datos SQL de un informe paginado. **Modelos**: los modelos que consulta. **Métricas usadas**: las métricas de la biblioteca de métricas vinculadas a medidas que este informe usa de verdad, no todas las métricas de sus modelos. **Enlaza a**: los informes que abre por perforación o tiene incrustados como página. **Enlazado desde**: los informes que lo abren por perforación o lo tienen incrustado. |
| **Modelo** | **Origen de datos**: su conexión. **Métricas vinculadas**: las métricas vinculadas a sus medidas. **Informes que lo usan**. |
| **Conexión** o **conjunto de datos de archivo** | **Origen de datos**: en una conexión, los conjuntos de datos cargados en ella. **Modelos que lo usan**. **Informes que lo usan**: a través de sus modelos y, los informes paginados, directamente; cada informe aparece una vez. |

Cada fila muestra el nombre del objeto y, en una segunda línea, la carpeta de un informe, la fuente de datos de un modelo, el tipo de base de datos de una conexión o el número de tablas de un conjunto de datos. Primero van las filas con la marca **Eliminado** o **Sin permiso**; las demás se ordenan por nombre.

- **Haga clic en una fila** para abrir el objeto en una pestaña nueva: un informe en el visor (el paginado, en el suyo), un modelo en el modelador, una métrica en la biblioteca de métricas, una conexión o un conjunto de datos en la página **Conexión de datos**. Las filas con la marca **Eliminado** o **Sin permiso** no se pueden abrir.
- **Buscar por nombre** aparece en las secciones de más de ocho filas y las filtra por nombre y ruta.
- **Eliminado** señala un modelo o un informe que ya no existe: el modelo de un informe que se quedó sin él, o el destino de una perforación rota. **Sin permiso** señala un objeto que usted no puede leer; se mantiene en la lista para que sepa que la dependencia existe.

Para los administradores, el panel cuenta los informes de las carpetas personales de todos los usuarios. Los demás ven los informes de **Público** y los de su propia carpeta, y el panel termina con *Según los informes que puede ver*: puede haber más informes que usen un modelo.

El panel enumera solo las dependencias directas. En el gráfico de linaje se ven además una cadena de perforaciones entre varios informes y el índice de IA de un modelo.

## El gráfico de linaje

**Gráfico** abre una ventana con el título **Linaje** y, debajo, el nombre del objeto. Se lee de izquierda a derecha, en el orden de los datos: **Conjunto de datos → Origen de datos → Modelo → Informe → informe enlazado**, con los nodos **Métrica** e **Índice de IA** después del modelo. El objeto del que partió tiene el borde resaltado, y la leyenda, abajo a la izquierda, dice qué es cada tipo de nodo.

![Gráfico de linaje del modelo Swiftline Global Network: a la izquierda, el conjunto de datos y la fuente de datos Swiftline Global Demo; en el centro, el modelo; a la derecha, sus tres informes, uno de ellos en la carpeta personal de admin; arriba, las casillas Conjuntos de datos, Métricas, Índices de IA e Incluir las carpetas personales de otros usuarios, Buscar nodos y el botón de descarga; abajo, la leyenda a la izquierda y los botones de zoom a la derecha](./images/lineage-graph-model.png)

- **Señale** un nodo para ver sus detalles: la ruta y el propietario de un informe, el tipo de base de datos de una fuente de datos, las tablas y los archivos de un conjunto de datos, el estado y la versión de una métrica, los vectores de un índice de IA. Un modelo muestra **Uso**, por ejemplo *48 informes · 2 métricas · 7 miembros sin usar*; consulte [Encontrar los campos que ningún informe usa](/documentation/Lineage/Usage-and-Impact-Analysis/#finding-fields-no-report-uses).
- **Haga doble clic** en un nodo para abrirlo, igual que desde el panel.
- **Grupos.** Si un modelo tiene muchos informes, la columna muestra los primeros y un mosaico *n informes más, haga clic para expandir*; haga clic en él para verlos todos y en *Contraer n informes* para plegar otra vez el grupo. **Expandir todo** y **Contraer todo** lo hacen con todos los grupos.
- **Antes \<ruta\>**, en un informe enlazado, significa que el enlace todavía apunta a la ruta anterior del informe; se corrige al guardar otra vez el informe de origen.

Controles de la parte superior y de la esquina inferior derecha:

| Control | Qué hace |
| --- | --- |
| **Conjuntos de datos**, **Métricas**, **Índices de IA** | Muestran u ocultan esos tipos de nodo. El navegador recuerda la elección. Aparecen cuando se parte de un modelo, una conexión o un conjunto de datos; el gráfico de un informe muestra solo su propia cadena. |
| **Incluir las carpetas personales de otros usuarios** | Solo para administradores, marcada de forma predeterminada: incluye los informes de las carpetas personales de todos los usuarios. También se recuerda. |
| **Buscar nodos** | Resalta los nodos cuyo nombre o ruta contiene el texto. |
| Botón de descarga | Guarda el gráfico como PNG con el nombre del objeto. |
| **+**, **−**, ajustar | Zoom. El gráfico se ajusta a la ventana al abrirla y al cambiar su tamaño. |

## Temas relacionados

- [Qué es el linaje](/documentation/Lineage/Understanding-Lineage/)
- [Comprobación de linaje](/documentation/Lineage/Lineage-Check/)
- [Análisis de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Obtener el linaje (API)](/api/Lineage/Get-lineage/)
