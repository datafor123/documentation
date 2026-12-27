---
source: bfb62f7c6c
title: Crear paneles desde Claude y ChatGPT
description: Describa un panel en Claude, ChatGPT u otro cliente MCP y obtenga un informe de Datafor hecho con consultas gobernadas, con vista previa en la conversación, cambios a petición y datos actuales una vez guardado en Datafor.
---

# Crear paneles desde Claude y ChatGPT

En Claude, ChatGPT u otra aplicación de IA conectada a Datafor basta con describir un panel, para quién es y qué debe mostrar, para recibir un informe de Datafor. La aplicación hace las preguntas a Datafor, compone la página y le enseña una imagen en la conversación. Usted pide los cambios con sus palabras y, cuando el resultado le convence, lo abre en Datafor, retoca lo que quiera y lo guarda.

El resultado es un informe de Datafor como cualquier otro, no una imagen ni una copia de las cifras:

- **Todas las cifras vienen de Datafor.** La aplicación solo puede colocar resultados de preguntas que Datafor respondió con la cuenta de usted. No puede escribir números propios.
- **El informe consulta siempre los datos.** Cada componente ejecuta su propia consulta gobernada al abrir el informe, de modo que cada lector ve los datos actuales, según sus permisos y sus políticas de filas.
- **No se guarda nada hasta que usted guarda.** La aplicación prepara un borrador que solo usted puede abrir. Se convierte en un informe de su carpeta cuando hace clic en **Guardar** en Datafor.

![Usted describe el panel en la aplicación de IA; esta hace a Datafor una pregunta por cada agrupación y periodo y después diseña la página; Datafor guarda un borrador privado y dibuja una imagen; usted abre el enlace en el editor, ajusta y guarda, y desde entonces el informe consulta los datos cada vez que se abre](./images/dashboard-from-ai-client-flow.svg)

Funciona en todos los clientes que tienen las herramientas de Datafor: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor y otros clientes MCP. Para conectar uno, consulte [Probar Datafor en Claude y ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/). En Claude Desktop hace falta la extensión de Datafor 1.3.0 o posterior, que incluye las cinco herramientas.

## 1. Un ejemplo

Esta página se creó en una sola conversación sobre el modelo de ejemplo *Larkwood Retail Sales*.

### La petición

> Con Datafor y el modelo Larkwood Retail Sales, necesito una revisión de las ventas de 2025 en una página para los gerentes regionales: las cifras principales, la tendencia mensual y las ventas por región y por categoría. Con botones para alternar los gráficos entre Net Sales y Gross Profit, y que un clic en una región filtre los demás gráficos.

La petición ya dice quién lee la página, qué muestra y cómo se comporta, así que la aplicación la creó sin preguntar nada. Con una más corta, como *Necesito un panel con estos resultados*, lo normal es que antes haga una o dos preguntas: quién lo lee, qué es lo más importante, qué aspecto debe tener.

### Qué preguntó la aplicación a Datafor

Dividió la página en cuatro preguntas, una por cada agrupación y periodo, y las hizo de una en una:

| Pregunta | Resultado | Para qué se usa |
| --- | --- | --- |
| Ventas netas, margen bruto en porcentaje y número de pedidos en 2025 | Una fila: 5.924.861,35; 40,9&nbsp;%; 14.509 | Tarjetas de KPI |
| Ventas netas y ganancia bruta por mes en 2025 | 12 filas | Tendencia mensual |
| Ventas netas y ganancia bruta por región en 2025 | 4 filas | Gráfico de regiones |
| Ventas netas y ganancia bruta por categoría en 2025 | 6 filas | Gráfico de categorías |

Cada respuesta llegó con los avisos de Datafor, y la aplicación los transmitió. En este caso, uno decía que la medida *Net Sales* del modelo se calcula antes de las devoluciones, a diferencia de la definición certificada en la biblioteca de métricas. Conviene saberlo antes de que un gerente regional compare la página con las cifras de finanzas, y por eso acabó como nota en el gráfico (véase la revisión más abajo).

