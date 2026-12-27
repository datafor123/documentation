---
source: 7cb557d221
title: Introducción a la API REST
description: URL base, autenticación, formato de las respuestas y una primera llamada a la API REST de Datafor.
---

# Introducción a la API REST

La consola de Datafor funciona con los endpoints que se describen en esta referencia. Un script puede hacer, por tanto, lo mismo que un administrador o un usuario en la consola: administrar usuarios y roles, leer y guardar la configuración, consultar los archivos, etc. Esta página explica lo que tienen en común todas las llamadas.

## URL base

Todas las rutas de esta referencia son relativas a la aplicación web:

```text
http(s)://<host>:<port>/datafor
```

Una instalación local predeterminada responde en `http://localhost:28080/datafor`, la dirección que usan los ejemplos. La ruta `/plugin/datafor-modeler/api/user/detail`, por ejemplo, se llama con `http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail`.

Las rutas empiezan con uno de estos prefijos:

| Prefijo | Qué es |
| --- | --- |
| `/plugin/datafor/api/...`, `/plugin/datafor-modeler/api/...` | Endpoints de Datafor. Son la mayor parte de esta referencia. |
| `/plugin/<other-plugin>/api/...` | Endpoints de los complementos, como los de copia de seguridad, LDAP o SAML. |
| `/api/...` | Endpoints heredados de Pentaho, la plataforma sobre la que está construido Datafor. Conservan el comportamiento de Pentaho: códigos de estado HTTP corrientes y respuestas en XML o JSON. |

## Autenticación

Hay tres formas de identificar a quien hace la llamada; elija una. La llamada se ejecuta con los permisos de ese usuario: si en un endpoint se indica el permiso “Administrador”, hace falta un usuario de tipo **Administrador**.

### Inicio de sesión con cookie

Se inicia sesión una vez, se guarda la cookie `JSESSIONID` y se envía en las llamadas siguientes. Conviene a los scripts que hacen muchas llamadas y a los usuarios de un inquilino distinto del predeterminado.

