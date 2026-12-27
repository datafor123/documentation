---
source: a57f8b8dba
title: Fuentes tipográficas
description: Defina la fuente de la interfaz, la predeterminada de los informes nuevos y de un informe concreto y la de los elementos de un gráfico, y vea qué usa Datafor cuando una fuente no está instalada.
---

# Fuentes tipográficas

Las fuentes se definen en cuatro lugares. La de la interfaz y las de los informes son independientes.

| Fuente | Dónde | A qué se aplica |
| --- | --- | --- |
| Fuente de la interfaz | **Configuraciones › General › Marca › Básico › Fuente de la interfaz** | Solo a los textos de la consola y del editor |
| Predeterminada de los informes nuevos | **Configuraciones › General › Configuración del sistema › Fuente predeterminada de los informes** | A los informes que se creen después; se guarda en cada uno al guardarlo por primera vez |
| Predeterminada de un informe | Visualizador → **Página › Estilo › Fuente predeterminada del informe** | A todos los elementos del informe que no tienen fuente propia, incluida la información emergente |
| Fuente de un elemento | **Estilo** de un componente → cualquier control **Fuente** | A un solo estilo de título, etiqueta, leyenda, eje o celda |

Datafor no incluye archivos de fuentes. Una fuente se usa solo si está instalada en el equipo de quien abre el informe; si no, se pasa a la siguiente de una lista integrada, que termina en las fuentes sans-serif y chinas del sistema. Un informe puede verse algo distinto en Windows y en macOS.

## Fuente de la interfaz

1. Abra **Configuraciones › General › Marca**, sección **Básico**.
2. Elija una fuente en **Fuente de la interfaz** y haga clic en **Guardar**. Los demás usuarios la ven al actualizar la página.

La fuente de la interfaz solo se aplica con **Usar marca personalizada** activado; si está desactivado, la consola y el editor usan las fuentes predeterminadas del producto. Con la marca activada se aplica también a la página de inicio de sesión y al visor de informes paginados. Cada fuente de la lista se muestra con su propia letra y lleva una indicación: **Predeterminada del sistema**, **Incluida en Windows**, **Incluida en macOS**, **Incluida en Windows y macOS** o **Requiere instalación**. Donde no está instalada, se sustituye por otras similares del sistema.

La lista depende del idioma de la interfaz: las fuentes para chino simplificado, chino tradicional y japonés solo aparecen en esos idiomas. Una fuente escrita a mano en una versión anterior se conserva hasta que elija otra, pero ya no se pueden escribir nombres nuevos.

## Fuente predeterminada de los informes nuevos

En **Configuraciones › General › Configuración del sistema › Informes › Fuente predeterminada de los informes**, elija una fuente o **Predeterminada del sistema**. Los informes nuevos la guardan la primera vez que se guardan, y los cambios posteriores no afectan a los que ya existen. Consulte [Configuración del sistema](/documentation/System/System-Configuration/).

## Fuente predeterminada de un informe

1. Abra el informe en el editor y haga clic en una zona vacía del lienzo.
2. En **Estilo**, despliegue **Fuente predeterminada del informe** y elija **Predeterminada del sistema** o una fuente de la lista. Los elementos sin fuente propia cambian de inmediato.
3. Guarde el informe. La fuente acompaña al informe cuando se copia, se exporta o se importa.

Con la interfaz en inglés, la lista ofrece Segoe UI, Arial, Calibri, Tahoma, Verdana, Trebuchet MS, Helvetica Neue y Roboto; en chino y en japonés se suman las fuentes propias de esos idiomas.

::: details Al abrir informes anteriores a la versión 10.00
- Se eliminaron *Follow interface font* y *Other local font*. Los informes que no tenían ninguna fuente guardada, o que seguían la de la interfaz, usan ahora **Predeterminada del sistema**.
- Una fuente escrita a mano se sigue aplicando y aparece como una entrada más de la lista.
:::

## Fuente de un elemento

Todos los controles de fuente del **Estilo** de un componente empiezan en **Predeterminada (nombre de la fuente)**, es decir, la fuente predeterminada del informe en vigor. Elija una fuente para usarla solo en ese elemento, o **Predeterminada** para volver a heredar la del informe. Las fuentes con remate, como SimSun y Times New Roman, y las de ancho fijo, como Consolas, solo se ofrecen aquí.

## Temas relacionados

- [Marca blanca](/documentation/Console/Branding/)
- [Configuración de la página](/documentation/Visualization/Size-Display/)
