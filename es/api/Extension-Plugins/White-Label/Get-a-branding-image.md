---
source: f303ea075a
title: Obtener una imagen de marca
description: Descarga una imagen de marca, como el logotipo de la página de inicio de sesión o el icono del sitio.
---
Devuelve una de las imágenes de marca. Si no hay una imagen propia guardada, se devuelve la predeterminada del producto. La página de inicio de sesión usa este endpoint, así que funciona sin iniciar sesión.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/core/wl/{name}` |
| Permiso | Ninguno |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | ruta | string | Sí | Nombre del archivo de imagen. Solo se admiten nombres terminados en `.png` o `.ico`. |

| `name` | Imagen |
| --- | --- |
| `wl_logo.png` | Logotipo de la página de inicio de sesión |
| `wl_main.png` | Logotipo de la consola |
| `wl_main_small.png` | Logotipo de la consola con la barra lateral contraída |
| `wl_favicon.ico` | Icono de la pestaña del navegador |
| `loginBgImage.png` | Imagen de fondo de la página de inicio de sesión |
| `wl_<card id>.png` | Imagen de una tarjeta de informe de Inicio |

## Ejemplo

```bash
curl -o logo.png "http://localhost:28080/datafor/plugin/datafor/api/core/wl/wl_logo.png"
```

El cuerpo es la imagen (`image/png` o `image/x-icon`).

## Errores

| Estado HTTP | Causa |
| --- | --- |
| `404` | El nombre no termina en `.png` ni en `.ico`, o no hay ninguna imagen con ese nombre, ni propia ni predeterminada. |

Ver también: [Marca blanca](/documentation/Console/Branding/)