Para poder alternar entre las dos métricas hay que pedirlas en la misma pregunta: un gráfico solo cambia entre métricas que están en su propio resultado.

### La primera imagen

La aplicación compuso la página y pidió a Datafor una vista previa, que llegó a la conversación:

![Primera vista previa: título Larkwood 2025 Sales Review, tres tarjetas de KPI (Net Sales $5.92M con el fondo en el color de acento, Gross Margin % 40.9%, Orders 14.51K), un grupo de botones Show con Net Sales seleccionado, un gráfico de líneas por mes, uno de columnas por región y uno de barras por categoría](./images/dashboard-from-ai-client-preview.png)

La imagen la dibuja el servicio de renderizado de Datafor a partir del borrador y con datos reales, exactamente como lo creará el editor. En la aplicación de escritorio de Claude aparece en la conversación como **Report draft**, con el botón **Open in Datafor**. Las demás aplicaciones la muestran si admiten imágenes, y siempre dan el enlace.

![Aplicación de escritorio de Claude: se pide un panel de 2025 con ventas netas, ganancia bruta, margen bruto y pedidos, la tendencia mensual, las ventas por región y una clasificación de tiendas; tras siete llamadas a Datafor, la respuesta muestra un Report draft con el botón Open in Datafor, cuatro tarjetas de KPI y un gráfico combinado de ventas netas y margen bruto por mes](./images/dashboard-from-ai-client-claude-desktop.png)

En esta segunda conversación, Claude eligió un gráfico combinado con un eje para las ventas netas y otro para el margen bruto, y añadió una tabla con la clasificación de tiendas, con barras de datos y los márgenes inferiores al 35&nbsp;% en rojo. Además revisó su primera vista previa, vio que los nombres de las tiendas salían cortados, ensanchó las columnas y volvió a dibujarla antes de dar el enlace.

### Pedir cambios

> La tendencia, como gráfico de áreas con una línea en el promedio mensual. Debajo, una nota: Net Sales es antes de devoluciones. Debajo del gráfico de regiones, otra que diga que un clic filtra los demás gráficos. Con nuestro verde azulado, #0F766E. Quiero ver la imagen con Gross Profit seleccionado.

La aplicación reemplazó el mismo borrador, por lo que el enlace siguió siendo el mismo, y pidió la imagen con los botones en **Gross Profit**:

![Vista previa revisada con Gross Profit seleccionado: el color de acento es verde azulado; el gráfico mensual es de áreas, con una línea de promedio discontinua en $201.89K y una nota de que Net Sales es ahí antes de devoluciones; el de regiones lleva la nota de hacer clic en una región para filtrar los demás gráficos; todos los gráficos muestran ahora la ganancia bruta](./images/dashboard-from-ai-client-revised.png)

La línea de promedio sigue a los botones: con Gross Profit es la ganancia bruta mensual promedio. Se pueden pedir varios estados a la vez, hasta cuatro imágenes, por ejemplo: *Quiero ver una imagen con cada métrica seleccionada*.

## 2. Qué puede pedir

Pídalo con sus palabras; la aplicación lo convierte en la descripción de página con la que Datafor crea el informe.

