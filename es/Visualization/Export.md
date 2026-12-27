---
source: 83efd3dabe
title: Exportar
description: Exporte una página de informe a PDF, los datos de un componente a Excel o CSV o su imagen a un archivo, y vea qué conserva cada formato.
---

# Exportar

| Para obtener | Use | Dónde |
| --- | --- | --- |
| La página completa, tal como se ve | **Exportar PDF** | Barra de herramientas del informe (icono de PDF), en la vista previa o en el informe guardado |
| Los datos de un componente, con el formato de la tabla | **Exportar como Excel** | **⋮ › Exportar** del componente |
| Los datos de un componente, sin formato | **Exportar como CSV** | **⋮ › Exportar** del componente |
| Una imagen de un componente | **Guardar como archivo de imagen** | **⋮ › Exportar** del componente |

![Submenú Exportar de una tabla dinámica](./images/export-component-menu.png)

El menú del componente, **⋮**, aparece en su esquina superior derecha al situar el puntero sobre él. En los gráficos, las tarjetas, la **Tabla jerárquica** y la **Tabla padre-hijo** incluye también **Vista previa de los datos**, que muestra el resultado de la consulta con los valores ya formateados; en **Tabla** y **Tabla dinámica**, no. Las opciones que aparecen dependen del componente y de sus ajustes en **Estilo › Barra de herramientas**.

Si necesita un documento con encabezados, pies y números de página, o un envío programado en PDF o Excel, use un [informe paginado](/documentation/Paginated-Reports/Understanding-Paginated-Reports/).

Las exportaciones usan los filtros y parámetros actuales. Las de Excel y CSV repiten la consulta en el servidor y contienen todas las filas, no solo las cargadas en pantalla.

## Exportar tablas a Excel

En **Tabla**, **Tabla dinámica**, **Tabla jerárquica** y **Tabla padre-hijo**, **Exportar como Excel** lleva al libro el aspecto de la tabla:

| Se conserva en Excel | Observaciones |
| --- | --- |
| El estilo de tabla y sus cambios de estilo | Rellenos y fuentes del encabezado, las filas, los subtotales y los totales; filas alternas, líneas de cuadrícula, separadores y filetes. Las plantillas oscuras se exportan oscuras. |
| Alto de las filas, ancho de las columnas y alineación | Las columnas cuyo ancho haya cambiado lo conservan; las demás se ajustan al contenido. |
| Paneles inmovilizados | Las filas de encabezado y, además, las columnas de **Fijar columnas** (Tabla), las de los campos de fila (Tabla dinámica) o la del árbol (Tabla jerárquica). |
| Formatos numéricos | Como en la página. |
| Colores condicionales de fuente y de fondo | Se escriben como colores fijos, así que no cambian si se modifican los números en Excel. |
| Barras de datos | Como barras de datos de Excel, si **Basado en** es la propia medida. No se exportan el color de barra negativa, el eje ni la dirección de derecha a izquierda. |
| Estructura de árbol | Las tablas jerárquicas se exportan con una sola columna de árbol con sangría y con grupos de esquema de Excel. |

No se exportan los iconos, los textos de **Valores vacíos como** (las celdas quedan vacías), los resaltados al pasar el cursor o al seleccionar ni las celdas de fila combinadas (Excel repite el valor en cada fila). Las tablas padre-hijo exportan las filas de la consulta, no el árbol.

Los nombres de los subtotales y totales se escriben una sola vez, en la primera celda de dimensión de la fila.

La exportación a Excel con estilos necesita además los componentes de servidor de la versión 10.00; consulte las [Notas de actualización](/release/10.00/#upgrade-notes).

## CSV

El CSV contiene solo valores, sin estilos. Los nombres de los subtotales y totales se escriben una sola vez, en la primera celda de dimensión.

## Archivos de imagen

**Guardar como archivo de imagen** guarda el componente como se ve en pantalla, sin el marco de selección, la barra ni los tiradores, también desde el editor de informes.

Ver también: [Tabla](/documentation/Visualization/Table/) · [Formato condicional](/documentation/Visualization/Conditional-Colors/) · [Estilos de tabla](/documentation/Visualization/Table-Styles/)
