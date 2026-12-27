---
source: b4cb2bba20
title: Tabla padre-hijo
description: Cree un árbol desplegable a partir de una columna de ID y otra de ID del padre, como los empleados y sus responsables o las cuentas y sus cuentas superiores.
---

# Tabla padre-hijo

Una **Tabla padre-hijo** construye un árbol con registros que apuntan a su superior: un empleado y su responsable, una cuenta y su cuenta superior, un departamento y el departamento del que depende. La profundidad sale de los datos, así que no hace falta conocerla de antemano, y cada rama puede tener la suya.

## Tabla jerárquica o tabla padre-hijo

Si la jerarquía está guardada en columnas separadas, una por nivel (categoría, subcategoría, producto), use la [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/).

![Las columnas de nivel Category L1, Category L2 y Product alimentan una Tabla jerárquica, cuyas filas superiores muestran la medida de ese miembro (Tea = 50); las filas con employee_id y manager_id alimentan una Tabla padre-hijo, cuyas filas superiores muestran su propio registro (Ann = 90, no el total de 245 de su equipo)](./images/tree-vs-parent-child-data.svg)

## Crear una tabla padre-hijo

1. En **Componentes › Gráficos › Tablas**, haga clic en **Tabla padre-hijo** y después en el lienzo.
2. Elija un modelo en la parte superior del panel **Modelo de análisis** y complete los cuadros de la pestaña **Datos**. **Padre**, **Hijo** y **Título** admiten una dimensión cada uno; la tabla queda vacía hasta que estén los tres.

   | Cuadro | Qué poner | Ejemplo |
   | --- | --- | --- |
   | **Padre** | El ID del padre | `manager_id` |
   | **Hijo** | El ID del propio registro | `emp_id` |
   | **Título** | El texto de la columna del árbol | `emp_name` |
   | **Campos** | Medidas y otros atributos que se muestran como columnas | `title`, `sales_amount` |

3. De forma opcional, elija en **Estilo › Contenido › Niveles de expansión** qué parte del árbol aparece desplegada al cargar el informe.

Los lectores despliegan y contraen las ramas con la flecha que hay delante de cada nombre.

## Ejemplo: una organización comercial

El modelo *org-sales* tiene una fila por empleado y mes de 2025: `emp_id`, `manager_id` (vacío en el caso de la directora general), `emp_name`, `title`, `department`, `city`, `month` y las medidas `sales_amount`, `target_amount` y `orders`. Son 80 empleados en cinco niveles, desde la dirección general hasta los representantes de ventas.

Ponga `manager_id` en **Padre**, `emp_id` en **Hijo**, `emp_name` en **Título**, y `title`, `city`, `sales_amount`, `target_amount` y `orders` en **Campos**:

![Pestaña Datos de una tabla padre-hijo: Modelo de análisis org-sales, Padre manager_id, Hijo emp_id, Título emp_name y, en Campos, title, city, sales_amount, target_amount y orders](./images/parent-child-data-panel.png)

La directora general, Emily Clark, no tiene responsable y es la única fila de primer nivel. Con **Niveles de expansión** en 2 y otras dos ramas desplegadas a mano, la tabla queda así:

![Tabla padre-hijo del modelo org-sales: Emily Clark arriba, debajo las seis personas que dependen directamente de ella, la rama de Gary Johnson desplegada hasta los representantes de ventas de Jacob Clark y una fila de total general con ventas de 61.165.015,87](./images/parent-child-org-sales-tree.png)

