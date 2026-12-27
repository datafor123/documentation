---
source: 666a046ee7
title: Autenticación OAuth2
description: Configure en la página Inicio de sesión único la entrada en Datafor mediante un proveedor de identidad OAuth 2.0.
---

OAuth 2.0 se configura en **Configuraciones › Acceso e integración › Inicio de sesión único**. En la [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/) se describen la página, el proceso de inicio de sesión, las direcciones que hay que registrar en el proveedor y los ajustes de **Usuarios nuevos**.

## 1. Configuración de OAuth 2.0

Seleccione la tarjeta **OAuth 2.0** (*Inicio de sesión en el proveedor de identidad y regreso*). Los campos marcados con * son obligatorios mientras **Activar** está activado. Las URL de los endpoints, el ID de cliente y el secreto de cliente se obtienen en el registro de la aplicación en el proveedor de identidad.

| Sección | Campo | Qué indicar | Observaciones |
| --- | --- | --- | --- |
| Autenticación | **Activar** | Actívelo para usar el inicio de sesión con OAuth 2.0. | Hágalo antes de modificar los demás campos. |
| Configuración de endpoints | **Endpoint de autorización** * | URL con la que empieza el inicio de sesión en el proveedor, por ejemplo `https://accounts.google.com/o/oauth2/v2/auth`. | Mientras está vacío, la tarjeta muestra **Sin configurar**. |
| Configuración de endpoints | **Endpoint de token** * | URL que canjea el código de autorización por un token de acceso, por ejemplo `https://oauth2.googleapis.com/token`. | |
| Configuración de endpoints | **Endpoint de UserInfo** * | URL que devuelve los datos del usuario con la sesión iniciada, por ejemplo `https://www.googleapis.com/oauth2/v2/userinfo`. | |
| Credenciales del cliente | **ID de cliente** * | ID de cliente de la aplicación registrada en el proveedor. | |
| Credenciales del cliente | **Secreto de cliente** * | Secreto de cliente de esa aplicación. | Una vez guardado se muestra oculto; para escribir otro, haga clic en **Reemplazar**. |
| Configuración de autorización | **Parámetro del código de autorización** * | Nombre del parámetro que lleva el código de autorización, normalmente `code`. | |
| Configuración de autorización | **Tipo de autorización** * | Normalmente `authorization_code`. | |
| Configuración de autorización | **Ámbito (scope)** * | Ámbitos que se solicitan, separados por espacios, por ejemplo `openid profile email`. | |
| Asignación de atributos de usuario | **Método de solicitud de información de usuario** * | **GET** o **POST**, según lo que espere el endpoint de UserInfo. | |
| Asignación de atributos de usuario | **JSONPath del nombre de usuario** * | JSONPath del nombre de usuario en la respuesta de UserInfo, por ejemplo `$.preferred_username` o `$.email`. | |
| Asignación de atributos de usuario | **JSONPath del nombre visible** | JSONPath del nombre completo del usuario, por ejemplo `$.name`. | |
| Asignación de atributos de usuario | **JSONPath del correo** | JSONPath de la dirección de correo electrónico, por ejemplo `$.email`. | |
| Reglas de rutas | **Rutas sin inicio de sesión único** | Rutas que nunca pasan por el inicio de sesión único. | Una ruta por línea o separadas por comas. |
| Reglas de rutas | **Rutas con inicio de sesión único** | Rutas que siempre pasan por el inicio de sesión único. | Una ruta por línea o separadas por comas. |
| Usuarios nuevos | **Crear usuarios en el primer inicio de sesión** | Selecciónelo para crear automáticamente el usuario de Datafor la primera vez que alguien del proveedor inicia sesión. | |
| Usuarios nuevos | **Tipo de usuario predeterminado** | Tipo de los usuarios que se crean así, por ejemplo `Reader`. | Solo está disponible si se selecciona **Crear usuarios en el primer inicio de sesión**. |
| Usuarios nuevos | **Rol predeterminado** | Uno o varios roles para los usuarios que se crean así. | Igual que el anterior. |

## 2. Guardar y probar

1. Haga clic en **Guardar** en la barra que aparece en la parte inferior al cambiar algo; **Descartar** anula los cambios.
2. Para comprobar la configuración, inicie sesión con el proveedor en otra sesión del navegador. En OAuth 2.0 no hay botón **Probar conexión**.

- Para dejar de usar OAuth 2.0, desactive **Activar** y haga clic en **Guardar**. Con **Activar** desactivado, Datafor guarda sin comprobar los campos obligatorios.
- Si al guardar no está seleccionado **Crear usuarios en el primer inicio de sesión**, se borran también **Tipo de usuario predeterminado** y **Rol predeterminado**.

## 3. Botón en la página de inicio de sesión de Datafor

Desde la página de inicio de sesión también se puede entrar con OAuth 2.0 mediante un botón situado debajo del formulario, que abre `/datafor/oauth2`. El botón lleva el nombre de Google y aparece solo si se cumplen las dos condiciones siguientes:

- OAuth 2.0 está activado en el inquilino de la página de inicio de sesión. Un inquilino sin su propia configuración de OAuth 2.0 no lo muestra.
- En **Configuraciones › General › Marca › Página de inicio de sesión**, **Inicio con Google** está activado e **Inicio de sesión único** no está desactivado. **Inicio con Google** está desactivado mientras no lo active un administrador; consulte [Marca blanca](/documentation/Console/Branding/#sign-in-page).

Active el botón solo si el proveedor es Google, porque lleva su logotipo. Con otros proveedores, dirija a los usuarios directamente a `https://your-server/datafor/oauth2`.

## 4. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| El proveedor rechaza el inicio de sesión | **ID de cliente** o **Secreto de cliente** incorrecto | Copie de nuevo los dos del proveedor; para escribir otro secreto, use **Reemplazar**. |
| El proveedor indica que la URI de redirección no coincide | Datafor envía como `redirect_uri` la dirección de la página donde empezó el inicio de sesión, y esa dirección no está registrada en el proveedor | Registre `https://your-server/datafor/oauth2` y dirija ahí a los usuarios para iniciar sesión; consulte [Registrar Datafor en el proveedor de identidad](/documentation/System/Single-Sign-On/#register-datafor-at-the-identity-provider). |
| Falla el canje del código | **Endpoint de token**, **Tipo de autorización** o **Parámetro del código de autorización** incorrecto | Compare los valores con la documentación del proveedor. |
| El inicio de sesión en el proveedor es correcto, pero Datafor no encuentra al usuario | **JSONPath del nombre de usuario** no corresponde a la respuesta de UserInfo, o **Ámbito (scope)** no incluye los claims necesarios | Examine la respuesta de UserInfo y ajuste el JSONPath o los ámbitos. |
| No se crea el usuario de Datafor en el primer inicio de sesión | **Crear usuarios en el primer inicio de sesión** está desactivado | Selecciónelo, defina **Tipo de usuario predeterminado** y **Rol predeterminado** y guarde. |
