---
source: b03d9a498a
title: "Perforación: abrir otro informe desde un dato"
description: Abra otro informe o una dirección web desde el valor en el que se hace clic. Elija el destino, cómo se abre y qué filtros recibe, inserte los valores del clic en una URL y compruebe qué ha llegado a la página de destino.
---

# Perforación: abrir otro informe desde un dato

La perforación abre un informe de detalle o una dirección web desde el valor en el que hace clic el lector, y le pasa el miembro correspondiente: un clic en las ventas netas de una tienda, en la tabla de resultados, abre la ficha de tienda ya filtrada por ella.

## Configurarla

1. Seleccione el gráfico o la tabla, sitúe el puntero sobre un campo en **Datos** (por ejemplo, Net Sales) y elija **⋮ › Perforación**. Cada campo tiene la suya: en un gráfico con varias medidas, se configura en cada medida que deba abrir un informe.
2. El cuadro de diálogo **Perforación** tiene tres partes, que se describen más abajo: **Destino**, **Abrir en** y **Pasar filtros**. Su subtítulo indica el campo y el componente, por ejemplo *Net Sales · Store scorecard*.
3. Haga clic en **Aceptar**. El botón no está disponible hasta que se elige un informe o se escribe una dirección.

![Cuadro de diálogo Perforación de Net Sales: informe de destino Larkwood - Store Profile con la ruta de su carpeta, Abrir en Ventana emergente con Tamaño 80 % (aprox. 1152 × 651) y Pasar filtros con Region seleccionado a la izquierda y el campo Region · Store del modelo Larkwood Retail Sales a la derecha](./images/drill-through-dialog.png)

Después de **Aceptar**, el componente pasa al modo de perforación y Datafor lo indica: *Perforación activada: haga clic en un punto de datos para abrir el informe de destino. Ctrl+clic sigue aplicando filtros cruzados.* Los clics abren el destino también en el editor, así que se puede probar antes de guardar. Pruebe con dos miembros distintos: si el destino muestra las mismas cifras con ambos, falta pasar algún campo.

### Destino

**Informe** abre un panel o un informe paginado. El cuadro muestra el nombre del informe elegido y, en gris, su carpeta. Para elegir otro, haga clic en él y escriba parte del nombre en **Buscar informes por nombre**, o recorra el árbol de carpetas, que se abre en la carpeta del informe que está editando (marcado como **Este informe**). Las carpetas vacías no aparecen.

![Panel del informe de destino: un cuadro de búsqueda sobre el árbol de carpetas, abierto en Personal › Docs › 11.0 › Analysis, con los tres informes de Drill-through Pages y Larkwood - Sales Overview marcado como Este informe](./images/drill-through-report-picker.png)

Si el destino es un informe paginado, **Pasar filtros** asigna los campos a los parámetros del informe; consulte [Perforación e incrustación](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).

