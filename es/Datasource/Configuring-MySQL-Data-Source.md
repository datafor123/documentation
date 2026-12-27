---
source: 09e20783fa
title: Configurar una fuente de datos MySQL
description: Cree, pruebe y guarde una conexión MySQL, interprete una prueba fallida, defina las opciones JDBC, TLS, la zona horaria y la agrupación de conexiones, y modifique una conexión que ya usan modelos.
---

# Configurar una fuente de datos MySQL

Una conexión MySQL guarda la dirección, la cuenta y las opciones JDBC con las que Datafor lee tablas y vistas que ya existen en MySQL. Los modelos de análisis se crean después sobre ella: al guardarla no se crea ni una base de datos MySQL ni un modelo. Los pasos son los mismos para los demás tipos de base de datos, salvo las opciones JDBC de [Opciones avanzadas](#advanced-settings).

## Antes de conectar

- **Una cuenta de la base de datos** con `SELECT` sobre las tablas y vistas que necesita y con permiso para conectarse desde el servidor de Datafor. Use una cuenta dedicada a los informes, no `root`. No tiene relación con su cuenta de Datafor.
- **La dirección tal como la ve el servidor de Datafor.** Datafor se conecta desde su servidor, no desde el navegador, así que no prueba nada que una herramienta de base de datos funcione en su equipo. `localhost` y `127.0.0.1` son la máquina donde se ejecuta Datafor o, si se ejecuta en un contenedor, ese contenedor. **Host** admite solo un nombre de host o una IP, sin `http://` y sin URL JDBC.
- **Un controlador JDBC** para MySQL instalado en el servidor. Si no hay ninguno, el formulario lo indica nada más abrirse; un administrador lo añade en [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/).

## Crear la conexión

1. Abra **Conexión de datos** (Data sources) en la navegación izquierda. En **Fuentes de base de datos**, haga clic en **Nueva conexión**.
2. En **Elegir un tipo de base de datos**, haga clic en **MySQL**. Para reducir los mosaicos, escriba parte del nombre en **Buscar tipo de base de datos**.

   ![Elegir un tipo de base de datos: un mosaico por base de datos y un cuadro de búsqueda encima](./images/datasource-type-picker.png)

3. Complete el formulario. El ejemplo usa valores ficticios; `mysql.example.com` no es un servidor real.

   ![Formulario Crear conexión MySQL con Conexión Sales MySQL, Host mysql.example.com, Número de puerto 3306, Base de datos sales, Usuario datafor_reader, la Contraseña vacía y la sección Avanzado contraída](./images/mysql-connection-basic-en.png)

   | Campo | Qué indicar |
   | --- | --- |
   | **Conexión** | El nombre que ven los modelos y los usuarios, por ejemplo `Sales MySQL`. Debe ser único. Cuando algún modelo usa la conexión, ya no se puede cambiar. |
   | **Host** | Nombre de host o dirección IP del servidor MySQL, accesible desde el servidor de Datafor. Para TLS con verificación del nombre de host, use el nombre que figura en el certificado del servidor. |
   | **Número de puerto** | Empieza en `3306`. |
   | **Base de datos** | Una base de datos (esquema) de MySQL que ya exista. No es el nombre de una tabla. |
   | **Usuario** / **Contraseña** | La cuenta de MySQL. |

4. Haga clic en **Probar**. Se prueban los valores del formulario; no hace falta guardar antes.
5. Haga clic en **Guardar**. Al guardar, la conexión se prueba de nuevo por sí sola (consulte [Si la prueba falla](#when-the-test-fails)).

Con la conexión guardada, la página permanece en ella y muestra *Guardada y conectada*, junto con **Nuevo modelo** para empezar un modelo.

## Resultado de la prueba

Una prueba correcta muestra **Conexión correcta**, la versión del servidor y el tiempo que tarda la conexión, por ejemplo *Conexión correcta · PostgreSQL 15.2 · 98 ms*.

Una prueba fallida explica el problema, marca en rojo el campo que hay que revisar y añade el mensaje de la propia base de datos tras *La base de datos devolvió:*.

![Prueba fallida de una conexión PostgreSQL: No se puede acceder a 127.0.0.1:25999. Revise el puerto y el cortafuegos; debajo, el mensaje de la base de datos y el campo Número de puerto con borde rojo](./images/datasource-test-failed.png)

| Mensaje | Qué comprobar |
| --- | --- |
| *No se encuentra el host mysql.example.com. Revise el nombre de host.* | El servidor de Datafor no resuelve el nombre. Revise la ortografía y el DNS, y a qué apunta `localhost` si hay un contenedor. |
| *No se puede acceder a mysql.example.com:3306. Revise el puerto y el cortafuegos.* | No responde nada en ese puerto, o lo bloquea un firewall. Revise el puerto, que MySQL escuche en la red y el firewall entre el servidor de Datafor y la base de datos. |
| *Usuario o contraseña incorrectos* | Aparece también si MySQL no acepta la cuenta desde la dirección del servidor de Datafor. Revise con su DBA la cuenta y la parte de host del permiso de MySQL. |
| *No se encuentra la base de datos. Revise su nombre.* | La **Base de datos** no existe en ese servidor, o la cuenta no puede verla. |
| *El servidor no tiene controlador para MySQL* | No hay instalado ningún controlador JDBC utilizable para este tipo de base de datos. Un administrador lo añade en [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/). |
| *Sin conexión en 10 segundos* | El servidor no responde a tiempo. Suele ser un firewall que descarta los paquetes en vez de rechazarlos, o una dirección equivocada que no lleva a ninguna parte. |
| *Error de conexión* | Otro error. El mensaje de la base de datos está en *La base de datos devolvió:*; puede ser, por ejemplo, un error de TLS o del complemento de autenticación. |

Las conexiones que solo puede crear un administrador (las que apuntan al propio servidor de Datafor, a un motor que se ejecuta dentro de Datafor o a JNDI) no se prueban para los demás usuarios. En su lugar aparece *Solo un administrador puede crear esta conexión…* y no se pueden guardar. Consulte [Quién puede crear una conexión](/documentation/Datasource/Supported-Databases/#who-can-create-a-connection).

## Si la prueba falla

Cuando falla la prueba automática de **Guardar**, todavía no hay nada guardado. Un cuadro de diálogo muestra el motivo y pregunta qué hacer:

![Cuadro de diálogo No se puede conectar a esta base de datos, con el motivo, el mensaje de la base de datos, el aviso de que los modelos e informes que la usan fallarán hasta que conecte y los botones Guardar de todos modos y Volver y corregir](./images/datasource-save-failed-dialog.png)

- **Volver y corregir** regresa al formulario, con todo lo escrito.
- **Guardar de todos modos** guarda la conexión aunque no conecte, por ejemplo si la base de datos aún no está accesible. Los modelos e informes que la usan fallan hasta que conecte. La página muestra entonces *Guardada, pero aún no se puede conectar*, con el motivo.

Si es el servidor el que rechaza guardarla, la página indica *No se guardó*, con el motivo, y el formulario conserva los datos.

## Opciones avanzadas

Haga clic en **Avanzado**, debajo del formulario. Ahí están el **Controlador**, las filas de **Opción** de JDBC, la **Agrupación** y la **Sentencia SQL**; en la mayoría de las conexiones no hay que cambiar nada.

### Controlador

Es el controlador JDBC que usa la conexión. Una conexión MySQL nueva empieza con `mysql8`. Elija otro si el servidor lo requiere, por ejemplo uno más antiguo para MySQL 5.5. A los administradores, **Administrar controladores** les abre [Controladores de base de datos](/documentation/Datasource/JDBC-Driver-Management/).

### Opciones JDBC

![Sección Avanzado de una conexión MySQL nueva: Controlador mysql8 con el enlace Administrar controladores, y las filas de Opción databaseTerm schema, useSSL false, useUnicode true y characterEncoding utf8](./images/mysql-connection-options-en.png)

Cada fila de **Opción** es una propiedad JDBC con su valor. **+ Nuevo** añade una fila y el icono del signo menos la quita. Indique una propiedad por fila, sin `?` ni `&`. Una conexión MySQL nueva empieza con estas:

| Propiedad | Valor inicial | Observaciones |
| --- | --- | --- |
| `databaseTerm` | `schema` | Cómo presenta Connector/J las bases de datos de MySQL. No lo cambie: Datafor muestra las tablas por esquema, y con otros valores pueden no verse. |
| `useSSL` | `false` | Sin TLS. Cámbielo en producción; se explica a continuación. |
| `useUnicode`, `characterEncoding` | `true`, `utf8` | Codificación de la conexión, no de los datos almacenados. |
| `serverTimezone` | La zona horaria de su navegador | La zona horaria que el controlador supone para las fechas y horas del servidor. Indique la que usa realmente la base de datos. |

**TLS.** Con Connector/J 8.0.13 o posterior, sustituya la fila `useSSL` por `sslMode` con el valor `VERIFY_IDENTITY`, que cifra la conexión y comprueba tanto la cadena de certificados como el nombre de host. `REQUIRED` cifra, pero no comprueba quién es el servidor. **Host** debe coincidir con el certificado, y el entorno de Java del servidor de Datafor debe confiar en la CA que lo emite; los archivos de certificado tienen que estar en el servidor de Datafor, no en su equipo. Consulte [la configuración de TLS de Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-using-ssl.html).

**Zona horaria y texto.** Que la prueba termine bien no demuestra que las fechas y los textos lleguen correctamente. En la vista previa de datos de un modelo, compare con la misma fila en MySQL una marca de tiempo conocida y un texto con tildes o caracteres chinos. No ponga `SET NAMES` en **Sentencia SQL**: Connector/J no detecta un juego de caracteres cambiado de ese modo. Consulte [las propiedades de fecha y hora de Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-connp-props-datetime-types-processing.html) y [los juegos de caracteres](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-charsets.html).

### Agrupación

Con **Habilitar agrupamiento de conexiones**, Datafor reutiliza las conexiones a la base de datos; en las conexiones nuevas está activado. Cada fila de la tabla tiene su propio interruptor **Habilitar**, y con la conexión se guardan solo las filas activadas. Una fila desactivada muestra en gris el valor predeterminado del servidor, que es el que usa la conexión.

![Agrupación con Habilitar agrupamiento de conexiones activado y ocho parámetros, todos desactivados; los valores en gris son los predeterminados del servidor, como maxActive 20, maxIdle 2, minIdle 1 y maxWait 100. Debajo de la tabla está Mostrar todos los parámetros](./images/mysql-connection-pooling-en.png)

La tabla reúne los parámetros que más se cambian, cada uno con un **?** que lo explica; **Mostrar todos los parámetros** añade el resto. Los valores predeterminados salen de `dbcp-defaults`, en `pentaho-solutions/system/pentaho.xml`. En una instalación estándar son:

| Parámetro | Valor predeterminado | Significado |
| --- | --- | --- |
| `maxActive` | `20` | Número máximo de conexiones en uso a la vez. |
| `maxIdle` / `minIdle` | `2` / `1` | Número máximo y mínimo de conexiones inactivas que se mantienen abiertas. |
| `maxWait` | `100` | Milisegundos que se espera a que el grupo tenga una conexión libre. No es el tiempo de espera de la consulta. |
| `validationQuery` | ninguno | Una consulta ligera, como `select 1`, para comprobar una conexión. |
| `testOnBorrow` | `true` | Comprueba la conexión antes de usarla. |
| `testWhileIdle` | `true` | Comprueba en segundo plano las conexiones inactivas y descarta las que ya no funcionan. |
| `timeBetweenEvictionRunsMillis` | `30000` | Milisegundos entre dos de esas comprobaciones. |

Una conexión que usan muchas personas a la vez, como la de una base de datos de informes en producción, suele necesitar un `maxActive` superior a 20. Acuerde la cifra con su DBA: varias conexiones, servidores de Datafor y otras aplicaciones comparten el límite de conexiones de la base de datos. Un grupo mayor no acelera las consultas lentas. Para cambiar los valores predeterminados de todas las conexiones que no definen los suyos, edite `dbcp-defaults` y reinicie Datafor.

### Sentencia SQL

La **Sentencia SQL** se ejecuta justo después de abrir cada conexión; si son varias, sepárelas con punto y coma. Déjela vacía, a menos que su DBA exija algún ajuste de sesión. No es el lugar para las consultas de los informes: para una consulta reutilizable sobre las tablas de origen, use el [editor de consultas](/documentation/Model/Query-Editor/) del modelador. Con una sentencia no válida o un privilegio que falte, fallan todas las consultas de la conexión.

## Modificar una conexión

Haga clic en el nombre de la conexión en la lista. La página muestra el formulario, el tipo de conexión y cuántos modelos la usan (**En uso por**), y a la derecha, en **Modelos que la usan**, cuáles son: cambiar el host o la cuenta los afecta a todos.

![Página de la conexión foodmart-pg-tab-20260703-01 tras una prueba: Conexión correcta, PostgreSQL 15.2, 98 ms; el nombre está bloqueado porque la usan 4 modelos; la contraseña muestra Déjelo vacío para conservarla, y Modelos que la usan enumera cuatro modelos](./images/datasource-connection-detail.png)

- **Conexión**, el nombre, está bloqueado mientras haya modelos que la usen: *4 modelos usan este nombre. Cambiarlo los dejaría sin conexión, así que no se puede renombrar.* Los modelos se refieren a la conexión por su nombre.
- **Contraseña** queda vacía y muestra *Déjelo vacío para conservarla*; escriba una contraseña solo para cambiarla.
- **Guardar** se activa después de cambiar algo, y junto a los botones aparece *Cambios sin guardar*. Al guardar se prueba primero la conexión, igual que en una nueva.

Al guardar un cambio o eliminar una conexión se cierran también las conexiones a la base de datos abiertas con los datos anteriores, así que la nueva cuenta o dirección vale desde ese momento.

Después de renovar la contraseña o de cambiar host, base de datos, controlador, TLS o zona horaria, abra además un modelo y un informe que usen la conexión.

El menú **⋮**, arriba a la derecha y también en la lista de conexiones, contiene **Permisos**, **Seguridad de datos** (consulte [Seguridad de datos](/documentation/Datasource/Data-Security/)), **Ver linaje del elemento**, **Ver actividad** y **Eliminar**. Antes de confirmar la eliminación se muestran los modelos, informes y métricas que dejarían de funcionar.

## Comprobar los datos

Una prueba correcta demuestra que Datafor puede iniciar sesión. Antes de poner la conexión a disposición de otras personas:

1. Haga clic en **Nuevo modelo** en la página de la conexión y compruebe que aparecen las tablas y vistas esperadas. Si falta alguna, revise los privilegios de la cuenta en MySQL, `databaseTerm` y las políticas de [seguridad de datos](/documentation/Datasource/Data-Security/) que haya.
2. Añada una tabla y abra su vista previa de datos. Compare con MySQL una marca de tiempo, un texto con caracteres especiales y un número.
3. Inicie sesión con un usuario que no sea administrador y abra un modelo de esa conexión. Los permisos de Datafor no dan privilegios en MySQL, ni los privilegios de MySQL dan acceso en Datafor.

Al pedir soporte, indique el nombre de la conexión, la hora de la prueba, el mensaje y el texto de *La base de datos devolvió:*, la versión de MySQL y el controlador.

Continúe con [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/).
