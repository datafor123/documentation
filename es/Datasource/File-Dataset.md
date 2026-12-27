---
source: daf8c9991e
title: Conjuntos de datos de archivo
description: Cargue archivos CSV y de Excel como conjunto de datos, compruebe cómo se leen las columnas y las fechas, añada tablas, actualice o anexe datos, cambie tipos de columna y elimine cargas o conjuntos completos.
---


# Conjuntos de datos de archivo

Un conjunto de datos de archivo guarda las filas de archivos CSV y de Excel en tablas que administra Datafor. Aparece en **Conexión de datos › Conjuntos de datos de archivo** (Data sources) y se usa como una conexión de base de datos: sobre él se crean modelos de análisis, y sobre esos modelos, informes. Puede contener varias tablas, y cada tabla recuerda qué carga escribió qué filas. Por eso se puede actualizar una tabla, anexarle datos o retirar una carga concreta.

Admite archivos `.csv`, `.txt`, `.xlsx` y `.xls` de hasta 200 MB cada uno, salvo que el administrador fije otro límite. Otro tipo de archivo se rechaza con *«…» no es un archivo CSV ni Excel*, y uno mayor, con *«…» supera 200 MB y no se puede cargar*.

## La lista de conjuntos de datos

Abra **Conexión de datos** en la navegación izquierda y seleccione **Conjuntos de datos de archivo**.

![Pestaña Conjuntos de datos de archivo filtrada por Sample, con Cargar archivo, el cuadro de búsqueda y las columnas Nombre, Tablas, Última carga, Cargado por y En uso por](./images/file-dataset-list.png)

| Columna | Muestra |
| --- | --- |
| **Tablas** | Cuántas tablas contiene el conjunto. |
| **Última carga** / **Cargado por** | Hora y usuario de la carga más reciente. |
| **En uso por** | Cuántos modelos se apoyan en él. |

Haga clic en un nombre para abrir el conjunto. El menú **⋮** de cada fila contiene **Nuevo modelo**, **Permisos**, **Seguridad de datos**, **Ver linaje del elemento**, **Ver actividad** y **Eliminar**; aparecen las opciones que admiten sus permisos sobre el conjunto.

## Crear un conjunto de datos

1. Haga clic en **Cargar archivo** y elija un archivo, o arrastre un CSV o un Excel hasta cualquier punto de la lista. Mientras no hay ningún conjunto, la pestaña muestra en su lugar una zona para soltar archivos con **Elegir archivo**.
2. En **Cargar archivo**, revise la vista previa (se explica más abajo), defina los tipos de columna y escriba el **Nombre del conjunto de datos**. De entrada es el nombre del archivo.
3. Haga clic en **Crear**.

La importación se ejecuta en el servidor. Al terminar se abre el conjunto nuevo y un mensaje indica *«Store Sales» creado*.

Un archivo CSV da lugar a una sola tabla, con el nombre del conjunto. En un archivo de Excel, marque a la izquierda las **Hojas** que quiere importar; cada una se convierte en una tabla con el nombre de la hoja. De entrada están marcadas las que contienen filas, y al hacer clic en una hoja se ve su vista previa.

El nombre de un conjunto de datos es único en todo el servidor, incluidos todos los inquilinos; si ya está en uso, se rechaza con *El conjunto de datos … ya existe*. También se rechazan `public`, `information_schema` y los nombres que empiezan por `pg_`, reservados por la base de datos.

## Comprobar cómo se lee el archivo

![Cuadro Cargar archivo con store-sales-june-2026.csv: Nombre del conjunto de datos Store Sales, Codificación UTF-8, Delimitador Coma, Nombres de columna en Fila 1 y una vista previa con un icono de tipo delante de cada columna, como Abc en Store Code y un calendario en Order Date](./images/file-dataset-upload-dialog.png)

Datafor detecta la codificación, el delimitador y la fila que contiene los nombres de columna, y la vista previa muestra las primeras 100 filas leídas así. Si no se ve bien, porque hay caracteres ilegibles, todo cae en una sola columna o una línea de título ocupa el lugar de los nombres, haga clic en **¿La vista previa no es correcta?** y corrija:

| Ajuste | Opciones |
| --- | --- |
| **Codificación** | `UTF-8`, `GB18030`, `UTF-16`, `Big5`, `Shift_JIS`, `ISO-8859-1` (solo CSV). |
| **Delimitador** | **Coma**, **Punto y coma**, **Tabulación**, **Barra vertical** (solo CSV). |
| **Nombres de columna en** | De **Fila 1** a **Fila 10**, o **Sin fila de encabezado**. |

Si los nombres de columna están más abajo de la primera fila, la vista previa lo indica: *Nombres de columna bajo la fila 2; las 2 filas superiores no se importan*. La vista previa se renueva con cada cambio.

Un CSV guardado desde Excel como **CSV UTF-8** empieza por una marca de orden de bytes invisible. Datafor la quita, y el nombre de la primera columna es exactamente el texto del encabezado.

## Tipos de columna

El icono que precede a cada nombre indica con qué tipo se guardará la columna: **Texto** (Abc), **Número** (123), **Fecha**, **Fecha y hora** u **Hora**. Haga clic en el icono para cambiarlo.

![Menú de tipos de la columna Store Code: está seleccionado Texto; Número lleva la nota Algunos valores empiezan por 0; déjelos como texto para conservar los ceros; Fecha, Fecha y hora y Hora aparecen en gris porque 034 no es un valor válido para ellos](./images/file-dataset-column-type.png)

Un tipo se propone solo si le corresponden todos los valores no vacíos de la columna entera, no únicamente los de la vista previa. Los tipos que no admiten algún valor aparecen en gris en el menú, junto con el primer valor que no encaja, por ejemplo *«n/a» no es un valor de Número válido*.

- **Los números** pueden llevar separador de millares en grupos de tres (`1,280.50`), un símbolo de moneda delante (`$`, `€`, `£`, `¥`) o el signo de porcentaje (`12%` se guarda como `0.12`).
- **Los códigos con ceros a la izquierda**, como el código de tienda `007` o el código postal `02134`, siguen siendo **Texto** para no perder los ceros. El menú lo advierte: *Algunos valores empiezan por 0; déjelos como texto para conservar los ceros*. Valores como `0%`, `0.5`, `08:30` o `06/01/2026` no se toman por códigos de ese tipo.
- **Las fechas** se reconocen como `2026-06-01`, `2026/06/01`, `2026.06.01`, `01 Jun 2026`, y con el día y el mes en cualquier orden, como `01/06/2026` o `06-01-26`. Una fecha con hora, como `2026-06-01 14:30`, es **Fecha y hora**; `14:30` o `14:30:15` solos son **Hora**.

### Orden del día y el mes

En `05/06/2026`, el día puede ir primero o segundo. Datafor decide el orden una sola vez por columna, a partir de todos sus valores:

- Si algún valor solo tiene sentido con el día primero, como `13/06/2026`, toda la columna se lee así; si alguno solo lo tiene con el mes primero, como `06/13/2026`, se lee con el mes primero.
- Si hay de los dos, no es una columna de fechas y queda como **Texto**.
- Si ningún valor lo decide (todos los días son 12 o menos), se lee con el mes primero.

Compruebe algunas fechas en la vista previa antes de hacer clic en **Crear**. Un archivo con el día primero y todos los días hasta el 12 se lee con el mes primero, es decir, con día y mes intercambiados; para evitarlo, escriba esas fechas en el archivo como `2026-06-05`.

Al anexar datos o actualizar una tabla, un archivo cuyas fechas deciden el orden se lee en ese orden. Si no lo deciden, se usa el de las cargas anteriores de la tabla.

## Trabajar con un conjunto de datos

![Conjunto Store Sales en la pestaña Datos: a la izquierda, las tablas Store Sales (36 filas) y Stores (5 filas) y Añadir tabla; a la derecha, la tabla Store Sales, 36 filas de 2 archivos, el botón Actualizar datos y el menú abierto con Anexar archivo, Estructura de la tabla y Eliminar esta tabla](./images/file-dataset-detail.png)