| Puede pedir | Por ejemplo |
| --- | --- |
| **Distribución** | “Los KPI arriba, la tendencia a todo el ancho, región y categoría una al lado de la otra”. La página es una cuadrícula de 24 columnas; lo que no se coloca va debajo. Con “que quepa en una pantalla”, toda la página se ajusta a la ventana. |
| **Tarjetas de KPI** | “Las ventas netas destacadas en azul oscuro” da a esa tarjeta un fondo propio. “Comparadas con el año anterior”, si el mismo resultado tiene la columna del periodo anterior. |
| **Tipos de gráfico** | Columnas, barras, líneas, áreas, combinado, apilados y apilados al 100&nbsp;%, pastel, donut, embudo, cascada, dispersión, mapa de calor, mapa de árbol, Sunburst, Sankey, radar, indicador, bullet, diagrama de caja, calendario, nube de palabras, mapa coroplético y de burbujas, tarjetas de tendencia KPI, y tablas dinámicas, simples, jerárquicas y padre-hijo. Un gráfico que no encaja con el resultado se rechaza con el motivo, por ejemplo un pastel de más de 12 sectores, y la aplicación elige otro. |
| **Un selector de métrica** | “Botones para alternar entre ventas netas, ganancia bruta y pedidos” (de 2 a 8 métricas, con botones o con una lista desplegable). |
| **Filtrar con un clic** | “Que un clic en una región filtre los demás gráficos”. Los clics y los filtros actúan dentro de un mismo modelo de análisis. |
| **Filtros** | “Un filtro de región para toda la página”, “un rango de fechas que se abra en los últimos 12 meses”. Un periodo móvil avanza con el calendario cada vez que se abre el informe. |
| **Texto con cifras de los datos** | “Una frase arriba con las ventas totales y la mejor región”. Las cifras y los nombres del texto se toman de los resultados y se calculan de nuevo al ejecutar el informe, así que siguen a los datos y a los filtros. |
| **Cálculos** | “La participación de cada región en el total”, “el crecimiento respecto al mes anterior”. Datafor los calcula de nuevo en cada ejecución del informe; con una simulación, la aplicación puede enseñarle antes los valores. |
| **Presentación de las cifras** | Orden, etiquetas de valor, unidades (“en millones”), líneas de referencia (un valor o el promedio), colores por regla en una tabla dinámica (“el crecimiento negativo, en rojo con una flecha hacia abajo”). |
| **Tema** | Uno de los temas de informe, por su nombre o por su descripción: Sencillo, Negocios, Verde azulado, Cálido, Suave, Oscuro, Azul tecnológico o Grafito (“el tema oscuro”, “bandas de título azul marino, como en nuestros informes de negocio”). Un informe nuevo lleva el tema Sencillo si no se pide otro; al cambiar un informe guardado se conserva el suyo. Para que se parezca a un informe existente, indique su nombre (“con el tema de nuestro Monthly Store Review”): la aplicación puede leer el tema de un informe. |
| **Aspecto** | Un color de acento y una paleta sobre el tema, colores para determinados miembros (“West, siempre azul”), fuentes y tamaños, fondo, bordes y esquinas de las tarjetas, fondo de la página, un logotipo u otra imagen que dé a la aplicación. |
| **Varias páginas** | “Una página para el resumen y una por región”. Hasta 8 páginas de 24 elementos como máximo, con títulos de sección; un filtro colocado encima de las páginas vale para todas. |

Para revisar una página grande antes de que se cree nada, pida *Primero quiero ver el plan*. La aplicación hace entonces una simulación: Datafor devuelve lo que dibujará cada elemento y el valor de cada cálculo, y no se almacena nada.

## 3. Abrir, ajustar y guardar

1. Haga clic en **Open in Datafor** o abra el enlace que le da la aplicación (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). Si el navegador lo pide, inicie sesión.
2. El editor crea la página a partir del borrador. Todo lo que contiene son componentes normales: puede moverlos, cambiar un tipo de gráfico o añadir los suyos.

   ![El borrador Larkwood 2025 Sales Review abierto en el editor, sin guardar: las tarjetas de KPI en verde azulado, los botones Show y el gráfico de áreas By month con su nota y la línea de promedio en $493.74K; a la derecha, el panel Componentes, y en la barra de herramientas, Guardar](./images/dashboard-from-ai-client-editor.png)

3. Haga clic en **Guardar**. El nombre de archivo propuesto es el título. Para guardar necesita el permiso habitual para guardar informes en la carpeta que elija.

