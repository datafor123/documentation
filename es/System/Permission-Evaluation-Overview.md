---
source: 6c2e28f2d4
title: Cómo se evalúan los permisos
description: Entienda cómo se combinan los tipos de usuario, los roles de negocio, los permisos sobre recursos y la seguridad de datos, qué ocurre cuando hay reglas en conflicto, cómo resolver problemas de acceso y cómo quedan registrados los cambios de permisos.
---

# Cómo se evalúan los permisos

Un usuario puede tener permiso para abrir un informe y, aun así, ver solo algunas filas, no ver una columna o no poder editarlo. No hay contradicción: son decisiones de permisos distintas.

Esta guía relaciona los permisos habituales de la consola con las reglas de seguridad de datos de las fuentes de datos. Sirve para diseñar el acceso, explicar un resultado inesperado y revisar un cambio de permisos. Las pantallas de configuración se describen en [Usuarios y tipos de usuario](/documentation/System/Users/), [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/) y [Seguridad de datos](/documentation/Datasource/Data-Security/).

> **No hay una regla única de “la denegación siempre gana”.** Las ACL de archivos suman permisos, las políticas de RLS que se aplican al usuario se combinan con OR, y las exclusiones de OLS se acumulan tras evaluar cada política de objetos. A quien no le corresponde ninguna política de RLS no se le deniega el acceso de forma predeterminada.

## 1. Qué decide cada capa

| Capa | Pregunta a la que responde | Qué no hace |
| --- | --- | --- |
| **Tipo de usuario** | ¿Esta cuenta puede leer, crear o administrar? | Ser Creador no da acceso a todos los recursos compartidos. |
| **Rol de negocio** | ¿A qué grupos de la empresa pertenece el usuario, como `North Sales` o `Finance`? | Pertenecer a un rol no da acceso por sí solo: tiene que figurar en un permiso sobre un recurso o en una política de datos. |
| **ACL de archivo o carpeta** | ¿Puede este usuario ver, editar o eliminar el recurso, o administrar sus permisos? | Abrir un informe no fija ningún límite de filas ni de columnas. |
| **RLS: Acceso a filas** | ¿Qué registros de esta fuente de datos, esquema y tabla puede devolver una consulta gobernada? | No da acceso a un informe ni muestra un objeto que oculta OLS. |
| **OLS: Acceso a tablas y columnas** | ¿Qué tablas, vistas o columnas quedan excluidas del acceso gobernado? | No da derechos de edición ni sustituye al filtro de filas. |

Para diagnosticar el acceso de una cuenta normal, siga este orden. Es una lista de comprobación; no significa que todos los endpoints hagan las comprobaciones exactamente en este orden:

1. Identifique al usuario autenticado, su tipo de usuario y **todos** sus roles resueltos.
2. Compruebe que la cuenta tiene la capacidad que exige la acción.
3. Compruebe las ACL de los recursos que intervienen, incluidas las carpetas y los recursos de los que dependen.
4. Si hay acceso a datos gobernados, evalúe la visibilidad de OLS y la condición efectiva de RLS en la fuente de datos y los objetos físicos reales.
5. Aplique los filtros normales del informe a los datos permitidos.

![Orden del diagnóstico: identidad (usuario, tipo de usuario, todos los roles), capacidad, ACL de archivo y carpeta (se suman los permisos del usuario, los roles y el tipo de usuario; con la herencia activada vale la carpeta superior más cercana que no hereda; para eliminar hace falta Eliminar o Control total), OLS (las exclusiones de todas las políticas se acumulan y basta una para ocultar el objeto), RLS (las políticas que se aplican se combinan con OR, una política Devolver todas las filas quita el límite y sin ninguna política se devuelven todas las filas) y filtros del informe. Los roles integrados Administrator y SuperUser no están sujetos a OLS ni a RLS](./images/permission-evaluation-order.svg)