**URL** abre una dirección web. Consulte [Abrir una URL](#drill-through-to-a-url).

### Abrir en

| Opción | Dónde se abre el destino |
| --- | --- |
| **Pestaña actual** | En lugar de este informe. El destino ofrece una manera de volver al informe de origen; consulte [En la página de destino](#on-the-target-page). |
| **Nueva pestaña** | En otra pestaña del navegador. |
| **Ventana emergente** | En un cuadro de diálogo centrado sobre este informe. |
| **Ventana en el punto de clic** | En un cuadro junto al punto del clic, en el lado con más espacio. Se abre con un clic, no al situar el puntero encima. |

En **Ventana emergente** y **Ventana en el punto de clic**, **Tamaño** define el ancho como parte de la ventana del navegador (del 15 al 95&nbsp;%; 63&nbsp;% en una perforación nueva), y el cuadro de diálogo indica el resultado en píxeles para la ventana actual, por ejemplo *Aprox. 1152 × 651*. La altura sigue las proporciones del informe de destino, que llena así el cuadro sin franjas vacías; con una URL, el cuadro es de 16:9. Nunca supera el 90&nbsp;% de la altura de la ventana: un informe de destino más alto se desplaza dentro, y el cuadro de diálogo lo advierte: *El informe es más alto que la pantalla; se desplaza dentro de la ventana*.

Un informe que se abre en la pestaña actual o en una nueva tiene la barra de herramientas del visor (actualizar, exportar, compartir, etc.) si el de origen se abrió en la consola, en una ventana propia o en el editor. Si el de origen está incrustado en otro sistema, se abrió con un enlace compartido o se muestra con el SDK, el destino se abre sin barra, igual que él. Las ventanas emergentes nunca la tienen.

### Pasar filtros

En la columna izquierda están los campos que puede pasar este clic: los del componente y los de los componentes de filtro de la página, por ejemplo *Store*, *Year*, *Region*. Seleccione uno para ver adónde va. A la derecha hay una fila por cada modelo de análisis que usa el informe de destino, y el cuadro de cada fila es el campo de ese modelo que recibe el valor (**Campo que recibe «Region»**).

- Al elegir el destino, cada cuadro se completa con el mismo campo de ese modelo, es decir, el mismo nivel de la misma jerarquía. Los campos que solo comparten el nombre visible no se completan: aparecen al principio de la lista de campos del cuadro, en **Mismo nombre**, con su dimensión y su jerarquía en gris, para que elija uno.
- Vacíe un cuadro (**×**) para no pasar el campo a ese modelo. Un campo con todos los cuadros vacíos no se pasa.
- Elija otro campo para pasar el valor a uno con distinto nombre, por ejemplo de *Shop* a *Store*.
- Un campo que conserva el valor propuesto sigue al destino: si más adelante se añade a este informe un componente de filtro, su selección también se pasa siempre que el destino tenga el mismo campo.
- Si un modelo del destino no se puede leer, aparece en rojo y con el cuadro deshabilitado: *No se puede leer este modelo*. Compruebe que el modelo sigue existiendo y que tiene permiso para usarlo.

Con un clic se pasan el miembro elegido y los demás campos de la fila o del punto, la selección actual de los componentes de filtro de la página (también un valor predeterminado como *Período más reciente*) y los filtros propios del componente. Un rango de fechas se pasa en la zona horaria del lector: si no es la del servidor, el lector ve los mismos días que en la página de origen, sin ninguno de más.

Las perforaciones guardadas antes de la versión 11.00 con **Pasar filtros por campos del mismo nombre** desactivado se abren con los cuadros vacíos en los campos que no tenían asignados, y siguen pasando exactamente lo mismo que antes.

### Eliminar una perforación

En una perforación existente, el cuadro de diálogo tiene abajo a la izquierda **Eliminar perforación**. Tras confirmar (*¿Eliminar la configuración de perforación de «Net Sales»?*), la configuración se elimina de inmediato y el cuadro se cierra; los clics en el componente vuelven a filtrar otros gráficos. **Cancelar** y **×** dejan como estaba la perforación guardada. Como en cualquier otro cambio, guarde el informe para conservarlo.

## Abrir una URL

Elija **Destino › URL** y escriba la **Dirección**. **Insertar campo** coloca donde está el cursor un marcador que, cuando el lector hace clic, se sustituye por el valor correspondiente, codificado para URL.

![Destino URL con la dirección https://crm.example.com/stores?id= y el menú Insertar campo, que ofrece cada campo como valor mostrado y como nombre del miembro, por ejemplo Store (valor mostrado) y Store (nombre del miembro), y al final Valor pulsado y Valor mostrado pulsado](./images/drill-through-url-insert-field.png)

| Opción del menú | Marcador | Se sustituye por |
| --- | --- | --- |
| *Campo* (valor mostrado) | `{{Store}}` | El nombre visible del miembro en la fila del clic, por ejemplo *New York SoHo* |
| *Campo* (nombre del miembro) | `{{Store.name}}` | El nombre del miembro (la clave), por ejemplo `S02`. Úselo cuando el sistema de destino espera un identificador. |
| **Valor pulsado** | `{{value}}` | El valor sin formato de la celda del clic |
| **Valor mostrado pulsado** | `{{formatted}}` | El valor tal como se muestra en la celda del clic |

Ejemplo: `https://crm.example.com/stores?id={{Store.name}}&year={{Year}}`.

- También se puede escribir el nombre único de un campo, por ejemplo `{{[Store].[store_id].[store_id].name}}`; `{{Store.caption}}` equivale a `{{Store}}`.
- Un campo que no está en la fila del clic, como un año elegido en un filtro de la página, toma los miembros seleccionados en ese filtro, separados por comas (`2025,2026`, que se envía como `2025%2C2026`).
- `{{value}}` y `{{formatted}}` se completan cuando el clic procede de una celda de Tabla o Tabla dinámica.
- Los valores que faltan quedan vacíos. Solo se aceptan `http`, `https` y direcciones relativas.

## Cómo la usan los lectores

- **Tablas y tablas dinámicas**: clic en la celda.
- **Gráficos**: con el puntero sobre el gráfico, active el botón de perforación de su barra (*Activar navegación: al hacer clic en un punto de datos se abre el informe de destino*) y haga clic en un punto de datos. Solo puede estar activado uno de los dos modos, profundizar o perforación; con ambos desactivados, el clic filtra otros gráficos. **Ctrl+clic** aplica un filtro cruzado aunque la perforación esté activada.
- **Clic derecho › Saltar** (Drill through) abre el destino desde el menú del punto de datos, sin activar nada.
- En un gráfico con varias medidas, solo abren un informe las que tienen perforación; el clic en otra medida aplica el filtro cruzado de siempre.
- Al cambiar el tipo de gráfico, el modo de perforación vuelve a filtro cruzado. La configuración se conserva y el lector activa de nuevo el modo con el botón de la barra.

### En la página de destino

Si la página de destino tiene un componente de filtro para el campo que se pasa, el miembro recibido aparece seleccionado en él, y el lector puede cambiar a otro o a **Todos**. Los demás valores (exclusiones, rangos de fechas, varios miembros para un filtro de selección única, un campo por debajo del nivel superior de su jerarquía o un campo sin componente de filtro) filtran los componentes del destino sin que se vea en la página. Para saber qué ha llegado, sitúe el puntero sobre un componente del destino y abra **Condiciones**: los valores están en **Recibido** y, con el puntero sobre una fila, se lee *Origen: Recibido del salto*.

![Informe Store Profile abierto en la pestaña actual desde la fila New York SoHo, con la barra de herramientas del visor arriba y todas las tarjetas y gráficos filtrados por esa tienda](./images/drill-through-target-current-tab.png)

- **Pestaña actual**: el botón **Atrás** del navegador vuelve al informe de origen, que se abre de nuevo con los valores de filtro guardados.
- **Pestaña actual** y **Nueva pestaña**: los valores recibidos forman parte de la dirección del destino y se conservan al actualizar la página o copiar su enlace.
- En una tabla dinámica, el clic que abre una perforación no filtra además otros gráficos.

## Comprobaciones

- El lector necesita permiso para abrir el informe de destino. Con un [enlace compartido](/documentation/Embedded/Share-link/), los visitantes pueden abrir los informes a los que lleva el informe compartido, pero ningún otro. La perforación funciona también si el enlace compartido se muestra en un iframe de otro sitio.
- *Esta página no existe o no tiene acceso a ella*, en el destino: el lector no tiene acceso, o el informe se ha movido o eliminado. Abra la perforación en el editor: si el destino ya no existe, se ve solo su nombre, sin carpeta, y **Pasar filtros** no tiene modelos.
- Si el destino no cambia al hacer clic en dos miembros distintos, normalmente falta pasar un campo: su cuadro está vacío o apunta a un campo por el que no filtran los componentes del destino. **Condiciones**, en un componente del destino, muestra qué ha llegado realmente.
- [Profundizar](/documentation/Analysis/Drill-down/) cambia de nivel dentro del mismo gráfico; la perforación abre otro informe.
