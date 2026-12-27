---
source: 08edbcf25d
title: Usuarios y tipos de usuario
description: Cree e importe usuarios, elija su tipo y sus roles de negocio, desactive cuentas, restablezca contraseñas, elimine usuarios y transfiera sus archivos privados, y sepa qué ocurre tras varias contraseñas incorrectas.
---

Los administradores crean los usuarios y asignan a cada uno un **Tipo de usuario**. El tipo determina las capacidades básicas de la cuenta, no todo su acceso a recursos y datos.

En [Cómo se evalúan los permisos](/documentation/System/Permission-Evaluation-Overview/) se explica cómo se combinan los tipos de usuario, los roles de negocio, las ACL de archivos y carpetas, RLS y OLS, con las reglas en caso de conflicto y consejos de auditoría.

---

## 1. Abrir el formulario de usuario

1. En la navegación izquierda, haga clic en **Usuarios**.
2. En la pestaña **Usuarios**, haga clic en **+** (**Nuevo**) para crear un usuario. Para modificar uno existente, haga clic en su nombre de usuario en la lista.

---

## 2. Completar el formulario

El formulario tiene tres secciones.

**Información de cuenta**

- **Nombre de usuario** (Login name): el nombre único con el que se inicia sesión. No se puede cambiar una vez creado el usuario.
- **Contraseña**: obligatoria al crear un usuario. Al modificarlo, el texto de ayuda del campo dice *Déjelo vacío para conservar la contraseña actual*; escriba un valor solo para restablecerla.
- **Tipo de usuario**: obligatorio. Consulte [Elegir el tipo de usuario](#_3-selecting-a-user-type).
- **Correo electrónico**: obligatorio; se usa para las notificaciones del sistema.
- **Activo**: activado de forma predeterminada. Desactívelo para que la cuenta deje de funcionar sin eliminarla.

**Permisos**

- **Roles comerciales**: opcional. Consulte [Asignar roles de negocio](#_4-assigning-business-roles-optional).
- **Activar AI Agent**: da al usuario acceso al agente de IA. La licencia limita, en **Usuarios de IA**, cuántos usuarios activos pueden tener este interruptor activado; al pasar de ese número aparece *Se alcanzó el límite de usuarios de IA*.

**Perfil**

- **Nombre**, **Móvil**, **Compañía**, **Departamento**, **Título**: opcionales.

---

## 3. Elegir el tipo de usuario

Elija el tipo en la lista desplegable **Tipo de usuario**:

<div align="left"><img src="./images/user-new-user-type-dropdown.png" alt="Lista desplegable Tipo de usuario en el formulario de nuevo usuario, con Lector, Creador y Administrador" width="70%" /></div>

| Tipo de usuario | Qué puede hacer | Usuarios habituales |
|---|---|---|
| **Lector** | Ver el contenido concedido: informes, paneles, archivos y modelos que se comparten con él. No crea ni edita contenido. | Usuarios de negocio, dirección |
| **Creador** | Crear contenido, y editar el propio y aquel sobre el que se le ha concedido edición; las ACL de los recursos compartidos y la seguridad de datos se siguen aplicando. | Analistas de datos, diseñadores de informes |
| **Administrador** | Administrar todo el sistema, incluidos los usuarios, los permisos y la configuración. | Administradores de TI, operadores del sistema |

La pestaña **Tipo de usuario** de la página **Usuarios** muestra los mismos tipos con su ámbito de permiso. Un administrador puede cambiar el tipo en cualquier momento al modificar el usuario.

---

## 4. Asignar roles de negocio (opcional)

- Los **roles de negocio** agrupan a los usuarios por público. El acceso se define al usar esos roles en las ACL de los recursos y en las políticas de seguridad de datos.
- En la evaluación cuentan todos los roles del usuario que vengan al caso. Añadir uno puede ampliar el acceso, y uno restrictivo no deniega sin más lo que conceden los demás. Consulte la [tabla de conflictos](/documentation/System/Permission-Evaluation-Overview/#_5-conflict-reference).

---

## 5. Guardar

Haga clic en **Enviar** para guardar.

---

## 6. Restablecer una contraseña

Los administradores restablecen la contraseña de otro usuario en el formulario de usuario. La propia se cambia con **Cambiar contraseña** en la página [Mi cuenta](/documentation/Console/My-Account/).

1. En la navegación izquierda, haga clic en **Usuarios**.

   <div align="left"><img src="./images/users-nav-entry.png" alt="Entrada Usuarios en la sección Sistema de la navegación izquierda" width="200px" /></div>

2. En la pestaña **Usuarios**, haga clic en el nombre del usuario cuya contraseña quiere restablecer.

   <div align="left"><img src="./images/users-list-login-name.png" alt="Lista de usuarios con el nombre admin como enlace" width="692px" /></div>

3. En el formulario **Editar usuario**, escriba la nueva contraseña en **Contraseña**. El campo está vacío y debajo dice *Déjelo vacío para conservar la contraseña actual*: déjelo así si solo va a cambiar otros campos.

   <div align="left"><img src="./images/user-edit-password-field.png" alt="Formulario Editar usuario con el campo Contraseña vacío y el texto Déjelo vacío para conservar la contraseña actual" width="70%" /></div>

4. Haga clic en **Enviar**.

---

## 7. Importar y exportar usuarios

**Exportar usuarios**, en la pestaña **Usuarios**, descarga `user.xlsx` con una fila por usuario: los marcados o, si no hay ninguno, los que muestra la lista en ese momento según el término de búsqueda y **Solo usuarios activos**. Las columnas son `username`, `password`, `company`, `dept`, `title`, `name`, `dob`, `mobile`, `email`, `enabled`, `ai_enabled`, `description`, `usertype`, `roles`, `create_time` y `update_time`. En una exportación, la columna `password` va siempre vacía.

Para importar, haga clic en **Importar usuarios**. En el cuadro de diálogo, **Descargar plantilla** da un archivo vacío con las columnas que lee la importación; también sirve un archivo exportado. Elija el **Modo de importación**, arrastre un archivo `.xls` o `.xlsx` y haga clic en **Importar usuarios**.

<div align="left"><img src="./images/user-import-dialog.png" alt="Cuadro de diálogo Importar usuarios con los modos Añadir usuarios nuevos y omitir los existentes y Añadir usuarios nuevos y actualizar los existentes, el enlace Descargar plantilla y el área de carga" width="70%" /></div>

| Modo de importación | Nombres de usuario nuevos | Nombres de usuario que ya existen |
| --- | --- | --- |
| **Añadir usuarios nuevos y omitir los existentes** (predeterminado) | Se crean | Se dejan como están (*Omitido, el nombre de usuario ya existe*) |
| **Añadir usuarios nuevos y actualizar los existentes** | Se crean | Se actualizan los campos del perfil que no están vacíos en el archivo y difieren de los de la cuenta: nombre, correo electrónico, compañía, departamento, título, fecha de nacimiento, móvil y descripción |

- Los nombres de usuario se comparan sin distinguir mayúsculas y minúsculas.
- Un usuario nuevo necesita una contraseña en el archivo. Primero se revisa el archivo completo: si a un usuario nuevo le falta la contraseña, a una fila le falta el nombre de usuario o dos filas tienen el mismo, **no** se importa nada, y el mensaje indica las filas o los usuarios que hay que corregir.
- Una actualización nunca cambia contraseñas, tipos de usuario, roles, **Activo** ni **Activar AI Agent**. Eso se cambia en el formulario de usuario o con las acciones por lotes de la lista.
- Cada usuario nuevo ocupa una plaza. Una fila que superaría la licencia falla por sí sola; las anteriores quedan importadas.
- Si el correo electrónico ya es de otra cuenta, esa fila falla (*El correo electrónico pertenece a otra cuenta*).

Al terminar, el cuadro de diálogo muestra un resumen, *Creados: 12, actualizados: 3, omitidos: 40, fallidos: 1*, y el resultado de cada fila con su número: **Creado**, **Actualizado:** con los campos modificados, **Omitido** o el motivo del error. La importación queda en el [registro de auditoría](/documentation/System/Audit-Log/) como **Importar usuarios**, con las cuatro cifras.

---

## 8. Desactivar cuentas

Desactive **Activo** en el formulario de usuario, o seleccione varios usuarios y use la acción por lotes de la barra de herramientas de la lista. **Solo usuarios activos**, encima de la lista, oculta las cuentas desactivadas.

- La sesión de una cuenta desactivada se cierra con su siguiente solicitud: una pestaña abierta del navegador, un informe incrustado o un cliente de la API dejan de funcionar de inmediato, sin esperar a que venza la sesión. Lo mismo ocurre con una cuenta eliminada.
- Las cuentas desactivadas no ocupan plaza, así que desactivar es la forma de liberar una. Al activar una cuenta se vuelve a ocupar. Si no queda ninguna, la lista dice por qué: *No quedan plazas de creador*, *No quedan plazas de lector ni plazas de creador disponibles* (los lectores pueden usar plazas de creador libres) o *No se pueden añadir plazas durante el período de gracia de la licencia*. En una acción por lotes se muestra *Correctos: 8, fallidos: 2*. Consulte [Plazas y funciones](/documentation/System/License/#_5-seats-and-features).
- Una cuenta desactivada conserva sus archivos privados. Para dárselos a un compañero, consulte [Transferir el contenido de un usuario desactivado](#handing-over-content-of-a-disabled-user).

---

## 9. Eliminar usuarios y transferir su contenido privado

Los administradores no pueden abrir las carpetas **Personal** de otros usuarios. Lo que alguien guardaba ahí se resuelve al eliminar la cuenta o, si está desactivada, con **Transferir contenido privado**.

### Eliminar un usuario

Haga clic en **Eliminar** en el menú de la fila del usuario, o seleccione varios y use **Eliminación por lotes**. La cuenta `admin` no se puede eliminar. La eliminación de una cuenta no se puede deshacer.

Si la carpeta privada del usuario contiene archivos, la confirmación pregunta qué hacer con ellos (*… tiene n archivos en su carpeta privada. ¿Qué hacer con ellos?*):

<div align="left"><img src="./images/users-delete-private-files.png" alt="Confirmación para eliminar definitivamente a demo, que tiene 15 archivos en su carpeta privada: transferirlos a admin, en una carpeta con el nombre de demo dentro de su carpeta privada y con los permisos, o eliminarlos también, es decir, moverlos a la papelera de quien elimina, donde se pueden restaurar" width="520px" /></div>

| Opción | Qué ocurre |
| --- | --- |
| **Transferir a** un usuario (de forma predeterminada, usted) | Todo lo que hay en la carpeta privada, salvo la papelera del usuario, pasa a una carpeta nueva dentro de la carpeta privada del destinatario, llamada *De demo* (el nombre se escribe en el idioma de su interfaz). El destinatario pasa a ser el propietario y recibe los permisos que el usuario eliminado tenía sobre esos archivos. Los permisos concedidos a otras personas se mantienen, así que los informes que el usuario había compartido se siguen abriendo. Si se eliminan varios usuarios, hay una carpeta para cada uno. |
| **Eliminarlos también** | Los archivos pasan a la papelera de **usted**, donde los puede restaurar. |

El destinatario tiene que ser un usuario activo que no se esté eliminando a la vez. Una carpeta privada sin archivos se elimina sin preguntar. Después, la carpeta privada del usuario y su propia papelera se eliminan de forma definitiva; si más adelante se crea otra cuenta con el mismo nombre de usuario, empieza vacía.

### Transferir el contenido de un usuario desactivado

Una cuenta desactivada conserva su carpeta privada. Para dar el contenido a otra persona, por ejemplo cuando alguien se va pero la cuenta debe seguir por la auditoría, abra el menú de la fila del usuario › **Transferir contenido privado**, elija el **Destinatario** y haga clic en **Transferir**. Los archivos se mueven como se acaba de describir y la cuenta queda como está. La acción se ofrece solo para usuarios desactivados, porque los activos administran su propia carpeta. Si la carpeta está vacía, Datafor lo indica en lugar de abrir el cuadro de diálogo.

Las eliminaciones y las transferencias quedan en el [registro de auditoría](/documentation/System/Audit-Log/) como **Eliminar usuario** y **Transferir contenido privado**, con el destinatario, el número de archivos y la carpeta nueva.

---

## 10. Contraseñas incorrectas

Tras 10 contraseñas incorrectas de una misma cuenta en 15 minutos, la página de inicio de sesión rechaza esa cuenta durante 15 minutos, aunque la contraseña sea la correcta: *Too many failed sign-in attempts. The account is locked for now; try again in … minutes*. A las demás cuentas no les afecta, y seguir intentándolo durante el bloqueo no lo alarga. Un inicio de sesión correcto pone el contador a cero; al reiniciar el servidor desaparecen todos los bloqueos.

Los intentos quedan en el registro de auditoría como inicios de sesión fallidos, y los que se hacen durante el bloqueo, con el motivo **Cuenta bloqueada**. Restablecer la contraseña no levanta el bloqueo: solo queda esperar o reiniciar el servidor. El bloqueo vale para la página de inicio de sesión, no para la autenticación básica de las llamadas a la API.