```bash
# Sign in and store the session cookie
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"

# Call with the cookie
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Si el inicio de sesión es correcto, la respuesta contiene `"success": true` y `"data": "1"`. Los campos y los errores del captcha y del inquilino están en [Iniciar sesión](/api/Authentication/Restful%20Login/); para terminar la sesión, consulte [Cerrar sesión](/api/Authentication/Restful%20Logout/).

### HTTP Basic

El nombre de usuario y la contraseña se envían en cada solicitud, sin una llamada previa para iniciar sesión. Funciona en las rutas `/plugin/...` y `/api/...`.

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

curl genera el encabezado `Authorization: Basic <base64 of user:password>`. Con credenciales incorrectas se devuelve HTTP 401. Fuera de un equipo de pruebas use HTTPS, porque las credenciales de Basic solo van codificadas, no cifradas.

### JSON Web Token (JWT)

Se envía un JWT firmado, en el encabezado `Authorization: Bearer` o en el parámetro `token` de la URL. Datafor solo acepta tokens en las rutas `/plugin/...`.

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Los tokens tienen uno de estos tres orígenes:

- Los firma su propio sistema, con una configuración de token de incrustación creada por un administrador. Los claims que lee Datafor están en [JSON Web Token (JWT)](/documentation/System/JWT/).
- Un administrador emite un token de prueba con [Generar un token](/api/Token/Generate%20a%20token/).
- Un usuario con la sesión iniciada emite uno para sí mismo con [Tokens personales](/api/Token/Personal-tokens/), si el administrador lo permite.

## Solicitudes

En cada página se indica el tipo de contenido que espera el endpoint. Enviar otro es la causa más común de que una llamada “no haga nada”.

| Tipo de contenido | Cómo enviarlo con curl | Dónde se usa |
| --- | --- | --- |
| `application/x-www-form-urlencoded` | `-d "name=value"` (un `-d` por campo) | Inicio de sesión y la mayoría de las llamadas de creación y eliminación con pocos campos |
| `application/json` | `-H "Content-Type: application/json" -d '{"name":"value"}'` | Llamadas que reciben un objeto o una lista |
| `multipart/form-data` | `-F "file=@users.xlsx"` | Subida de archivos |

Los parámetros de consulta van en la URL. Codifique los espacios y los caracteres especiales; `curl -G --data-urlencode "filter=sales team" URL` lo hace por usted.

## Respuestas

Los endpoints de Datafor responden con HTTP 200 e indican el resultado en el cuerpo:

```json
{
  "success": true,
  "code": "200",
  "data": { }
}
```

```json
{
  "success": false,
  "code": "403",
  "msg": "no permission",
  "type": "1"
}
```

| Campo | Significado |
| --- | --- |
| `success` | `true` o `false`. Compruébelo siempre: el estado HTTP es 200 en los dos casos. |
| `code` | Una cadena. `"200"` si todo va bien. En caso de error, normalmente `"400"` (parámetro no válido), `"401"` (sin sesión iniciada o sin autorización), `"403"` (sin permiso), `"404"` (no encontrado), `"409"` (conflicto, por ejemplo un nombre que ya existe), `"500"` (error del servidor) o `"503"` (falta una configuración necesaria). Algunos endpoints usan códigos propios, que se enumeran en su página. |
| `msg` | Texto del error, en inglés. |
| `data` | El resultado. Su estructura depende del endpoint. |
| `type` | En caso de error: `"1"` si es un error, `"2"` si es una advertencia y la operación se realizó de todos modos. |

No todos los endpoints envuelven así el resultado. Algunos devuelven `success` y sus campos en el primer nivel, un array JSON sin más o un archivo. En cada página se muestra la respuesta real.

Excepciones a la regla de “siempre HTTP 200”:

- Las credenciales de Basic incorrectas devuelven HTTP 401 antes de que se ejecute el endpoint.
- Los endpoints de plataforma, `/api/...`, devuelven códigos de estado HTTP corrientes, y HTTP 401 si la llamada no está autenticada.
- Una llamada a `/plugin/...` sin credenciales no se rechaza de entrada: se ejecuta como usuario anónimo, y el endpoint responde con `"code": "401"` o `"403"`, o con un resultado vacío.
- Los endpoints de descarga devuelven el propio archivo, y unos pocos de conexiones devuelven directamente HTTP 403 o 404. Se indica en su página.

## Inquilinos

En un servidor con [arquitectura multiinquilino](/documentation/Multi-tenancy/Multi-tenancy/), las llamadas actúan dentro del inquilino del usuario con la sesión iniciada. Para iniciar sesión en otro inquilino, envíe `tenantId` a [Iniciar sesión](/api/Authentication/Restful%20Login/), con el ID corto (`tenant1`) o la ruta completa (`/pentaho/tenant1`). Sin `tenantId`, el usuario se busca en el inquilino predeterminado.

## Llamadas desde un navegador

Una página de otro origen solo puede llamar a Datafor si un administrador autoriza ese origen en **Configuraciones › Acceso e integración › Acceso entre orígenes (CORS)**: hay que añadir el origen a **Orígenes permitidos** y los encabezados de solicitud adicionales, como `Authorization`, a **Encabezados de solicitud permitidos**. Los métodos permitidos de forma predeterminada son GET, HEAD y POST. En [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/) se explican estos ajustes paso a paso para los informes incrustados. Los scripts que se ejecutan en un servidor y curl no necesitan CORS.

## Una primera llamada

Para comprobar que la autenticación funciona, consulte los datos de su propio usuario:

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "admin",
      "username": "admin",
      "name": "Administrator",
      "email": "admin@example.com",
      "enabled": "1",
      "ai_enabled": "0"
    }
  }
}
```

Si `data` está vacío (`{}`), la llamada se ejecutó como usuario anónimo: revise las credenciales o la cookie.

## Estabilidad

Estos endpoints son los que usa la propia consola de Datafor. No forman una API pública con versiones: los parámetros y las respuestas pueden cambiar de una versión a otra, y las notas de la versión no recogen todos los cambios. Fije su integración a una versión y vuelva a probarla después de actualizar. Si un endpoint tiene un sustituto más reciente, se indica en su página.
