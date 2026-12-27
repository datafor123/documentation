---
source: c9c32e4d90
title: "URL de los informes: abrir, editar, incrustar"
description: Las URL que abren un informe para verlo, editarlo o incrustarlo, sus opciones y cómo inicia sesión el usuario de un informe incrustado.
---
# URL de los informes: abrir, editar, incrustar

Cada informe tiene URL propias para abrirlo directamente en una pestaña del navegador o en un `iframe`. Devuelven la página del informe (HTML), no datos.

## Abrir el editor de informes en blanco

`http://your-server:28080/datafor/plugin/datafor/api/createDo`

## Abrir un informe

**Formato de la URL**: `<server url>/plugin/datafor/api/<mode>/<report id>?<option>&<option>`

- `<server url>`: la dirección base, por ejemplo `http://your-server:28080/datafor` (`28080` es el puerto predeterminado).
- `<mode>`:
  - **open**: modo de vista, con la barra de herramientas del informe.
  - **edit**: modo de edición, en el editor de informes. El usuario necesita permiso para editar.
  - **integrate**: modo de incrustación, sin barra de herramientas. Es el que se usa para incrustar el informe en otra página con un `iframe`.
- `<report id>`: la ruta del informe en el repositorio, codificada en Base64; vea [más abajo](#how-to-retrieve-a-report-id) cómo obtenerla.

En la lista de archivos de la consola, el menú de acciones de un informe contiene **Abrir en una nueva ventana**, que abre la URL `open`, y **Abrir en nueva pestaña (sin barra de herramientas)**, que abre la URL `integrate`. Copie la URL de la pestaña que se abre.

### Opciones de la URL

En la tabla, `__` son dos guiones bajos.

| Opción | Modos | Efecto |
| --- | --- | --- |
| `locale=<language>` | todos | Idioma de la interfaz, por ejemplo `locale=en-US` o `locale=zh-CN`. Sin ella se usa el idioma del usuario. |
| `__compact=true` | integrate | Quita los márgenes exteriores de la página del informe. |
| `__clean=true` | integrate | Quita la sombra que rodea la página del informe. |
| `__forceAdjust=true` | integrate | Ajusta el informe al ancho de la ventana o del `iframe`. |
| `__device=mobile` | open, integrate | Muestra el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/) del informe en cualquier navegador. |
| `__xdmTimeout=<ms>` | open, integrate | Cuánto espera el informe el primer mensaje de filtro de la página contenedora (50 ms de forma predeterminada); consulte [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/). |
| `default_<filter>=<values>` | open, integrate | Selección inicial de un componente de filtro, por su título o su ID; consulte [Filtros](/documentation/Visualization/Filters/). |
| `<parameter name>=<value>` | open, integrate | Valor de un parámetro del informe o global; consulte [Pasar parámetros en la URL](/documentation/Embedded/URL-Parameters/). |

### Ejemplos

- Modo de edición: `http://your-server:28080/datafor/plugin/datafor/api/edit/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- Modo de vista: `http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- Modo de vista en inglés: `http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?locale=en-US`
- Modo de incrustación sin márgenes exteriores: `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__compact=true`
- Modo de incrustación sin sombra y ajustado al ancho del `iframe`: `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__clean=true&__forceAdjust=true`

## Con qué usuario se abre un informe en un iframe

Una URL de informe se abre siempre con un usuario de Datafor, y se aplican los permisos y la seguridad a nivel de fila de ese usuario. En un `iframe`, la sesión se inicia de una de estas formas:

| Forma | Cómo | Observaciones |
| --- | --- | --- |
| Sesión existente | El usuario ya tiene la sesión iniciada en Datafor en el mismo navegador. | Puede que el navegador no envíe la cookie de sesión de Datafor a un `iframe` de otro sitio (cookies de terceros). |
| Enlace compartido | En lugar de la URL del informe se usa un [enlace compartido](/documentation/Embedded/Share-link/) con **Mostrar barra de herramientas** desactivado. | Para todos los que lo ven, se ejecuta con el usuario que creó el enlace. |
| Token de incrustación | Su backend firma un [JWT](/documentation/System/JWT/) para el usuario y lo añade a la URL en el parámetro `token`, por ejemplo `.../api/integrate/<report id>?__compact=true&token=your-jwt-token`. | Funciona también si el navegador bloquea la cookie de sesión de Datafor (se explica más abajo). Las URL acaban en el historial del navegador y en los registros de los servidores: ponga a los tokens un `exp` corto. |
| Inicio de sesión único | Con OAuth 2.0, SAML 2.0 o CAS activado, quien no tiene sesión la inicia en el proveedor de identidad. | Consulte [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/). |

### Tokens de incrustación con la cookie de sesión bloqueada

Datafor inicia la sesión con el token de la URL y reconoce las solicitudes siguientes por la cookie de sesión. En un `iframe` de otro sitio, la mayoría de los navegadores no guardan ni envían esa cookie, y sin más ayuda solo se cargaría la primera pantalla. Por eso, la página del informe comprueba al cargarse si puede usar cookies. Si no puede y la URL lleva un token, todas las solicitudes de la página a Datafor lo envían como `Authorization: Bearer <token>`, y también lo lleva la dirección de los informes que se abren por perforación, con un botón de navegación o con una acción al hacer clic. Si hay cookies, como en una pestaña normal o en un `iframe` del mismo sitio, nada cambia.

- La página reconoce el token por su forma de JWT. Toma el parámetro llamado `token` y, si no existe, el primero que parezca un JWT; así funciona también una configuración anterior a la versión 10.00 con otro **Nombre del token**.
- No llevan el token las solicitudes que no pasan por los scripts de la página: las imágenes cargadas con `<img>`, los envíos de formularios y las ventanas abiertas en direcciones que no son de informes. Pruebe las exportaciones y los enlaces que usan sus lectores.
- La consola y las páginas de informes paginados no lo hacen. Incrústelas con un [enlace compartido](/documentation/Embedded/Share-link/) o con inicio de sesión único.

## Informes en un componente Página web

Un informe de Datafor que se muestra en el componente **Página web** de otro informe no cambia el título de la pestaña del navegador ni el encabezado de la consola, y abrirlo ahí no lo añade a **Recientes**. En la lista aparece solo el informe que abrió usted.

## Cómo obtener el ID de un informe

### Método 1: copiarlo de la URL

1. En la lista de archivos, abra el menú de acciones del informe y elija **Abrir en una nueva ventana**.

   <div align="left"><img src="./images/console-row-menu-open-new-window.png" alt="Menú de acciones de un informe con Editar, Abrir en una nueva ventana y Abrir en nueva pestaña (sin barra de herramientas)" width="640px" /></div>

2. El ID del informe es la última parte de la dirección que aparece en el navegador.

   <div align="left"><img src="./images/1721974037609.png" width="100%" /></div>


### Método 2: generarlo con código

1. Obtenga la ruta del archivo con la API.

   Por ejemplo:

   ```
   http://your-server:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public&filter=*|FILES
   ```

   <div align="left"><img src="./images/1721974712812.png" width="100%" /></div>

2. Codifique la ruta en Base64, cambiando `+` por `-` y `/` por `_`:

   ```js
   window.btoa(unescape(encodeURIComponent("/public/123.datafor"))).replace(/\+/g, "-").replace(/\//g, "_");
   ```
