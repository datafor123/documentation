---
source: 4228473a75
title: Crear su primer informe de análisis
description: Cree un gráfico de ventas por región a partir de un modelo de análisis, fíltrelo por un año y guarde su primer informe de Datafor.
---

# Crear su primer informe de análisis

En unos cinco minutos tendrá un gráfico de columnas, **Net Sales por Region**, filtrado por **2025** y guardado como **Regional Sales 2025**.

Hacen falta permiso para crear informes y acceso a un modelo de análisis. El ejemplo usa **Retail Chain Operations**, que se carga en unos minutos con [Cargar los datos de ejemplo](/documentation/Start/Set-Up-the-Sample-Data/). Con otro modelo, use los campos equivalentes: una categoría, una medida de ventas y un campo de año.

## 1. Elegir el modelo

1. En la página de inicio, haga clic en **Crear informe**. El editor se abre con una página vacía, y el panel **Modelo de análisis**, a la derecha, indica *Este informe aún no tiene modelo de análisis. Elija uno primero*.
2. Haga clic en **Elegir modelo**. Se abre la lista de modelos, ordenada por grupos y con un cuadro de búsqueda.
3. Escriba `Retail Chain` y haga clic en **Retail Chain Operations**.

![Lista de modelos en Modelo de análisis, con Retail Chain escrito en el cuadro de búsqueda y Retail Chain Operations dentro de Sin grupo](./images/tutorial-choose-model.png)

El panel muestra entonces los campos del modelo: **Dimensión**, con grupos como Channel, Date, Product y Store, y **Medida**, con Sales, After-Sales, Capacity y Medidas calculadas. Si el panel no está a la vista, presione **Alt+2**.

## 2. Crear el gráfico con dos campos

1. En el panel Modelo de análisis, despliegue **Medida › Sales** y haga clic en **Net Sales**. Como no hay nada seleccionado en la página, se crea un gráfico de **Columnas agrupadas** con esa medida, y el panel Visualizaciones, a la izquierda del panel Modelo de análisis, muestra su pestaña **Datos**.
2. En **Buscar campos**, arriba en el panel, escriba `Region` y haga clic en **Region**, dentro de **Store › Store Hierarchy**. El gráfico sigue seleccionado, así que el campo va al primer cuadro que lo admite: **Eje X**.

![Gráfico de columnas agrupadas titulado Net Sales by Region, con Region en Eje X y Net Sales en Medidas en la pestaña Datos; en el panel Modelo de análisis, Region lleva una marca](./images/tutorial-net-sales-by-region.png)

El gráfico tiene ya una columna por región, y el título se completa solo: **Net Sales por Region** (*Net Sales by Region* en las imágenes, tomadas con la interfaz en inglés). En el panel Modelo de análisis, una marca señala los campos que usa el gráfico seleccionado. En lugar de hacer clic, también se puede arrastrar un campo hasta el gráfico o hasta un cuadro de la pestaña Datos.

Si hace clic en un campo que ya está en el gráfico, lo quita. Cualquier paso se deshace con **Ctrl+Z**.

## 3. Filtrar por un año

1. En **Buscar campos**, escriba `Year`.
2. Arrastre **Year**, dentro de **Date › Date Hierarchy**, hasta **Filtros**, al final de la pestaña Datos. Mientras lo arrastra, los cuadros que admiten el campo aparecen con borde. Se abre la página **Nuevo filtro: Year**.
3. Deje **Tipo de filtro** en **Lista** e **Inclusión**, y haga clic en **2025**.
4. Haga clic en **Aplicar** y después en **Atrás**.

![Página Nuevo filtro: Year con el tipo de filtro Lista, Inclusión y 2025 marcado encima del botón Aplicar](./images/tutorial-year-filter.png)

**Year** aparece ahora en Filtros, las columnas bajan a los valores de 2025 y, en el panel Modelo de análisis, un embudo junto a Year indica que el campo se usa en un filtro. La condición afecta solo a este gráfico, y quienes lean el informe no verán ningún control de filtro. Consulte [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/).

## 4. Ajustar el tamaño

1. Con el gráfico seleccionado, escriba `640` en **Ancho(px)** y `400` en **Altura(px)**, en la barra de herramientas, y presione **Enter** después de cada valor. También puede arrastrar los tiradores del gráfico.
2. Si quiere cambiar el título, las etiquetas de datos, los ejes o los colores, abra la pestaña **Estilo**.

## 5. Guardar

1. Haga clic en **Guardar**.
2. El cuadro de diálogo se abre en **Personal**. Haga doble clic en una carpeta para abrirla, o haga clic en **Nueva carpeta**. Si otras personas deben encontrar el informe y usted tiene permiso para escribir ahí, elija **Público**.
3. Escriba `Regional Sales 2025` en **Nombre del archivo** y haga clic en **Guardar**. El nombre no puede contener `\ / : * ? " < > | [ ] + % # & = '`; si contiene alguno, el mensaje indica qué caracteres hay que quitar.

![Cuadro de diálogo Guardar en Personal / Docs / 11.0, con Regional Sales 2025 como nombre del archivo](./images/tutorial-save-dialog.png)

El editor se vuelve a cargar con **Regional Sales 2025** en la barra de título. Con **Vista previa** se ve el informe como lo verán los lectores, sin los paneles de edición; **Editar** vuelve al editor. Con un informe aún sin guardar, **Vista previa** abre primero el cuadro de diálogo Guardar.

## Pasos siguientes

- Añada un [componente de filtro](/documentation/Visualization/Filters/) para que cada lector elija el año o la región.
- Añada un segundo gráfico y haga clic en una columna del primero: el segundo se filtra por ella. Es el [filtro cruzado](/documentation/Analysis/Cross-Filtering/).
- Conozca las demás formas de añadir componentes y campos en [Añadir componentes](/documentation/Visualization/Adding-Charts/), y los paneles y atajos del editor en [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/).
- Coloque los componentes para verlos en un teléfono en el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/).
- Comparta el informe con personas que no inician sesión mediante un [enlace compartido](/documentation/Embedded/Share-link/).
