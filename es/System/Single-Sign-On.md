---
source: 18d4ebc003
title: Introducción al inicio de sesión único
description: Cómo funciona en Datafor el inicio de sesión con LDAP, OAuth 2.0, SAML 2.0 y CAS, qué direcciones hay que registrar en el proveedor de identidad y qué ocurre con los usuarios nuevos y al cerrar sesión.
---

# Introducción al inicio de sesión único

Con el inicio de sesión único, las personas entran en Datafor con la cuenta que ya tienen en el directorio o en el proveedor de identidad de la empresa, sin una contraseña de Datafor. Esta página explica lo que tienen en común todos los métodos. Los campos de cada uno están en su propia página: [LDAP](/documentation/System/LDAP/), [OAuth 2.0](/documentation/System/OAuth2-Authentication/), [SAML 2.0](/documentation/System/SAML2/) y [CAS](/documentation/System/CAS-Authentication/).

## La página Inicio de sesión único

Abra **Configuraciones › Acceso e integración › Inicio de sesión único**. En la parte superior hay una tarjeta por método. Cada tarjeta aparece solo si su complemento está instalado en `pentaho-solutions/system/`, y la página, si está instalado al menos uno.

| Tarjeta | Complemento | Cómo se inicia sesión |
| --- | --- | --- |
| **LDAP** | `datafor-ldap` | En la página de inicio de sesión de Datafor, con el usuario y la contraseña del directorio |
| **OAuth 2.0** | `datafor-oauth2` | En el proveedor de identidad, con regreso a Datafor |
| **SAML 2.0** | `datafor-saml` | En el proveedor de identidad (IdP) SAML, con regreso a Datafor |
| **CAS** | `datafor-cas` | En el servidor CAS, con regreso a Datafor |

La tarjeta muestra el estado del método: **Activado**; **Desactivado**, si está configurado pero no activado; **Sin configurar**, si está vacío su campo de dirección (**URL de LDAP**, **Endpoint de autorización**, **URL de SSO IdP** o **URL del servidor CAS**), o **Desconocido**, si no se pudo leer. Seleccione una tarjeta para ver debajo la configuración de ese método. Si el método actual tiene cambios sin guardar, Datafor pide antes guardarlos o descartarlos; las tarjetas se actualizan cada vez que se guarda.

Cada método tiene su propio interruptor **Activar**. Mientras está desactivado, los campos aparecen atenuados. En una instalación multiinquilino, cada inquilino tiene su propia configuración en esta página.

<div align="left"><img src="./images/settings-sso.png" alt="Página Inicio de sesión único con las tarjetas LDAP, OAuth 2.0, SAML 2.0 y CAS, todas en Sin configurar, y debajo la configuración de LDAP" width="80%" /></div>

## Cómo funciona un inicio de sesión (OAuth 2.0, SAML 2.0, CAS)

OAuth 2.0, SAML 2.0 y CAS envían el navegador al proveedor de identidad y lo traen de vuelta. LDAP no: Datafor comprueba en el directorio el usuario y la contraseña escritos en su propia página de inicio de sesión.

![El navegador solicita una página de Datafor sin sesión. Datafor aplica sus reglas de rutas, recuerda la página y redirige al proveedor. El usuario inicia sesión allí y el proveedor devuelve el navegador: OAuth 2.0, al redirect_uri con un código; SAML 2.0, con un POST a /datafor/saml/consumer; CAS, a la página con un ticket. Datafor comprueba el resultado, busca o crea el usuario de Datafor, crea una sesión y abre la página solicitada](./images/sso-sign-in-sequence.svg)

1. **Datafor decide si la solicitud necesita el inicio de sesión único.** Solo puede iniciarlo una solicitud `GET` de un navegador sin sesión de Datafor. La solicitud pasa sin cambios si:
   - es de un archivo estático (la última parte de la dirección tiene una extensión distinta de `.html` o `.jsp`);
   - abre un [enlace compartido](/documentation/Embedded/Share-link/) o viene de una página abierta con uno;
   - la dirección contiene una entrada de **Rutas sin inicio de sesión único** o una de las integradas, `/Login`, `/Logout` y `/saml/consumer`;
   - **Rutas con inicio de sesión único** tiene entradas y la dirección no contiene ninguna. Con esa lista vacía, todas las demás direcciones pasan por el inicio de sesión único.

   Una entrada coincide si la dirección de la solicitud la contiene como texto, por ejemplo `/plugin/datafor/api/integrate` o `/api/repos`. No se admiten comodines como `*`. Si coinciden las dos listas, gana la de rutas sin inicio de sesión único.
