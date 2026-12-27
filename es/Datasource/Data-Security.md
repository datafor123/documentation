---
source: 24086ba2f2
title: Seguridad de datos
description: Configure el acceso a filas, tablas y columnas de una fuente de datos y compruebe después el acceso efectivo de cada sujeto.
---

# Seguridad de datos

La seguridad de datos se configura en una fuente de datos y controla qué puede consultar en ella quien ya tiene acceso.

Para entender cómo se combinan estas políticas con los tipos de usuario, los roles de negocio y los permisos de archivos y carpetas, lea [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/). Ahí están las reglas en caso de conflicto, diseños de acceso, la solución de problemas y consejos para auditar los cambios de permisos.

| Necesidad | Use |
| --- | --- |
| Devolver solo los registros permitidos | **Acceso a filas** (seguridad a nivel de fila, RLS) |
| Ocultar tablas, vistas o columnas | **Acceso a tablas y columnas** (seguridad a nivel de objeto, OLS) |
| Comprobar el resultado combinado para un usuario, un rol o un tipo de usuario | **Probar acceso** |
| Controlar quién puede abrir o administrar una fuente de datos, un modelo o un informe | [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), no la seguridad de datos |

Cada política vale solo para la fuente de datos en la que se crea; las demás necesitan las suyas. Tampoco da acceso al contenido.

> **Acceso predeterminado:** a un sujeto al que ninguna política activa limita un objeto, la seguridad de datos no le pone ninguna restricción: su acceso a filas es **Todas las filas** y ve todos los campos no excluidos. Prepare políticas que cubran a todos, en lugar de contar con que a quien no le corresponde ninguna se le deniega el acceso.

## Antes de empezar

- Para administrar las políticas de una fuente de datos necesita **Control total** sobre ella.
- Cree o identifique los usuarios, roles o tipos de usuario a los que se aplicarán. Para las reglas de negocio comunes son preferibles los roles.
- Haga las comprobaciones con un usuario normal. Los roles integrados **SuperUser** y **Administrator** no están sujetos a la seguridad de datos.

## Abrir la seguridad de datos

1. Abra **Conexión de datos** (Data sources) en la navegación izquierda, en la pestaña **Fuentes de base de datos** o **Conjuntos de datos de archivo**.
2. Haga clic en **⋮**, al final de la fila de la conexión o arriba a la derecha en su página, y elija **Seguridad de datos**.
3. Use **Acceso a filas**, **Acceso a tablas y columnas** o **Probar acceso**.

<div align="left"><img src="./images/data-security-overview.png" alt="Pantalla Seguridad de datos con las pestañas Acceso a filas, Acceso a tablas y columnas y Probar acceso" width="100%" /></div>

## Configurar el acceso a filas

Una política de filas se aplica exactamente a un esquema y a una tabla o vista.

1. En **Acceso a filas**, haga clic en **Nueva política**.
2. Escriba un **Nombre de la política** que diga a quién y a qué se aplica, como `US customers - sales team`.
3. En **Se aplica a**, seleccione uno o varios usuarios, roles o tipos de usuario.
4. Seleccione el **Esquema** y la **Tabla o vista**.
5. Elija la regla de acceso:
   - **Devolver filas coincidentes**: se definen una o varias condiciones.
   - **Devolver todas las filas**: crea una excepción explícita, con todas las filas de la tabla para los sujetos seleccionados.
