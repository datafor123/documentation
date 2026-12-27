---
source: 9d31e9804d
title: Acciones al hacer clic y visibilidad
description: Haga que imágenes, iconos, formas y botones respondan a un clic, y muestre u oculte componentes según un parámetro, el usuario o el rol.
---

# Acciones al hacer clic y visibilidad

## Acciones al hacer clic

Imagen, Icono y Forma tienen **Acciones › Acción al hacer clic › Al hacer clic**; Texto y Texto enriquecido, no. El Botón de acción tiene las mismas acciones, con los mismos nombres, en **Acciones › Acción al hacer clic › Al hacer clic**.

| Acción | Qué hace | Ajustes |
| --- | --- | --- |
| **Ir a informe** | Abre otra página de informe | **Ajustes de salto**: la página de destino, cómo se abre (pestaña actual, pestaña nueva, ventana en el punto de clic, ventana emergente), **Pasar filtros**, con el campo de destino de cada filtro de la página, y **Pasar parámetros del informe** |
| **Abrir enlace** | Abre una dirección web | **URL del enlace**, **Abrir en**: Ventana actual, Ventana nueva (predeterminada), Ventana en el punto de clic, Ventana emergente |
| **Cambiar pestaña** | Muestra una pestaña de un componente Pestañas | **Componente de pestañas**, **Cambiar a** |
| **Restablecer filtros** | Devuelve todos los filtros a su valor inicial | – |
| **Borrar filtros** | Pone en Todos los filtros que se pueden borrar | – |
| **Actualizar página** | Vuelve a consultar los datos de todos los componentes; la página no se recarga | – |
| **Exportar PDF** | Exporta la página | – |
| **Pantalla completa** | Muestra la página en pantalla completa; otro clic sale de ella | – |
| **Abrir análisis con IA** | Abre una lectura de los datos hecha por la IA | **Alcance del análisis**: Toda la página, Pestaña actual, Componentes elegidos |

![Lista Acción al hacer clic de un botón de acción](./images/button-click-action-list.png)

- Las acciones se ejecutan en el informe, es decir, en la vista previa y en el modo de vista. En el editor, el clic selecciona el componente. La excepción es el Botón de acción, que también ejecuta ahí su acción: las páginas de informe y los enlaces se abren en una pestaña nueva, y Restablecer filtros y Borrar filtros solo funcionan en el informe.
- **Ir a informe** pasa al informe de destino las selecciones actuales de los filtros de la página. Cada filtro va al mismo campo del destino, así que con el mismo modelo de análisis no hay que asignar nada; con otro modelo, elija en **Pasar filtros** un campo de destino para cada filtro. Vacíe el cuadro para no pasar un filtro. **Pasar parámetros del informe** envía los parámetros a los que tienen el mismo nombre. De los filtros de fecha se pasan el inicio y el fin. No se pasan los filtros de árbol jerárquico con varias rutas seleccionadas, los rangos numéricos ni las expresiones de filtro avanzado.
- El puntero se convierte en una mano solo cuando la acción está completa, por ejemplo **Abrir enlace** con una URL.
- Los enlaces, los cuadros de entrada y los botones que haya dentro del componente siguen haciendo lo suyo.
- Una Forma sin acción deja pasar los clics a los componentes que tiene debajo, de modo que sirve como fondo.

**Restablecer filtros** y **Borrar filtros** funcionan como en el [Botón de filtros](/documentation/Visualization/Filter-Button/).

## Visibilidad

**Acciones › Visibilidad › Mostrar** está disponible en Texto, Texto enriquecido, Imagen, Icono, Forma, Botón de acción, Página web e Insight de IA.

![Visibilidad según un parámetro del informe](./images/visibility-group.png)

| Mostrar | El componente se ve |
| --- | --- |
| **Siempre** (predeterminado) | Siempre |
| **Oculto en vista previa** | Solo en el editor, para notas destinadas a otros autores |
| **Según parámetro del informe** | Cuando el **Parámetro del informe** cumple la **Condición** con los **Valores** |
| **Según usuario actual** | Para los usuarios que indique |
| **Según rol actual** | Para los roles que indique |

**Condición**: **Es uno de**, **No es ninguno de**, **Está vacío**, **No está vacío**. Una regla incompleta no tiene efecto. El valor del parámetro se toma del filtro vinculado a él; después, de la URL y, por último, de su valor predeterminado. Los componentes aparecen y desaparecen a medida que cambia.

En el editor, los componentes ocultos se dibujan semitransparentes y con la marca *Oculto en vista previa* o *Condicional*.

![En el editor, un Texto definido como Oculto en vista previa y un Botón de acción con una regla de parámetro, marcado como Condicional](./images/visibility-marks.png)

La visibilidad sirve para la presentación, no para la seguridad: los componentes ocultos siguen formando parte del informe. El acceso a los datos se controla con los permisos y la seguridad a nivel de fila.

## Desactivar un botón de acción

El Botón de acción tiene además **Acciones › Condición de desactivación › Desactivar**: **Nunca** (predeterminado) o **Según parámetro del informe**. Un botón desactivado se ve con el estilo de ese estado y no hace nada. El Botón de datos (antiguo) conserva **Cuando no hay datos**, para los botones vinculados a un campo cuya consulta no devuelve nada.

Ver también: [Elementos auxiliares](/documentation/Visualization/Assist-Components/) · [Valores dinámicos](/documentation/Visualization/Dynamic-Values/) · [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/)