El encabezado indica cuántas tablas hay y cuántos modelos usan el conjunto, y tiene **Nuevo modelo** y el mismo menú **⋮** que la lista. La pestaña **Datos** muestra las tablas con su número de filas y, de la tabla seleccionada, las primeras 100 filas y los archivos de los que proceden.

| Acción | Dónde | Qué hace |
| --- | --- | --- |
| **Añadir tabla** | Debajo de la lista de tablas | Carga otro archivo como tabla nueva. Con un CSV se escribe el **Nombre de la tabla**; con un Excel, cada hoja marcada se convierte en una tabla. Un nombre que ya existe se rechaza: *Ya existe una tabla «…». Para reemplazar sus datos, use Actualizar datos en esa tabla.* |
| **Actualizar datos** | Encima de la tabla | Sustituye las filas de la tabla por el contenido de un archivo nuevo. El cuadro de diálogo indica cuántas filas hay ahora y cuántas habrá después, también cuando las actuales proceden de varios archivos. |
| **Anexar archivo** | **⋮**, encima de la tabla | Añade a la tabla las filas de un archivo. |
| Cambiar un tipo de columna | Icono de tipo, en el encabezado de la columna | Convierte la columna guardada. Se explica más abajo. |
| **Estructura de la tabla** | **⋮**, encima de la tabla | Añade, modifica o elimina columnas directamente, con longitud, precisión, admisión de nulos, valor predeterminado y comentario. |
| **Eliminar esta tabla** | **⋮**, encima de la tabla | Elimina la tabla, sus filas y su historial de cargas. |

### Actualizar y anexar: correspondencia de columnas

Las columnas del archivo se asignan a las de la tabla por su nombre, nunca por su posición. Si coinciden todas, **Anexar archivo** añade las filas enseguida, sin cuadro de diálogo, y un mensaje indica cuántas son y el nuevo total, por ejemplo *6 filas anexadas, ahora 36 filas*.

Si algún nombre no coincide, el cuadro de diálogo muestra esas columnas con un valor de ejemplo y pregunta adónde va cada una: elija una columna de la tabla o **No importar esta columna**. Las columnas que ya tienen origen llevan la marca **Ya asignada**. Las que no admiten los valores por su tipo aparecen en gris con el motivo, como *«n/a» no es un valor de Número válido*. **Anexar** o **Actualizar** no se activa hasta que todas las columnas de la lista tienen una opción elegida.

![Cuadro Anexar a Store Sales con store-sales-july-week-1.csv: Sales Amount se asigna a Sales y Cashier tiene No importar esta columna](./images/file-dataset-append-mapping.png)

Las columnas de la tabla que no reciben nada del archivo quedan vacías en las filas nuevas; el cuadro de diálogo las nombra antes de confirmar. Si los nombres de columna del archivo no son correctos, por ejemplo porque el encabezado no está en la primera fila, haga clic en **¿Nombres de columna incorrectos?** para indicar la codificación, el delimitador y la fila de encabezado.

Al actualizar, primero se importa el archivo nuevo y después se quitan las filas antiguas. Si algo falla, la tabla queda como estaba y aparece *No se actualizó:* con el motivo.

### Cambiar un tipo de columna

En la pestaña **Datos**, haga clic en el icono de tipo del encabezado de la columna y elija otro. Los tipos que no admiten los valores guardados aparecen en gris, con el primero que no encaja. Las fechas se convierten con el orden de día y mes decidido para toda la columna, igual que en la carga.

Si algún modelo usa el conjunto, Datafor pregunta antes. Al pasar una columna a **Texto** avisa de que dejarán de funcionar las sumas y los promedios de esa columna; con otros cambios pide abrir los modelos y revisarla. En las tablas guardadas como tabla ancha no se pueden cambiar los tipos de columna uno a uno.

### Historial de cargas

La pestaña **Historial de cargas** tiene una fila por archivo y tabla, con **Archivo**, **Tabla**, **Filas**, **Cargado** y **Cargado por**. Las filas de todos los archivos de una tabla suman el total de la tabla. Una importación fallida muestra **Error**; sitúe el puntero encima para leer el motivo. Una que aún está en curso muestra **Importando**.

