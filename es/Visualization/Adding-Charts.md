---
source: 0b2b1cd428
title: Añadir componentes
description: Añada componentes desde Visualizaciones, asígneles campos del panel Modelo de análisis con un clic o arrastrándolos, elija y cambie el modelo, pase campos de un cuadro a otro y cambie el tipo de gráfico.
---

# Añadir componentes

Todo lo que hay en la página de un informe es un componente: los gráficos y las tablas, los elementos auxiliares, como textos e imágenes, los filtros y los componentes de pantalla mural. Se añaden desde la biblioteca, o el editor los crea a partir de un campo, y después se completan sus cuadros en la pestaña **Datos** con campos del panel **Modelo de análisis**. Las partes del editor se describen en [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/).

## La biblioteca de componentes

![Pestaña Componentes del panel Página, con el cuadro Buscar componentes y la sección Gráficos abierta; el mosaico Columnas agrupadas muestra su información emergente: Comparar valores entre categorías con columnas una al lado de otra](./images/visualizations-pane.png)

Haga clic en una zona vacía del lienzo y abra **Componentes** en el panel Visualizaciones (**Alt+1**). La biblioteca tiene cuatro secciones, **Gráficos**, **Asistentes**, **Filtros** y **Pantalla mural**, y solo una está abierta a la vez. Al situar el puntero sobre un mosaico se ve el nombre del componente y para qué sirve. **Buscar componentes** busca en el nombre y en esa descripción; `map`, por ejemplo, encuentra los cuatro mapas.

| Grupo de Gráficos | Componentes |
| --- | --- |
| Tablas | Tabla dinámica, Tabla, Tabla jerárquica, Tabla padre-hijo |
| Tarjetas y KPI | Tarjeta de medida, Tarjeta de tendencia KPI, Campo de dimensión, Indicador, Bullet, Indicador circular |
| Columnas y barras | Columnas agrupadas, Columnas apiladas, Columna apilada 100%, Barras agrupadas, Barras apiladas, Barra apilada al 100&nbsp;%, Gráfico de barras enfrentadas, Columna de rango, Gráfico de cascada |
| Líneas y áreas | Línea, Combinado, Gráfico de área, Gráfico de área apilada, Gráfico de área 100% apilada |
| Proporción | Pastel, Donuts agrupados, Mapa de árbol, Sunburst |
| Distribución y correlación | Diagrama de dispersión, Diagrama de caja, Histograma, Matriz de calor, Gráfico de calendario |
| Flujo y desglose | Embudo, Sankey, Árbol de descomposición |
| Mapas | Mapa coroplético, Mapa de imagen, Mapa de marcadores, Mapa de calor |
| Otros | Radar, Nube de palabras, Imagen dinámica, Diagrama de Gantt |

