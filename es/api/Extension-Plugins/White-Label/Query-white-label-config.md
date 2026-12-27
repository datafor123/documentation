---
source: 7ea3e6ae30
title: Obtener la configuración de marca
description: Devuelve la configuración de marca actual de la página de inicio de sesión y de la consola.
---
Devuelve la configuración de marca actual. Si no hay ninguna guardada, se devuelven los valores predeterminados del producto. La página de inicio de sesión consulta este endpoint, así que funciona sin iniciar sesión.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor/api/core/wl/query` |
| Permiso | Ninguno |
| Tipo de contenido | ninguno |

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor/api/core/wl/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "whiteLabelEnabled": true,
    "wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png",
    "wl_main.png": "/datafor/plugin/datafor/api/core/wl/wl_main.png",
    "wl_main_small.png": "/datafor/plugin/datafor/api/core/wl/wl_main_small.png",
    "wl_favicon.ico": "/datafor/plugin/datafor/api/core/wl/wl_favicon.ico",
    "loginShowWelcomeMessage": true,
    "loginWelcomeText": "Welcome to Example Analytics",
    "loginBgColor": "#F5F7FA",
    "loginPrimaryButtonBg": "#1F6FEB",
    "loginCopyrightText": "Copyright 2026 Example Inc.",
    "allowRegister": false,
    "allowGoogleLogin": false,
    "consoleSoftwareNameTitle": "Example Analytics",
    "consoleSoftwareNameSubtitle": "Sales reporting",
    "consoleSidebarBackground": "#0B1F33",
    "consoleShowHelpMenu": true,
    "homePageTitle": "Example Analytics",
    "otherFontFamily": "",
    "cards": [
      { "id": "sales", "title": "Sales Preview", "pageLink": "/public/Sales/Revenue.datafor", "image": "/datafor/plugin/datafor/api/core/wl/wl_sales.png" }
    ]
  }
}
```

La respuesta está abreviada. Las claves corresponden a estos ajustes del editor de marca:

| Claves | Ajuste |
| --- | --- |
| `whiteLabelEnabled` | **Usar marca personalizada**. Con `false` se usan los valores predeterminados del producto. |
| `productName`, `consolePrimaryColor`, `otherFontFamily`, `homePageTitle` | **Nombre del producto**, **Color de marca**, **Fuente de la interfaz** y **Título del navegador**. |
| `login...`, `allowRegister`, `allowGoogleLogin` | Página de inicio de sesión: tamaño del logotipo, mensaje de bienvenida, fondo, tarjeta, campos de entrada, botones, botón de Google, visibilidad de **Recordarme**, **Registrarse**, **Olvidé mi contraseña** y el área de inicio de sesión único, y pie de página legal. |
| `console...` | Título y subtítulo de Inicio (`consoleSoftwareName...`), barra superior, barra lateral, cuadro de búsqueda y **Mostrar menú de ayuda**. |
| `docUrl`, `supportEmail`, `aboutShowVersion` | **Dirección de la documentación**, **Correo de soporte** y **Mostrar la versión en Acerca de**. |
| `cards` | Tarjetas de informes de Inicio guardadas en una versión anterior. |
| `wl_*.png`, `wl_favicon.ico`, `loginBgImage.png` | URL de las imágenes; descárguelas con [Obtener una imagen de marca](/api/Extension%20Plugins/White%20Label/Get%20a%20branding%20image/). |

Ver también: [Marca blanca](/documentation/Console/Branding/), [Guardar la configuración de marca](/api/Extension%20Plugins/White%20Label/Save%20white%20label%20config/)
