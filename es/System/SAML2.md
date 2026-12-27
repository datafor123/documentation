---
source: 4e5d2e3238
title: Autenticación SAML2
description: Configure en la página Inicio de sesión único la entrada en Datafor mediante un proveedor de identidad SAML 2.0.
---

SAML 2.0 se configura en **Configuraciones › Acceso e integración › Inicio de sesión único**. En la [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/) se describen la página, el proceso de inicio de sesión, las direcciones que hay que registrar en el proveedor y los ajustes de **Usuarios nuevos**.

## 1. Registrar Datafor en el proveedor de identidad

Cree en el IdP una aplicación (proveedor de servicios) para Datafor con estos valores:

| Ajuste del IdP | Valor |
| --- | --- |
| Assertion Consumer Service (ACS) o URL de respuesta | `https://your-server/datafor/saml/consumer` (enlace HTTP POST) |
| Entity ID o identificador | El mismo valor que se escribe en **ID de entidad del SP**, por ejemplo `bi` |

Use la dirección con la que se abre Datafor, con el puerto si no es el predeterminado, por ejemplo `http://your-server:28080/datafor/saml/consumer`.

En sus solicitudes de inicio de sesión, Datafor indica como URL de ACS el valor de `fully-qualified-server-url`, de `pentaho-solutions/system/server.properties`, seguido de `saml/consumer`. Ponga ahí la misma dirección pública y reinicie Datafor (consulte [Protocolo y host de las direcciones de retorno](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)). Tras un inicio de sesión correcto, Datafor devuelve al usuario a la página que había solicitado.

## 2. Configuración de SAML 2.0

Seleccione la tarjeta **SAML 2.0** (*Inicio de sesión mediante un proveedor de identidad SAML*). Los campos marcados con * son obligatorios mientras **Activar** está activado. Los valores del IdP se obtienen en el proveedor de identidad (por ejemplo, Microsoft Entra ID / Azure AD u Okta).

| Sección | Campo | Qué indicar | Observaciones |
| --- | --- | --- | --- |
| Proveedor de identidad (IdP) | **Activar** | Actívelo para usar el inicio de sesión con SAML 2.0. | Hágalo antes de modificar los demás campos. |
| Proveedor de identidad (IdP) | **URL de SSO IdP** * | URL de inicio de sesión único del IdP, por ejemplo `https://login.microsoftonline.com/<tenant-id>/saml2`. | Mientras está vacío, la tarjeta muestra **Sin configurar**. |
| Proveedor de identidad (IdP) | **ID de entidad del IdP** * | ID de entidad del IdP, por ejemplo `https://sts.windows.net/<tenant-id>/`. | |
| Proveedor de identidad (IdP) | **Certificado de firma del IdP** * | Certificado X.509 con el que el IdP firma sus respuestas. | Péguelo con las líneas `-----BEGIN CERTIFICATE-----` y `-----END CERTIFICATE-----`. |
| Proveedor de servicios (SP) | **ID de entidad del SP** * | ID de entidad de Datafor registrado en el IdP, por ejemplo `bi`. | Tiene que coincidir con la configuración del IdP. Datafor rechaza las respuestas cuya audiencia es otro ID de entidad. |
| Proveedor de servicios (SP) | **Desviación de reloj permitida** * | Diferencia de hora que se tolera entre Datafor y el IdP, en minutos, por ejemplo `2`. | Se aplica al periodo de validez de la respuesta SAML. `0` equivale a `2`. |
| Asignación de atributos de usuario | **Atributo de nombre de usuario** * | Atributo de la aserción que contiene el nombre de usuario, por ejemplo `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name`. | Se lee de cualquier declaración de atributos, como `xs:string` o como texto sin tipo. |
| Asignación de atributos de usuario | **Atributo de correo electrónico** | Atributo que contiene la dirección de correo electrónico, por ejemplo `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress`. | |
| Asignación de atributos de usuario | **Atributo de nombre** | Atributo que contiene el nombre completo, por ejemplo `http://schemas.microsoft.com/identity/claims/displayname`. | |
| Gestión de URL | **Rutas sin inicio de sesión único** | Rutas que nunca pasan por el inicio de sesión único. | Una ruta por línea o separadas por comas. |
| Gestión de URL | **Rutas con inicio de sesión único** | Rutas que siempre pasan por el inicio de sesión único. | Una ruta por línea o separadas por comas. |
| Usuarios nuevos | **Crear usuarios en el primer inicio de sesión** | Selecciónelo para crear automáticamente el usuario de Datafor la primera vez que alguien del IdP inicia sesión. | |
| Usuarios nuevos | **Tipo de usuario predeterminado** | Tipo de los usuarios que se crean así, por ejemplo `Reader`. | Solo está disponible si se selecciona **Crear usuarios en el primer inicio de sesión**. |
| Usuarios nuevos | **Rol predeterminado** | Uno o varios roles para los usuarios que se crean así. | Igual que el anterior. |

Datafor solo acepta una respuesta SAML si está firmada con el certificado del IdP, está dentro de su periodo de validez, tiene como audiencia el **ID de entidad del SP** y no se ha usado antes.

## 3. Guardar y probar

1. Haga clic en **Guardar** en la barra que aparece en la parte inferior al cambiar algo; **Descartar** anula los cambios.
2. Para comprobar la configuración, inicie sesión con el IdP en otra sesión del navegador. En SAML 2.0 no hay botón **Probar conexión**.

- Para dejar de usar SAML 2.0, desactive **Activar** y haga clic en **Guardar**. Con **Activar** desactivado, Datafor guarda sin comprobar los campos obligatorios.
- Si al guardar no está seleccionado **Crear usuarios en el primer inicio de sesión**, se borran también **Tipo de usuario predeterminado** y **Rol predeterminado**.

## 4. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| Se rechaza la respuesta SAML | **URL de SSO IdP**, **ID de entidad del IdP** o **Certificado de firma del IdP** incorrecto | Copie de nuevo los valores de los metadatos del IdP; pegue el certificado completo, con las líneas BEGIN y END. |
| El IdP no reconoce a Datafor | **ID de entidad del SP** no coincide con el valor registrado en el IdP | Use el mismo ID de entidad en los dos lados. |
| El IdP indica que la URL de respuesta no es válida | La URL de ACS registrada en el IdP no es la de Datafor | Registre `https://your-server/datafor/saml/consumer` con la dirección que usan realmente los usuarios. |
| Cada intento de inicio de sesión vuelve a la página de inicio de sesión de Datafor | Se rechazó la respuesta: el certificado no es el correcto, ha caducado o se emitió para otro ID de entidad | Busque `SAML sign-in refused` en `tomcat/logs/datafor.log`; esa línea indica el motivo. |
| El registro indica que la aserción ha caducado o aún no es válida | Los relojes de Datafor y del IdP no coinciden | Sincronice los relojes de los servidores o aumente **Desviación de reloj permitida**. |
| Faltan el nombre de usuario, el correo electrónico o el nombre | Los nombres de los atributos no coinciden con los de la aserción | Compare **Atributo de nombre de usuario**, **Atributo de correo electrónico** y **Atributo de nombre** con los claims que envía el IdP. |
| No se crea el usuario de Datafor en el primer inicio de sesión | **Crear usuarios en el primer inicio de sesión** está desactivado | Selecciónelo, defina **Tipo de usuario predeterminado** y **Rol predeterminado** y guarde. |
