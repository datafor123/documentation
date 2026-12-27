---
source: 320d15d9b4
title: Mapa de marcadores y mapa de calor
description: Sitúe marcadores por nombre de lugar o por longitud y latitud, sobre los contornos de regiones de la herramienta GeoJSON o sobre un mapa base en línea, coloréelos por categoría y muestre la densidad de puntos con el Mapa de calor.
---

# Mapa de marcadores y mapa de calor

El **Mapa de marcadores** coloca un marcador en cada lugar, con un tamaño que depende de una medida: entregas por país, ventas por tienda, incidencias por centro. Los lugares salen de un campo con nombres o de campos de longitud y latitud. Debajo se dibujan los contornos de regiones de la [herramienta GeoJSON](/documentation/Tools/GeoJSON/), que no necesitan ningún servicio en línea, o un mapa base en línea como OpenStreetMap. El **Mapa de calor** usa los mismos campos y, en lugar de marcadores sueltos, muestra dónde se concentran más los puntos.

Para colorear regiones enteras según un valor, use el [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/). Para un plano de planta u otra imagen propia, el [Mapa de imagen](/documentation/Visualization/Image-Map/).

![Mapa de marcadores sobre los contornos de regiones de World: un marcador por país de destino, con el tamaño según los paquetes y el color según la región, y la leyenda Americas, Asia Pacific, Europe, Middle East & Africa abajo a la izquierda](./images/marker-map-region-outlines.png)

## Crear un mapa de marcadores

1. Añada **Mapa de marcadores** desde **Componentes › Gráficos › Mapas** y elija un modelo de análisis. Un mapa nuevo muestra los contornos del mundo aunque todavía no tenga campos.
2. Asigne la ubicación de una de estas maneras:
   - **Campo geográfico**: un nivel cuyos miembros son nombres o códigos de lugares, como *Country*, *State* o *City*. Al asignarlo se ocultan **Longitud** y **Latitud**.
   - **Longitud** y **Latitud**: dos niveles cuyos miembros son números.
