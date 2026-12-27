---
source: 10ed8638c1
title: Sin datos y mensajes de error
description: Qué muestra un componente cuando su consulta no devuelve nada, falla o queda cortada, y cómo definir el mensaje de falta de datos.
---

# Sin datos y mensajes de error

Un componente que no tiene nada que dibujar explica el motivo con un texto gris en el centro.

## Resultados vacíos

| Mensaje | Causa |
| --- | --- |
| *No hay datos con los filtros actuales* | Un filtro, un parámetro o un valor recibido en la URL no deja ninguna fila. |
| *No hay datos con las condiciones de vínculo actuales* | Un clic en otro gráfico (filtro cruzado) no deja ninguna fila. |
| *Sin datos* (o su propio texto) | La consulta no devuelve filas aunque no haya ninguna condición. |

El mensaje no tiene botones. Sitúe el puntero sobre el componente: aparece su barra, como siempre, y **Condiciones** muestra todas las condiciones aplicadas, con **Quitar** en cada vínculo y **Quitar todos los vínculos**. Si **Estilo › Barra de herramientas › Modo de visualización** está en **Oculto** (el valor predeterminado en las tarjetas), el componente no tiene barra y los lectores no pueden abrir la lista; elija **Mostrar al pasar el cursor** para que puedan hacerlo.

![Resultado vacío con la barra y su botón Condiciones al situar el puntero encima](./images/conditions-empty.png)

Algunos gráficos tienen su propia forma de mostrarlo: un pastel con todos los valores en 0 dibuja un anillo gris con *Todos los valores son 0*, y un indicador o un indicador circular sin datos muestra el mensaje en lugar de una escala vacía.

## Definir el mensaje de falta de datos

| Nivel | Dónde | A qué afecta |
| --- | --- | --- |
| Componente | Estilo › **Datos vacíos** | Este componente |
| Página | Página › Estilo › **Datos vacíos** | Los componentes sin configuración propia |
| Sistema | Configuraciones › General › Configuración del sistema › Informes › **Mensaje sin datos** | Todos los informes y componentes sin configuración propia, desde la próxima vez que se abra el informe |

![Ajustes de Datos vacíos de la página](./images/page-empty-data.png)

- **Mostrar mensaje**: si está desactivado, los lectores ven el componente en blanco (los autores siguen viendo un mensaje tenue).
- **Texto sin datos**: déjelo vacío para usar el texto del sistema, que el cuadro muestra en gris, o, si el sistema no tiene ninguno, *Sin datos* en el idioma del lector. Si el sistema tiene un texto, la única manera de que un informe vuelva a mostrar *Sin datos* es escribirlo.
- **Fuente**: tamaño y color del mensaje.

Los informes guardados con una versión de la 10.00 a la 10.02 mientras el mensaje del sistema estaba personalizado llevan ese texto dentro del propio informe y lo conservan; borre el **Texto sin datos** de la página para que vuelvan a seguir la configuración del sistema.

Una Tarjeta de medida puede mostrar en su lugar un texto de sustitución: Estilo › Datos vacíos › **Valor vacío como**.

## Errores

| Mensaje | Causa | Qué hacer |
| --- | --- | --- |
| *La consulta superó el tiempo de espera. Reduzca los filtros e inténtelo de nuevo* | La consulta tardó más que el tiempo de espera del motor de consultas. | Acote más los datos con los filtros, o pida a un administrador que revise el modelo o el tiempo de espera. |
| *No tiene permiso para ver estos datos* | El usuario no puede leer el modelo o sus datos. | Solicite acceso. |
| *No se pudo cargar el modelo de análisis que usa este componente. Pida al administrador que revise el modelo* | El modelo falla para todos, por ejemplo porque una tabla o vista SQL que usa ya no existe o no devuelve una columna clave. Antes de la 10.02 aparecía como un error de permisos o de *modelo dañado*. | Un administrador debe abrir el modelo; en el registro del servidor hay una línea *Analysis model: name failed to load: reason*. |
| *Un campo usado por este componente ya no existe* | Un campo o miembro del modelo ha cambiado de nombre o se ha eliminado. | Reemplace el campo en la pestaña Datos. |
| *No se pudieron cargar los datos* | Cualquier otro error. | Haga clic en **Reintentar**. |

**Reintentar** aparece cuando se supera el tiempo de espera y en otros errores, pero no cuando el modelo no se pudo cargar. Los autores tienen además **Detalles**, con el texto del error que da el servidor; los lectores no lo ven nunca.

## Resultados cortados

Si una consulta devuelve más filas que el **Máximo de registros de consulta** de la página (Página › Configuraciones › Rendimiento, 20.000 de forma predeterminada), el componente dibuja las primeras y muestra un icono de advertencia en la esquina inferior derecha. Al situar el puntero sobre él se lee *Solo se muestran las primeras {shown} de {total} filas*. A los autores les dice además qué hacer: añadir un filtro o un límite de filas, o aumentar el **Máximo de registros de consulta** en la [configuración de la página](/documentation/Visualization/Size-Display/#row-limit). A los lectores les indica que añadan un filtro.

![Gráfico de líneas cortado en 1,000 filas, con el icono de advertencia y su mensaje](./images/truncated-results-notice.png)

Las filas se toman en el orden de la consulta, así que una serie temporal cortada termina antes de tiempo, como la del gráfico anterior, que se detiene en septiembre de 2024.

Aun así, un gráfico puede no dibujarse si tiene más puntos de datos que el límite, porque una fila puede dar varios puntos. Con dos o más medidas se dibuja un punto por medida y fila: 15.000 filas con dos medidas son 30.000 puntos. En los gráficos de líneas y de columnas cuentan solo los puntos que tienen valor, no los huecos que se completan cuando falta una combinación de leyenda y categoría. El gráfico muestra entonces *Los puntos de datos ({count}) superan el límite. Por favor, agregue un filtro o aumente "Máximo de registros de consulta" en la configuración de la página.*

## Qué ajuste necesito

| Situación | Ajuste |
| --- | --- |
| Todo el resultado está vacío | El mensaje de falta de datos (esta página) |
| Hay algunas celdas vacías | **Valores vacíos como**, en la medida; consulte [Tabla](/documentation/Visualization/Table/) |
| Deben aparecer también los miembros sin datos | [Mostrar ítems sin datos](/documentation/Analysis/Show-Items-with-No-Data/) |

Ver también: [Configuración de la página](/documentation/Visualization/Size-Display/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