**Asistentes**: Texto, Texto enriquecido, Imagen, Icono, Forma, Línea, Botón de acción, Página web, Insight de IA, Pestañas. **Filtros**: Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla, Filtro de tabla jerárquica, Fecha, Deslizador numérico, Paginación, Buscar, Botón de filtros. **Pantalla mural**: [Lista desplazable](/documentation/Visualization/Wallboard/#scroll-list), [Reloj](/documentation/Visualization/Wallboard/#clock). Cuando el administrador ha publicado [componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/), aparece además una quinta sección, **Personalizado**.

### Colocar un componente

| Para | Haga esto |
| --- | --- |
| Ponerlo donde quiera | Arrastre el mosaico hasta el lienzo. Un marco discontinuo con el tamaño predeterminado del componente sigue al puntero; suelte para crearlo ahí. |
| Darle un tamaño al ponerlo | Haga clic en el mosaico y dibuje un rectángulo en el lienzo. |
| Ponerlo con su tamaño predeterminado | Haga clic en el mosaico y después en el lienzo. Otro clic en el mosaico cancela la operación. |
| Ponerlo en el siguiente hueco libre | Haga doble clic en el mosaico. |

Si suelta un mosaico sobre un componente, el nuevo queda encima, en el mismo contenedor, y no se reemplaza nada. Si lo suelta en una página de un componente Pestañas, va a esa página. Fuera de la página del informe, el puntero indica que no se puede soltar. Con el teclado, **Tab** pasa de un mosaico a otro y **Enter** o **Espacio** lo selecciona.

Cada tipo tiene su tamaño predeterminado: 400 × 300 px la mayoría de los gráficos, 480 × 300 px las tablas, 260 × 160 px la Tarjeta de medida y 240 × 60 px el Desplegable, por ejemplo.

## El panel Modelo de análisis

![Panel Modelo de análisis de Retail Chain Operations con Date › Date Hierarchy desplegado: Year lleva un embudo porque se usa en un filtro, y el grupo Store, contraído, indica que el gráfico seleccionado usa 1 de sus campos](./images/analysis-model-pane.png)

**Modelo de análisis** (**Alt+2**) muestra los campos de un modelo: en **Dimensión**, sus dimensiones, jerarquías y niveles; en **Medida**, las medidas del modelo y las **Medidas calculadas**; y en **Parámetros**, los parámetros de campo, si el informe los tiene. El icono delante de cada campo indica si es texto (*abc*), número (*123*) o fecha.

- **Buscar campos** filtra el árbol. **Flecha arriba** y **Flecha abajo** recorren los resultados, **Enter** coloca el campo resaltado igual que un clic y **Esc** borra la búsqueda.
- Una marca señala los campos que usa el componente seleccionado, y un embudo, los que usa solo en sus filtros. Un grupo contraído indica cuántos de sus campos usa el componente.
- Con varios componentes seleccionados, los campos se pueden consultar, pero no colocar.

### Elegir y cambiar el modelo

La fila superior del panel muestra el modelo. Haga clic en ella para abrir la lista: primero **Usados en este informe** y después todos los modelos, cada uno en su grupo si el administrador los ha organizado en grupos (**Sin grupo** para los demás), o en **Todos los modelos** si no hay ninguno. Lo que escriba en el cuadro de búsqueda filtra las dos partes. Si dos modelos se llaman igual, muestran su ID en gris. **Volver a cargar conexiones**, al final, pide de nuevo la lista, por ejemplo después de publicar un modelo.

![Lista de modelos con Retail Chain en el cuadro de búsqueda: Retail Chain Operations aparece en Usados en este informe y también en Sin grupo](./images/model-picker-pane.png)

El efecto de elegir un modelo depende de la selección:

- **Nada, o un componente sin datos** (texto, imagen): el panel muestra ese modelo, y lo usan los componentes que cree a partir de sus campos. Ningún componente cambia.
- **Un componente sin modelo**: el componente recibe ese modelo.
- **Un componente con campos**: una barra debajo de la fila del modelo pregunta qué hacer con ellos. **Vaciar y cambiar** quita los campos y filtros del componente y cambia de modelo. **Conservar campos y cambiar** consulta los mismos campos en el modelo nuevo; úselo cuando los tenga, por ejemplo si es una copia del anterior. **Cancelar** deja todo como estaba.

![Barra de cambio: Cambiar a "Larkwood Retail Sales": este objeto visual tiene 2 campos y 1 filtros. Se borrarán los ajustes de medidas adicionales, como los colores condicionales; con Vaciar y cambiar, Conservar campos y cambiar y Cancelar](./images/model-switch-confirm.png)

Un informe nuevo no tiene modelo: el panel muestra **Elegir modelo** y la página vacía le pide que elija uno. En la pestaña Datos de los componentes no hay ningún cuadro para el modelo; se elige siempre aquí.

## Asignar los campos

Cada componente muestra sus cuadros en la pestaña **Datos**. Los de Columnas agrupadas, por ejemplo, son **Eje X**, **Leyenda**, **Múltiplos pequeños**, **Medidas**, **Color**, **Tooltips**, **Eje temporal** y **Filtros**. Los obligatorios tienen un borde rojo hasta que se completan. Hay cuatro maneras de asignar campos.

**Hacer clic en un campo** del panel Modelo de análisis, con el componente seleccionado. El campo va al primer cuadro que lo admite. Si ya está en un cuadro, el clic lo quita; antes se le pregunta si el campo tiene ajustes propios, como un formato. Un campo que se usa en varios cuadros se quita en la pestaña Datos, y uno que se usa solo en un filtro abre ese filtro. Si ningún cuadro libre lo admite, el menú **¿Dónde colocarlo?** muestra las opciones, por ejemplo *Reemplazar Net Sales en Medida*. Sin nada seleccionado, el clic crea un componente: Columnas agrupadas con una medida, Tabla con una dimensión.

**Arrastrar un campo** desde el panel:

- hasta un cuadro de la pestaña Datos, o hasta **Filtros**, donde se abre la página de condiciones del filtro. Mientras lo arrastra, los cuadros que admiten el campo aparecen con borde;
- hasta un componente del lienzo: el aviso dice *Agregar a "Net Sales por Region"*, y el campo va al primer cuadro que lo admite, como con un clic. Un componente sin modelo toma el del campo. Uno de otro modelo solo queda seleccionado, y uno que no usa datos lo indica;
- hasta una zona vacía del lienzo o de una pestaña: el aviso dice *Crear una tabla aquí* con una dimensión o *Crear un gráfico de columnas aquí* con una medida, y el componente se crea donde suelte el campo. Los parámetros de campo no pueden crear componentes.

**Hacer clic en + en un cuadro** para abrir una ventana emergente con el nombre del cuadro. Contiene solo los campos que caben en él y tiene su propio cuadro de búsqueda; haga clic en un campo para añadirlo. En los cuadros de medidas, **fx**, en la barra de título de la ventana, crea una medida calculada.

![Ventana Medidas abierta con el + del cuadro Medidas: un cuadro de búsqueda y el árbol de medidas con Sales, After-Sales, Capacity y Medidas calculadas; en la barra de título, fx y ×](./images/field-popup-measures.png)

**Reemplazar un campo**: sitúe el puntero sobre el campo en la pestaña Datos, haga clic en **⋮** y elija **Reemplazar campo**. El resto de las opciones de ese menú depende del campo y del componente: cambiar el nombre visible, orden, límite de filas, agregación, formato, color, perforación, etc.

Con el puntero sobre un campo de la pestaña Datos se ve su nombre visible y el lugar que ocupa en el modelo, por ejemplo *Region* y *Store › Region*. Para quitarlo, haga clic en su **×** o arrástrelo fuera de la pestaña, al lienzo o de vuelta al panel Modelo de análisis. Si lo suelta en una zona vacía de la propia pestaña, vuelve a su sitio.

El título se completa solo con la forma *{medidas} por {dimensiones}*, por ejemplo *Net Sales por Region*, y sigue los cambios de los campos hasta que escriba uno propio. Los campos a los que haya cambiado el nombre aparecen en él con el nombre nuevo.

### Pasar un campo a otro cuadro

Arrastre el campo de un cuadro a otro. Entre cuadros de la misma clase, como **Eje X** y **Leyenda**, o **Filas** y **Columnas** en una tabla dinámica, conserva todos sus ajustes: formato, nombre visible, orden, límite de filas y formato condicional. Entre cuadros de clases distintas, como **Leyenda** y **Color**, o **Medidas** y **Tooltips**, el campo se quita de uno y se añade al otro, y lleva consigo el nombre visible, el formato numérico y la agregación si el cuadro nuevo los ofrece. En un cuadro para un solo campo que ya está ocupado, los dos campos se intercambian si ambos caben en el lugar del otro; si no, el nuevo reemplaza al que había. Todo el cambio es un solo paso para **Deshacer**.

### Crear medidas desde el panel

Para crear una medida sin seleccionar ningún componente, sitúe el puntero sobre el grupo **Medida** del panel Modelo de análisis y haga clic en **+**: **Nueva medida rápida** o **Nueva medida**. La medida se guarda en el informe y aparece en **Medidas calculadas**, sin colocarse en ningún componente. Para editarla o eliminarla, sitúe el puntero sobre ella y haga clic en **…**. No se puede eliminar mientras la usen componentes u otras medidas; el mensaje indica dónde. Consulte [Medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) y [Medidas calculadas](/documentation/Analysis/Calculated-Measures/).

## Cambiar el tipo de gráfico

Seleccione un gráfico y abra **Cambio de gráfico** en la barra de herramientas. El menú agrupa los tipos por familias, en el mismo orden que la biblioteca, y resalta el actual.

![Menú Cambio de gráfico con los grupos Tablas, Tarjetas y KPI, Columnas y barras (Columnas agrupadas resaltado), Líneas y áreas, Proporción, Distribución y correlación, Flujo y desglose, Mapas y Otros](./images/chart-switch-menu.png)

Los campos pasan a los cuadros del gráfico nuevo donde caben, y se conserva la exploración por niveles configurada. Un gráfico de datos también se puede convertir en un **Mapa coroplético**: su categoría pasa a ser el campo de las regiones y la medida se mantiene. Revise después la pestaña **Datos**, por ejemplo para elegir el mapa; algunos ajustes solo existen en un tipo de gráfico.

## Elegir un gráfico

| Pregunta | Empiece por |
| --- | --- |
| Comparar categorías | Columnas agrupadas o Barras agrupadas |
| Seguir una tendencia | Línea o Gráfico de área |
| Mostrar la composición | Gráficos apilados o apilados al 100&nbsp;%, Pastel, Mapa de árbol |
| Mostrar una sola cifra | Tarjeta de medida o Tarjeta de tendencia KPI |
| Relacionar dos medidas | Diagrama de dispersión |
| Mostrar una distribución | Histograma o Diagrama de caja |
| Explicar un flujo o un desglose | Sankey, Embudo o Árbol de descomposición |
| Mostrar un calendario de tareas | Diagrama de Gantt |

**¿El gráfico está vacío?** Elija un modelo y complete los cuadros con borde rojo. **¿Los totales no son los esperados?** Revise los filtros y la agregación de la medida antes de cambiar el formato.

Ver también: [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/) · [Configuración de la página](/documentation/Visualization/Size-Display/) · [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