3. Asigne **Medida**, que define el tamaño de los marcadores.
4. De forma opcional, asigne **Categoría** para colorear los marcadores ([Colores e iconos por categoría](#category-colors-and-icons)) y añada **Tooltips**, un **Eje temporal** y **Filtros**.
5. Compruebe el **Mapa base** elegido automáticamente (sección siguiente) y algunos lugares que conozca.

Varios miles de marcadores no son un problema. Los marcadores no se agrupan, así que los puntos cercanos se superponen.

## Elegir el mapa base

**Mapa base** está en la pestaña **Datos**, debajo de los campos.

![Pestaña Datos de un mapa de marcadores: Campo geográfico Country, Medida Parcels, Categoría Region y la lista Mapa base abierta con Contornos de regiones, OpenStreetMap, OpenFreeMap, Tianditu, Google y Mapbox; en Mapa, World](./images/marker-map-data-basemap.png)

| Mapa base | Qué dibuja | Qué necesita |
| --- | --- | --- |
| **Contornos de regiones** | Los límites de las regiones de un mapa de la herramienta GeoJSON, que se elige en **Mapa**. Cada lugar se sitúa en el centro de su región. | Ningún servicio en línea. Los nombres de los lugares deben coincidir con las regiones del mapa. |
| **OpenStreetMap** | Calles y relieve de openstreetmap.org. | Acceso a internet desde el navegador. |
| **OpenFreeMap** | Un mapa vectorial claro; oscuro con el estilo de mapa **Oscuro** y azul oscuro con **Azul marino**. | Acceso a internet desde el navegador. |
| **Tianditu** | El mapa oficial de China, con los rótulos en chino. | Una clave de Tianditu. |
| **Google** | El mapa de carreteras de Google. | Una clave de API de Google con la Map Tiles API. |
| **Mapbox** | Mapbox Streets, Light, Dark o Navigation Night, según el estilo de mapa. | Un token de acceso de Mapbox. |

Tianditu, Google y Mapbox aparecen en la lista solo después de que un administrador haya guardado su clave en **Configuraciones › Datos › Mapas** ([Configuración de los mapas](/documentation/Visualization/GIS-Map-Settings/)). En un mapa base en línea, los nombres de lugares se ubican con el geocodificador del mapa que se dibuja; OpenFreeMap usa el de OpenStreetMap.

### El mapa base que se elige automáticamente

Al poner un campo en **Campo geográfico**, o al reemplazarlo, el editor compara sus valores distintos (hasta 500) con las regiones de todos los mapas de la herramienta GeoJSON:

- Si un mapa contiene al menos el 60&nbsp;% de los nombres, el mapa base pasa a ser **Contornos de regiones** con ese mapa. Con nombres de países se elige *World*; con nombres de estados de Estados Unidos, *World/United States*, y así sucesivamente.
- En los demás casos, y siempre con **Longitud** y **Latitud**, se usa el mapa base predeterminado que haya definido el administrador: OpenStreetMap, si no lo ha cambiado.

Cuando elige usted un **Mapa base** o un **Mapa**, el componente conserva la elección y ya no la cambia. Los mapas de informes guardados antes de que existiera esta función mantienen el mapa base que tenían.

En un mapa base en línea, los nombres que coinciden con una región del mapa encontrado en ese momento (por ejemplo, los países de *World*) se sitúan en el centro de la región sin geocodificarlos; solo los demás se envían al geocodificador.

### Qué mapa base se dibuja

El informe conserva el mapa base con el que se guardó, pero uno sin clave configurada no se puede dibujar. En ese caso se usa OpenStreetMap, y en el editor la lista **Mapa base** muestra la opción guardada así: *Google (sin clave configurada, se usa OpenStreetMap por ahora)*. Los lectores ven el mapa de OpenStreetMap sin ningún mensaje. Cuando el administrador guarda la clave, vuelve el mapa base original sin modificar el informe.

![Contornos de regiones se dibuja con la herramienta GeoJSON, sin ningún servicio; OpenStreetMap y OpenFreeMap no necesitan clave; Tianditu, Google y Mapbox se dibujan si su clave está en Configuraciones › Datos › Mapas y, si no, se dibuja OpenStreetMap y la lista Mapa base del editor indica que no hay clave configurada; Amap, de informes antiguos, se abre como Tianditu; una clave de Google sin la Map Tiles API se rechaza y se dibuja OpenStreetMap con una advertencia](./images/marker-map-basemap-resolution.svg)

## Contornos de regiones

Con **Contornos de regiones**, el navegador dibuja el mapa a partir de uno de la [herramienta GeoJSON](/documentation/Tools/GeoJSON/). Funciona sin acceso a internet y solo muestra los límites, de modo que los marcadores destacan.

- **Mapa**, en la pestaña **Datos**, enumera los mapas de la herramienta, también los submapas como *World/United States*. Escriba para buscar.
- Cada lugar se busca por el nombre de la región, después por el código administrativo y por último por los alias, igual que en el [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched). El marcador se coloca en el centro de región definido en la herramienta o, si no hay ninguno, en el centro de la parte más grande de la región.
- Los nombres que no corresponden a ninguna región no se dibujan. En el editor aparecen en el mensaje *Lugares que no se pudieron ubicar ({count}): {list}*. Corrija el nombre, añada un alias en la herramienta o elija un mapa que se ajuste a los datos.
- **Estilo › Estilo del mapa** tiene dos ajustes para los contornos: **Color de la región** rellena las regiones (con el valor predeterminado sigue el estilo del mapa) y **Mostrar nombre de la región** escribe los nombres en el mapa.
- En el mapa de China, las islas del mar de China Meridional se dibujan en un recuadro, abajo a la derecha.

### Profundizar hasta el mapa de una región

Si el campo de ubicación es un nivel de una jerarquía, como *Country* en *Destination › Geography*, con *State / Province* por debajo, en el mapa se puede profundizar como en los demás gráficos ([Profundizar por niveles](/documentation/Analysis/Drill-down/)): active el botón de profundizar en la barra del componente y haga clic en un marcador. El botón solo está disponible con **Categoría** vacía. Con **Contornos de regiones**, el contorno acompaña a la exploración: si la herramienta GeoJSON tiene un submapa de la región en la que se hace clic, por ejemplo *World/United States* dentro de *World*, el mapa cambia a ese submapa y coloca en él los marcadores del nivel siguiente.

![Después de profundizar en el marcador de United States: la ruta de exploración dice Todo › United States, el título, Parcels by State / Province, y el mapa muestra los contornos de los estados con un marcador en cada uno](./images/marker-map-drill-united-states.png)

- Si la herramienta no tiene submapa para la región, el clic no profundiza: selecciona el marcador y filtra los demás componentes, como cualquier clic en el mapa.
- Si el submapa no se puede cargar por un error del servidor, el editor muestra *No se pudo cargar el mapa de esta región*.
- Con **Subir un nivel** y con los tramos de la ruta de exploración vuelve el mapa de ese nivel.
- En un mapa base en línea, y con marcadores situados por longitud y latitud, el clic profundiza en los datos como en otros gráficos y el mapa base no cambia.

## Colores e iconos por categoría

**Categoría** admite un nivel, por ejemplo *Region*, *Store type* o *Device status*. Cada miembro recibe su color, y una leyenda abajo a la izquierda del mapa enumera los miembros con sus colores. Con más de 12 miembros, la leyenda muestra los 11 primeros y una última línea *{count} más*; en el mapa se colorean todos los marcadores.

![Menú del campo Region en Categoría: Reemplazar campo, Renombrar, Top/Bottom N, Orden de clasificación, Color, Icono y Mostrar ítems sin datos](./images/marker-map-category-menu.png)

- **Color**, en el menú del campo, define el color de cada miembro. Los que no defina toman los colores de miembros de la página si **Colores de miembros coherentes** está activado ([Colores y esquemas de colores](/documentation/Visualization/Colors/)) o, si no, los de la paleta por orden de aparición.
- **Icono**, en el mismo menú, asigna a un miembro su propia imagen de marcador: haga clic en **Seleccionar archivo** junto al miembro y elija un archivo SVG o PNG. Un icono SVG toma el color del miembro (cambian los rellenos y trazos lisos; las partes blancas, transparentes o con degradado se conservan). Un PNG se muestra tal cual. En la leyenda aparece el icono en lugar del punto de color. Los iconos pertenecen al campo: si reemplaza el campo de Categoría por otro nivel, dejan de usarse.
- Los marcadores sin miembro de Categoría, como las filas de total, usan **Estilo › Marcadores en el mapa › Color predeterminado**.
- Las reglas de color de la medida tienen prioridad sobre los colores de Categoría. Se definen con **Color** en el menú del campo de **Medida**, como en el [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#color-rules). Mientras hay reglas, la leyenda se oculta.

## Origen de las coordenadas

**Origen de las coordenadas** aparece debajo de **Latitud** cuando el mapa usa **Longitud** y **Latitud** y no hay ningún Campo geográfico. Las coordenadas que se copian de los servicios de mapas chinos están desplazadas a propósito: sobre un mapa base que usa las del GPS quedan a unos cientos de metros de las calles. Indique de dónde proceden las suyas y se convertirán antes de dibujar:

| Opción | Para coordenadas de |
| --- | --- |
| **Dispositivo GPS o mapas internacionales** (predeterminado) | Receptores GPS, OpenStreetMap, Google Maps fuera de China y la mayoría de las bases de datos. No se convierten. |
| **Amap, Tencent, WeChat** | Amap (Gaode), Tencent Maps y las ubicaciones compartidas por WeChat. |
| **Baidu** | Baidu Maps. |

La información emergente sigue mostrando los valores de los datos; solo cambia la posición en el mapa.

## Reglas para las coordenadas

- Asigne las columnas de coordenadas como niveles de dimensión. Sus valores se leen como números y deben llevar punto decimal: “116,4074” (con coma decimal) o “abc” no son números.
- La longitud debe estar entre −180 y 180, y la latitud, entre −90 y 90. Con los campos intercambiados, la latitud suele quedar fuera de rango (por ejemplo, latitud 116).
- (0, 0) cuenta como “sin coordenadas” y no se dibuja. Un punto con una sola coordenada en 0 sí se dibuja.
- Los puntos no válidos no se dibujan. El editor enumera hasta 10: *No se muestran los puntos cuya longitud/latitud no es un número o está fuera de rango ({count}): {list}. La longitud debe estar entre -180 y 180 y la latitud entre -90 y 90.* Las filas con una coordenada vacía, como las de total, se omiten sin mensaje.
- Las filas con la medida vacía no se dibujan ni influyen en el tamaño de los marcadores; un valor de 0 sí se dibuja.

Los mensajes de geocodificación de los mapas base en línea se explican en [Configuración de los mapas](/documentation/Visualization/GIS-Map-Settings/#troubleshooting).

## Estilo

![Pestaña Estilo de un mapa de marcadores: Marcadores en el mapa, con Tipo de tamaño, Tamaño, Color predeterminado, Imagen del marcador y Animación de ondas, y Estilo del mapa, con Normal, Color de la región y Mostrar nombre de la región](./images/marker-map-style.png)

| Grupo | Opción | Efecto | Valor predeterminado |
| --- | --- | --- | --- |
| **Etiquetas de datos** | Mostrar, fuente | Etiquetas en los marcadores. | Desactivado |
| **Marcadores en el mapa** | **Tipo de tamaño** | Relación entre la medida y el tamaño del marcador: **Lineal**, **Cuadrado** o **Logarítmica**. | Lineal |
| | **Tamaño** | Tamaño general de los marcadores, 2–90&nbsp;%. | 10&nbsp;% |
| | **Color predeterminado** | Color de todos los marcadores si no hay Categoría, y de los que no tienen miembro de Categoría. | Primer color de la paleta del informe |
| | **Imagen del marcador** | Un SVG o PNG que se dibuja en cada marcador en lugar de un círculo. El SVG toma el color del marcador; el PNG se muestra tal cual. Un miembro de Categoría con icono propio usa ese icono. | Ninguna |
| | **Animación de ondas** | Cada marcador emite ondas en forma de anillos. La opción se oculta si hay una Imagen del marcador, y la animación no se reproduce con más de 300 marcadores ni si alguno usa un icono. | Desactivado |
| **Estilo del mapa** | **Estilo del mapa** | **Normal**, **Gris**, **Oscuro** o **Azul marino**. **Azul marino** va bien en paneles con fondo azul oscuro. Contornos de regiones, OpenFreeMap y Mapbox pasan a su propio estilo claro, oscuro o azul oscuro; los demás mapas base se tiñen. | Normal |
| | **Color de la región**, **Mostrar nombre de la región** | Solo con Contornos de regiones; consulte [Contornos de regiones](#region-outlines). | Sigue el estilo del mapa; Desactivado |
| **Controles** | **Botones de zoom** | Los botones + y −, arriba a la izquierda. | Activado |
| | **Escala automática** | Activada: la vista se ajusta a los marcadores cada vez que se dibuja el mapa. Desactivada: el mapa se abre con el centro y el zoom guardados, que son los que queden al desplazar y ampliar en el editor. | Activado |
| | **Vista fija › Usar vista actual** | Desplace y amplíe el mapa en el editor hasta la zona que deben ver los lectores y haga clic aquí: se guardan el centro y el zoom actuales y se desactiva **Escala automática**. | — |
| **Información emergente** | **Mostrar información emergente** | Muestra los datos al situar el puntero sobre un marcador ([Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)). | Activado |

En **Acciones** están **Interacciones** (componentes vinculados), **Actualización de datos** y **Eventos** (clic en el área de trazado, pre-ejecución y pre-fetch). El clic en un marcador puede aplicar un [filtro cruzado](/documentation/Analysis/Cross-Filtering/) a otros componentes, cuyas condiciones muestran entonces los puntos como *{count} ubicación(es) en el mapa*. El menú de exportación ofrece Excel, Csv e Imagen.

## Mapa de calor

Añada **Mapa de calor** desde **Componentes › Gráficos › Mapas**. Tiene los mismos campos de ubicación que el mapa de marcadores, **Origen de las coordenadas**, **Medida**, **Mapa base**, **Mapa**, **Eje temporal** y **Filtros**, y elige el mapa base del mismo modo; no tiene **Categoría** ni **Tooltips**. La medida es el peso de cada punto.

| Grupo | Opción | Efecto | Valor predeterminado |
| --- | --- | --- | --- |
| **Estilo del mapa** | **Estilo del mapa**, **Color de la región**, **Mostrar nombre de la región** | Como en el mapa de marcadores. | Normal |
| **Puntos de calor** | **Radio** | Radio de cada punto de calor, 2–50. | 8 |
| | **Desenfoque** | Intensidad del desenfoque, 2–50. | 15 |
| **Gradiente** | **Color de inicio**, **Color (40%)**, **Color (60%)**, **Color (80%)**, **Color final** | Escala de colores, de menor a mayor densidad. | Azul, cian, verde, amarillo, rojo |
| **Controles** | **Botones de zoom**, **Escala automática**, **Vista fija** | Como en el mapa de marcadores. | Activado, Activado |

La capa de calor no responde a los clics ni tiene información emergente, así que en **Acciones** solo hay **Actualización de datos** y los **Eventos** de pre-ejecución y pre-fetch.

## Trabajar con el mapa

- **Rueda del ratón en el editor**: desplaza la página del informe. Para ampliar o reducir el mapa, mantenga presionada **Ctrl** (**⌘** en Mac) y gire la rueda, o use el gesto de pellizco en el panel táctil; un aviso lo recuerda. En el modo de vista y en la vista ampliada, la rueda actúa directamente sobre el zoom del mapa.
- **Cambio de gráfico**, en la barra de herramientas: desde el Mapa de marcadores se puede pasar al Mapa de calor, y al revés, con los mismos campos. También aparecen los gráficos de datos, pero no el Mapa coroplético.
- **Zoom de la página**: los textos y botones del mapa base mantienen su tamaño al cambiar la escala de la página.

::: details Informes de versiones anteriores
- El **Mapa de marcadores (antiguo)** sobre regiones GeoJSON y el mapa de marcadores de **Mapbox/Amap** ya no existen. Los informes que los usan se abren con el Mapa de marcadores: el de regiones recibe el Campo geográfico, **Contornos de regiones** y el mismo mapa; el de Mapbox/Amap conserva sus campos de ubicación, tamaño e información emergente, sus colores de categoría y Mapbox, y Amap pasa a ser Tianditu. El archivo del informe solo cambia cuando usted lo guarda.
- Los ajustes sin equivalente se pierden: la fuente de los nombres y el borde de las regiones, en el mapa de regiones; las formas de los marcadores, las columnas 3D, la barra de escala, el color al pasar el cursor, la inclinación, la rotación y el campo de etiqueta, en el de Mapbox/Amap. El zoom y la posición guardados no se convierten: el mapa se ajusta a los marcadores. Revise esos informes y guárdelos.
- Antes, el mapa base se elegía en **Acciones › Map Type Options › Type**. Ahora es **Mapa base**, en la pestaña Datos, y el valor guardado se conserva. Los mapas que nunca guardaron uno se dibujaban con Google y lo siguen pidiendo; sin una clave de Google, ahora se dibujan con OpenStreetMap.
:::