2. **Datafor recuerda la página solicitada y redirige el navegador al proveedor**: en OAuth 2.0, al **Endpoint de autorización**; en SAML 2.0, a la **URL de SSO IdP**; en CAS, a la **URL de inicio de sesión**.
3. **El usuario inicia sesión en el proveedor**, que devuelve el navegador a Datafor.
4. **Datafor comprueba el resultado y lee el nombre de usuario.**
   - OAuth 2.0: canjea el código por un token de acceso en el **Endpoint de token**, llama con él al **Endpoint de UserInfo** y lee el nombre de usuario con **JSONPath del nombre de usuario**.
   - SAML 2.0: comprueba la firma de la respuesta con el **Certificado de firma del IdP** y lee el **Atributo de nombre de usuario**. Los atributos se leen de todas las declaraciones de atributos de la aserción, tanto si el proveedor los envía como `xs:string` como si los envía como texto sin tipo.
   - CAS: valida el ticket en la **URL del servidor CAS** (protocolo CAS 2.0) y toma el nombre de usuario que devuelve CAS. La dirección del servicio es la solicitada, exactamente como la envió el navegador, sin `ticket`. Así, los enlaces a informes con caracteres codificados en la cadena de consulta, como `%20` o `%2F`, se validan con la misma dirección para la que se emitieron.