Si falla una capa necesaria, no se arregla concediendo permisos en otra. Una excepción de RLS con todas las filas no abre un informe al que no se tiene acceso, y **Control total** sobre un informe no hace visible una columna oculta.

### Los tipos de usuario y los roles de negocio son cosas distintas

- **Lector:** ve el contenido concedido. Un rol con permiso de edición no lo convierte en Creador.
- **Creador:** crea contenido y edita los recursos a los que tiene acceso. En el contenido compartido, compruebe la ACL que corresponda.
- **Administrador:** administra el sistema y tiene acceso privilegiado. No use esta cuenta para probar restricciones de usuarios de negocio.

Los roles de negocio representan públicos y responsabilidades. Un usuario puede tener varios, y en la evaluación cuentan todos los que vengan al caso. No existe un “rol de negocio principal” cuyos permisos sustituyan a los demás.

Un permiso para un **tipo de usuario** alcanza a un grupo muy amplio de cuentas. Conceder Leer a Lector, por ejemplo, puede llegar a personas ajenas al rol de negocio al que quería autorizar. Revise los permisos de los tipos de usuario junto con los de usuarios y roles de negocio.

## 2. ACL de archivos y carpetas: permisos y herencia

### Los permisos se suman; una casilla sin marcar no deniega

El editor de ACL de la consola ofrece **Leer**, **Editar**, **Eliminar** y **Control total**. Los niveles son acumulativos: cada uno incluye los inferiores que muestra el editor. Control total incluye administrar los permisos; resérvelo para quienes estén a cargo del recurso.

A un usuario normal que no es el propietario se le suman los permisos que recibe directamente, por sus roles de negocio y por su tipo de usuario. Un permiso más bajo no recorta otro más alto que le llegue por otra vía.

Por ejemplo, suponga que Alice es Creador:

- Tiene **Leer** concedido directamente sobre un informe.
- Su rol `Report Authors` tiene **Editar** sobre ese informe.
- Alice puede editarlo. El permiso directo de lectura no deniega la edición.

Si se elimina la entrada directa de Alice, el permiso del rol sigue ahí. Para retirar un acceso, revise todos los permisos de la ACL efectiva que le corresponden. Un permiso sin marcar significa que esa entrada no lo concede; la consola no crea ninguna denegación expresa que anule los demás.

### La herencia decide qué ACL se usa

Con **Heredar de los padres** activado, el recurso sigue la ACL efectiva de su carpeta superior. Si esta también hereda, siga subiendo hasta la ACL más cercana que no hereda.

Con la herencia desactivada, se configuran las entradas propias del recurso. No es una denegación local añadida a los permisos de lectura y edición de la carpeta superior. Al volver a activar la herencia se borran las entradas propias, y el recurso vuelve a la autorización de la carpeta superior: anótelas antes y revise la confirmación antes de guardar.

En la práctica, esto tiene dos consecuencias:

- Un cambio de permisos en una carpeta afecta a los elementos que siguen heredando, pero no a los que tienen su propia ACL.
- Para crear, mover o eliminar contenido pueden hacer falta permisos sobre la carpeta además de los del propio elemento. Si una de estas operaciones falla, revise las carpetas de origen y de destino, no solo los permisos del informe.

Ponga en **Público** los informes y carpetas que necesiten permisos compartidos por ACL. **Público** es una ubicación, no una garantía de que cualquiera pueda abrir todo lo que contiene. Los contenidos de **Personal** no son el lugar para configurar ACL compartidas de archivos y carpetas.

### Excepciones del propietario y del administrador

El propietario de un recurso recibe acceso de propietario, y los administradores tienen acceso privilegiado al repositorio. Quitar una entrada normal de la ACL no sirve para denegarles el acceso. Para eliminar, en cambio, no basta con ser el propietario: la comprobación busca una entrada con Eliminar o Control total, como se explica más abajo. Haga las pruebas de aceptación de la ACL con una cuenta normal que **no sea la propietaria**.

