---
source: 8686e5e36c
title: Campo de dimensión
description: Muestre como texto el valor actual de una dimensión, por ejemplo la región seleccionada; si hay varios, enumera hasta tres.
---

# Campo de dimensión

Muestra como texto un valor de una dimensión, por ejemplo la región, la tienda o el producto seleccionados, y así deja a la vista el contexto del informe. Solo muestra datos; no es un control para elegir un filtro.

## Mostrar la región seleccionada

1. Añada al lienzo **Componentes › Gráficos › Tarjetas y KPI › Campo de dimensión**. El nuevo mide 200 × 100 px y tiene el título oculto.
2. Elija un modelo en la parte superior del panel **Modelo de análisis** y ponga Region en **Campo**.
3. Para un rótulo fijo, limite **Filtros** a una sola región. Para uno que cambie, configure la interacción de los filtros del informe de modo que el componente reciba la selección.
4. Antes de dar estilo, vea el resultado con un miembro, con varios y con ninguno.

| Cuadro | Contenido |
| --- | --- |
| **Campo** | Un campo de dimensión. |
| **Eje temporal** | Campo de fecha opcional, para un filtro **Fecha** de la página que filtre por el eje temporal; consulte [Fecha](/documentation/Visualization/Datepicker/). |
| **Filtros** | Filtros del componente. |

Para que el rótulo siga una selección, use el mismo campo de negocio que el filtro que la controla. No basta con que los nombres visibles coincidan si los campos son de jerarquías o modelos distintos. Consulte [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/).

## Qué muestra

| Resultado | Se ve |
| --- | --- |
| Un miembro | El nombre del miembro. |
| Dos o tres miembros | Los nombres separados por comas, por ejemplo *North China, East China*. |
| Más de tres miembros | Los tres primeros nombres y “…”, por ejemplo *North China, East China, South China…*. No se indica cuántos hay en total. |
| Ninguna fila | El mensaje de falta de datos; consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). |

Con **Listar varios valores** desactivado se muestra solo el primer miembro, por muchos que haya.

Al situar el puntero sobre el texto se ven los nombres enumerados. Los nombres se muestran como texto sin formato, aunque contengan HTML. Cuando el componente aplica un filtro cruzado a otros o enlaza con otra página, pasa solo el primer miembro.

![Campo de dimensión en Vista previa con Region y sin filtro: las tres primeras regiones seguidas de …](../images/current/dimension-field-multi.jpg)

## Ajustar el formato al espacio

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Título › Mostrar** | Muestra un rótulo encima del valor, por ejemplo *Selected region*. | Desactivado en los nuevos, activado en informes anteriores |
| **Valor principal › Fuente** | Tamaño, color, negrita y cursiva del valor. | 28 px |
| **Valor principal › Alinear** | Alineación horizontal. | Izquierda |
| **Valor principal › Ajuste de texto** | Reparte los nombres largos en varias líneas. | Activado |
| **Valor principal › Listar varios valores** | Enumera los tres primeros miembros cuando hay varios. Desactivado: muestra solo el primero. | Activado; desactivado en informes anteriores a la 10.00, que mostraban solo el primer miembro |
| **Datos vacíos** | Mensaje cuando ninguna fila cumple las condiciones. | El de la página |

Dé ancho suficiente a los nombres largos de productos o tiendas. No diseñe el informe como si siempre fuera a haber un solo valor, salvo que los filtros lo garanticen. Evite el nombre de una región concreta como texto para la falta de datos: daría a entender que hay un filtro activo cuando en realidad no hay coincidencias.

## Si el texto no es el correcto

Un rótulo que cambia mientras los gráficos relacionados siguen igual confunde a los lectores. Al cambiar el filtro que los controla deben actualizarse el texto y los gráficos, así que revise las interacciones de todos los componentes de destino.

Si el componente muestra varios valores o termina en “…”, limite sus filtros o la selección que lo controla a un solo miembro. Si muestra un valor inesperado, compruebe el modelo, el campo exacto y los vínculos con los filtros. Para un encabezado fijo, o una frase compuesta con valores dinámicos, use **Asistentes › Texto**.