5. **Datafor busca al usuario con ese nombre de inicio de sesión** en el inquilino desde cuya dirección se inició el proceso, y la sesión recibe el tipo de usuario, los roles y los permisos de ese inquilino. Un usuario que no está activo en Datafor no entra. Uno que no existe se crea si está seleccionado **Crear usuarios en el primer inicio de sesión** (consulte [Usuarios nuevos](#new-users)); si no, no entra.
6. **Datafor crea una sesión** y abre la página que el usuario solicitó al principio.

Si hay más de uno activado entre OAuth 2.0, SAML 2.0 y CAS, se prueba primero CAS, después OAuth 2.0 y después SAML 2.0. Active solo uno de ellos.

::: tip Conserve una entrada con contraseña de Datafor
`https://your-server/datafor/Login` no pasa nunca por el inicio de sesión único. Si el proveedor de identidad no está disponible o está mal configurado, los administradores pueden seguir entrando ahí con su contraseña de Datafor.
:::

## Registrar Datafor en el proveedor de identidad

El proveedor tiene que conocer las direcciones a las que devuelve a los usuarios. Use la dirección con la que se abre Datafor.

| Método | Ajuste en el proveedor | Valor |
| --- | --- | --- |
| OAuth 2.0 | Redirect URI (URI de redirección) | La dirección de la página de Datafor donde empezó el inicio de sesión, sin la cadena de consulta, por ejemplo `https://bi.example.com/datafor/oauth2` (se explica más abajo). |
| SAML 2.0 | Assertion Consumer Service (ACS) o URL de respuesta, enlace HTTP POST | `https://bi.example.com/datafor/saml/consumer` |
| SAML 2.0 | Entity ID o identificador | El valor de **ID de entidad del SP**, por ejemplo `bi` |
| CAS | Service (entrada del registro de servicios) | Un patrón que coincida con todas las direcciones de Datafor, por ejemplo `^https://bi\.example\.com/datafor/.*`. Datafor envía como servicio la dirección de la página solicitada, sin el parámetro `ticket`. |

**URI de redirección de OAuth 2.0.** Datafor envía como `redirect_uri` la dirección de la página que abrió el usuario. La mayoría de los proveedores solo aceptan URI registradas exactamente igual, así que conviene dar a los usuarios una única entrada fija:

- Registre `https://bi.example.com/datafor/oauth2` y dirija ahí a los usuarios para iniciar sesión. Al abrir `/datafor/oauth2` siempre empieza un inicio de sesión de OAuth 2.0, digan lo que digan las reglas de rutas, y después se abre la página de inicio de Datafor.
- Si un usuario sin sesión abre otra dirección de Datafor, como un marcador o un enlace a un informe, el inicio de sesión empieza en ella, y esa dirección pasa a ser el `redirect_uri`. Registre también esas direcciones o, si el proveedor lo admite, use una regla de prefijo o con comodín, como `https://bi.example.com/datafor/*`.

### Protocolo y host de las direcciones de retorno

Datafor forma estas direcciones a partir de la solicitud que recibe: de ella toma el nombre de host y el puerto, mientras que el protocolo (`http` o `https`) sale de `fully-qualified-server-url`, en `pentaho-solutions/system/server.properties`. La URL de ACS que Datafor pone en su solicitud SAML es ese valor completo seguido de `saml/consumer`. De fábrica, el archivo contiene `http://localhost:28080/datafor/`, así que:

- Ponga en `fully-qualified-server-url` la dirección pública, por ejemplo `https://bi.example.com/datafor/`, y reinicie Datafor. Si no, las direcciones de retorno de OAuth 2.0 y CAS empiezan por `http://` aunque los usuarios usen HTTPS, y las solicitudes SAML indican una URL de ACS en `localhost`.
- Detrás de un proxy inverso, reenvíe el encabezado `Host` original. Consulte [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/).

La **URL del sitio** de la página [Dirección del sitio](/documentation/System/Site-Address/) no cambia estas direcciones.

## Usuarios nuevos

Cada método tiene su propio grupo **Usuarios nuevos**:

| Campo | Efecto |
| --- | --- |
| **Crear usuarios en el primer inicio de sesión** | Crea la cuenta cuando inicia sesión alguien que no la tiene en Datafor. El nombre de inicio de sesión es el nombre de usuario del proveedor. |
| **Tipo de usuario predeterminado** | Tipo de usuario de las cuentas que se crean así, por ejemplo `Reader`. Solo está disponible si se selecciona **Crear usuarios en el primer inicio de sesión**. |
| **Rol predeterminado** | Uno o varios roles para las cuentas que se crean así. Con la misma condición. |

Estos valores se aplican solo al crear la cuenta. Los usuarios que ya existen conservan el tipo y los roles que tienen en Datafor, que se cambian en la página **Usuarios**. Si al guardar no está seleccionado **Crear usuarios en el primer inicio de sesión**, se borran también **Tipo de usuario predeterminado** y **Rol predeterminado**. Sin la creación automática, cree antes los usuarios en Datafor con los mismos nombres de inicio de sesión que en el proveedor.

## Cierre de sesión

**Cerrar sesión**, en el menú del usuario, termina la sesión de Datafor y muestra su página de inicio de sesión. No cierra la sesión en el proveedor de identidad, y Datafor tampoco abre la dirección de cierre de sesión del proveedor. Mientras dure la sesión en este, al abrir una página de Datafor que pase por el inicio de sesión único el usuario vuelve a entrar sin que se le pida nada. Para terminar las dos sesiones, hay que cerrarla también en el proveedor.

## Informes incrustados

Los enlaces compartidos nunca pasan por el inicio de sesión único. En los informes incrustados en otra aplicación, un token de incrustación inicia la sesión del usuario sin redirigirlo al proveedor; además, las páginas de inicio de sesión de muchos proveedores no se pueden mostrar dentro de un `iframe`. Consulte [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/).

## Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| El proveedor indica que la URI de redirección o la URL de respuesta no coincide | La dirección que envió Datafor no está registrada, o empieza por `http://` y está registrada con `https://` | Registre las direcciones indicadas más arriba. Revise `fully-qualified-server-url` en `server.properties` y reinicie. |
| Las solicitudes SAML indican `localhost` en la URL de ACS | `fully-qualified-server-url` conserva el valor de fábrica | Ponga la dirección pública y reinicie. |
| El inicio de sesión en el proveedor es correcto, pero el usuario no entra en Datafor | El usuario no existe en Datafor y **Crear usuarios en el primer inicio de sesión** está desactivado, el usuario no está activo o el nombre de usuario leído del proveedor está vacío | Cree o active el usuario, o active **Crear usuarios en el primer inicio de sesión**. Revise **JSONPath del nombre de usuario** o **Atributo de nombre de usuario**. |
| Una página que debería ser pública pide iniciar sesión, o al revés | Reglas de rutas | Ajuste **Rutas sin inicio de sesión único** y **Rutas con inicio de sesión único**; una entrada coincide si la dirección la contiene como texto. |
| El inicio de sesión no llega a empezar | **Activar** está desactivado, las reglas de rutas excluyen la dirección o el navegador ya tiene una sesión de Datafor | Revise la configuración del método; haga la prueba en una ventana privada del navegador. |
| Después de **Cerrar sesión**, el usuario vuelve a entrar enseguida | La sesión del proveedor sigue activa | Cierre también la sesión en el proveedor. |
