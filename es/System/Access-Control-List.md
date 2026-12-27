---
source: 61dd2b21ce
title: Lista de control de acceso (ACL)
description: Conceda Leer, Editar, Eliminar o Control total sobre fuentes de datos, modelos, informes y carpetas a usuarios, roles y tipos de usuario, y compruebe qué permisos les faltan todavía.
---
# Lista de control de acceso (ACL)

Una **ACL (lista de control de acceso)** determina qué usuarios, roles y tipos de usuario pueden leer, editar o eliminar informes, fuentes de datos, modelos y carpetas.

La relación completa entre tipos de usuario, roles de negocio, ACL, RLS y OLS está en [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/). Un permiso de la ACL no sustituye a las políticas de datos, y un permiso sin marcar no es una denegación expresa que anule otro permiso que también corresponda al usuario.

## 1. Qué es una ACL

Una ACL define los derechos de acceso a un recurso, que en Datafor puede ser una fuente de datos, un modelo, un informe o una carpeta. Los asignan los administradores y los usuarios con **Control total** sobre el recurso, con estos niveles:

- **Leer**: ver el contenido del recurso.
- **Editar**: modificar el recurso, pero no eliminarlo.
- **Eliminar**: eliminar el recurso (moverlo a la papelera), además de leerlo y editarlo.
- **Control total**: todo lo anterior y administrar los permisos de otros usuarios o roles sobre el recurso.

Para eliminar un informe, una carpeta o un modelo de análisis hace falta **Eliminar** o **Control total**, concedido al usuario, a uno de sus roles, a su tipo de usuario o a Authenticated, directamente o heredado de la carpeta. Con **Editar** sobre una carpeta no se pueden eliminar los informes que contiene. Si se eliminan varios informes o carpetas a la vez y en uno falta ese permiso, no se elimina ninguno. Consulte [Para eliminar hace falta Eliminar o Control total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control).

## 2. Conceder permisos a usuarios y roles

Los permisos se conceden a usuarios concretos, a roles de negocio (los recibe cada miembro) y a tipos de usuario.

### 2.1 Asignar permisos

