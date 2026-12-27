---
source: 403abbc1d4
title: Acceso entre orígenes (CORS)
description: Permita que páginas web de otros orígenes, como la que incrusta un informe con el SDK de JavaScript, llamen al servidor de Datafor desde el navegador.
---

# Acceso entre orígenes (CORS)

Un origen es la combinación de esquema, host y puerto, como `https://app.example.com`. El navegador deja que el JavaScript de un origen llame a un servidor de otro solo si ese servidor lo autoriza con encabezados de respuesta CORS. Aquí se define qué orígenes acepta Datafor y qué pueden enviar.

Esta configuración hace falta cuando una página ajena a Datafor llama a su servidor desde el navegador; el caso más habitual es el [SDK de JavaScript](/documentation/Embedded/SDK-Embedding/). No la necesitan los informes que se muestran en un `iframe`, los [enlaces compartidos](/documentation/Embedded/Share-link/) ni los mensajes [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/), porque las solicitudes del informe salen de la propia página de Datafor que hay dentro del marco.

## Configuración

Abra **Configuraciones › Acceso e integración › Acceso entre orígenes (CORS)**. Los ajustes valen para el inquilino actual.

| Grupo | Ajuste | Valor de fábrica | Qué hace |
| --- | --- | --- | --- |
| **Configuración básica** | **Habilitar CORS** | Desactivado | Mientras está desactivado, Datafor no envía encabezados CORS y los navegadores bloquean las llamadas de otros orígenes. |
| | **Orígenes permitidos** | Vacío | Orígenes que pueden llamar a Datafor, escritos exactamente como los envía el navegador: esquema, host y, si no es el predeterminado, puerto, sin ruta ni `/` final, por ejemplo `https://app.example.com` o `http://localhost:5173`. Separe varios con comas. `*` permite todos los orígenes; no lo use en producción. |
| | **Dominios de confianza** | Vacío | Otros orígenes, separados por comas, que se tratan como los **Orígenes permitidos** mientras **Habilitar CORS** está activado. Hasta la versión 10.02, este campo estaba en la página Dirección del sitio; los valores existentes se conservaron. |
| | **Métodos permitidos** | GET, HEAD, POST | Métodos HTTP que pueden usar otros orígenes. Haga clic en **Agregar**, escriba un método y presione **Enter**. |
| **Encabezados de solicitud y respuesta** | **Encabezados de solicitud permitidos** | Content-Type, X-CSRF-Token | Encabezados que pueden enviar otros orígenes; para añadir uno, haga clic en **Agregar encabezado**. Desde la versión 11.00, `Authorization`, `X-Requested-With` y `Content-Type`, que son los que envía el SDK, se permiten siempre, aunque no estén en la lista. Si se quitan todas las entradas, Datafor permite los encabezados que pida el navegador. |
| | **Encabezados de respuesta expuestos** | Vacío | Encabezados de respuesta que pueden leer los scripts de otros orígenes, por ejemplo `Content-Disposition`. |
| | **Permitir credenciales** | Activado | El navegador puede enviar y recibir cookies en las llamadas de los orígenes permitidos. Mientras está activado, **Orígenes permitidos** no puede contener `*`; al guardar aparece *Los dominios permitidos no pueden ser \* cuando se permiten credenciales. Introduzca dominios de origen explícitos.* |

Haga clic en **Guardar** en la barra de la parte inferior. **Descartar** recupera los valores guardados.

Los **Orígenes permitidos** se pueden escribir uno por línea, como dice la ayuda del campo: al guardar, los saltos de línea y los espacios se convierten en comas, también en **Dominios de confianza**. El servidor solo separa por comas, así que, si escribe el ajuste por otra vía, separe los orígenes con ellas: `https://app.example.com,https://portal.example.com`.

## Cómo responde Datafor

Con **Habilitar CORS** activado, si una solicitud lleva un encabezado `Origin` que está en **Orígenes permitidos** o en **Dominios de confianza**, Datafor añade a la respuesta:

- `Access-Control-Allow-Origin` con ese origen, y `Vary: Origin`;
- `Access-Control-Allow-Credentials: true`, si **Permitir credenciales** está activado;
- `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers` y, si se ha definido, `Access-Control-Expose-Headers`, con los ajustes anteriores.

Datafor responde él mismo, con el estado 200, a las solicitudes previas (preflight) `OPTIONS` del navegador. Las de orígenes no permitidos no reciben encabezados CORS, y el navegador las bloquea.

Un origen de cualquiera de las dos listas recibe además un encabezado `Content-Security-Policy` que lo incluye en `frame-ancestors`, `script-src`, `style-src` y `font-src`, de modo que una página de ese origen puede mostrar Datafor en un marco. Este encabezado se envía incluso con **Habilitar CORS** desactivado.

Una solicitud a la dirección de un inquilino (`/datafor/t/<tenant id>/…`) se comprueba con las listas de ese inquilino.

## Configurar CORS para el SDK

El SDK envía el token de incrustación en un encabezado `Authorization: Bearer <jwt>`. Una solicitud entre orígenes con ese encabezado siempre va precedida de una solicitud previa, así que el servidor tiene que permitir el origen:

1. Active **Habilitar CORS**.
2. En **Orígenes permitidos**, escriba el origen de la página que contiene el SDK, por ejemplo `https://app.example.com`.
3. Deje `X-CSRF-Token` en **Encabezados de solicitud permitidos**. Antes de la versión 11.00 había que añadir también `Authorization`.
4. Si la consola del navegador indica que se ha bloqueado un método, por ejemplo al guardar un informe en modo de edición, añádalo a **Métodos permitidos**.
5. Haga clic en **Guardar**.

Para comprobar el resultado, envíe una solicitud previa desde un terminal y busque `Access-Control-Allow-Origin` y `Authorization` en los encabezados de la respuesta:

```bash
curl -i -X OPTIONS \
  -H "Origin: https://app.example.com" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: authorization" \
  https://bi.example.com/datafor/plugin/datafor/api/extension/auth/fetchUser
```

## Solución de problemas

| Mensaje de la consola del navegador | Causa probable | Qué hacer |
| --- | --- | --- |
| Falta el encabezado `Access-Control-Allow-Origin` | **Habilitar CORS** está desactivado, o el origen de la página no figura exactamente igual en **Orígenes permitidos** (otro esquema o puerto, una ruta o una `/` final) | Active **Habilitar CORS** y escriba el origen tal como lo muestra el navegador en el encabezado `Origin` de la solicitud. |
| No se permite el encabezado de solicitud `authorization` | Un servidor anterior a la versión 11.00 sin `Authorization` en **Encabezados de solicitud permitidos** | Añádalo y guarde, o actualice Datafor. |
| No se permite el método `PUT` (u otro) | El método no está en **Métodos permitidos** | Añádalo y guarde. |
| Las llamadas funcionan en un inquilino, pero no en otro | Los ajustes, incluidos los **Dominios de confianza**, son de cada inquilino | Repita la configuración en ese inquilino. |
