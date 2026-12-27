---
source: 71d23093f5
title: Componentes de gráfico personalizados
description: Cómo crear un tipo de gráfico que Datafor no trae, con un asistente de programación o a mano, comprobarlo en su equipo, subirlo, probarlo en un informe y publicarlo para todos.
---

# Componentes de gráfico personalizados

Si ninguno de los gráficos incluidos muestra lo que hace falta, se puede añadir un tipo propio. Aparece en la biblioteca de componentes, recibe campos del panel **Modelo de análisis** y sus opciones están en la pestaña **Estilo**. Datafor se encarga de la consulta, los permisos, los filtros y el formato de los números; el componente solo dibuja.

No hace falta saber programar. El kit de desarrollo trae instrucciones para asistentes de programación con IA, como Claude Code, Codex, Cursor o GitHub Copilot: basta con describir el gráfico, y el asistente escribe el componente. Si prefiere programarlo, lea también [Desarrollar un componente personalizado](/documentation/Advanced/Writing-a-Custom-Component/).

En esta página se construye un componente de principio a fin: un **gráfico de mancuernas**, que muestra dos medidas por categoría y la distancia entre ellas.

![Informe con el gráfico de mancuernas terminado, que compara Cost of Goods y Net Sales por Category. Con Home Decor seleccionada, las demás filas quedan atenuadas, la información emergente muestra sus valores y el gráfico Net Sales by Region, al lado, está filtrado](./images/component-in-view.png)

