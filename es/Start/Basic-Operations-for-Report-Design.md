---
source: 1861947109
title: El Visualizador, el editor de informes
description: Las partes del editor de informes y cómo abrir paneles, seleccionar, colocar, ordenar y copiar componentes, dar estilo a varios a la vez, ampliar, deshacer, previsualizar y guardar.
---

# El Visualizador, el editor de informes

El editor se abre con **Crear informe**, en la página de inicio, o con **Editar**, en un informe. Mientras se edita, la navegación izquierda de la consola se oculta para dejar todo el ancho al lienzo.

![El editor con el informe Retail Chain Performance: barra de herramientas (1), lienzo (2), zoom (3) y los paneles Capas (4), Visualizaciones (5) y Modelo de análisis (6), que se abren desde la franja de iconos (7)](./images/editor-overview.png)

El lienzo es la página del informe. Alrededor queda lo demás: arriba, la barra de herramientas; abajo a la derecha, el control de zoom; y en el lado derecho, hasta cuatro paneles, que se abren desde la franja estrecha del extremo.

## Paneles

| Panel | Atajo | Qué contiene |
| --- | --- | --- |
| **Visualizaciones** | Alt+1 | Sin nada seleccionado, el panel **Página**: la biblioteca de componentes en **Componentes**, y el **Estilo** y las **Configuraciones** de la página. Con un componente seleccionado, sus pestañas, como **Datos**, **Estilo**, **Análisis** y **Acciones**. El título del panel dice qué hay seleccionado. |
| **Modelo de análisis** | Alt+2 | Los campos, medidas y parámetros de un modelo, para llevarlos a los componentes con un clic o arrastrándolos. Consulte [Añadir componentes](/documentation/Visualization/Adding-Charts/#the-analysis-model-pane). |
| **AI Agent** | Alt+3 | La conversación con el agente de IA sobre este informe. Consulte [Agente de IA](/documentation/AI-Agent/AI-Chat/). |
| **Capas** | Alt+4 | Los componentes de la página en su orden de apilamiento. Consulte [Capas](#layers). |

Un panel se abre o se contrae con su icono de la franja o con su atajo; **>|**, en el encabezado del panel, también lo contrae. Puede haber varios abiertos, uno al lado del otro. **Ctrl+\\** (el último icono de la franja, **Contraer todos los paneles**) contrae todos los que estén abiertos, y con una segunda pulsación (**Restaurar paneles**) vuelven los mismos.

El ancho de un panel se cambia arrastrando su borde izquierdo; con doble clic en ese borde vuelve al predeterminado. El editor reserva siempre al lienzo 600 px como mínimo. Si al abrir un panel quedara menos, oculta otros por un tiempo, primero Capas y en último lugar Visualizaciones. Sus iconos muestran entonces un punto pequeño, y los paneles vuelven en cuanto hay sitio, por ejemplo al contraer otro o ensanchar la ventana. Los que contrae usted siguen contraídos.

Si acoplado dejara al lienzo menos de 900 px, el panel AI Agent flota sobre su lado derecho en lugar de desplazarlo. El botón de su encabezado alterna entre **Flotar sobre el lienzo** y **Acoplar junto al lienzo**, y el editor recuerda la elección.

Los paneles abiertos, su ancho y la posición de AI Agent se recuerdan en este navegador, no en el informe. Capas y AI Agent empiezan siempre contraídos. En una ventana de menos de 1440 px de ancho, la primera vez que se abre el editor solo está abierto el panel Visualizaciones.

## La barra de herramientas

![Barra de herramientas del editor con un gráfico seleccionado: actualizar, Cuadrícula, Deshacer, Rehacer, la lista de visualización de la página, Ancho(px) y Altura(px), Eliminar, Crear copia, Copiar formato, Mover capa, alinear, distribuir y Cambio de gráfico; a la derecha, Compartir, Diseño móvil, Gestionar parámetros, Ver linaje del elemento, Guardar como, Guardar y Vista previa](./images/editor-toolbar.png)

De izquierda a derecha:

- **Actualizar** vuelve a cargar los datos de todos los componentes. Antes guarda, sin preguntar, los cambios que estén sin guardar. **Cuadrícula** muestra u oculta una cuadrícula de alineación y define su tamaño.
- **Deshacer** (Ctrl+Z) y **Rehacer** (Ctrl+Y).
- La lista de visualización de la página (**Ajustar a la página**, **Ajustar al ancho**, **Estirar**, **Tamaño real**) define cómo se muestra la página en la ventana de los lectores y se guarda con el informe; consulte [Configuración de la página](/documentation/Visualization/Size-Display/#display-mode). No cambia el zoom con el que usted edita.
- **Ancho(px)** y **Altura(px)** muestran y cambian el tamaño de la selección o, sin nada seleccionado, el de la página. Presione **Enter** después de escribir un valor.
- Botones para la selección: **Eliminar**, **Crear copia**, **Copiar formato**, **Mover capa**, alinear, distribuir y **Cambio de gráfico**.
- Botones para todo el informe, a la derecha: **Compartir**, **Diseño móvil**, **Gestionar parámetros**, **Ver linaje del elemento** e [**Historial de versiones**](/documentation/Console/Version-History/), y después **Guardar como**, **Guardar** y **Vista previa**.

Al situar el puntero sobre un botón aparecen su nombre y su atajo, por ejemplo *Deshacer (Ctrl+Z)*. Un botón atenuado explica por qué no está disponible: *Seleccione primero un componente*, *Seleccione 2 o más componentes para alinearlos* o *No hay nada que deshacer*, por ejemplo. Los botones que no caben en una ventana estrecha pasan a **…**.

## Seleccionar, colocar y cambiar el tamaño

- Haga clic en un componente para seleccionarlo. **Ctrl**+clic añade componentes a la selección, **Ctrl+A** selecciona todos los de la página y **Esc** anula la selección.
- En el editor, el clic en un gráfico también aplica un filtro cruzado a los demás, como en el informe terminado, de modo que las interacciones se prueban sin pasar por la vista previa. Para seleccionar un gráfico sin filtrar, haga clic en la zona del título o en su fila de [Capas](#layers).
- Para mover un componente seleccionado, arrástrelo o use las teclas de flecha. Para cambiar su tamaño, arrastre un tirador o escriba **Ancho(px)** y **Altura(px)**.
- Para añadir un componente, arrastre su mosaico desde **Componentes** hasta el lienzo, o arrastre un campo desde el panel Modelo de análisis hasta una zona vacía del lienzo. Consulte [Añadir componentes](/documentation/Visualization/Adding-Charts/).

Una página vacía indica por dónde empezar. Si el informe aún no tiene modelo: *Elija un modelo de análisis a la derecha y luego arrastre campos aquí o elija un objeto visual*. Con el modelo ya elegido: *Arrastre campos aquí desde el modelo de análisis o elija un objeto visual*.

## Capas

![Panel Capas del ejemplo Larkwood Sales Overview: un componente Pestañas con sus componentes dentro de Página 1 · Overview, Página 2 · Products y Página 3 · Customers & Promotions; con el puntero sobre Net sales by region, ese gráfico se perfila en el lienzo y aparece su botón de bloqueo](./images/layers-pane.png)

**Capas** (Alt+4) enumera los componentes de la página de delante hacia atrás: la primera fila es el que está delante. Los que están dentro de un componente Pestañas aparecen bajo su pestaña, por ejemplo *Página 2 · Products*. Un componente sin título aparece con el nombre de su tipo, numerado si hay varios.

- Haga clic en una fila para seleccionar el componente, aunque otros lo tapen o esté en una pestaña que no se ve; en ese caso, el editor cambia a esa pestaña. **Ctrl**+clic selecciona varios.
- Sitúe el puntero sobre una fila para ver el componente perfilado en el lienzo.
- Arrastre las filas para cambiar el orden de apilamiento. Una fila solo se mueve entre los componentes de su mismo nivel, es decir, los de la página o los de una misma pestaña. Las filas seleccionadas de un mismo nivel se arrastran juntas.
- Haga clic en el candado de una fila para bloquear o desbloquear la posición del componente, igual que con **Bloquear posición** en la barra del componente. Un componente bloqueado no se puede arrastrar a otro lugar.
- El doble clic en una fila hace lo mismo que el doble clic en el componente, por ejemplo abrir para su edición un componente Pestañas.

## Ordenar

| Botón de la barra | Uso |
| --- | --- |
| **Eliminar**, **Crear copia** | Quitar la selección (también con la tecla **Supr**) o duplicarla. La copia conserva modelo, campos, filtros y estilo. |
| **Mover capa** | **Mover hacia arriba**, **Mover al frente**, **Mover hacia abajo**, **Mover al fondo**; por ejemplo, para poner una forma detrás de los gráficos. |
| Alinear | Alinear por un borde o por el centro dos o más componentes seleccionados. |
| Distribuir | Repartir tres o más componentes a la misma distancia. |
| **Cambio de gráfico** | Cambiar el tipo del gráfico seleccionado. Consulte [Añadir componentes](/documentation/Visualization/Adding-Charts/#change-the-chart-type). |

## Copiar y pegar

**Ctrl+C**, **Ctrl+X** y **Ctrl+V** copian, cortan y pegan los componentes seleccionados a través del portapapeles del sistema, así que también se pueden pegar en otro informe, incluso en otra pestaña del navegador. Si después copia texto en otro programa, ese texto sustituye a los componentes en el portapapeles y **Ctrl+V** ya no tiene nada que pegar.

- Tras pegar o usar **Crear copia** quedan seleccionadas solo las copias nuevas: las teclas de flecha o **Supr** actúan sobre ellas y no sobre los originales.
- Con un componente Pestañas seleccionado, las copias van a su pestaña actual.
- Al pegar en otro informe se llevan también las medidas calculadas y los parámetros del informe que usan los componentes. Si el informe de destino ya tiene uno con el mismo nombre, conserva el suyo.
- Las copias no se colocan en el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/); añádalas ahí usted.

## Copiar formato

**Copiar formato** lleva los ajustes de la pestaña Estilo de un componente a otros.

1. Seleccione el componente cuyo aspecto quiere copiar.
2. Haga clic en **Copiar formato** para aplicar el estilo una vez, o doble clic para seguir aplicándolo.
3. Haga clic en los componentes que quiere cambiar. También sirven sus filas en Capas.
4. Con un solo clic, la copia termina tras un componente. Con doble clic, haga clic de nuevo en **Copiar formato** o presione **Esc** para terminar.

Un componente del mismo tipo recibe el estilo completo: los ajustes que el origen no tiene se borran en el destino, y los dos quedan iguales. Uno de otro tipo recibe solo los ajustes que tienen ambos y conserva los demás. Nunca se copian los textos (títulos, nombres de ejes, texto de botones), los ajustes ligados a los datos (formato condicional, colores de miembros, mínimo y máximo de los ejes, objetivos, orden) ni el tamaño y la posición. Si los dos componentes no tienen ningún ajuste de estilo en común, un mensaje lo indica y nada cambia.

## Cambiar varios componentes a la vez

![Tres tarjetas de medida seleccionadas: el título del panel dice 3 componentes seleccionados, está abierta la pestaña Estilo y las tres filas aparecen resaltadas en Capas](./images/multi-select-style.png)

Seleccione varios componentes, por ejemplo con **Ctrl**+clic. El título del panel indica *{count} componentes seleccionados*, y debajo se ve la pestaña **Estilo** del último en el que hizo clic. Lo que cambie ahí se aplica a todos los seleccionados y se revierte con un solo **Deshacer**. Solo se copia el ajuste modificado; los demás ajustes de cada componente quedan como estaban.

Los componentes del mismo tipo pueden compartir todos los ajustes de Estilo. Los de tipos distintos comparten solo los que tienen en común; si no hay ninguno, la pestaña lo indica. Las pestañas **Datos**, **Análisis** y **Acciones** funcionan con un componente cada vez. Nada de esto vale para el diseño móvil, donde el formato se da componente por componente.

## Zoom

El control de la parte inferior derecha del lienzo define el zoom con el que se edita. El porcentaje es la escala real de la página. Se cambia con **Alejar**, **Acercar** y el deslizador; **Ajustar a la página** muestra la página entera, **Ajustar al ancho** llena el ancho del lienzo y **Tamaño real (100 %)** (1:1) muestra la página en su tamaño real.

El zoom afecta solo al editor. Lo que ven los lectores depende de la lista de visualización de la página, en la barra de herramientas.

## Barra del componente

Al situar el puntero sobre un componente aparece su propia barra en la esquina superior derecha: **Bloquear posición** (en el editor), los botones de exploración por niveles si el gráfico la admite, **Condiciones** si hay filtros aplicados, **Ampliar** y **⋮**, con **Exportar**, **Coste de ejecución** y **Eliminar**. En los gráficos, las tarjetas, la tabla jerárquica y la tabla padre-hijo, **⋮** incluye también **Vista previa de los datos**; en Tabla y Tabla dinámica, no.

## Deshacer, previsualizar y guardar

- **Deshacer** y **Rehacer** recuerdan los últimos 100 pasos. El historial se borra al guardar o al salir del editor.
- **Vista previa** muestra el informe como lo ven los lectores; **Editar** vuelve al editor.
- **Guardar** (el botón resaltado) guarda el informe; la primera vez pide una carpeta y un nombre. **Guardar como** guarda una copia aparte y deja intacto el original.
- Todos los cuadros de diálogo del editor tienen arriba a la derecha una **×**, que equivale a **Cancelar**.
- Al pasar del editor a otra página de la consola con cambios pendientes aparece **Cambios sin guardar**, con las opciones **Seguir editando** y **Descartar cambios**.
- Vale lo último que se guarda: si dos personas, o dos pestañas del navegador, editan el mismo informe, el guardado posterior reemplaza al anterior.

Para ver todo esto en un caso práctico, siga [Crear su primer informe de análisis](/documentation/Start/Create-Your-First-Analysis-Report/).