Ser propietario o tener Control total sobre la fuente de datos no libra, por sí solo, de la seguridad de datos. Los roles integrados que no están sujetos a RLS ni a OLS son **Administrator** y **SuperUser**. No asigne un rol de administrador solo para que un gerente vea todas las filas.

### Para eliminar hace falta Eliminar o Control total

Para eliminar un informe, un archivo o una carpeta (moverlos a la papelera), o un modelo de análisis, la ACL efectiva del elemento tiene que incluir **Eliminar** o **Control total**. Se puede conceder al usuario, a uno de sus roles, a su tipo de usuario o a Authenticated, y también heredarse de la carpeta. **Editar** no permite eliminar, tampoco cuando se tiene sobre la carpeta superior. Antes de la versión 10.00, con Editar sobre una carpeta un usuario podía eliminar los informes de otros que hubiera en ella.

- **Al eliminar varios archivos y carpetas, o todos o ninguno.** Si falta el permiso en uno de los elementos seleccionados, no se elimina nada, y el error indica cuál es (`no delete permission: <path>`).
- **Modelos:** un modelo que el usuario no puede eliminar se queda donde está y la eliminación figura como fallida (`Delete Denied: <model>`), también por lotes. Un modelo que ya no existe cuenta como eliminado.
- **Autores:** los informes creados en el editor de informes o guardados con **Guardar como** dan a su autor **Control total**, así que puede eliminarlos. La comprobación solo lee las entradas de la ACL: en contenidos antiguos que únicamente heredan la ACL de una carpeta, conceda Eliminar de forma expresa a quienes deban quitarlos.
- A los administradores no les afecta.

### Modelos de análisis: ACL predeterminada y Leer sobre la fuente de datos

- Un modelo creado con la API sin indicar una ACL solo está disponible para quien lo creó (**Control total**, sin herencia). Antes de la versión 10.00 heredaba Control total para todos los usuarios con la sesión iniciada. Los modelos que se crean, se guardan con **Guardar como**, se clonan o se suben en la consola llevan su propia ACL, como hasta ahora.
- Para publicar un modelo nuevo, o cambiar la fuente de datos de uno existente, hace falta **Leer** sobre esa fuente de datos. Si no, al guardar aparece el error `Connection READ permission is required: <data source>`. No se comprueba al volver a guardar ni al cambiar de nombre un modelo que conserva su fuente de datos. Los administradores están exentos.
- Quien crea un modelo sin tener la capacidad **Crear contenido** recibe `Create Denied`.

### Comprobar qué les falta a quienes reciben el permiso

Un permiso sobre un modelo no sirve sin Leer sobre su fuente de datos, y uno sobre un informe no sirve sin Leer sobre los modelos y fuentes de datos que usa. Al guardar un permiso, Datafor comprueba esas dependencias para los usuarios y roles que lo acaban de recibir. Si a alguno le falta Leer, el aviso **Permisos guardados** lo indica.

| Dónde se concede | El aviso muestra a quienes les falta Leer sobre |
| --- | --- |
| **Configuración de acceso** de un modelo, en la lista **Modelos**, o **Usuarios** / **Roles** › **Permisos de modelo** | La fuente de datos del modelo |
| **Permisos** de un informe o carpeta, en la lista de contenido, o **Usuarios** / **Roles** › **Permisos de archivo** | Los modelos y fuentes de datos que usan esos informes |

Cada apartado del aviso lleva el título **Modelo** o **Fuente de datos** con el nombre del elemento, y debajo los usuarios y roles afectados. Concédales Leer en las listas **Modelos** y **Conexión de datos** y haga clic en **Entendido**. El aviso solo informa; no cambia ningún permiso.