Antes de empezar, compruebe si alguno de los gráficos incluidos le sirve ([Añadir componentes](/documentation/Visualization/Adding-Charts/#the-component-library)). Los incluidos ganan opciones con cada versión; el mantenimiento de un componente personalizado corre por su cuenta.

## Requisitos

| | |
| --- | --- |
| Datafor | Una versión posterior a la 11.00 y una cuenta de administrador, necesaria para descargar el kit y subir el componente. Si hay varios inquilinos, el administrador de cada uno gestiona los componentes del suyo. |
| En su equipo | Un navegador y un asistente de IA que pueda trabajar con los archivos de una carpeta. Para escribir el código a mano basta un editor de texto. |
| Opcional | Node.js, para ejecutar la comprobación del kit desde la línea de comandos. |

No hay que instalar nada en el servidor de Datafor ni reiniciarlo.

## 1. Descargar el kit de desarrollo

1. Abra **Configuraciones › General › Componentes de extensión** y haga clic en **Descargar kit de desarrollo**.
2. Descomprima `datafor-open-component-kit.zip` en una carpeta aparte.

| Contenido del kit | Para qué sirve |
| --- | --- |
| `AGENTS.md` | Las instrucciones para el asistente de IA, sea cual sea. `CLAUDE.md` solo indica a Claude Code que lea `AGENTS.md`. |
| `components/` | Tres ejemplos de los que partir; aquí va también su componente |
| `preview.html` | Muestra el componente en el navegador con datos de ejemplo |
| `types/datafor-component.d.ts` | Todo lo que puede usar un componente, para quien escribe el código |
| `tools/check.js` | La comprobación desde la línea de comandos |

## 2. Decidir qué necesita el gráfico

Conviene responder a cuatro preguntas antes de pedir código. De las respuestas salen los recuadros y las opciones que verán los autores de informes.

| Pregunta | Gráfico de mancuernas |
| --- | --- |
| ¿Qué campos recibe, cuántos de cada tipo y cuáles son obligatorios? | Una dimensión, **Category**, y dos medidas, **From** y **To**; todas obligatorias |
| ¿Qué podrán cambiar los autores? | El orden de las filas, si se ven los valores, el color del segundo punto |
| ¿Qué pasa al hacer clic? | La fila filtra los demás gráficos |
| ¿Cómo se llama? | Tipo `contoso.dumbbell`, nombre *Dumbbell chart* |

El **tipo** se compone del nombre corto de la empresa, un punto y el nombre del gráfico, todo en minúsculas. No use `acme`: es el prefijo de los ejemplos del kit. Elija bien el tipo: los informes localizan el componente por él y, cuando alguno ya usa el componente, no se puede cambiar.

En un recuadro de medida cabe una sola medida. Para un gráfico con tres medidas, prevea tres recuadros.

## 3. Pedir el componente a la IA

Abra la carpeta descomprimida en el asistente y describa el gráfico; puede hacerlo en español. Esta es la descripción del gráfico de mancuernas:

```text
Read AGENTS.md first, then build a component in this kit.

Type: contoso.dumbbell, name "Dumbbell chart".
Fields: one dimension "Category", two measures "From" and "To", all required.
Drawing: one row per category. A dot for From and a dot for To on a shared scale,
joined by a grey line. Category names on the left, the values beside the dots.
A legend at the top with the names of the two measures.
Options: order (largest difference first / as queried), show values, color of the To dot.
Clicking a row filters the other charts. Hovering shows the tooltip.
Add sample data for four regions, run the checks and fix what they report.
```

Un boceto o una captura de un gráfico parecido ayudan más que una descripción larga. Al terminar, el kit tiene una carpeta nueva:

```text
components/contoso.dumbbell/
  index.js     the component
  sample.js    sample data for the preview
```

`index.js` es el componente y `sample.js` contiene los datos de ejemplo para la vista previa.

Si no tiene un asistente a mano y quiere seguir los pasos de esta página, copie el [código completo](/documentation/Advanced/Writing-a-Custom-Component/#the-complete-example) en estos dos archivos y añada `"contoso.dumbbell"` a la lista de `components/list.js`.

## 4. Comprobarlo en su equipo

Haga doble clic en `preview.html` y elija el componente en **Component**. La página de vista previa está solo en inglés.

![Página de vista previa con contoso.dumbbell: a la izquierda, los ajustes y las comprobaciones; a la derecha, el gráfico con datos de ejemplo, North seleccionado y la información emergente de South](./images/component-preview.png)

1. Haga clic en **Run contract checks**. Todas las comprobaciones deben quedar con una marca verde; las dos últimas líneas recuerdan lo que se prueba en el paso 4. Para ello, el componente se dibuja sin datos, con celdas vacías, en un espacio muy pequeño, con 40 veces las filas del ejemplo, con tema oscuro y como captura de pantalla.
2. Cambie una por una las opciones de **Settings** y observe si el gráfico responde.
3. Arrastre la esquina del marco para reducir y ampliar el gráfico.
4. Haga clic en un dato: en **Events**, al final de la columna izquierda, aparece `select` y los demás datos se atenúan. Un clic en el fondo quita la selección. Pase el puntero sobre un dato para ver la información emergente.
5. Ponga **Theme** en *Dark* y vuelva a leer las etiquetas.

Describa al asistente, con palabras corrientes, lo que falla, por ejemplo *los nombres de las categorías se cortan cuando el gráfico es estrecho*, y recargue la página después de cada cambio.

## 5. Subirlo

1. Comprima la **carpeta del componente**, no los archivos sueltos. En Windows, haga clic con el botón derecho en `contoso.dumbbell` y elija la opción para comprimir en un archivo ZIP (en Windows 10, **Enviar a › Carpeta comprimida (en zip)**). El zip puede ocupar hasta 5 MB y contiene un solo componente.
2. En **Configuraciones › General › Componentes de extensión**, haga clic en **Subir componente** y elija el zip.
3. Datafor revisa el paquete y, si encuentra algún problema, no guarda nada. Haga clic en **Copiar todo**, pegue la lista en el asistente, vuelva a comprimir la carpeta y elija el archivo nuevo.

   ![Cuadro de diálogo para subir el componente tras una comprobación fallida: un tipo que no coincide con el nombre de la carpeta y una llamada fetch prohibida, con el botón Copiar todo](./images/component-upload-problems.png)

4. Cuando el cuadro de diálogo muestre el nombre y la versión del componente, haga clic en **Subir**.

El código de un componente se ejecuta en el navegador de todo el que abre un informe que lo usa, con la sesión de esa persona. La comprobación detecta errores, no malas intenciones: suba solo componentes de origen conocido y, si el código viene de fuera, pida a alguien que lo lea.

## 6. Probarlo en un informe

El componente nuevo queda **En prueba**: en la biblioteca de componentes solo lo ve el administrador que lo subió.

1. Cree un informe en el Visualizador, el editor de informes. Haga clic en una zona vacía del lienzo, abra **Componentes › Personalizado** en el panel **Visualizaciones** y arrastre el mosaico a la página. De forma predeterminada ocupa un cuadrado pequeño; para darle ya el tamaño definitivo, dibuje un rectángulo en la página en vez de arrastrar el mosaico.

   <div align="left"><img src="./images/component-library-custom.png" alt="Grupo Personalizado de la biblioteca de componentes, con el mosaico Dumbbell chart y su descripción: compara dos medidas en cada categoría" width="360px" /></div>

2. Elija el modelo y complete los recuadros de la pestaña **Datos**. En la captura se usa el modelo de ejemplo *Larkwood Retail Sales* con **Category**, **Cost of Goods** y **Net Sales**.

   ![El gráfico de mancuernas en el editor, con Category, Cost of Goods y Net Sales en sus tres recuadros](./images/component-in-report.png)

3. Ajuste las opciones propias del componente en la pestaña **Estilo**, en la sección que lleva su nombre. El título, el fondo, el borde, la barra de herramientas y el texto para cuando no hay datos funcionan igual que en los demás gráficos.

   <div align="left"><img src="./images/component-style-options.png" alt="Pestaña Estilo con la sección Dumbbell chart abierta: Order, Show values y Color of To" width="272px" /></div>

4. Añada otro gráfico, haga clic en una fila del componente y compruebe que el segundo queda filtrado.
5. Guarde el informe. Si se va a consultar en el teléfono, ábralo en uno o revise el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/); si se va a exportar a PDF, haga la prueba.

Los datos de ejemplo nunca dan sorpresas. En los reales hay nombres largos, valores negativos y cientos de categorías, así que pruebe con los campos que se van a usar de verdad.

Los recuadros **Tooltips**, **Eje temporal** y **Filtros** de la pestaña **Datos** los pone Datafor y funcionan sin escribir código: una medida en **Tooltips** se muestra al pasar el puntero sobre una fila.

## 7. Publicarlo

En **Componentes de extensión**, haga clic en **⋮** junto al componente y elija **Publicar**. Desde ese momento, todos los autores de informes del inquilino lo encuentran en **Personalizado**.

![Lista de componentes de extensión con Dumbbell chart 1.0.0 en prueba y el menú con Publicar, Descargar y Eliminar](./images/component-uploaded.png)

Un informe con un componente en prueba lo puede abrir cualquiera que tenga acceso a él. Mientras dura la prueba, lo único que cambia es que los demás no ven el componente en la biblioteca.

## Modificar un componente

Pida al asistente que haga el cambio y aumente el número de `version`; después compruebe, comprima y suba el componente como la primera vez. Datafor reconoce el tipo y muestra **Actualizar componente** con las dos versiones. El estado no cambia.

- **La actualización llega al instante a todos los informes que usan el componente.** Descargue antes la versión actual: **⋮ › Descargar** devuelve el zip que se subió. Para volver atrás, suba ese zip otra vez.
- **Conserve los id de los recuadros y de las opciones.** Los campos y los ajustes de cada informe se guardan asociados a esos id. Se pueden añadir opciones en cualquier momento; empiezan con su valor predeterminado. En cambio, si un recuadro cambia de id, su campo desaparece de todos los informes, y si era obligatorio, el gráfico queda vacío; si cambia el id de una opción, esta vuelve al valor predeterminado. Las etiquetas visibles se cambian sin problema. Dígale al asistente: *no cambies ni elimines los id de slots y settings que ya existen*.
- **Para probar una versión nueva sin tocar los informes existentes**, súbala como otro componente: copie la carpeta y ponga `contoso.dumbbell-next` como nombre de la carpeta y como `type`. Al terminar, elimine ese componente.

## Desactivar o eliminar un componente

| Menú **⋮** | Biblioteca de componentes | Informes que lo usan |
| --- | --- | --- |
| **Desactivar** | Nadie lo ve | En su lugar aparece *Componente desactivado*; el resto del informe funciona |
| **Activar** | Vuelve a aparecer | Se dibuja de nuevo, con sus campos y opciones |
| **Eliminar** | Desaparece. No se puede deshacer: guarde el zip | En su lugar aparece un aviso. Al subir otra vez un componente del mismo tipo, se recuperan los campos y las opciones |

## Solución de problemas

| Qué se ve | Qué hacer |
| --- | --- |
| *Comprima la carpeta del componente, no solo sus archivos* | Vaya a la carpeta que la contiene y comprima `contoso.dumbbell` entera. |
| *type (…) must match the component folder name (…)* | Ponga el mismo nombre a la carpeta y a `type` en `index.js`. |
| *El nombre de la carpeta no sirve como identificador* | Use minúsculas, cifras y guiones, con un prefijo y un punto, como `contoso.dumbbell`. |
| *Solo se permiten archivos js, css, json y svg* | Quite de la carpeta las imágenes, las fuentes y los demás archivos. Los dibujos pequeños se hacen con SVG en el código. |
| *index.js:27: fetch() – components get their data from ctx.data only* | Un componente no puede cargar datos por su cuenta. Añada los datos al modelo y un recuadro para ellos en el componente. |
| *index.js:27: absolute URLs (CDNs, APIs)* | Ponga la biblioteca en la carpeta `lib` del componente. ECharts y D3 ya vienen incluidos; consulte [Bibliotecas](/documentation/Advanced/Writing-a-Custom-Component/#libraries). |
| El componente no está en la lista de la vista previa | Añada el nombre de la carpeta a `components/list.js`. |
| El componente no está en la biblioteca | Lo subió otra persona y está en prueba, o está desactivado. Si el editor ya estaba abierto al subirlo, recargue la página. |
| El gráfico sigue vacío en el informe | Complete todos los recuadros obligatorios. Si el gráfico funcionaba antes de una actualización, lo más probable es que haya cambiado un id: suba de nuevo la versión anterior. |
| El clic no filtra los demás gráficos | Pida al asistente que declare `events: ["select"]` y emita `select`; después revise la configuración del [filtro cruzado](/documentation/Analysis/Cross-Filtering/) en el informe. |