Use `month` como filtro, no en **Campos**. Consulte [Campos con varios valores por registro](#fields-with-several-values-per-record).

## Cómo se muestran los valores

- **Una fila superior muestra su propio registro.** La tabla no suma los valores de las filas que tiene debajo. Gary Johnson, director regional, muestra 91.226,95: sus ventas, no las de las 24 personas de su rama. La directora general muestra 0,00 porque sus propias filas contienen 0.
- **Gran total** (**Estilo › Gran total**, desactivado de forma predeterminada) es el total de todos los datos con los filtros actuales, calculado por el servidor. En el ejemplo es 61.165.015,87, aunque la fila de primer nivel muestra 0,00.
- Las medidas se agregan por registro con los filtros actuales: sin ningún filtro, la fila de cada empleado es la suma de sus 12 meses.
- Las filas que dependen de un mismo padre se ordenan por el ID de **Hijo** (E1016, E1026, E1029 … bajo la directora general). No hay opción para ordenarlas, y el clic en el encabezado de una columna no lo hace.
- Un mismo nombre puede aparecer en varias filas. Los registros se distinguen por el ID de **Hijo**, así que dos empleados que se llaman John Smith son dos filas distintas.

### Qué filas quedan en el primer nivel

El valor de **Padre** de cada fila se compara, como texto, con los valores de **Hijo** de las demás. Una fila queda en el primer nivel cuando su padre está vacío, coincide con su propio ID o no está entre las filas que devuelve la consulta.

- Los **filtros**, por tanto, pueden subir filas al primer nivel. Si filtra `department` por *East Region*, la fila de la directora general queda fuera y Gary Johnson pasa a ser la fila de primer nivel del árbol de East Region.
- **Un registro con dos filas de padre** aparece debajo de los dos, cada vez con los valores de la fila correspondiente.
- **Un ciclo** (A es padre de B y B es padre de A) no deja la tabla vacía: un registro del ciclo pasa al primer nivel y los demás se muestran debajo. Cuál es depende del orden en que la consulta devuelve las filas.
- Si ninguna fila llega a tener otra debajo, la tabla muestra *Ninguna fila tiene nodo padre: compruebe que los campos ID padre e ID hijo usen el mismo conjunto de IDs. Para una jerarquía de niveles normal use la Tabla jerárquica.* Compruebe que **Padre** e **Hijo** contienen la misma clase de ID, por ejemplo números de empleado en los dos, y no un número y un nombre.

### Campos con varios valores por registro

Cada campo de **Campos** debe tener un solo valor por registro, como `title` y `city`. Uno con varios valores, como `month`, divide el registro en varias filas de la consulta, y el árbol conserva solo la primera. Con `month` en **Campos**, todos los empleados muestran solo enero, mientras que **Gran total** sigue mostrando el año entero. Para ver un mes, añada `month` en **Filtros** o use un componente de filtro en la página.

## Niveles de expansión

**Estilo › Contenido › Niveles de expansión** cuenta los niveles que aparecen desplegados por debajo del primero al cargar el informe:

![Estilo → Contenido de una tabla padre-hijo, con Niveles de expansión en 2 y Sangría en 25](./images/parent-child-expand-levels.png)

| Niveles de expansión | Qué se ve en el ejemplo org-sales |
| --- | --- |
| 0 | Solo la fila de primer nivel, contraída (1 fila) |
| 1 (predeterminado) | La directora general y las seis personas que dependen directamente de ella (7 filas) |
| 2 | Tres niveles (19 filas) |
| 3 | Cuatro niveles (35 filas) |
| 4 o más | El árbol completo (80 filas) |
| Vacío | El árbol completo. Al vaciar el cuadro, el cambio se ve la próxima vez que se carga la tabla. |

En el mismo grupo, **Sangría** define la de cada nivel en píxeles (5–50; 25 de forma predeterminada).

## Clic en una fila

El clic en un nombre o en la celda de una medida filtra por ese registro los componentes elegidos en **Acciones › Interacciones › Componentes vinculados**. Con un clic en las ventas de Gary Johnson, una tabla de ventas mensuales muestra las suyas, no las de su rama. Haga clic otra vez en la celda para quitar el filtro. El clic en una columna de dimensión de **Campos**, como `title`, no filtra. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Opciones de estilo y de los campos

- La pestaña **Estilo** tiene los mismos grupos que Tabla: **Estilo de tabla** (consulte [Estilos de tabla](/documentation/Visualization/Table-Styles/)), **Cuadrícula** (con **Altura de fila** y **Ajustar columnas al ancho**), **Encabezado** y **Gran total**. **Contenido** tiene **Ajuste de texto**, **Fuente**, **Alineación**, **Fondo de la fila al pasar el cursor**, **Niveles de expansión** y **Sangría**. No hay ancho de columna, números de fila ni columnas fijas.
- Los menús de los campos (**⋮** en un campo) ofrecen menos opciones que en Tabla:

| Campo | Opciones del menú |
| --- | --- |
| **Padre**, **Hijo** | **Mostrar ítems sin datos** |
| **Título**, dimensiones de **Campos** | **Renombrar**, **Top/Bottom N** |
| Medidas de **Campos** | **Renombrar**, **Top/Bottom N**, **Formato**, **Color de fuente**, **Color de fondo**, **Barras de datos**, **Iconos** |

No se puede ordenar, cambiar la agregación, usar **Valores vacíos como** ni configurar una perforación.

## Colores, barras de datos e iconos

Desde la versión 10.03, las medidas de **Campos** admiten los mismos elementos de celda que en Tabla: **Color de fuente**, **Color de fondo**, **Barras de datos** e **Iconos**, con los mismos cuadros de diálogo. Consulte [Formato condicional](/documentation/Visualization/Conditional-Colors/).

- Cada fila se compara con todas las demás de la columna, a cualquier profundidad, desplegadas o no. Como una fila superior muestra su propio registro y no el total de su rama, la barra de un director regional está en la misma escala que la de un representante de ventas, y la barra más larga es la del registro con el valor más alto, esté donde esté en el árbol.
- El rango (del valor más bajo al más alto) sale de todas las filas que ha cargado la tabla, así que un filtro que reduce el árbol cambia también la escala de las barras y los degradados.
- Las reglas con **Ámbito › Fila completa** colorean toda la fila del registro que las cumple, incluida la columna del árbol.
- En la fila **Gran total** solo actúan las reglas cuyo **Aplicar a** incluye los totales (**Valores y totales** o **Solo totales**).
- El resaltado al pasar el cursor no tapa un fondo condicional, y una fila seleccionada conserva el color de selección.

## Datos, exportación y límites

- La tabla carga todas sus filas de una vez, sin paginación, y construye el árbol en el navegador. Con una jerarquía grande, añada filtros para cargar solo la parte que necesite.
- **Vista previa de los datos** (**⋮** del componente) enumera las filas de la consulta sin jerarquía: una por registro, con los campos **Padre**, **Hijo** y **Título** en las primeras columnas.
- **Exportar como Excel** y **Exportar como CSV** (**⋮ › Exportar** del componente) escriben también las filas de la consulta, no el árbol con sangría. Consulte [Exportar](/documentation/Visualization/Export/).

Ver también: [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/) · [Tabla](/documentation/Visualization/Table/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/)
