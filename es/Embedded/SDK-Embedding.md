---
source: ad91e804b7
title: Incrustación con el SDK
description: Muestre un informe de Datafor dentro de un div de su propia página web con el SDK de JavaScript, autenticado con un token de incrustación.
---

# Incrustación con el SDK

Con el SDK de JavaScript, el informe se dibuja directamente en un `<div>` de su página, sin `iframe`. Su backend firma un token de incrustación (JWT) para el usuario actual, y el SDK lo envía en cada solicitud al servidor de Datafor. El proceso completo de inicio de sesión se explica en [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/#embed-token).

## Antes de empezar

1. **Cree una configuración de tokens de incrustación.** En **Configuraciones › Acceso e integración › Tokens de inserción (JWT)**, cree y habilite una configuración (consulte [JSON Web Token (JWT)](/documentation/System/JWT/)). Con ella, su backend firma un token para cada usuario: usa el **Algoritmo de firma** y la clave de la configuración (la **Clave de acceso** con los algoritmos HS, o la clave privada que corresponde a la clave pública configurada), pone el nombre de inicio de sesión de Datafor en el claim indicado en **Campo de cuenta de acceso** y añade un claim `exp` (consulte [Enviar un token](/documentation/System/JWT/#_3-send-a-token)). No firme nunca los tokens en el navegador: la clave de firma no debe salir de su servidor.
2. **Permita el origen de su página (CORS).** El SDK llama al servidor de Datafor desde el origen de su página. En **Configuraciones › Acceso e integración › Acceso entre orígenes (CORS)** (consulte [Acceso entre orígenes (CORS)](/documentation/System/CORS/)):
   - Active **Habilitar CORS**.
   - En **Orígenes permitidos**, añada el origen de la página que contiene el informe, por ejemplo `https://app.example.com`, sin ruta ni `/` final. Separe varios con comas. No use `*` en producción; mientras **Permitir credenciales** está activado, `*` no se acepta.
   - El SDK envía el token como `Authorization: Bearer <jwt>`. Desde la versión 11.00, este encabezado se permite siempre; en servidores anteriores, añada `Authorization` a **Encabezados de solicitud permitidos**.
   - Los **Métodos permitidos** predeterminados son GET, HEAD y POST. Si la consola del navegador indica que se ha bloqueado otro, por ejemplo al guardar en modo de edición, añádalo.

## Inicio rápido

```html
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
    <div id="container" style="width:100%; height:100vh;"></div>

    <script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
    <script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>

    <script>
        var container = document.getElementById('container');
        function loadDataForPage(options) {
            new Datafor.Visualizer(Object.assign({
                el: container,
                serverUrl: 'http://your-server:28080',
                jwt: 'your-jwt-token',
                onRedirectEvent: function (info) {  // the user switched page or mode (for example Edit / View)
                    loadDataForPage(info);
                }
            }, options));
        }
        loadDataForPage({ path: '/home/admin/Sales Report.datafor', mode: 'read' });
    </script>
</body>
</html>
```

`28080` es el puerto HTTP predeterminado de un servidor de Datafor. `serverUrl` es solo el origen del servidor, sin `/datafor`; el SDK añade la ruta de la aplicación.

## Cargar el SDK

`datafor-loader.js` añade los CSS y los scripts del SDK con `document.write`. Por eso:

- Cárguelo con una etiqueta `<script>` estática en el HTML de la página, después de definir `window.__dataforSDKBase`. No funciona si se inserta más tarde, por ejemplo desde un componente de Vue o React o con un elemento `<script>` creado de forma dinámica.
- `window.__dataforSDKBase` es la carpeta que contiene `datafor-loader.js`. De ella se leen todos los demás archivos del SDK.

### Opción 1: cargarlo desde el servidor de Datafor

Todos los servidores de Datafor incluyen el SDK en `/datafor/content/datafor/ui/`:

```html
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Opción 2: alojar usted los archivos del SDK

Copie el paquete del SDK en su servidor web e indique su ubicación en `__dataforSDKBase`:

```text
your-web-root/
└── lib/
    ├── datafor-loader.js          # SDK bootstrap loader
    ├── product.min.js             # Core JS
    ├── product.min.css            # Core CSS
    ├── fonts/                     # Icon fonts
    ├── worker/task.min.js         # Web Worker
    └── data/patch/
        ├── common/                # umi.js, umi.css, and async chunks
        ├── locales/               # Language packs
        └── ai-agent/              # AI Agent resources (optional)
```

```html
<script>window.__dataforSDKBase = './lib/';</script>
<script src="./lib/datafor-loader.js"></script>
```


## API

### Opciones del constructor

```js
new Datafor.Visualizer(options)
```

| Opción | Tipo | Obligatoria | Descripción |
| --- | --- | :---: | --- |
| `el` | HTMLElement | Sí | Contenedor en el que se dibuja el informe. Debe tener un ancho y un alto definidos. |
| `path` | String | Sí | Ruta del informe `.datafor` en el repositorio. |
| `mode` | String | | `'read'` para el modo de vista (valor predeterminado), `'edit'` para el modo de edición. |
| `serverUrl` | String | Sí | Origen del servidor de Datafor, por ejemplo `'http://your-server:28080'` (sin `/datafor`). |
| `jwt` | String | Sí | Token de incrustación firmado por su backend. Tiene que ser un string; cualquier otro valor se ignora y las solicitudes se envían sin token. |
| `locale` | String | | Idioma de la interfaz, como `'en-US'` o `'zh-CN'`. Si se omite, se usa el idioma que tiene el usuario en el servidor. |
| `mobile` | Boolean | | Con `true` se muestra el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/) del informe. Valor predeterminado: `false`. |
| `initialFilterValues` | Object | | Valores iniciales de los componentes de filtro. Consulte [initialFilterValues](#initialfiltervalues). |
| `filters` | String | | Filtros iniciales de datos que no necesitan un componente de filtro. Consulte [filters / setFilter](#filters-setfilter). |
| `onRedirectEvent` | Function | | Se llama, con las opciones de la página de destino, cuando el usuario cambia de página o de modo (`edit` ↔ `read`) dentro del informe, o cuando una perforación o un botón de acción abre otro informe en **Pestaña actual**. Cree una instancia nueva con esas opciones, como en el inicio rápido. Defínala siempre. Consulte [onRedirectEvent](#onredirectevent). |
| `onUpdatePageTitle` | Function | | Se llama con `(title, pathTitle)` cuando el informe se ha cargado. El SDK no cambia el `document.title` de la página contenedora; hágalo aquí si quiere ver el título del informe en la pestaña del navegador. |
| `onAuthError` | Function | | Se llama con `{ status: 401 }` cuando el servidor rechaza `jwt` (no válido, vencido o ausente). El SDK muestra el motivo solo dentro del contenedor, una vez por instancia; no toca el resto de su página ni su dirección. Para recuperarse, pida a su backend un token nuevo y cree con él otra instancia. |
| `onPageContentReadyEvent` | Function | | Se llama con `(env, render)` antes de dibujar el informe. Si la define, el SDK no lo dibuja por su cuenta: llame usted a `render()`. En un uso normal no hace falta. |

### onRedirectEvent

El SDK la llama cuando el contenedor debe mostrar otro informe u otro modo. Combine el argumento con las opciones de su constructor y cree una instancia nueva, como en el inicio rápido:

| Campo | Descripción |
| --- | --- |
| `path`, `pageId`, `mode` | Informe de destino y modo en que se abre |
| `reason` | `"drill"` cuando una perforación o un botón de acción abre un informe en **Pestaña actual** |
| `title` | Título del destino, tomado de la configuración de la perforación o de la acción al hacer clic |
| `drillFilters` | Los valores que pasa la perforación. Se aplican junto con los `filters` de usted, y el destino los muestra en una barra **Filtros de perforación** que el lector puede vaciar; quedan entonces solo sus `filters`. |
| `urlParams` | Parámetros para la dirección del destino, como los parámetros de informe que se pasan; funcionan igual que los parámetros de la URL |

Sin `onRedirectEvent`, una perforación reemplaza el informe en el mismo contenedor y la dirección de la página contenedora no cambia. El SDK no tiene **Volver**. Los destinos en **Nueva pestaña** y los enlaces no pasan por esta función.

### Métodos de la instancia

| Método | Descripción |
| --- | --- |
| `setFilter(filters)` | Filtra los datos y consulta de nuevo todos los componentes. Pase `null` para quitar el filtro. |
| `refreshData()` | Consulta de nuevo todos los componentes. |
| `resize()` | Vuelve a distribuir el informe. Llámelo cuando el contenedor cambie de tamaño sin que cambie el de la ventana, por ejemplo al abrirse un panel lateral. |
| `saveBeforeLeave()` | Guarda un informe en modo de edición que tiene cambios sin guardar; pensado para los guards de las rutas de una SPA. Si el informe no se ha guardado nunca, aparece el mismo cuadro de diálogo para darle nombre que con **Guardar** en la barra de herramientas; el informe se guarda sin salir de la página, y su guard decide adónde ir. Devuelve una `Promise`: `true` si no había nada que guardar o se guardó bien, `null` si el usuario canceló el cuadro de diálogo del nombre, `false` si no se pudo guardar (sin permiso de escritura, un error). |
| `isPageNotSaved()` | En modo de edición, si hay cambios sin guardar, devuelve el texto de la advertencia; si no, `""`. |
| `getPageKeyInfo()` | Devuelve `{ path, pageId, mode, mobile, locale }`. |
| `destroy()` | Quita el informe y libera la instancia. |

## Filtrar los datos

Hay tres formas de filtrar. Son independientes y se pueden combinar:

| | `initialFilterValues` | `filters` | `setFilter()` |
| --- | --- | --- | --- |
| Para qué sirve | Valores iniciales de los componentes de filtro | Filtro inicial de datos | Filtrar durante la ejecución |
| Necesita componentes de filtro | Sí | No | No |
| Lo ve el usuario | Sí, como selección del filtro | No | No |
| Cuándo se aplica | En la primera carga, solo en modo de vista | En la primera carga | De inmediato |

Las tres solo reducen los datos que ya puede ver el usuario con la sesión iniciada. No son un control de seguridad: para restringir los datos por usuario, use la [seguridad a nivel de fila](/documentation/Datasource/Row-Level-Security-in-Analytics/).

### initialFilterValues

Fija la selección inicial de los componentes de filtro, igual que el parámetro de URL `default_<component>` (consulte [Filtros](/documentation/Visualization/Filters/)). Cada clave es el **título** de un componente de filtro o su ID (que empieza por `UUID-`). En modo de edición, los valores se ignoran.

```js
new Datafor.Visualizer({
    // ...
    initialFilterValues: {
        country: 'Mexico',
        category: 'Bread;Candy',                      // separate several values with ;
        order_date: '1672531200000;1703980800000',    // Date: start;end as millisecond timestamps
    }
});
```

| Filtro | Formato del valor |
| --- | --- |
| **Fecha** | Inicio y fin como marcas de tiempo en milisegundos (13 dígitos): `start;end`. Los valores que no lo son, como `'2024'`, se ignoran. |
| **Deslizador numérico** | Números: `min;max`. Si un valor no es un número, el SDK ignora la entrada. |
| Otros filtros (**Desplegable**, **Cuadro de lista**, **Radio / Casilla**…) | Valores de miembros separados por `;`. |

Si varios componentes de filtro tienen el mismo título, el valor se aplica a todos. Para dirigirse a uno solo, póngales títulos distintos o use el ID del componente.

### filters / setFilter

`filters` y `setFilter()` filtran los datos directamente por un campo del modelo, sin componente de filtro.

```js
// Initial filter
new Datafor.Visualizer({
    // ...
    filters: '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
});

// Filter at runtime
visualizer.setFilter(
    '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
);

// Clear
visualizer.setFilter(null);
```

**Formato**: `{[filter1, filter2, ...]}`. Cada filtro contiene:

| Campo | Descripción | Ejemplo |
| --- | --- | --- |
| `name` | `uniqueName` del nivel del campo | `"[product_class].[product_category].[product_category]"` |
| `value` | Array de valores | `["Bread", "Candy"]` |
| `type` | `"caption"` compara con el nombre visible; `"name"`, con el nombre del miembro | `"caption"` |
| `datatype` | Tipo de datos | `"string"` |

El objeto de filtro es el mismo que en los [mensajes XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/); en esa página se explican también los rangos, la exclusión y cómo encontrar el `uniqueName` de un campo.

## Integración con frameworks

En Vue, React y otras aplicaciones de una sola página, cargue el SDK con etiquetas estáticas en la plantilla HTML de la aplicación (por ejemplo, `index.html`), no desde un componente:

```html
<!-- index.html, before your app bundle -->
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Vue 3

```vue
<template>
  <div ref="containerRef" class="datafor-container"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { onBeforeRouteLeave } from 'vue-router'

  const containerRef = ref<HTMLDivElement>()
  let visualizer: any = null

  onMounted(() => {
    const Datafor = (window as any).Datafor
    if (!Datafor || !containerRef.value) return
    visualizer = new Datafor.Visualizer({
      el: containerRef.value,
      path: '/home/admin/Sales Report.datafor',
      mode: 'edit',
      serverUrl: 'http://your-server:28080',
      jwt: 'your-jwt-token',
    })
  })

  // Save unsaved edits before leaving the route; stay if saving failed or the user cancelled
  onBeforeRouteLeave(async () => {
    if (visualizer && visualizer.isPageNotSaved()) {
      return (await visualizer.saveBeforeLeave()) === true
    }
  })

  onBeforeUnmount(() => visualizer?.destroy())
</script>

<style scoped>
  .datafor-container {
    width: 100%;
    height: 100%;
  }
</style>
```

### React

```jsx
import { useEffect, useRef } from 'react';

export default function DataforReport() {
    const containerRef = useRef(null);

    useEffect(() => {
        const visualizer = new window.Datafor.Visualizer({
            el: containerRef.current,
            path: '/home/admin/Sales Report.datafor',
            mode: 'read',
            serverUrl: 'http://your-server:28080',
            jwt: 'your-jwt-token',
        });
        return () => visualizer?.destroy();
    }, []);

    return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
```

## Observaciones

* **Una sola instancia**: solo puede haber una a la vez, y al crear otra se destruye la anterior. Para mostrar varios informes en una página, incrústelos con `iframe` (consulte [URL de los informes](/documentation/Embedded/Report-URLs/)).
* **Contenedor**: debe tener un ancho y un alto definidos. El SDK le pone `position: relative`.
* **Destruir al cambiar de ruta**: en las aplicaciones de una sola página, llame a `destroy()` al desmontar el componente.
* **Cambios globales en las solicitudes**: el SDK modifica `window.fetch` y añade un hook a las llamadas AJAX de jQuery en toda la página. Las solicitudes `fetch` relativas cuya URL contiene `datafor` se envían a `serverUrl`; esas solicitudes, y todas las AJAX de jQuery cuya URL contiene `datafor`, llevan `Authorization: Bearer <jwt>`. Evite que otras solicitudes de su página coincidan con ese patrón y no envíe solicitudes de jQuery a URL de terceros que contengan `datafor`. El cambio en `fetch` permanece después de `destroy()`; el token se elimina.
* **Conflictos de estilos**: los estilos del SDK pueden afectar a la página contenedora. Si hace falta, aísle el informe en un `iframe`.
* **Idioma**: sin `locale`, el SDK usa el idioma que tiene el usuario en el servidor; si se indica `locale`, tiene prioridad.
