---
source: 000b92f4fc
title: Guardar la configuración de marca
description: Guarda la configuración y las imágenes de marca, como el editor de marca de la consola.
---
Guarda la configuración de marca junto con las imágenes nuevas, si las hay. La configuración enviada reemplaza a la guardada. Por eso, obtenga primero la actual con [Obtener la configuración de marca](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/), modifíquela y envíe el objeto completo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-whitelabel/api/save` |
| Permiso | Tipo de usuario Administrador |
| Tipo de contenido | `multipart/form-data` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `config` | formulario | string | Sí | La configuración completa como cadena JSON, con las claves que devuelve [Obtener la configuración de marca](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/). Para que se use, `whiteLabelEnabled` tiene que ser `true`. |
| `wl_logo.png` | formulario | archivo | No | Logotipo nuevo de la página de inicio de sesión (PNG). |
| `wl_main.png` | formulario | archivo | No | Logotipo nuevo de la consola (PNG). |
| `wl_main_small.png` | formulario | archivo | No | Logotipo nuevo para la barra lateral contraída (PNG). |
| `wl_favicon.ico` | formulario | archivo | No | Icono nuevo de la pestaña del navegador (ICO). |
| `loginBgImage.png` | formulario | archivo | No | Fondo nuevo de la página de inicio de sesión (PNG). |
| `wl_<card id>.png` | formulario | archivo | No | Imagen nueva de una tarjeta de informe de Inicio. |

Por cada imagen que suba, ponga su URL en la clave correspondiente de `config`, por ejemplo `"wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png"`. Con una cadena vacía se quita la imagen y se usa la predeterminada.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-whitelabel/api/save" \
  -F "config=<branding.json" \
  -F "wl_logo.png=@logo.png"
```

`branding.json` es el objeto `data` de [Obtener la configuración de marca](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/) con sus cambios.

```json
{ "success": true }
```

Los cambios se aplican a las páginas que se cargan después de guardar. Es posible que los usuarios tengan que recargar la página, y los navegadores pueden conservar en caché el icono del sitio.

Ver también: [Marca blanca](/documentation/Console/Branding/)
