---
source: ad24ca69df
title: Autenticación LDAP
description: Configure en la página Inicio de sesión único la entrada en Datafor con la cuenta del directorio LDAP.
---

LDAP se configura en **Configuraciones › Acceso e integración › Inicio de sesión único**. En la [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/) se describen la página, los demás métodos y los ajustes de **Usuarios nuevos**.

<div align="left"><img src="./images/settings-sso.png" alt="Página Inicio de sesión único con la tarjeta LDAP seleccionada y, debajo, los ajustes del servidor LDAP" width="80%" /></div>

## 1. Configuración de LDAP

Seleccione la tarjeta **LDAP** (*Inicio de sesión con una cuenta de directorio y contraseña*). Los campos marcados con * son obligatorios mientras **Activar** está activado.

| Sección | Campo | Qué indicar | Observaciones |
| --- | --- | --- | --- |
| Servidor | **Activar** | Actívelo para usar el inicio de sesión con LDAP. | Hágalo antes de modificar los demás campos. |
| Servidor | **URL de LDAP** * | Dirección del servidor de directorio, con protocolo y puerto, por ejemplo `ldap://127.0.0.1:389` o una dirección `ldaps://`. | Mientras está vacío, la tarjeta muestra **Sin configurar**. |
| Servidor | **Fábrica de contexto (JNDI)** * | `com.sun.jndi.ldap.LdapCtxFactory` | Es la única opción y está seleccionada de forma predeterminada. |
| Autenticación | **Método de autenticación** * | **Autenticación simple** o **Autenticación anónima**. | |
| Autenticación | **DN de enlace** | DN de la cuenta con la que Datafor se conecta al directorio, por ejemplo `cn=admin,dc=example,dc=com`. | |
| Autenticación | **Contraseña de enlace** | Contraseña de la cuenta de **DN de enlace**. | |
| Usuarios nuevos | **Patrón de DN de usuario** * | Plantilla con la que se forma el DN de un usuario a partir del nombre escrito al iniciar sesión, por ejemplo `cn=${username},dc=example,dc=com`. | `${username}` se sustituye por el nombre de inicio de sesión. |
| Usuarios nuevos | **Crear usuarios en el primer inicio de sesión** | Selecciónelo para crear automáticamente el usuario de Datafor la primera vez que alguien del directorio inicia sesión. | |
| Usuarios nuevos | **Tipo de usuario predeterminado** | Tipo de los usuarios que se crean así, por ejemplo `Reader`. | Solo está disponible si se selecciona **Crear usuarios en el primer inicio de sesión**. |
| Usuarios nuevos | **Rol predeterminado** | Uno o varios roles para los usuarios que se crean así. | Igual que el anterior. |

## 2. Probar y guardar

1. Haga clic en **Probar conexión**, al final de los ajustes de **Autenticación**, para comprobar la conexión con el servidor LDAP con los valores que hay en el formulario; no hace falta guardar antes. El botón solo está disponible con **Activar** activado. Si todo está bien, aparece **Validación exitosa**; si no, se muestra el error.
2. Haga clic en **Guardar** en la barra que aparece en la parte inferior al cambiar algo; **Descartar** anula los cambios.

- Para dejar de usar LDAP, desactive **Activar** y haga clic en **Guardar**. Con **Activar** desactivado, Datafor guarda sin comprobar los campos obligatorios.
- Si al guardar no está seleccionado **Crear usuarios en el primer inicio de sesión**, se borran también **Tipo de usuario predeterminado** y **Rol predeterminado**.

## 3. Qué ocurre al iniciar sesión

El usuario escribe en la página de inicio de sesión de Datafor su nombre y su contraseña del directorio. Datafor forma el DN con **Patrón de DN de usuario** y se enlaza al directorio con ese DN y la contraseña escrita, según el **Método de autenticación**. Después:

- **Los permisos los decide la cuenta de Datafor.** Datafor busca al usuario con el mismo nombre de inicio de sesión en el inquilino al que pertenece la página, y le da el tipo de usuario y los roles de esa cuenta. Los roles no se leen del directorio. Cada inquilino usa su propia configuración de LDAP y sus propias cuentas.
- **Una cuenta desactivada se rechaza**, aunque el directorio acepte la contraseña.
- **Quien no tiene cuenta en Datafor** la obtiene si está seleccionado **Crear usuarios en el primer inicio de sesión**, con el **Tipo de usuario predeterminado** y el **Rol predeterminado**. Desde la versión 11.00, esa cuenta no guarda la contraseña del directorio como contraseña de Datafor: recibe una aleatoria, así que la persona solo entra con LDAP. Sin la creación automática, el inicio de sesión falla; cree antes la cuenta con el mismo nombre de inicio de sesión.
- **Si el directorio rechaza la contraseña**, Datafor prueba con la contraseña de Datafor de la propia cuenta. Por eso, las cuentas creadas en Datafor, como `admin`, pueden seguir entrando con ella.
- **La autenticación anónima** no puede confirmar una contraseña, así que el inicio de sesión con LDAP se rechaza mientras esté seleccionada. Para iniciar sesión, use **Autenticación simple**.

## 4. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| **Probar conexión** no llega al servidor | **URL de LDAP**, puerto o protocolo incorrectos, o un firewall en el camino | Revise la dirección y que el servidor de Datafor llegue al puerto del directorio. |
| **Probar conexión** muestra un error de autenticación | **DN de enlace** o **Contraseña de enlace** incorrectos, o el **Método de autenticación** no es el adecuado | Revise la cuenta de enlace o, si el directorio lo admite, use **Autenticación anónima**. |
| Los usuarios no pueden iniciar sesión | **Patrón de DN de usuario** no corresponde a la estructura del directorio | Compare el patrón con el DN de un usuario real del directorio. |
| No se crea el usuario de Datafor en el primer inicio de sesión | **Crear usuarios en el primer inicio de sesión** está desactivado | Selecciónelo, defina **Tipo de usuario predeterminado** y **Rol predeterminado** y guarde. |
| Se rechaza a un usuario del directorio aunque la contraseña es correcta | La cuenta de Datafor está desactivada, o el **Método de autenticación** es **Autenticación anónima** | Active la cuenta en la página **Usuarios** o cambie a **Autenticación simple**. |
| Una cuenta creada en el primer inicio de sesión con LDAP no puede entrar con contraseña después de desactivar LDAP | Esas cuentas no tienen una contraseña de Datafor que se pueda usar | Defina una contraseña para el usuario en la página **Usuarios**. |