![Pestaña Historial de cargas: store-sales-june-2026.csv (30 filas) y store-sales-july-week-1.csv (6 filas) en la tabla Store Sales, stores.csv (5 filas) en Stores, y el menú de la fila con Descargar archivo original y Eliminar los datos de esta carga](./images/file-dataset-upload-history.png)

El menú **⋮** de una fila contiene:

- **Descargar archivo original**: el archivo tal como se cargó.
- **Eliminar los datos de esta carga**: elimina las filas que ese archivo añadió a esa tabla; las de otros archivos se quedan. No se puede deshacer.

## Permisos

| Para | Necesita |
| --- | --- |
| Crear un conjunto de datos | La capacidad **Crear contenido**. |
| Ver las filas en la pestaña **Datos** y el **Historial de cargas**; **Añadir tabla**, **Actualizar datos**, **Anexar archivo** | **Editar** sobre el conjunto. |
| Eliminar los datos de una carga o el conjunto completo | **Eliminar** sobre el conjunto. |
| Cambiar un tipo de columna, **Estructura de la tabla**, **Eliminar esta tabla**, **Permisos**, **Seguridad de datos** | **Control total** sobre el conjunto. |

Para crear modelos e informes sobre un conjunto basta con **Leer**. En ese caso se aplica la seguridad de filas y columnas. Los datos sin procesar de la pestaña **Datos** se la saltarían, y por eso para verlos hace falta **Editar**.

El SQL personalizado sobre un conjunto de datos de archivo no está reservado a los administradores. Con **Leer** basta para guardar un modelo que contenga vistas SQL o columnas calculadas y para ver datos en la vista previa con una condición `where` o una expresión de columna. Para usar el [editor de consultas](/documentation/Model/Query-Editor/#who-can-use-the-query-editor), ver el resultado de un SQL propio y escribir condiciones de acceso a filas hace falta **Control total**. Un conjunto de datos SQL de un informe paginado no se puede escribir sobre un conjunto de datos de archivo, ni siquiera siendo administrador. Para todos, administradores incluidos, el SQL sobre un conjunto solo puede leer las tablas de ese conjunto. Esto abarca las vistas SQL, las columnas calculadas, las condiciones `where`, las condiciones de acceso a filas, la vista previa de datos y el SQL de los parámetros y diccionarios de datos. Si nombra una tabla de otro conjunto, se rechaza con *El SQL de un conjunto de datos de archivo solo puede consultar las tablas de ese conjunto. No se permite ….* Consulte [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

En un inquilino, un conjunto con la marca **Conjunto de datos integrado** procede de la plantilla de inquilino. Los modelos e informes pueden usarlo, pero nadie del inquilino puede cargar datos en él ni modificarlo. Consulte [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0).

## Eliminar un conjunto de datos

Elija **Eliminar** en el menú **⋮** del conjunto, en la lista o en su página. Antes de confirmar, el cuadro de diálogo enumera lo que dejará de funcionar, por ejemplo *Esto afecta a 1 modelo, 3 informes*. Se eliminan las tablas del conjunto y todas sus filas.

Para eliminar una sola tabla, use **Eliminar esta tabla** en la pestaña **Datos**. La última tabla no se puede eliminar por separado; elimine el conjunto.

## Dónde se guardan los datos

Las filas cargadas se guardan en la base de datos integrada de Datafor y se incluyen en sus copias de seguridad. En un inquilino cuyo administrador de la plataforma lo permita, el administrador del inquilino puede guardar los conjuntos nuevos en un PostgreSQL propio del inquilino, en **Configuraciones › Configuración del sistema › Datos de archivos**. Los conjuntos guardados ahí no forman parte de las copias de seguridad de Datafor. Consulte [Almacenamiento de los datos de archivos](/documentation/Multi-tenancy/Multi-tenancy/#file-data-storage).

## Temas relacionados

- [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/)
- [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
- [Seguridad de datos](/documentation/Datasource/Data-Security/)
