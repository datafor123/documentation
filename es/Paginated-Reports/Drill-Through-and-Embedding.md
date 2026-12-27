---
source: f1362443e0
title: Perforación e incrustación
description: Abra un informe paginado desde un panel con los valores del clic como parámetros, e incruste el visor en otra página con una URL.
---

# Perforación e incrustación

## De un panel a un estado detallado

Un panel muestra la tendencia, y un clic en una barra abre el informe paginado con el detalle de esa barra. Es la [perforación](/documentation/Analysis/Drill-through/) habitual de un componente (abrir otro informe desde un dato), con un informe paginado como destino.

1. En el editor del panel, seleccione el componente, sitúe el puntero sobre la medida en **Datos** y elija **⋮ › Perforación**.
2. En **Destino**, elija **Informe** y seleccione el informe paginado: busque su nombre o recorra las carpetas. Los paneles y los informes paginados están en la misma lista; los paginados llevan un icono verde azulado.
3. **Pasar filtros** muestra los parámetros del informe. Para cada campo del panel que quiera pasar, elija el parámetro que debe recibirlo. Los campos y parámetros con el mismo nombre se asignan solos. Si el informe no tiene parámetros, aparece *Este informe paginado no tiene parámetros*; se abre igualmente, sin filtrar.
4. En **Abrir en**, elija **Pestaña actual**, **Nueva pestaña**, **Ventana emergente** o **Ventana en el punto de clic**. Las cuatro funcionan con informes paginados.
5. Haga clic en **Aceptar** y pruebe con un clic en dos miembros distintos.

Cómo llegan los valores:

| Campo del panel | Parámetro del informe | Qué se pasa |
| --- | --- | --- |
| Un miembro de una dimensión (uno o varios seleccionados) | **Selección múltiple** | Todos los miembros seleccionados, por su nombre |
| Un miembro de una dimensión | Texto, número | El primer miembro seleccionado |
| Un año, trimestre, mes o día en el que se hace clic, o un filtro de rango de fechas | Dos parámetros de tipo **Fecha** (o fecha y hora) | El primer parámetro recibe el inicio del periodo y el segundo, el fin; con un clic en *2025 Q3* se pasan 2025-07-01 y 2025-09-30 |
| Parámetros del panel, con **Pasar parámetros del informe** activado | Parámetros con el mismo nombre | Sus valores actuales |

No se pasan los miembros excluidos, las expresiones ni los campos sin asignar. Los nombres de los miembros deben coincidir con los del modelo que usa el informe paginado; entre dos informes del mismo modelo coinciden siempre.

El destino se abre en `…/api/repos/<path>/viewer?p_<name>=<value>…`, la misma dirección que muestra el visor en una pestaña nueva, así que lo que se ve es exactamente el informe generado con esos parámetros. Para usarlo, los lectores necesitan permiso de lectura sobre el informe paginado y sobre su modelo o su conexión.

## Incrustar el visor

El visor se puede poner en un iframe o abrir con un enlace desde otra aplicación. Forme la dirección con la ruta del informe (con `:` en lugar de `/`) y añada los parámetros:

```text
https://bi.example.com/datafor/api/repos/:public:Docs:Regional Sales Statement.pagereport/viewer
    ?toolbar=false&paramPanel=hidden&p_region=East%20China&p_full_date_from=2026-01-01&p_full_date_to=2026-03-31
```

| Parámetro | Efecto |
| --- | --- |
| `p_<name>` | Da valor a un parámetro; repita la clave para pasar varios valores a uno de selección múltiple. |
| `paramPanel=left` / `top` / `collapsed` / `hidden` | Dónde aparece el panel de parámetros, o que no aparezca. Con `hidden`, el informe se genera de inmediato con los valores de la URL y los predeterminados; si queda vacío un parámetro obligatorio, el panel se abre de todos modos para completarlo. Se combinan como `top,collapsed`. |
| `toolbar=false` | Sin barra de herramientas; los botones de página pasan a la barra flotante de abajo a la derecha, y no se puede exportar. |
| `locale=en-US` | Idioma de la interfaz del visor. |

Con un parámetro oculto (consulte [Conjuntos de datos y parámetros](/documentation/Paginated-Reports/Datasets-and-Parameters/#parameters)), un valor que llega en la URL, como un número de cliente, no aparece en el panel ni en el resumen de filtros. Eso no impide que alguien modifique la URL. Cuando los datos deban depender de quién ha iniciado sesión, ponga el **Origen del valor** del parámetro en **Usuario**: toma siempre el valor del usuario con la sesión iniciada e ignora los de la URL.

El inicio de sesión funciona como en los paneles. El visor usa la sesión de Datafor, así que incrústelo detrás del mismo inicio de sesión o pase un token, como se describe en [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/). Si el iframe está en otro origen, hay que añadir el host en [Acceso entre orígenes (CORS)](/documentation/System/CORS/).

Las exportaciones también son URL normales: `…/plugin/datafor-pagereport/api/render/export?path=<report path>&format=pdf&p_region=East%20China` devuelve el archivo directamente (de forma síncrona, hasta 200.000 filas con conjuntos de datos SQL y 100.000 con conjuntos de datos de modelo). Para archivos programados, use una [suscripción](/documentation/Paginated-Reports/Subscriptions/).

## Todavía no disponible

- Un componente que incruste un informe paginado dentro de la página de un panel, y el cambio de parámetros mediante mensajes entre ventanas, están previstos para una versión posterior. Hasta entonces, use la perforación o un iframe con una URL.

## Temas relacionados

- [Perforación: abrir otro informe desde un dato](/documentation/Analysis/Drill-through/)
- [Ver, paginar y exportar](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [URL de los informes: abrir, editar, incrustar](/documentation/Embedded/Report-URLs/)
