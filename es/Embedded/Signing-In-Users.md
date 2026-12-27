---
source: 875c4226d8
title: Inicio de sesión en informes incrustados
description: Las formas en que inicia sesión el usuario de un informe de Datafor incrustado (sesión existente, enlace compartido, token de incrustación, inicio de sesión único) y cuál elegir.
---

# Inicio de sesión en informes incrustados

Un informe incrustado, ya sea en un `iframe` o con el [SDK](/documentation/Embedded/SDK-Embedding/), se ejecuta siempre con un usuario de Datafor. Lo que muestra depende de los permisos, la [seguridad a nivel de fila](/documentation/Datasource/Row-Level-Security-in-Analytics/) y el idioma de ese usuario. Aquí se explica cómo puede iniciar sesión.

## Opciones

| Opción | Cómo se identifica al usuario | Funciona con | Usuarios en Datafor |
| --- | --- | --- | --- |
| Sesión de Datafor existente | El usuario ya ha iniciado sesión en Datafor en el mismo navegador. | `iframe` con una [URL de informe](/documentation/Embedded/Report-URLs/) | Cada usuario necesita una cuenta de Datafor. |
| [Enlace compartido](/documentation/Embedded/Share-link/) | Nadie inicia sesión: el informe se ejecuta con el usuario que creó el enlace. | `iframe` | Quienes lo ven no necesitan cuenta. Todos ven los datos del creador del enlace. |
| Token de incrustación (JWT) | Su backend firma un token para el usuario actual con una [configuración de tokens de incrustación](/documentation/System/JWT/). El token va en el parámetro `token` de la URL del informe o, con el SDK, en el encabezado `Authorization: Bearer`. | `iframe`, SDK | Se crean la primera vez que llega su token, si está seleccionado **Crear una cuenta en el primer inicio de sesión**. |
| Inicio de sesión único: [OAuth 2.0](/documentation/System/OAuth2-Authentication/), [SAML 2.0](/documentation/System/SAML2/), [CAS](/documentation/System/CAS-Authentication/) | Un usuario sin sesión de Datafor va al proveedor de identidad, inicia sesión y vuelve a Datafor. | `iframe`, ventana nueva | Se crean en el primer inicio de sesión, si está seleccionado **Crear usuarios en el primer inicio de sesión**. |

## Cuál elegir

- **Su aplicación tiene sus propios usuarios** (por ejemplo, un producto para clientes): use un token de incrustación. Su backend decide quién es el usuario, y nunca aparece una página de inicio de sesión de Datafor. Con el SDK es obligatorio.
- **Su organización ya usa un proveedor de identidad** para la aplicación contenedora y para Datafor: use el inicio de sesión único. Los usuarios inician sesión una sola vez, en el proveedor.
- **El mismo informe para todos, también para quien no tiene cuenta** (por ejemplo, un panel público): use un enlace compartido con **Mostrar barra de herramientas** desactivado. No lo use con datos que cambian según el usuario, porque todos ven los del creador del enlace.
- **Usuarios de Datafor en un portal interno**: puede bastar la sesión existente, si el navegador mantiene la sesión en Datafor.

## Token de incrustación

![Su backend firma un JWT con la clave de la configuración de tokens de incrustación. El navegador lo envía a Datafor en la URL del iframe, como parámetro token, o desde el SDK, en un encabezado Authorization Bearer tras una solicitud previa de CORS. Datafor comprueba el token solo si el navegador no tiene sesión de Datafor: verifica la firma y el vencimiento, toma el nombre de inicio de sesión del claim de Campo de cuenta de acceso, crea el usuario si está seleccionado Crear una cuenta en el primer inicio de sesión y muestra el informe con los permisos y la seguridad a nivel de fila de ese usuario](./images/embedded-sign-in-sequence.svg)

1. Cree y habilite una configuración en **Configuraciones › Acceso e integración › Tokens de inserción (JWT)**.
2. Cuando un usuario abre la página que contiene el informe, su backend firma un token cuyo contenido lleva el nombre de inicio de sesión de Datafor en el claim indicado en **Campo de cuenta de acceso**, y un claim `exp`. Consulte [Enviar un token](/documentation/System/JWT/#_3-send-a-token).
3. Pase el token:
   - `iframe`: añádalo a la URL del informe, por ejemplo `http://your-server:28080/datafor/plugin/datafor/api/integrate/<report id>?__compact=true&token=your-jwt-token`.
   - SDK: páselo en la opción `jwt`. El SDK lo envía como `Authorization: Bearer <jwt>`; el servidor de Datafor tiene que permitir el origen de su página (antes de la versión 11.00, también el encabezado `Authorization`) en **Acceso entre orígenes (CORS)** (consulte [Acceso entre orígenes (CORS)](/documentation/System/CORS/)).

Los usuarios que aún no existen en Datafor se crean la primera vez que llega su token si la configuración tiene seleccionado **Crear una cuenta en el primer inicio de sesión**, con su **Tipo de usuario de nuevas cuentas** y sus **Roles predeterminados de nuevas cuentas**. Los que ya existen conservan su tipo y sus roles. Sin esta opción, cree antes los usuarios en Datafor con los mismos nombres de inicio de sesión.

Datafor comprueba el token solo si la solicitud no trae una sesión de Datafor. Si el navegador ya tiene una, por ejemplo la de un administrador que está haciendo pruebas, el informe se ejecuta con ese usuario y el token se ignora. Haga las pruebas en una ventana privada.

Mantenga la clave de firma en su servidor y dé a los tokens una duración corta: un token en una URL queda en el historial del navegador y puede aparecer en los registros de los servidores.

## Inicio de sesión único

OAuth 2.0, SAML 2.0 y CAS se configuran en **Configuraciones › Acceso e integración › Inicio de sesión único**. Cada método tiene un grupo **Usuarios nuevos**: **Crear usuarios en el primer inicio de sesión**, **Tipo de usuario predeterminado** y **Rol predeterminado**. El proceso de inicio de sesión y las direcciones que hay que registrar en el proveedor están en la [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/).

En un `iframe` puede haber dos obstáculos: muchos proveedores de identidad no dejan mostrar su página de inicio de sesión dentro de un marco, y los navegadores que bloquean las cookies de terceros pueden no conservar la sesión de Datafor de un `iframe` de otro sitio. Pruebe el proceso completo en los navegadores de sus usuarios. Si falla, haga que inicien sesión una vez en una ventana normal o use un token de incrustación.

## Temas relacionados

- [URL de los informes: abrir, editar, incrustar](/documentation/Embedded/Report-URLs/)
- [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/)
- [Enlaces compartidos](/documentation/Embedded/Share-link/)
- [Pasar parámetros en la URL](/documentation/Embedded/URL-Parameters/)
- [Filtrar un informe incrustado con XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/)
- [Marca blanca](/documentation/Console/Branding/)