- En una carpeta se comprueban solo los informes que heredan este permiso, y 200 como máximo (*La carpeta contiene muchos informes; solo se comprobaron los primeros 200.*).
- Se considera que un usuario tiene Leer si se lo da un permiso propio, de uno de sus roles, de su tipo de usuario o de Authenticated. En los roles y tipos de usuario que reciben el permiso solo se comprueban los permisos directos; si sus miembros ya tienen acceso por otro rol, no haga caso de la entrada.
- Los informes guardados antes de que Datafor registrara qué modelos usan, y los recursos que usted no puede leer, aparecen como no comprobados. En el caso de los informes, basta con volver a guardarlos.

### Conexiones de datos: destinos y SQL personalizado

Con Leer sobre una conexión de datos, un usuario puede crear modelos e informes a partir de ella, pero no con todos los tipos de conexión. Los administradores no tienen estos límites.

| Destino de la conexión | Los usuarios normales pueden usarla (Leer) | Los usuarios normales pueden crearla | SQL personalizado de usuarios normales |
| --- | --- | --- | --- |
| Un servidor de base de datos distinto del que contiene el repositorio de Datafor | Sí | Sí (con la capacidad de crear contenido) | Permitido |
| El servidor de base de datos que contiene el repositorio de Datafor | Sí | No | Bloqueado si la cuenta de la conexión puede llegar al repositorio |
| Un motor que se ejecuta dentro de Datafor (DuckDB, SQLite, MS Access, CSV) | Sí | No | Bloqueado |
| Un conjunto de datos de archivo cargado | Sí | Mediante **Conjuntos de datos de archivo** | Permitido, solo sobre las tablas de ese conjunto (los administradores tienen el mismo límite); consulte [Conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/#permissions) |
| JNDI, o un destino que Datafor no puede identificar | No | No | Bloqueado |

Una conexión al servidor del repositorio es **sensible** si su cuenta puede llegar a él: por ejemplo, un superusuario de PostgreSQL, una cuenta de MySQL con privilegios globales o que ve la base de datos del repositorio, un sysadmin de SQL Server o un DBA de Oracle. Para las conexiones de los informes, use una cuenta sin esos derechos.

En una conexión sensible, un usuario normal no puede enviar SQL personalizado: ni vistas SQL y su vista previa, ni condiciones `where`, expresiones de columna, condiciones de acceso a filas o SQL dentro de un modelo. Al publicar o validar un modelo así aparece `SCHEMA_SQL_FORBIDDEN`; en las demás operaciones, `SQL_FRAGMENT_FORBIDDEN:<connection>` o `SQL_EXECUTE_FORBIDDEN:<connection>`. Los esquemas del repositorio de Datafor quedan ocultos para él.

En cualquier conexión, un usuario normal necesita **Control total** sobre ella para usar SQL directo. Además, se rechaza el SQL que llama a funciones que actúan en el servidor de base de datos o llegan a otras bases de datos, como el acceso a archivos, las conexiones remotas o la ejecución de comandos. También hace falta Control total sobre la conexión para guardar o eliminar con la API permisos de datos y configuraciones de consulta del formato antiguo, y solo los administradores pueden copiar permisos.

## 3. RLS: las políticas que se aplican forman una unión

Cada política de filas pertenece a una fuente de datos y se refiere a un esquema y a una tabla o vista física. Solo cuentan las políticas activas.

- **Dentro de una política:** las condiciones siguen sus grupos **Todas (AND)** / **Cualquiera (OR)**.
- **Entre las políticas que se aplican sobre la misma tabla:** las condiciones se combinan con **OR**, tanto si le corresponden al usuario directamente como por un rol o por su tipo de usuario.
- **Con una política Devolver todas las filas que se aplique al usuario:** desaparece la restricción de filas de RLS en esa tabla, aunque haya otras políticas restrictivas.
- **Sin ninguna política de filas activa que se aplique al usuario:** RLS no añade ninguna restricción. El resultado es **Todas las filas**, no cero filas.

Si a un usuario se le aplican `region = NORTH` y `department = SALES` en políticas distintas, el resultado es North **o** Sales. Para exigir las dos condiciones, póngalas en la misma política **Todas (AND)** y compruebe que ninguna otra que le corresponda amplía el acceso.

Añadir una política de filas para North no protege la tabla frente a quienes no son de North. Del mismo modo, desactivar o eliminar la única política restrictiva que se aplica a alguien puede darle acceso a todas las filas. Revise a quién cubren las políticas antes de dar acceso al análisis.

## 4. OLS: evaluar cada política y combinar las exclusiones

OLS controla objetos completos o columnas sueltas. No enmascara un valor dejando la columna disponible. Si se oculta una columna de la que depende un análisis, este puede dejar de estar disponible o su consulta puede fallar.

Al ocultar una tabla completa, desaparecen del modelo de análisis sus campos y su dimensión, pero se conserva la unión que aporta, así que siguen disponibles las tablas a las que se llega a través de ella. También se conserva una tabla oculta sobre la que el usuario tiene una política de filas, para que su condición se siga aplicando. Consulte [Tablas ocultas en la ruta de unión de un modelo](/documentation/Datasource/Data-Security/#hidden-tables-in-a-model-join-path).

### Elegir bien el modo de visibilidad

**Solo los sujetos seleccionados pueden ver** es una lista de permitidos para los objetos seleccionados. Dentro de esa política, los usuarios seleccionados de forma expresa, y los que tienen un rol o tipo de usuario seleccionado, pueden seguir viéndolos; los demás quedan excluidos. Otras políticas pueden excluir el mismo objeto.

**Los sujetos seleccionados no pueden ver** exige especial cuidado con los roles en el evaluador actual:

- Un **usuario** seleccionado de forma expresa queda excluido por esa política.
- Con **roles y tipos de usuario**, no basta con que coincida uno de los seleccionados. En una política que solo deniega, la exclusión por roles surte efecto si la lista de roles resueltos del sujeto no está vacía y **todos** ellos están en la lista de exclusión. La lista resuelta incluye también el tipo de usuario.
- Por eso, basta un rol o tipo de usuario más, sin seleccionar, para que el objeto siga visible con esa política. Probar un rol suelto no equivale a probar un usuario real con varios roles.

Por ejemplo, los roles resueltos de un usuario son `North Sales` y Lector. Una política que solo deniega y que selecciona únicamente `North Sales` no es una forma fiable de ocultarle `salary`. Es preferible **Solo los sujetos seleccionados pueden ver** con un público `Payroll` bien definido, y probar después con usuarios reales de dentro y de fuera de ese público. No mantenga una lista cada vez más larga con todos los demás roles en lugar de una lista de permitidos.

### Lo que permite una política no deshace la exclusión de otra

Una vez evaluadas las políticas de objetos una por una, las tablas y columnas excluidas se acumulan. Si una política activa excluye `salary` para Alice, otra que se lo permita no lo recupera. Y la exclusión de una tabla completa no se arregla permitiendo una columna.

Para cambiar una excepción, modifique la política que causa la exclusión. No siga añadiendo políticas que permitan hasta que el editor parezca dar el acceso deseado.

RLS y OLS siguen siendo independientes: **Devolver todas las filas** significa todas las filas de un objeto que por lo demás es accesible, no todas las tablas y columnas.

## 5. Tabla de conflictos

Salvo que se nombre un rol privilegiado, los resultados se refieren a cuentas normales.

| Configuración | Resultado efectivo |
| --- | --- |
| Lector + permiso Editar de un rol en la ACL | No obtiene la capacidad de Creador; el permiso de la ACL no cambia el tipo de usuario. |
| Creador + Leer directo + Editar por un rol, sobre el mismo recurso | Puede editar; el permiso directo de lectura no deniega la edición. |
| Se elimina la entrada del usuario en la ACL, pero un rol o su tipo de usuario siguen dando Leer | Conserva el acceso por ese otro permiso. |
| Editar sobre una carpeta o un informe, sin Eliminar ni Control total | No puede eliminar el informe, y tampoco los informes de otros usuarios de esa carpeta. |
| Eliminación por lotes en la que a un archivo seleccionado le falta Eliminar | No se elimina nada. |
| Modelo concedido, pero sin Leer sobre su fuente de datos | El permiso se guarda; **Permisos guardados** muestra a quien lo recibe, que no puede usar el modelo hasta que tenga Leer sobre la fuente de datos. |
| Elemento con la herencia activada | Vale la ACL efectiva de la carpeta superior, no entradas propias independientes. |
| Elemento con la herencia desactivada | Vale su propia ACL; para mover, crear o eliminar, compruebe también los derechos sobre la carpeta. |
| RLS de North + RLS de South sobre la misma tabla | Filas de North **o** de South. |
| RLS restrictiva + una política Devolver todas las filas que se aplica al usuario | Sin restricción de filas de RLS en esa tabla. |
| Ninguna política de RLS activa que se le aplique | Todas las filas, salvo lo que limiten otros controles y los filtros de la consulta. |
| Una política de OLS permite un objeto; otra lo excluye de hecho | El objeto sigue excluido. |
| OLS que solo deniega y selecciona uno de varios roles resueltos | No dé por hecha la exclusión; cuenta la condición de todos los roles descrita más arriba. |
| Control total en la ACL o Devolver todas las filas + exclusión efectiva de OLS | El objeto sigue excluido. |
| Política de filas sobre una tabla que oculta OLS | Los campos de la tabla siguen ocultos; la tabla permanece en la consulta como unión oculta, de modo que su condición de filas sigue limitando los datos. Los modelos en un formato anterior rechazan la consulta con `DATA_POLICY_CONFLICT`. |
| Rol integrado Administrator o SuperUser | No está sujeto a la seguridad de datos; no sirve para probar restricciones. |

## 6. Diseños de acceso habituales

Los nombres siguientes son ejemplos, no roles integrados.

### Lectores por región que comparten un informe

1. Asigne el tipo Lector y un rol de negocio regional, como `North Sales`.
2. Conceda a los destinatarios Leer sobre el informe compartido y el acceso a los recursos que necesita. Si **Permisos guardados** indica que falta acceso a un modelo o a una fuente de datos, concédalo. Compruebe si hay permisos más amplios por tipo de usuario.
3. Active una política de filas North en cada tabla física que corresponda. Mantenga activada **Aplicar seguridad de datos** en el modelo de análisis.
4. Si hay campos sensibles, use una lista de permitidos de OLS para quienes puedan verlos.
5. Pruebe con un usuario de North, uno de South, uno de las dos regiones y uno sin rol regional. El de las dos regiones recibe la unión; el que no tiene región asignada no debe recibir por accidente acceso a todas las filas.

### Autores de informes sin administración del sistema

Asigne el tipo Creador y un rol de autor. Conceda Editar sobre la carpeta y los recursos compartidos que correspondan, y Control total solo donde la persona tenga que administrar permisos o políticas de la fuente de datos. Mantenga las políticas de datos normales del negocio y pruebe con una cuenta que no sea la propietaria, además de con la del autor.

### Dirección: todas las filas, pero no los campos sensibles

Asigne Lector o Creador según tengan que crear contenido o no. Dé al rol de dirección el permiso adecuado sobre los informes y una política **Devolver todas las filas** en cada tabla que corresponda. Mantenga las columnas sensibles detrás de una lista de permitidos de OLS. No use Administrator ni SuperUser para este diseño: esos roles tampoco están sujetos a OLS.

### Acceso incrustado o compartido

Confirme qué identidad usa realmente la solicitud. Una cuenta técnica compartida tiene sus propios permisos, no los de cada persona que mira el informe. Un filtro de región o de inquilino en el lado del cliente no es RLS.

Los enlaces compartidos pueden usar los permisos de datos de quien comparte; no dé por hecho que aplican RLS a cada destinatario. Valide el modo elegido con [Enlaces compartidos](/documentation/Embedded/Share-link/) y pruebe aparte el proceso real, ya sea incrustado, con inicio de sesión único o con la API.

## 7. Resolver problemas siempre en el mismo orden

1. **Anote qué falla.** Cuenta, hora, ruta del informe, modelo, fuente de datos, resultado esperado y resultado real. Distinga entre “no se abre”, “no se puede editar”, “falta un campo” y “las filas no son las que deben”.
2. **Aclare la identidad.** Mire en **Usuarios** el tipo de usuario y todos los roles de negocio. Compruebe si hay un rol Administrator o SuperUser, quién es el propietario del recurso y si el uso compartido o la incrustación usan otra identidad. Tras un cambio de roles o de tipo de usuario, cierre sesión e iníciela de nuevo antes de repetir la prueba; una sesión antigua no sirve.
3. **Revise las capacidades y las ACL.** En **Permisos** del recurso, mire de dónde hereda, las entradas directas y los permisos de roles y tipos de usuario. Si falla crear o mover, revise las carpetas que intervienen. Si falla eliminar, busque una entrada que conceda Eliminar o Control total; Editar no basta. La página de detalles de un solo rol no es el cálculo completo de un usuario con varios.
4. **Revise el camino de los datos.** Identifique la fuente de datos, el esquema y las tablas o vistas físicas reales, y la opción **Aplicar seguridad de datos** del modelo. Una política de una fuente de datos no protege otra conexión a la misma base de datos.
5. **Ejecute Seguridad de datos › Probar acceso.** Elija el usuario real como **Sujeto simulado** y después el esquema y las tablas. Mire **Sujeto resuelto**, **Acceso a filas**, **Condición efectiva**, **Visibilidad de campos** y **Políticas en vigor**. Los borradores guardados y los cambios sin guardar no cuentan.
6. **Busque la explicación en todas las políticas.** Si sobran filas, piense en un vacío de cobertura, en otros roles a los que se aplica una política o en Devolver todas las filas. Si se ve un campo sensible, compruebe el modo de visibilidad de OLS y la lista completa de roles resueltos. Si falta un campo, revise todas las políticas que realmente lo excluyen.
7. **Compruebe el proceso real.** La vista previa de datos es una muestra de hasta 50 filas; no equivale a iniciar sesión como esa persona ni prueba la ACL. Ejecute el informe como el usuario normal, incluidos los campos y filas prohibidos y los filtros que pueda cambiar. Si hay una integración, pruebe la integración real.

## 8. Auditar los cambios de permisos

El [registro de auditoría](/documentation/System/Audit-Log/) guarda los cambios de permisos con sus valores anteriores y nuevos:

| Cambio | Se registra como |
| --- | --- |
| Políticas de filas y de objetos creadas, modificadas, activadas, desactivadas o eliminadas | **Crear**, **Editar**, **Eliminar seguridad de filas** / **seguridad de objetos** |
| Permisos, propietario y herencia de archivos, carpetas, modelos, fuentes de datos, tokens o servicios de IA | **Cambiar permisos de acceso**, con una fila por cada usuario o rol cuyo permiso cambió |
| Roles, tipo de usuario y estado de activación de un usuario | **Editar usuario** |
| Roles creados o eliminados | **Crear rol**, **Eliminar rol** |

Para saber *quién dio acceso a esta persona*, abra el menú de la fila del usuario en **Usuarios** y elija **Ver cambios en esta cuenta**, o use **Ver actividad** en el informe o la carpeta. Los roles que llegan de un proveedor de identidad externo (LDAP, SSO) no son cambios hechos en Datafor; conserve también los registros de auditoría de ese sistema.

## Temas relacionados

- [Usuarios y tipos de usuario](/documentation/System/Users/)
- [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/)
- [Seguridad de datos](/documentation/Datasource/Data-Security/)
- [Seguridad a nivel de fila en los análisis](/documentation/Datasource/Row-Level-Security-in-Analytics/)
- [Registro de auditoría](/documentation/System/Audit-Log/)
