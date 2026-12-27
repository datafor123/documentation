---
source: 1b24f564df
title: Iniciar sesión con formulario
description: Endpoint del formulario de inicio de sesión del navegador, que responde con redirecciones en lugar de JSON.
---

Inicia la sesión de un usuario como lo hace un formulario HTML y redirige el navegador. Está pensado para una página de inicio de sesión propia que envía un formulario. En los scripts use [Iniciar sesión](/api/Authentication/Restful%20Login/), que responde en JSON.

| | |
| --- | --- |
| Método y ruta | `POST /j_spring_security_check` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `j_username` | formulario | string | Sí | Nombre de usuario. |
| `j_password` | formulario | string | Sí | Contraseña. |

## Ejemplo

```bash
curl -i -c cookies.txt -X POST "http://localhost:28080/datafor/j_spring_security_check" \
  -d "j_username=admin" -d "j_password=password"
```

```text
HTTP/1.1 302
Location: /datafor/Home
Set-Cookie: JSESSIONID=<session-id>; Path=/datafor; HttpOnly
```

La respuesta es siempre una redirección (HTTP 302):

| `Location` | Cuándo |
| --- | --- |
| La página que el navegador había solicitado antes de pasar a la de inicio de sesión; si no la hay, `/datafor/Home` | El inicio de sesión es correcto. La cookie `JSESSIONID` corresponde ahora a la sesión iniciada. |
| `/datafor/Login?login_error=1` | El nombre de usuario o la contraseña son incorrectos. |
| `/datafor/Login?login_error=2` | La solicitud lleva una cookie de sesión que pertenece a otro inicio de sesión. Descarte la cookie y envíe de nuevo el formulario. |

## Errores

Tras 10 intentos fallidos desde la misma dirección de cliente, los siguientes intentos desde esa dirección se rechazan durante un máximo de 24 horas; también redirigen a `login_error=1`.

Ver también: [Iniciar sesión](/api/Authentication/Restful%20Login/), [Cerrar sesión con formulario](/api/Authentication/Logout/)
