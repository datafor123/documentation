---
source: 4cd06fb75b
title: Seguridad a nivel de fila en los análisis
description: Conozca el comportamiento predeterminado de la seguridad a nivel de fila en Datafor, cómo se combinan las políticas, las excepciones con todas las filas y los límites de la identidad, y valide el acceso con un ejemplo completo.
---

# Seguridad a nivel de fila en los análisis

La seguridad a nivel de fila (RLS) limita qué registros puede consultar cada usuario. Así, varios gerentes regionales pueden usar el mismo informe de ventas y recibir filas distintas según sus roles.

Esta guía explica las reglas de las políticas en Datafor y cómo comprobar el acceso resultante. Los pasos de configuración, con capturas, están en [Seguridad de datos](/documentation/Datasource/Data-Security/).

> **Que no se aplique ninguna política no significa que no haya acceso.** Si un usuario puede consultar una tabla y ninguna política de filas activa corresponde a ese usuario y esa tabla, RLS no limita las filas. Compruebe que las políticas cubren a todos antes de dar acceso a datos sensibles.

## Elegir el control adecuado

| Necesidad | Control |
| --- | --- |
| Decidir quién puede abrir o administrar un informe, un modelo o una fuente de datos | [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/) |
| Limitar los registros que devuelve una tabla o vista | **Acceso a filas** (RLS) |
| Ocultar una tabla, una vista o una columna | **Acceso a tablas y columnas** (OLS) |

Un filtro del informe que los usuarios pueden cambiar no es una barrera de seguridad. RLS no da permiso para abrir un informe, y el permiso para abrirlo no limita sus filas.

Las políticas de RLS pertenecen a la conexión de una fuente de datos. Cada política de filas se refiere a un esquema y a una tabla o vista, y se aplica a los **usuarios, roles o tipos de usuario** seleccionados. Una política de una fuente de datos no protege una segunda conexión a la misma base de datos. Revise todas las fuentes de datos y objetos que intervienen en el análisis.

## Entender las reglas antes de añadir políticas

### Dentro de una política: AND u OR

**Devolver filas coincidentes** usa condiciones formadas por campo, operador y valor. Con **Todas (AND)** se deben cumplir todas las condiciones del grupo; con **Cualquiera (OR)**, al menos una. Los grupos se pueden anidar.

Por ejemplo, para exigir a la vez que el registro sea de la región North y de un departamento concreto, ponga las dos condiciones en el mismo grupo **Todas (AND)**. Antes de activar la política, revise la **Condición efectiva** y use **Validar expresión**.

### Entre políticas: OR, no AND

Las políticas de filas activas que se aplican al mismo usuario y a la misma tabla física se combinan con **OR**, también si le corresponden por roles o tipos de usuario distintos. Un usuario al que se le aplican una política North y otra South ve las filas de North **o** de South.

Añadir una política restrictiva no recorta las filas que ya permite otra. Revise todos los roles efectivos y todas las políticas, no solo la que está modificando.

### Excepciones con todas las filas y usuarios sin política

Una política **Devolver todas las filas** quita el filtro de RLS de su tabla a quienes se aplica, aunque tengan otras políticas de filas más restrictivas. No quita los filtros del informe, no da acceso por ACL ni hace visibles los objetos que oculta OLS.

Sin ninguna política de filas activa que se aplique al usuario, RLS tampoco limita las filas. Son dos situaciones distintas: la primera es una excepción explícita; la segunda puede ser un vacío de cobertura. No dé por hecho que crear una política North impide ver los datos de North a quien no es de esa región.

### Una política para muchos usuarios: variables del sistema

El valor de una condición puede ser una variable del sistema, que se vincula al usuario con la sesión iniciada al ejecutar la consulta. Una política sobre `sales` para el rol `Sales`, con la condición `owner_login` / es igual a / **Nombre del usuario actual**, devuelve a cada usuario de ventas solo sus propios registros. Una condición `region_code` / es uno de / **Roles del usuario actual** devuelve las filas cuyo código de región es igual al nombre de uno de los roles de negocio del usuario. Una sola política cubre todo el rol, y los nuevos miembros quedan cubiertos en cuanto lo reciben.

