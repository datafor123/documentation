---
source: a61ce4b32c
title: Filtro de tabla jerárquica
description: Dé a elegir a los lectores miembros de cualquier nivel de una jerarquía, con columnas de medidas, Mostrar más en los niveles largos y Ajustar columnas al ancho.
---

# Filtro de tabla jerárquica

El **Filtro de tabla jerárquica** muestra una jerarquía como un árbol desplegable, con columnas de medidas si se desea, y filtra los componentes vinculados por el nodo que selecciona el lector, por ejemplo *Food & Beverage › Snacks*.

![Filtro de tabla jerárquica con Category L1 › Category L2 › Product y una columna Net Sales](./images/hierarchy-filter.png)

## Configurar el filtro

1. Añada **Componentes › Filtros › Filtro de tabla jerárquica**.
2. En **Datos**, ponga los niveles en **Campos jerárquicos**, de arriba abajo, por ejemplo **Category L1**, **Category L2**, **Product**.
3. De forma opcional, añada medidas a **Campos**; se muestran como columnas junto al árbol.
4. Defina **Valor predeterminado**, **Selección múltiple** y **Mostrar 'Todos'**.
5. En **Acciones › Interacciones**, marque los **Componentes vinculados**.

![Ajustes de Datos del Filtro de tabla jerárquica](./images/hierarchy-filter-data.png)

El encabezado de la columna del árbol enumera todos los niveles, separados por “ / ”: *Category L1 / Category L2 / Product*.

## Niveles largos: Mostrar más

Con **Estilo › Niveles expandidos por defecto** en **Sin expansión**, el primer nivel y cada nodo que se despliega cargan **1000 miembros cada vez**. Al final, la fila **Mostrar más (1,000 de 3,452 mostrados)** carga el siguiente bloque. Un nodo superior cuyos hijos no se han cargado todos no aparece como seleccionado por completo. Las exportaciones no tienen este límite.

## Lista o desplegable

**Estilo › Visualización** decide cómo ocupa el filtro el espacio de la página:

- **Lista** (predeterminada): el árbol está siempre a la vista, como en la imagen anterior. Es lo indicado cuando la jerarquía es una vía principal para leer la página.
- **Desplegable**: el componente es un solo cuadro de selección, como el del filtro Desplegable, y el árbol se abre debajo en una ventana emergente (encima, si debajo no hay sitio). Marcar, desplegar, **Mostrar más** y las columnas de medidas funcionan como en la lista. Con **Selección múltiple** desactivada, la ventana se cierra al elegir; si está activada, se cierra cuando el lector hace clic fuera o presiona Esc. Es lo indicado en una barra de filtros, junto a otros desplegables.

![Filtro de tabla jerárquica con Category / Subcategory y Visualización en Desplegable: Storage, dentro de Furniture, está marcado, el cuadro de selección muestra Storage y el árbol está abierto debajo](./images/hierarchy-filter-dropdown.png)

## Estilo

| Ajuste | Dónde | Observaciones |
| --- | --- | --- |
| **Mostrar** | Estilo › Encabezado | Muestra u oculta la fila de encabezado. |
| **Ajustar columnas al ancho** | Estilo › Cuadrícula | Activado en los filtros nuevos: las columnas se ensanchan hasta ocupar el componente; las que haya cambiado de tamaño conservan su ancho. |
| **Niveles expandidos por defecto** | Estilo | Cuántos niveles aparecen desplegados al abrir el informe. |
| Altura de fila, fuentes, colores | Estilo › Cuadrícula, Contenido | Como en la [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/). |

## Qué pueden hacer los lectores

- Un clic en un nodo lo selecciona; un clic en **Todos** borra la selección. **Borrar selecciones**, en la barra del filtro, hace lo mismo.
- **Restablecer filtros**, en un [Botón de filtros](/documentation/Visualization/Filter-Button/), y **Actualizar** devuelven el valor predeterminado.
- El Filtro de tabla jerárquica no recibe valores de la URL ni tiene el interruptor **Filtrar en cascada otros filtros**.

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Crear jerarquías](/documentation/Model/Creating-Hierarchy/)