Los permisos sobre un recurso, ya sea un informe, una fuente de datos o un modelo, se conceden a usuarios, roles o tipos de usuario. Un informe o una subcarpeta con **Heredar de los padres** activado usa los permisos de su carpeta superior y no necesita permisos propios (consulte [Herencia de permisos](#_4-permission-inheritance)). Pasos:

1. En **Público**, o en otra carpeta que administre, abra el menú de la fila del informe o la carpeta y haga clic en **Permisos**.

   <div align="left"><img src="./images/acl-row-menu-permissions.png" alt="Menú de acciones de un informe en Público, con Permisos resaltado" width="520px" /></div>

2. En **Agregar objetos autorizados** (Add principals), busque usuarios, roles o tipos de usuario; con **Usuarios**, **Roles** o **Tipo de usuario** se acotan los resultados. Marque los que necesite, elija el **Permiso inicial** y haga clic en **Agregar**. Los que ya tienen permisos asignados muestran **Agregado**.

   <div align="left"><img src="./images/acl-add-principals-user-type.png" alt="Agregar objetos autorizados filtrado por Tipo de usuario, con el permiso inicial Leer y el botón Agregar; Administrador aparece como Agregado" width="684px" /></div>

3. En **Objetos autorizados**, defina **Leer**, **Editar**, **Eliminar** y **Control total** en cada fila. Para cambiar varias filas a la vez, selecciónelas, elija un nivel en **Autorización por lotes** y haga clic en **Aplicar**. Con **Eliminar** en una fila, o con **Quitar seleccionados**, se retiran los permisos. Las filas con **Bloqueado**, como la del tipo de usuario Administrador, no se pueden cambiar.

   <div align="left"><img src="./images/acl-permissions-dialog.png" alt="Cuadro de diálogo Permisos con Heredar de los padres, Agregar objetos autorizados y Objetos autorizados con Leer, Editar, Eliminar y Control total" width="90%" /></div>

4. Haga clic en **Guardar**.

5. Si aparece el aviso **Permisos guardados**, a alguno de los usuarios o roles les falta **Leer** sobre algo de lo que depende el contenido: la fuente de datos del modelo concedido, o los modelos y fuentes de datos que usa el informe o la carpeta. Conceda ese acceso en las listas **Modelos** y **Conexión de datos** y haga clic en **Entendido**. El aviso no cambia ningún permiso. La misma comprobación se hace después de guardar **Permisos de modelo** y **Permisos de archivo** en las pestañas **Usuarios** y **Roles** de la página **Usuarios**. Consulte [Comprobar qué les falta a quienes reciben el permiso](/documentation/System/Permission-Evaluation-Overview/#check-what-grantees-still-need).

### 2.2 Permisos por tipo de usuario

Datafor tiene tres tipos de usuario (consulte [Usuarios y tipos de usuario](/documentation/System/Users/)):

- **Lector**: ve el contenido que se le concede, pero no crea ni modifica nada.
- **Creador**: crea informes, modelos y otros contenidos, y edita los propios y los que se le conceden.
- **Administrador**: tiene control total sobre todos los recursos, incluida la administración de permisos.

Lo que se concede a un tipo de usuario vale para todos los usuarios de ese tipo. Por ejemplo, con **Leer** sobre una carpeta para **Lector**, todos los lectores la pueden abrir. Al tipo de usuario **Lector** y a los usuarios lectores solo se les puede conceder **Leer**.


## 3. Permisos de carpetas e informes

No todas las carpetas e informes admiten permisos:

- **Carpetas privadas**: los informes y carpetas que contienen no se pueden compartir con otros usuarios o roles.
- **Carpetas públicas**: solo a los informes y subcarpetas que están en ellas se les puede dar acceso a otros usuarios o roles.

## 4. Herencia de permisos

Los informes y subcarpetas con **Heredar de los padres** activado usan la ACL efectiva de su carpeta superior. Si esta también hereda, vale la ACL más cercana de la cadena que no hereda. Al desactivar la herencia, el recurso pasa a usar sus propias entradas; no se añade una denegación local a los permisos de la carpeta superior. Los cambios en una carpeta afectan a los elementos que siguen heredando de ella, no a los que tienen su propia ACL.

Al activar **Heredar de los padres** se borran las entradas propias del elemento. Antes, Datafor pide confirmación en el cuadro de diálogo **Heredar permisos del superior**: *Se borrarán los objetos autorizados existentes en este nodo.* Haga clic en **Continuar herencia** y después en **Guardar**; el elemento queda sin entradas propias. Para volver a darle permisos propios, desactive **Heredar de los padres** y añada de nuevo las entradas.

Cómo se combinan los permisos, qué se comprueba en las operaciones con carpetas y qué excepciones tienen el propietario y los administradores se explica en [ACL de archivos y carpetas](/documentation/System/Permission-Evaluation-Overview/#_2-file-and-folder-acls-grants-and-inheritance).

<div align="left"><img src="./images/acl-inherit-parent-confirm.png" alt="Confirmación Heredar permisos del superior, con Cancelar y Continuar herencia" width="440px" /></div>

## 5. Ver los permisos

En la página **Usuarios**, en la pestaña **Usuarios**, **Roles** o **Tipo de usuario**, abra el menú de una fila y haga clic en **Detalles** para ver a qué tiene acceso ese usuario, rol o tipo de usuario. Los detalles se reparten en las pestañas **Información personal**, **Permisos de archivo**, **Permisos de modelo** y **Conexiones**.

<div align="left"><img src="./images/user-type-row-menu-details.png" alt="Pestaña Tipo de usuario con el menú de la fila de Creador abierto: Permisos de archivo, Permisos de modelo, Copiar permisos a y Detalles" width="90%" /></div>

Cada pestaña de permisos muestra los elementos concedidos con sus derechos (Leer, Editar, Eliminar, Control total).

<div align="left"><img src="./images/user-type-details-file-permissions.png" alt="Detalles del tipo de usuario Creador, pestaña Permisos de archivo, con Leer sobre Público" width="80%" /></div>