Las reglas de combinación son las mismas: la condición resuelta se une con OR a las demás políticas que se aplican, y una política **Devolver todas las filas** sigue quitando el filtro. **Probar acceso** muestra la condición resuelta para un usuario simulado. Las variables disponibles y sus límites están en [Usar variables del sistema en una condición](/documentation/Datasource/Data-Security/#use-system-variables-in-a-condition).

### Borradores y roles de administrador

- **Guardar borrador** deja inactiva una política nueva; **Guardar y habilitar** la activa. Las políticas desactivadas no afectan al acceso. Por eso, desactivar la única política de filas que se aplica a un usuario puede dejarle ver más filas.
- Los roles integrados **SuperUser** y **Administrator** no están sujetos a la seguridad de datos, ni a RLS ni a OLS. Compruebe las restricciones con usuarios normales. Un rol de administración no sustituye a un rol de negocio que necesita todas las filas pero debe respetar OLS.

### Modelos con varias tablas de hechos

Una política de filas limita un grupo de medidas solo a través de las tablas que une la consulta de ese grupo. En un modelo de análisis con varias tablas de hechos, una tabla de dimensión a la que un grupo de medidas llega únicamente a través de otra tabla de hechos no está asociada a ese grupo, así que una política sobre ella no lo limita.

Por ejemplo, las tablas de hechos de inventario y de ventas comparten `product`, y solo `sales_fact` se une a `customer`. Una política de filas sobre `customer` limita las medidas de ventas, pero no las de inventario, porque desde inventario solo se llega a `customer` a través de `sales_fact` (un producto tiene muchas filas de ventas). Antes de la versión 10.00, el motor seguía esa ruta: aplicaba el filtro de clientes al inventario, pero también repetía cada fila de inventario una vez por cada fila de ventas coincidente.

- Para limitar un grupo de medidas así, añada una política de filas a una tabla que ese grupo una directamente, como su tabla de hechos o una dimensión relacionada con ella.
- Compruebe en el informe real, con el usuario restringido, medidas de cada tabla de hechos. **Probar acceso** evalúa tablas, no grupos de medidas, y un resultado correcto en una tabla de hechos no demuestra nada de la otra.
- Para saber cómo se vinculan los grupos de medidas con las dimensiones, consulte [Compartir dimensiones entre tablas de hechos](/documentation/Model/Advanced-Relationship-Modeling/#share-dimensions-across-fact-tables).

## Ejemplo completo: ventas por región

Use una fuente de datos desechable y cuentas de prueba normales. Los datos siguientes son un ejemplo, no un conjunto incluido en Datafor. En el esquema que elija, cree o localice una tabla llamada `sales` con estos registros:

| sale_id | region_code |
| --- | --- |
| 1 | NORTH |
| 2 | NORTH |
| 3 | SOUTH |
| 4 | WEST |

Cree los roles de negocio `North`, `South` y `Executive`, y asígnelos a los usuarios de prueba normales como indica la tabla de resultados esperados. Dé a esos usuarios acceso por ACL al mismo informe de prueba y a los recursos que necesita. Active **Aplicar seguridad de datos** en la configuración del modelo. En este ejemplo se supone que no afectan a la tabla otras políticas de filas, exclusiones de OLS ni filtros del informe.

Para administrar las políticas necesita **Control total** sobre la fuente de datos. Abra **Conexión de datos → Fuentes de base de datos**, haga clic en **⋮** al final de la fila de la fuente de datos, elija **Seguridad de datos** y abra la pestaña **Acceso a filas**. Cree con **Nueva política** las siguientes, siempre con el mismo esquema y la tabla `sales`:

| Nombre de la política | Se aplica a: rol | Regla de acceso | Campo / operador / valor |
| --- | --- | --- | --- |
| North sales | North | Devolver filas coincidentes | `region_code` / es igual a / `NORTH` |
| South sales | South | Devolver filas coincidentes | `region_code` / es igual a / `SOUTH` |
| Executive sales | Executive | Devolver todas las filas | Sin condición |

Escriba los valores de las condiciones en el editor en lugar de pegar una sentencia SQL. Valide las expresiones de las dos políticas con condición y use **Guardar y habilitar** en las tres.

### Resultados esperados

Úselos como criterios de aceptación del ejemplo. Los roles de la tabla son roles de negocio, salvo el que se indica como integrado; en este ejemplo, ninguna otra asignación corresponde a una política.

| Usuario de prueba | Roles que intervienen | Valores esperados de sale_id | Motivo |
| --- | --- | --- | --- |
| north_reader | North | 1, 2 | Condición North |
| south_reader | South | 3 | Condición South |
| regional_reader | North, South | 1, 2, 3 | Las políticas que se aplican se combinan con OR |
| executive_reader | North, Executive | 1, 2, 3, 4 | La excepción con todas las filas prevalece sobre el filtro de filas |
| unassigned_reader | Ningún rol de negocio con política | 1, 2, 3, 4 | No se le aplica ninguna política de filas: un vacío de cobertura |
| administrator_test | Administrator, integrado | 1, 2, 3, 4 | Los administradores no están sujetos a la seguridad de datos |

Los dos últimos resultados son una advertencia, no una prueba de que las regiones estén bien aisladas. No dé a usuarios sin asignar acceso al análisis de producción hasta que esté definido y comprobado qué deben ver.

En el entorno de prueba, desactive también **North sales** y repita la prueba con `north_reader`. Sin otra política de filas que se le aplique, RLS no limita ninguna de las cuatro filas. Vuelva a activar la política y confirme que el resultado son de nuevo las filas 1 y 2.

## Validar el usuario efectivo y después el proceso real

1. Abra **Probar acceso**, seleccione un usuario como **Sujeto simulado** y elija el esquema y la tabla `sales`. Es preferible probar con un usuario y no solo con un rol, para que se resuelvan todos sus roles y su tipo de usuario.
2. Haga clic en **Ejecutar prueba**. Compare con los resultados esperados **Sujeto resuelto**, **Acceso a filas**, **Condición efectiva**, **Visibilidad de campos** y **Políticas en vigor**.
3. Vea una muestra con **Vista previa de datos**. Devuelve hasta 50 filas y no equivale a iniciar sesión como esa persona; una muestra, por sí sola, no demuestra que las filas no deseadas estén excluidas.
4. Inicie sesión con el usuario normal correspondiente y ejecute el informe real. Compruebe tanto las regiones permitidas como las prohibidas, también al borrar o cambiar los filtros del informe.
5. Repítalo después de cambiar los miembros de un rol, el estado de una política, la configuración del modelo o la fuente de datos seleccionada.

**Probar acceso** evalúa solo las políticas activas, no los borradores ni los cambios sin guardar. Si el resultado es **Todas las filas**, o un mensaje de que ninguna política activa afecta a la tabla, contrástelo con el acceso previsto: no confirma que la tabla esté protegida.

## Comprobar la identidad y el alcance en las demás vías de acceso

- **Modelos y agente de IA:** mantenga activada **Aplicar seguridad de datos** en los modelos gobernados. Compare los resultados con el mismo usuario autenticado, el mismo modelo, la misma fuente de datos y las mismas políticas activas. Una prueba correcta de las políticas de la fuente de datos no valida por sí sola el modelo ni el trabajo del agente. Consulte [La seguridad de datos y el agente de IA](/documentation/Datasource/Data-Security/#data-security-and-the-ai-agent). Si una política de objetos oculta una tabla que une el modelo, la unión se conserva y una política de filas sobre esa tabla la sigue limitando, pero sus campos no están disponibles; consulte [Tablas ocultas en la ruta de unión de un modelo](/documentation/Datasource/Data-Security/#hidden-tables-in-a-model-join-path). Si el modelo tiene varias tablas de hechos, consulte también [Modelos con varias tablas de hechos](#models-with-several-fact-tables).
- **Enlaces compartidos:** la [guía de los enlaces compartidos](/documentation/Embedded/Share-link/) describe el acceso con los permisos de datos de quien comparte. No trate un enlace así como RLS por destinatario ni suponga que un visitante anónimo tiene roles propios. Compruebe el modo de compartir y la identidad efectiva antes de distribuirlo.
- **Aplicaciones con informes incrustados, inicio de sesión único y API:** confirme con qué identidad se autentica la solicitud, en qué roles se resuelve y qué fuente de datos y ruta de consulta usa. Una cuenta técnica compartida no es un lector individual. Pruebe cada integración con sus credenciales y solicitudes reales; no deduzca la cobertura de una prueba hecha en un informe ni de un filtro de región o de inquilino que envíe el cliente.

Para editar las políticas en detalle, configurar OLS y resolver problemas, continúe con [Seguridad de datos](/documentation/Datasource/Data-Security/).
