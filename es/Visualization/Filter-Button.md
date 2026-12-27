---
source: ad709dcad1
title: Botón de filtros
description: Dé a los lectores un botón para restablecer o borrar todos los filtros, o para aplicar varios cambios de filtro a la vez.
---

# Botón de filtros

Un **Botón de filtros** actúa a la vez sobre todos los filtros de la página. Lo que hace se elige en **Estilo › Botón › Acción**:

| Acción | Texto predeterminado | Efecto |
| --- | --- | --- |
| **Restablecer** | Restablecer filtros | Devuelve cada filtro al valor que tenía al abrir la página, incluidos los recibidos en la URL, y anula los filtros cruzados entre gráficos. Se conservan los niveles a los que se haya llegado al profundizar. |
| **Borrar** | Borrar filtros | Pone en **Todos** los filtros que se pueden borrar. Las selecciones únicas obligatorias y los componentes Fecha vuelven a su valor predeterminado. |
| **Aplicar** | Aplicar | Hace que los filtros esperen: los lectores cambian varios y los gráficos consultan los datos una sola vez, al hacer clic en **Aplicar**. |

![Ajustes de Estilo del botón de filtros con Acción en Aplicar](./images/filter-button-style.png)

El botón tiene además **Texto del botón**, **Fuente**, **Color de fondo**, **Color del borde** y **Radio de las esquinas**. Solo funciona con el informe abierto o en vista previa; en modo de edición aparece atenuado, con el aviso *Disponible al abrir o previsualizar el informe*. También se atenúa cuando no hay nada que hacer, por ejemplo *Todos los filtros tienen su valor inicial; no hay nada que restablecer*.

## Modo Aplicar

Ponga en la página un Botón de filtros con **Acción › Aplicar** si las consultas son costosas o si los lectores suelen cambiar varios filtros juntos.

1. Añada **Componentes › Filtros › Botón de filtros** y elija **Acción › Aplicar**.
2. Guarde el informe y ábralo.
3. Cambie uno o varios filtros. Los gráficos no se actualizan todavía: cada filtro modificado lleva un distintivo naranja con un reloj, y el botón se activa: *Los filtros han cambiado. Haga clic para actualizar los objetos visuales*.
4. Haga clic en **Aplicar**. Cada componente afectado consulta los datos una sola vez.

![Dos filtros modificados: distintivos con reloj en los filtros, gráficos sin actualizar y Aplicar activo](./images/filter-button-apply-pending.png)

![Después de Aplicar, los gráficos muestran solo East China y Online](./images/filter-button-applied.png)

Mientras hay cambios pendientes:

- Los filtros en cascada que dependen de uno modificado actualizan igualmente su lista de miembros.
- El filtro cruzado por un clic en un gráfico, la exploración por niveles, la paginación y los cambios de pestaña siguen siendo inmediatos y usan los últimos valores aplicados.
- Los botones **Restablecer** y **Borrar** de la misma página aplican también los cambios pendientes; **Actualizar**, en la barra del informe, los descarta.
- Si se cambia un filtro y se vuelve a dejar como estaba, no queda nada que aplicar.

Para que los filtros vuelvan a tener efecto inmediato, elimine el botón Aplicar.

## Observaciones

- El botón afecta solo a los componentes de filtro. Un filtro vinculado a un parámetro también se restablece y se borra, y devuelve el valor al parámetro, de modo que lo siguen las fórmulas y los demás controles que lo usan; **Aplicar** no lo hace esperar. A los controladores de parámetros de informes antiguos no les afecta en absoluto.
- **Restablecer** no borra la caché del servidor; **Actualizar**, en la barra del informe, sí.

Ver también: [Filtros](/documentation/Visualization/Filters/)
