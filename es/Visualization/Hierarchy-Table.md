---
source: 272fecabc0
title: Tabla jerárquica
description: Muestre medidas por los niveles de una jerarquía, como categoría → subcategoría → producto, en filas que los lectores despliegan y contraen.
---

# Tabla jerárquica

Una **Tabla jerárquica** reúne los niveles de una jerarquía en una sola columna con sangría, que los lectores despliegan nivel a nivel, y muestra al lado las medidas u otros campos. Cada nivel se consulta en el momento de desplegarlo, así que las jerarquías grandes siguen siendo rápidas.

![Tabla jerárquica con Category L1 / Category L2 / Product y Net Sales, con dos niveles desplegados](./images/tree-table.png)

## Crear una tabla jerárquica

1. En **Componentes › Gráficos › Tablas**, haga clic en **Tabla jerárquica** y después en el lienzo.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**.
3. Añada los niveles a **Campos jerárquicos**, del más general al más detallado, por ejemplo *Category L1*, *Category L2*, *Product*.
4. Añada medidas u otros campos a **Campos**.
5. En **Estilo › Contenido › Niveles expandidos por defecto**, elija cuántos niveles aparecen desplegados al cargar el informe.

El encabezado de la columna del árbol enumera los niveles, por ejemplo *Category L1 / Category L2 / Product*.

## Estilo

La tabla jerárquica tiene los mismos [estilos de tabla](/documentation/Visualization/Table-Styles/) y los mismos ajustes de **Cuadrícula**, **Encabezado** y **Total general** que la Tabla. **Ajustar columnas al ancho** está activado en las tablas jerárquicas nuevas. Casi todos los cambios de estilo dejan desplegados los nodos que lo estaban; los que obligan a consultar de nuevo los datos, como activar **Total general**, contraen el árbol.

No están disponibles en la tabla jerárquica: **Color de fuente**, **Color de fondo**, **Barras de datos**, **Iconos** y **Valores vacíos como** en las medidas, **Fijar columnas**, **Números de fila** y **Ancho de columna predeterminado**. Si los necesita, use una [Tabla](/documentation/Visualization/Table/) o una [Tabla dinámica](/documentation/Visualization/Pivot-Table/).

## Exportar

**Exportar como Excel** escribe una sola columna de árbol con sangría y con grupos de esquema de Excel, de modo que los niveles también se pueden contraer allí. Consulte [Exportar](/documentation/Visualization/Export/).

## Tabla jerárquica o tabla padre-hijo

| Sus datos | Use |
| --- | --- |
| Una columna por nivel: categoría, subcategoría, producto | **Tabla jerárquica** |
| Una columna de ID y otra de ID del padre: empleado y responsable, cuenta y cuenta superior | [Tabla padre-hijo](/documentation/Visualization/Parent-Child-Table/) |

Las dos formas de los datos, y cómo muestra cada tabla una fila superior, se comparan en [Tabla jerárquica o tabla padre-hijo](/documentation/Visualization/Parent-Child-Table/#tree-table-or-parent-child-table).

Para que los lectores filtren otros componentes eligiendo nodos de una jerarquía, use el [Filtro de tabla jerárquica](/documentation/Visualization/Hierarchy-Table-Filter/).

Ver también: [Tabla](/documentation/Visualization/Table/) · [Crear jerarquías](/documentation/Model/Creating-Hierarchy/)
