---
source: 0123d6afb6
title: Arquitectura multiinquilino
description: Para el administrador de la plataforma. Cree inquilinos con su contraseña de administrador, sus límites de plazas y de usuarios de IA y su fecha de fin, permita que un inquilino guarde los datos de archivos en su propio PostgreSQL, restablezca la contraseña del administrador de un inquilino, repare permisos, deshabilite y elimine inquilinos, y sepa qué puede cambiar el administrador de un inquilino y qué no.
---

# Arquitectura multiinquilino

Un servidor de Datafor puede alojar varios inquilinos. Cada uno tiene sus propios usuarios, roles, contenido, modelos, fuentes de datos y configuración, y su propia dirección de inicio de sesión, `…/datafor/t/<tenant-id>`. El **inquilino predeterminado** es la propia plataforma; los demás se crean a partir de un inquilino de plantilla, **template0**.

Esta página es para el **administrador de la plataforma**: la cuenta `superadmin`, la única que ve **Configuraciones › Operaciones › Multitenencia**. Los paquetes de actualización no crean `superadmin`; créela a mano después de actualizar.

## Quién controla qué

| Ajuste | Administrador de la plataforma | Administrador del inquilino |
| --- | --- | --- |
| Inquilinos, su plan, límites de plazas y de usuarios de IA, fecha de fin | **Multitenencia** | No puede |
| Contraseña de administrador de un inquilino | **Restablecer contraseña de admin** | La cambia en **Mi cuenta** |
| [Dirección del sitio](/documentation/System/Site-Address/) | Un valor para todo el servidor | No la ve; se usa el valor del servidor |
| [Zona horaria](/documentation/System/System-Configuration/#time-zone) | **Zona horaria de la plataforma**, la predeterminada de todos los inquilinos | Su propia **Zona horaria del sistema**, o **Igual que la plataforma** |
| Motor de consultas, licencia, copia de seguridad, controladores JDBC | Sí | No los ve |
| Dónde se guardan los conjuntos de datos de archivo del inquilino | Permite o no que el inquilino use su propio PostgreSQL | Si se le permite, lo elige en **Configuración del sistema › Datos de archivos** |
| [Integración con Git](/documentation/Git-Integration/Connecting-to-a-Git-Repository/#tenants) | Permite los servidores Git a los que puede conectarse cada inquilino; conecta el inquilino predeterminado | Conecta su propio repositorio |
| Usuarios, roles, contenido, fuentes de datos, tokens de incrustación, CORS y dominios de confianza, servicios de IA, configuración de suscripciones y alertas | En el inquilino predeterminado | En su propio inquilino |

La configuración propia de un inquilino no se comparte: cada uno necesita su [servicio de IA](/documentation/AI-Agent/LLM-Configuration/) y sus configuraciones de tokens de incrustación. Una configuración de tokens de incrustación creada en el inquilino predeterminado inicia sesión solo en él.

## La lista de inquilinos

![Lista de inquilinos en Multitenencia: Nuevo inquilino, Buscar, Todos los estados y Todos los planes; columnas ID del inquilino, con el nombre debajo, Estado, Plan, Asientos, Correo del administrador y Fecha de fin de la prueba](./images/multi-tenancy-tenant-list.png)

| Columna | Qué muestra |
| --- | --- |
| **ID del inquilino** | El ID, con el nombre del inquilino debajo. El icono de copiar copia la dirección de inicio de sesión del inquilino. Haga clic en el ID para abrir los detalles. |
| **Estado** | **Habilitado** o **Deshabilitado** |
| **Plan** | El plan |
| **Asientos** | *Creadores 5 · Lectores 20 · IA 2*; *Ilimitado* donde no hay límite |
| **Correo del administrador** | La dirección de correo de la cuenta `admin` del inquilino |
| **Fecha de fin de la prueba** | La fecha de fin, o **Según licencia** si el inquilino no tiene una propia |

**Buscar** encuentra un inquilino por su ID, su nombre o el correo del administrador; **Todos los estados** y **Todos los planes** filtran la lista. El menú **⋮** de cada fila contiene **Detalles**, **Habilitar** o **Deshabilitar**, **Restablecer contraseña de admin**, **Reparar permisos** y **Eliminar** (no en template0).

## template0

Cada inquilino nuevo es una copia de **template0**: su marca, sus fuentes de datos, sus modelos, sus informes de ejemplo y sus carpetas. Los cambios en template0 valen para los inquilinos que se crean después, no para los que ya existen. template0 no se puede eliminar; consérvelo como plantilla y no se lo dé a un cliente.

Esto es lo que recibe de template0 un inquilino nuevo, a partir de la versión 10.03:

- **Las carpetas personales de `/home` no se copian**, solo el contenido compartido. Ponga los informes de ejemplo que deba tener el inquilino en una carpeta compartida de template0, no en la carpeta personal de un administrador.
- **Los conjuntos de datos de archivo** de template0 aparecen en la lista del inquilino con la marca **Conjunto de datos integrado**. Los modelos y los informes pueden usarlos, pero nadie del inquilino puede cargar archivos en ellos ni reemplazarlos; para usar datos propios, el inquilino crea otro conjunto de datos de archivo.
- Los usuarios Lector y Creador del inquilino pueden abrir **informes paginados** creados sobre los modelos de template0, con los permisos que tengan sobre esos modelos.

Un paquete de actualización no crea template0. Mientras no exista, la creación de inquilinos falla con *Tenant template0 does not exist,create it first*. Créelo con **Nuevo inquilino** y el ID `template0`; es el único inquilino que se puede crear sin plantilla.

## Crear un inquilino

1. Haga clic en **Nuevo inquilino**.
2. Complete los campos que se describen a continuación y haga clic en **Crear**.
3. El cuadro de diálogo **Inquilino creado** muestra la **URL de inicio de sesión**, la **Cuenta** (`admin`) y la **Contraseña**. Haga clic en el icono de copiar (**Copiar todo**) y entregue los datos al administrador del inquilino. *La contraseña solo se muestra una vez.*

![Cuadro de diálogo Nuevo inquilino: ID del inquilino, Nombre del inquilino, Plan, Correo del administrador, Contraseña del administrador con Generar, Límite de asientos de creadores, Límite de asientos de lectores, Límite de usuarios de IA con los que le quedan a la licencia, Habilitar prueba y Fecha de fin de la prueba](./images/multi-tenancy-create-tenant-dialog.png)

| Campo | Qué indicar |
| --- | --- |
| **ID del inquilino** | Letras, cifras y guiones bajos, empezando por una letra o un guion bajo, por ejemplo `acme` o `t_acme`. Forma parte de la dirección de inicio de sesión y no se puede cambiar. |
| **Nombre del inquilino** | El nombre visible |
| **Plan** | El plan; se puede cambiar más tarde |
| **Correo del administrador** | La dirección de correo de la cuenta `admin` del inquilino. Ahí llegan los correos para restablecer la contraseña. |
| **Contraseña del administrador** | Viene con una contraseña generada de 16 caracteres; **Generar** crea otra, o puede escribir la suya. No hay contraseña predeterminada. |
| **Límite de asientos de creadores**, **Límite de asientos de lectores** | Números enteros, 1 como mínimo |
| **Límite de usuarios de IA** | Cuántos usuarios del inquilino pueden usar el agente de IA. **0** (valor predeterminado) significa ninguno. Si la licencia limita los usuarios de IA, el campo es obligatorio y la ayuda indica cuántos puede asignar todavía la licencia; si no, déjelo vacío para no poner límite. No aparece si la licencia no incluye IA. |
| **Habilitar prueba**, **Fecha de fin de la prueba** | Activado de forma predeterminada, con un plazo de un mes desde hoy. Desactive **Habilitar prueba** en un inquilino que vaya a durar lo mismo que la licencia de la plataforma. |

Datafor rechaza los límites que la licencia no puede cubrir y dice por qué:

- *Sum of tenant seat quotas exceeds the license seats.* La suma de los límites de creadores y de lectores de todos los inquilinos no puede superar la licencia.
- *Sum of tenant AI user limits exceeds the AI users in the license.* La suma de los límites de usuarios de IA de los inquilinos supera los usuarios de IA de la licencia.
- *Maximum number of tenants in the license exceeded.* Se superó el número máximo de inquilinos de la licencia. El inquilino predeterminado y template0 no cuentan.

## Detalles de un inquilino

Haga clic en el ID de un inquilino, o en **Detalles** en el menú de la fila. La página tiene las pestañas **Detalles**, **Administrador** y **Registros de actividad** y, arriba, **Volver a la lista**, **Deshabilitar** o **Habilitar**, y **Eliminar**.

![Detalles de un inquilino, pestaña Detalles: Plan actual con Cambiar plan; Asientos, con Creadores, Lectores y Usuarios de IA como usados/límite, y Cambiar cuotas; la fecha de caducidad con Cambiar fecha de caducidad](./images/multi-tenancy-tenant-details.png)

### Plan, plazas y usuarios de IA

**Asientos** muestra **Creadores**, **Lectores** y **Usuarios de IA** como usados/límite, en rojo si se supera el límite. Los tres límites se cambian con **Cambiar cuotas**. Además de respetar los totales de la licencia, un límite no puede quedar por debajo de lo que el inquilino ya usa; el mensaje es, por ejemplo, *AI user limit cannot be lower than the 3 AI users this tenant already has*.

Dentro del inquilino, el límite de usuarios de IA se comprueba cada vez que un administrador activa **Activar AI Agent** para un usuario o habilita a un usuario deshabilitado que lo tiene. Una vez alcanzado, el administrador del inquilino ve *Este inquilino alcanzó su límite de usuarios de IA. Pida al administrador de la plataforma que lo amplíe.* Bajar un límite no quita nunca la IA a nadie; solo impide darla a más usuarios.

### Fecha de fin

**Cambiar fecha de caducidad** ofrece **Fijar fecha de fin** y **Sin fecha propia (sigue la licencia de la plataforma)**; antes de quitar una fecha se pide confirmación. El inquilino se puede usar hasta la fecha de fin inclusive. A partir del día siguiente, sus usuarios ya no pueden ver ni analizar datos: la comprobación de la licencia del inquilino falla con *La licencia ha vencido.* Para recuperar el acceso, ponga una fecha posterior.

### Contraseña del administrador

La pestaña **Administrador** muestra el correo del administrador (se cambia con **Cambiar administrador**) y **Restablecer contraseña de admin**, que está también en el menú de la fila. Sirve cuando el administrador de un inquilino no puede entrar:

1. Haga clic en **Restablecer contraseña de admin** y confirme con **Restablecer**. La contraseña actual deja de funcionar de inmediato.
2. El cuadro de diálogo **Contraseña restablecida** muestra una sola vez la dirección de inicio de sesión, la cuenta y una contraseña nueva generada. Cópiela y entréguela; no se envía por correo.

Solo se restablece la cuenta `admin` del inquilino; sus roles, su correo y sus sesiones abiertas no cambian. De los demás usuarios se ocupa el administrador del inquilino en la página **Usuarios**.

### Registros de actividad

Es el historial de cambios del inquilino: `add` (creado), `enabled` y `disabled`, `plan`, `quota`, `expireDay`, `title`, `email`, `password` (contraseña de administrador restablecida; la contraseña en sí no se registra) y `repairAcl`. **Buscar** lo filtra.

### Almacenamiento de los datos de archivos

Las filas de los [conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/) de un inquilino se guardan en la base de datos integrada de Datafor, junto con las de todos los demás, y forman parte de las copias de seguridad de Datafor. Un inquilino que quiera tener los datos que carga en una base de datos propia puede guardarlos en su PostgreSQL. El administrador de la plataforma lo permite inquilino por inquilino, y después lo configura el administrador del inquilino.

**En la página de detalles del inquilino.** La tarjeta **Almacenamiento de datos de archivos** tiene el interruptor **Permitir que este inquilino guarde los datos de archivos en su propio PostgreSQL**, desactivado en los inquilinos nuevos. No se ofrece para el inquilino predeterminado. Cuando el inquilino ha configurado su base de datos, la tarjeta indica dónde están sus datos: *Actualmente en db.acme.example:5432 / acme_files, fuera de las copias de seguridad de Datafor.*

Al desactivar el interruptor de un inquilino que usa su propia base de datos, se pregunta *¿Dejar de permitir que este inquilino use su propia base de datos?*. Después de hacer clic en **Desactivar**, los conjuntos de datos de archivo nuevos del inquilino van otra vez a la base de datos integrada. Los que ya están en la del inquilino se quedan allí y siguen funcionando, y el administrador del inquilino puede seguir cambiando la cuenta y la contraseña de esa base de datos.

**En el inquilino.** El administrador del inquilino abre **Configuraciones › General › Configuración del sistema**. En la sección **Datos de archivos**, la fila **Almacenamiento de datos de archivos** (*Los nuevos conjuntos de datos de archivos se guardan aquí.*) muestra el lugar actual, que es **Base de datos integrada de Datafor** o la base de datos y la cuenta del inquilino, y **Cambiar**.

1. Haga clic en **Cambiar**, elija **Nuestro propio PostgreSQL** e indique **Host**, **Puerto** (5432 de forma predeterminada), **Base de datos**, **Usuario** y **Contraseña**. Con **Añadir parámetro** se agregan **Parámetros de conexión** JDBC, como `sslmode`.
2. Haga clic en **Guardar**. Datafor prueba antes la base de datos: crea un esquema temporal y una tabla en él, escribe, lee, añade una columna y lo borra todo. Por eso la cuenta necesita permiso para crear esquemas en esa base de datos. Si falla un paso, no se guarda nada y el cuadro de diálogo dice cuál, por ejemplo *No se guardó: falló el paso «Crear esquema»*, con el mensaje de la base de datos debajo. Los pasos son **Conectar con la base de datos**, **Identificar la base de datos (solo PostgreSQL)**, **Crear esquema**, **Crear tabla**, **Escribir**, **Leer**, **Añadir columna** y **Quitar el esquema temporal**. La base de datos que contiene el repositorio de Datafor se rechaza: *No se puede usar el repositorio de Datafor. Use una base de datos y una cuenta propias.*
3. Si el inquilino ya tiene conjuntos de datos de archivo, Datafor pregunta *¿Cambiar el almacenamiento?*. Los existentes se quedan donde están, y sus actualizaciones y los archivos que se les anexen se siguen escribiendo allí. Solo los nuevos van al lugar nuevo.

En la base de datos del inquilino, cada conjunto de datos es un esquema con el nombre del conjunto. Debajo del lugar actual se enumeran los demás que todavía contienen conjuntos, con su número, como *db.acme.example:5432 / acme_files: aún hay 4 conjuntos de datos*, y **Cambiar cuenta y contraseña**. La cuenta o la contraseña nuevas valen para todos los conjuntos guardados allí, y antes de guardarlas se hace la misma prueba. El inquilino vuelve a la base de datos integrada con los mismos pasos: **Cambiar** › **Base de datos integrada de Datafor**.

Con su propia base de datos, el inquilino asume lo siguiente:

- *Estos datos no están en las copias de seguridad de Datafor. Háganlas ustedes.* Al restaurar una copia de seguridad de Datafor, estos datos no se recuperan.
- Al eliminar el inquilino no se eliminan los datos de su propia base de datos; el cuadro de diálogo de eliminación lo indica.
- Al eliminar un conjunto de datos se borra allí su esquema. Si no se puede borrar, por ejemplo porque otros objetos de esa base de datos dependen de él, el esquema se queda y una advertencia dice cuál es.

## Reparar permisos

En los inquilinos creados con versiones de Datafor anteriores a la 10.02, los permisos de los archivos copiados de template0 apuntan a los roles del inquilino predeterminado. Por eso sus usuarios Lector y Creador no ven los modelos ni las conexiones de la plantilla: las listas de modelos salen vacías, se rechazan los informes paginados sobre la conexión de ejemplo y el linaje no muestra ningún modelo.

Ejecute **Reparar permisos**, en el menú de la fila, en cada inquilino creado antes de la actualización y en template0:

1. Datafor comprueba primero el inquilino. *No hay nada que reparar.* significa que está bien.
2. Si no, pregunta *¿Reparar los permisos de este inquilino?* e indica el número de archivos afectados. Haga clic en **Reparar**.
3. Los roles de otro inquilino se sustituyen por los del mismo nombre en este, los usuarios de otros inquilinos se quitan de los permisos y los administradores conservan el control total. El resultado dice cuántos archivos se repararon.

Solo se toca la carpeta `/etc` del inquilino (modelos, conexiones, cargas, archivos de mapas), no los informes ni las carpetas personales. Los permisos anteriores se guardan en `pentaho-solutions/system/tenant-acl-backup/<tenant>-<date-time>.json`. Los inquilinos creados con la 10.02 reciben los permisos correctos y no necesitan reparación.

## Deshabilitar o eliminar un inquilino

**Deshabilitar**, arriba en la página de detalles o en el menú de la fila, pide confirmación: *Los usuarios de este inquilino con sesión iniciada la perderán.* Su sesión termina con el siguiente clic, y nadie puede iniciar sesión en el inquilino, tampoco con tokens, inicio de sesión único, LDAP o desde una aplicación de mensajería. **Habilitar** devuelve el acceso.

**Eliminar** quita el inquilino con sus usuarios y su contenido, y no se puede deshacer. Para confirmar hay que escribir el ID del inquilino. Si es posible que lo necesite de nuevo, empiece por deshabilitarlo.

## Iniciar sesión en un inquilino

- **Dirección.** `https://<site address>/datafor/t/<tenant-id>`, formada con la [dirección del sitio](/documentation/System/Site-Address/) del servidor. Cuando vence la sesión de un usuario de un inquilino, Datafor lo devuelve a esta dirección, no a la página de inicio de sesión de la plataforma.
- **Contraseña olvidada.** La página **¿Olvidó su contraseña?** es de la plataforma, así que un usuario de un inquilino tiene que escribir en ella su **dirección de correo** (*Usuarios de un inquilino: introduzcan su correo electrónico.*); un nombre de usuario se busca solo en el inquilino predeterminado. Si una misma dirección pertenece a cuentas de varios inquilinos, no se envía ningún código, y es el administrador del inquilino quien restablece la contraseña de esa persona en la página **Usuarios**.
- **Clientes de IA.** Los usuarios de un inquilino pueden conectar claude.ai, ChatGPT u otro cliente MCP con la misma dirección MCP que todos los demás; Datafor inicia la sesión en su propio inquilino. Necesitan **Activar AI Agent** (dentro del límite de usuarios de IA del inquilino), un servicio de IA configurado en el inquilino y que se admitan los tokens personales, ya sea con una configuración de tokens de incrustación del propio inquilino o con la de la plataforma, si tiene marcado **Compartir con todos los inquilinos**. Consulte [Conectar clientes de IA](/documentation/AI-Agent/Connect-AI-Clients/).

## Actualizar los inquilinos a la 10.02

- **Los límites de usuarios de IA empiezan en 0.** Los usuarios que ya tienen el agente de IA lo conservan, pero nadie más puede recibirlo, y los clientes MCP no funcionan para usuarios nuevos hasta que usted defina **Límite de usuarios de IA** con **Cambiar cuotas**.
- **Ejecute Reparar permisos** en cada inquilino existente y en template0 (explicado más arriba).
- **Las direcciones del sitio guardadas en los inquilinos no se tienen en cuenta.** Solo vale la del inquilino predeterminado. Los dominios de confianza conservan el valor de cada inquilino y ahora están en la página [CORS](/documentation/System/CORS/).
- **La incrustación con una configuración de tokens del inquilino predeterminado y `?tenantId=` deja de funcionar.** Cree una configuración de tokens de incrustación en cada inquilino que incruste contenido.
- **Zonas horarias.** Cada inquilino sigue la zona horaria de la plataforma hasta que su administrador define otra.