Hasta que lo guarde, el borrador existe solo en el agente de IA. Si cierra la pestaña no queda nada en sus carpetas, pero el enlace sigue funcionando y puede abrirlo más tarde.

Para cambiar un informe ya guardado, pídalo en la misma conversación. El enlace abre entonces ese informe con el cambio aplicado y un mensaje indica qué cambió, por ejemplo *Cambios de IA aplicados a este informe: 1 actualizados, 1 añadidos, 0 eliminados. Guarde el informe para conservarlos.* Los componentes que la aplicación no tocó conservan las modificaciones de usted, y los que añadió a mano siguen ahí. Guarde de nuevo para conservar el cambio.

## 4. Partir de un informe que ya tiene

La aplicación puede leer la estructura de un informe que usted puede abrir y crear otro parecido:

> En Datafor está nuestro informe *Monthly Store Review*. Necesito la misma página para la región Northeast en 2025.

Lo busca por su nombre, su enlace o su carpeta y obtiene las pestañas, los componentes, las métricas, las agrupaciones, los valores de los filtros y el tema, pero no los datos. Después hace a Datafor las preguntas que necesita la página nueva y crea otro borrador. El informe existente no se modifica nunca.

## 5. Consejos

- **Diga quién lo lee y qué importa.** “Para gerentes de tienda, con el margen como foco” da una página mejor que “un panel de ventas”.
- **Pida juntas las métricas que comparten agrupación y periodo.** Con una sola pregunta sobre ventas netas y ganancia bruta por mes, la aplicación tiene un resultado en el que un gráfico puede alternar entre las dos, y se ahorran consultas.
- **Lea los avisos.** Con cada respuesta, Datafor informa de los supuestos, las definiciones de métricas, la correspondencia de miembros y los resultados recortados. Los que el lector necesite, póngalos en la página, como nota de un gráfico o como una línea de texto.
- **No deje cifras escritas a mano en el texto.** Pida que las cifras del texto sean valores tomados de los datos. Un número que la aplicación escribe en la frase no cambia cuando cambian los datos o un filtro.
- **Mire la imagen y luego abra el informe.** Pedir cambios en la conversación es más rápido que editar a mano muchos componentes. Deje el editor para los últimos retoques.

## 6. Límites

- La aplicación solo puede usar los resultados de sus propias preguntas a Datafor en esa conversación. No tiene acceso a SQL, a MDX ni a la base de datos, y no puede guardar, compartir ni eliminar informes.
- Un borrador solo lo puede abrir quien lo creó. Si lo abre otro usuario, o si el borrador se reemplazó o se eliminó, el mensaje es *No se pudo abrir este borrador de informe de IA: no existe, fue reemplazado o no tiene acceso.* Cuando el administrador activa la eliminación de registros caducados, se eliminan los borradores que llevan 30 días sin cambios (el valor predeterminado); los informes guardados a partir de ellos se conservan. Consulte [Retención de los datos del agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- Los enlaces se forman con **Configuraciones › Acceso e integración › Dirección del sitio**. Si no está definida, apuntan a `127.0.0.1` o al nombre de host del propio servidor. Consulte [Dirección del sitio](/documentation/System/Site-Address/).
- La vista previa necesita el servicio de renderizado en el servidor de Datafor. Si no está en marcha, el borrador se crea igualmente; abra el enlace sin la imagen.
- Las imágenes que se añaden a la página tienen que ser SVG dibujados por la aplicación o imágenes que usted le dé (PNG, JPEG, WebP, GIF, SVG), con un máximo de 12 y de 64 KB cada una. Las direcciones web se rechazan. Una imagen es decoración: las cifras dibujadas en ella no siguen a los datos.

La referencia de las herramientas y la solución de problemas están en [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#build-a-report-from-the-conversation). Para crear un informe a partir de una conversación en la página del agente de IA de Datafor, consulte [Crear un informe a partir de la conversación](/documentation/AI-Agent/AI-Chat/#make-a-report-from-the-conversation).
