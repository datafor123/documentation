---
source: 2bca46cd5c
title: Cerrar sesión con formulario
description: Endpoint de cierre de sesión del navegador, que termina la sesión y redirige a la página inicial.
---

Termina la sesión de la cookie `JSESSIONID` y redirige el navegador a la página inicial. En los scripts use [Cerrar sesión](/api/Authentication/Restful%20Logout/), que responde en JSON.

| | |
| --- | --- |
| Método y ruta | `GET /Logout` (también funciona con POST) |
| Permiso | Cualquiera |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno. La sesión se toma de la cookie.

## Ejemplo

```bash
curl -i -b cookies.txt "http://localhost:28080/datafor/Logout"
```

```text
HTTP/1.1 302
Location: /datafor/index.jsp
```

## Errores

Ninguno. Aunque no haya sesión, la llamada redirige igualmente.

Ver también: [Cerrar sesión](/api/Authentication/Restful%20Logout/), [Iniciar sesión con formulario](/api/Authentication/Login/)