6. Para las filas coincidentes, seleccione un campo, un operador y un valor. Los operadores disponibles dependen del tipo del campo. Escriba el valor, elija de la lista uno de los que ya tiene el campo o elija una **variable del sistema** (consulte [Usar variables del sistema en una condición](#use-system-variables-in-a-condition)). Combine las condiciones con **Todas (AND)** o **Cualquiera (OR)** y añada grupos si la regla necesita una lógica anidada.
7. Revise la **Condición efectiva** y haga clic en **Validar expresión**.
8. Haga clic en **Guardar borrador** para dejar la política inactiva, o en **Guardar y habilitar** para aplicarla.

Elija el ámbito antes de definir las condiciones: al cambiar el esquema o la tabla se borran las que haya.

<div align="left"><img src="./images/data-security-row-policy.png" alt="Editor de una política de acceso a filas con la condición COUNTRY igual a USA" width="100%" /></div>

### Usar variables del sistema en una condición

El valor de una condición puede ser una **variable del sistema** en lugar de un valor fijo. La variable se vincula al usuario que ejecuta la consulta, así que una sola política, como `OWNER = Current user name`, sirve para todos los usuarios a los que se aplica, y sigue sirviendo cuando alguien entra en un rol o sale de él.

| Variable | Token guardado en la condición | Valor al ejecutar la consulta | Operadores |
| --- | --- | --- | --- |
| Nombre del usuario actual | `#{system.username}` | El nombre de inicio de sesión del usuario con la sesión iniciada | `=`, `!=`, `in`, `not in` |
| Roles del usuario actual | `#{system.business-roles-array}` | Los roles de negocio del usuario. No incluye los tipos de usuario (Administrator, SYS_Reader, SYS_Creator) ni los roles de plataforma Authenticated y Anonymous | `in`, `not in` |

Para usarlas, abra la lista de valores de una condición y elija una entrada de **Variables del sistema**. La lista ofrece solo las que admite el operador seleccionado; debajo, en **Valores del campo**, están los que ya tiene el campo. También se puede escribir el token; la forma antigua `${system.…}` se convierte en `#{system.…}`.

<div align="left"><img src="./images/data-security-variable-picker.png" alt="Lista de valores de una condición sobre store_manager, con Nombre del usuario actual en Variables del sistema y los nombres de gerentes de tienda existentes en Valores del campo" width="100%" /></div>

La variable seleccionada lleva la marca *ƒ* para que no se confunda con un texto fijo. **Condición efectiva** muestra el token guardado, aquí `("store_manager" = #{system.username})`, y una nota de que se vincula al usuario con la sesión iniciada al ejecutar la consulta.

<div align="left"><img src="./images/data-security-variable-condition.png" alt="Condición en la que store_manager es igual a Nombre del usuario actual, con el token guardado en Condición efectiva" width="100%" /></div>

Reglas y límites:

- Las variables valen para campos de texto y para los operadores de la tabla. El editor las ofrece solo donde se pueden usar y señala cualquier otra combinación antes de que se guarde la política.
- Un valor fijo no puede contener las secuencias `#{`, `${`, `$?{` ni `@{`. El motor de consultas sustituye los tokens como texto, de modo que un valor así se reescribiría al ejecutar la consulta.
- **Validar expresión** ejecuta la condición con su propia cuenta en el lugar de la variable. El servidor rechaza las variables desconocidas, los tokens entre comillas y la forma `${…}`.
- **Probar acceso** muestra la condición resuelta para el sujeto simulado y, debajo, la expresión guardada. Si el sujeto es un rol o un tipo de usuario, la variable del nombre de usuario queda sin resolver y **Vista previa de datos** no está disponible; para ver filas, simule un usuario.
- Los valores se vinculan al ejecutar la consulta, no al guardar la política. Si se cambia el nombre de un usuario o los miembros de un rol, cambian las filas que devuelve la política.

### Cómo se combinan las políticas de filas

- Las condiciones de una misma política siguen la estructura **AND/OR** elegida.
- Las políticas de filas activas que se aplican al mismo sujeto y a la misma tabla física se combinan con **OR**. El resultado es la unión más permisiva.
- Una política **Devolver todas las filas** que se aplique al sujeto quita el filtro de filas de esa tabla. No hace visible un objeto que oculta una política de tablas o columnas.
- Sin ninguna política de filas activa que se le aplique, el sujeto recibe **Todas las filas**.

Antes de añadir una excepción con todas las filas, revise todos los roles de los usuarios afectados. Una sola política permisiva puede anular otras más restrictivas sobre la misma tabla.

## Configurar el acceso a tablas y columnas

Una política de tablas y columnas se aplica a un esquema y puede incluir varias tablas, vistas o columnas sueltas.

1. En **Acceso a tablas y columnas**, haga clic en **Nueva política**.
2. Escriba un **Nombre de la política** y seleccione los usuarios, roles o tipos de usuario en **Se aplica a**.
3. Seleccione el **Esquema**.
4. Elija la regla de acceso en el editor:
   - **Los sujetos seleccionados no pueden ver**: excluye a los usuarios seleccionados de forma expresa. Con roles y tipos de usuario, el resultado depende de todos los roles de la persona, como se explica más abajo; no dé por hecho que el objeto se oculta con que coincida uno de los roles seleccionados.
   - **Solo los sujetos seleccionados pueden ver**: dentro de esta política, los usuarios seleccionados y los que tengan un rol o tipo de usuario seleccionado siguen pudiendo ver los objetos; los demás quedan excluidos. Otra política puede excluir el mismo objeto.
5. Seleccione tablas o vistas completas, o despliéguelas y seleccione columnas sueltas. En una misma tabla no se pueden combinar la selección completa y la de columnas. Confirme el resultado en **Objetos seleccionados**.
6. Haga clic en **Guardar borrador** o en **Guardar y habilitar**.
7. Antes de confiar en la política, use **Probar acceso** con un sujeto que deba ver los objetos y con otro que no.

Al cambiar el esquema se borra la selección de objetos.

<div align="left"><img src="./images/data-security-table-column-policy.png" alt="Editor de una política de acceso a tablas y columnas con los modos de visibilidad y el árbol de objetos" width="100%" /></div>

Si se aplican varias políticas de objetos, sus exclusiones se acumulan. No dé por hecho que lo que permite una política anula lo que excluye otra: compruebe el número final de campos y la lista de campos ocultos en **Probar acceso**.

> **Precaución al excluir por roles:** en una política que solo deniega, **Los sujetos seleccionados no pueden ver**, el evaluador actual excluye por roles únicamente si la lista de roles resueltos del sujeto no está vacía y todos ellos están seleccionados para la exclusión. Esa lista incluye el tipo de usuario. Basta un rol o tipo de usuario sin seleccionar para que un objeto siga visible con esta política. Para dar acceso a objetos sensibles solo a determinadas personas, es preferible **Solo los sujetos seleccionados pueden ver**; pruébelo con usuarios reales y no solo con roles sueltos. Hay un ejemplo en [Evaluación de OLS](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions).

### Tablas ocultas en la ruta de unión de un modelo

Es frecuente que un modelo de análisis llegue a una tabla a través de otra. En un modelo en copo de nieve, la tabla de hechos `sales_fact` se une a `product`, y `product` a `product_class`. Si una política oculta a un sujeto toda la tabla intermedia:

- Se quitan los campos de la tabla oculta, y su dimensión deja de aparecer en el modelo que consulta ese sujeto. Un gráfico con esos campos muestra el error **¡Nivel o medida requerida no encontrada!**
- La ruta de unión se conserva, así que siguen disponibles las tablas a las que se llega a través de la oculta. Un gráfico agrupado por `product_class` sigue devolviendo datos, y la consulta sigue pasando por `product`.
- La tabla oculta sirve solo para la unión. Sus campos no aparecen en el modelo, y una política de filas sobre ella sigue limitando las filas que aporta la unión. Las columnas clave de la unión se pueden seguir nombrando en MDX escrito a mano, así que ocultar una tabla no basta para proteger los valores de sus claves.
- También se conserva como unión oculta una tabla que no está en ninguna ruta, como `store`, a la que solo se une `sales_fact`, si el sujeto tiene una política de filas sobre ella. La condición de filas sigue limitando los datos de hechos, mientras que la dimensión y los atributos de la tabla se quitan como en el primer punto. Antes de la versión 10.00, ocultar una tabla así eliminaba la unión y, con ella, el filtro de filas, y el sujeto veía todas las filas.

![Con product y store ocultas para un sujeto, un gráfico con un campo de product falla con ¡Nivel o medida requerida no encontrada!, un gráfico agrupado por product_class sigue devolviendo datos a través de product, una política de filas sobre product sigue limitando las filas unidas y una sobre store sigue filtrando sales_fact. Un modelo en un formato anterior rechaza el caso de store con DATA_POLICY_CONFLICT](./images/hidden-table-join-path.svg)

Por tanto, ocultar una tabla de la ruta no oculta las que hay detrás. Para quitar del modelo una dimensión a un sujeto, oculte la tabla de esa dimensión.

Esto vale para los modelos de análisis guardados con el modelador actual. Un modelo en un formato anterior no puede conservar una tabla oculta por su política de filas. En lugar de devolver datos sin filtrar, rechaza la consulta con:

```text
DATA_POLICY_CONFLICT: tables … are hidden by an object policy but also carry a row policy for the current user; this model format cannot apply both. Remove one of the policies or resave the model in the current format.
```

Abra el modelo en el modelador y guárdelo, o elimine una de las dos políticas. Si un modelo antiguo falla de otra forma después de ocultar una tabla, ábralo también en el modelador y guárdelo de nuevo.

## Probar el acceso efectivo

Use **Probar acceso** después de cada cambio en una política activa. Evalúa las políticas activas sin modificarlas; no tiene en cuenta los cambios sin guardar ni los borradores inactivos.

1. Seleccione un **Sujeto simulado**. Si es un usuario, se resuelven también sus roles efectivos y su tipo de usuario.
2. Seleccione un **Esquema** y al menos una **Tabla o vista**.
3. Haga clic en **Ejecutar prueba**.
4. Revise:
   - **Sujeto resuelto**, roles efectivos y tipo de usuario.
   - **Acceso a filas** y la **Condición efectiva** generada.
   - **Visibilidad de campos**, con el número de campos visibles y el total, y los campos ocultos.
   - **Políticas en vigor**.
5. Con **Vista previa de datos** puede ver una muestra de hasta 50 filas. La vista previa usa la decisión de acceso simulada, pero no equivale a iniciar sesión como esa persona; compruebe el proceso completo con el usuario real. Si la propia tabla está bloqueada, no está disponible.

<div align="left"><img src="./images/data-security-test-result.png" alt="Resultado de Probar acceso con los roles resueltos, Todas las filas, la visibilidad de campos y ninguna política coincidente" width="100%" /></div>

El mensaje **Las tablas seleccionadas no se ven afectadas por ninguna política activa** significa que la seguridad de datos no limita esa selección. No confirma que la tabla esté protegida.

## Borradores y políticas existentes

- **Guardar borrador** guarda una política inactiva. Los borradores no afectan a las consultas.
- **Guardar y habilitar** guarda y activa una política nueva. Las expresiones de filas se validan antes de guardarlas o activarlas.
- El interruptor **Habilitar** de la lista activa o desactiva una política existente. Al desactivarla se conserva, pero deja de contar para el acceso efectivo.
- Para modificar una política, haga clic en su nombre. Para eliminarla, use el menú de acciones de su fila; una vez confirmada, la eliminación es definitiva.
- En una lista larga, busque y filtre por estado de la política, esquema o sujeto.

## La seguridad de datos y el agente de IA

En los modelos de análisis actuales, si la opción **Aplicar seguridad de datos** está activada en la configuración del modelo, las consultas del agente de IA pasan por la seguridad de datos con el contexto autenticado de consulta y metadatos del usuario.

- Mantenga activada **Aplicar seguridad de datos** en los modelos gobernados.
- Haga la prueba con el mismo usuario, no administrador, que va a usar el agente.
- El perfil de LLM seleccionado no da acceso a los datos ni puede relajar RLS u OLS.
- Si un resultado del agente difiere del de un informe, compruebe que ambos usan el mismo modelo, la misma fuente de datos, el mismo usuario y las mismas políticas activas.

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Un usuario ve filas de más | Si la política está activa, a quién se aplica, todos los roles efectivos, el ámbito de tabla y si se le aplica alguna política **Devolver todas las filas** |
| Un usuario no ve ninguna fila | Campo, operador, tipo del valor, condición generada y validación de la expresión |
| Una condición con una variable del sistema no devuelve filas | Compare los valores de la columna con el nombre de inicio de sesión o los nombres de rol exactos, incluidas mayúsculas y ortografía. Use **Probar acceso** con un usuario como sujeto para ver la condición resuelta |
| **Validar expresión** rechaza una variable | Elija la variable en la lista **Variables del sistema** para que el token `#{system.…}` se escriba sin comillas; no la incluya en un texto más largo ni use la forma `${…}` |
| Falta una tabla o una columna | Todas las políticas de tablas y columnas activas: sus exclusiones se acumulan |
| Un gráfico muestra **¡Nivel o medida requerida no encontrada!** a algunos usuarios | El gráfico usa un campo de una tabla o columna que oculta una política de objetos. Use **Probar acceso** con ese usuario y compare **Visibilidad de campos** con los campos que necesita el gráfico |
| Una consulta falla con `DATA_POLICY_CONFLICT` | El modelo está en un formato anterior, y una tabla oculta para el usuario tiene además una política de filas que se le aplica. Guarde el modelo en el modelador o elimine una de las políticas. Consulte [Tablas ocultas en la ruta de unión de un modelo](#hidden-tables-in-a-model-join-path) |
| Una política guardada no tiene efecto | Que esté activa y aparezca en **Políticas en vigor**, en **Probar acceso** |
| Un administrador lo sigue viendo todo | Haga la prueba con una cuenta que no sea de administrador: los roles de administrador y SuperUser no están sujetos a la seguridad de datos |
| El acceso del agente no coincide con la prueba | **Aplicar seguridad de datos**, el modelo y la fuente de datos seleccionados, el usuario y qué políticas están activas |

## Temas relacionados

- [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/)
- [Seguridad a nivel de fila en los análisis](/documentation/Datasource/Row-Level-Security-in-Analytics/)
- [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/)
- [Usuarios y tipos de usuario](/documentation/System/Users/)
- [Configuración de LLM](/documentation/AI-Agent/LLM-Configuration/)
