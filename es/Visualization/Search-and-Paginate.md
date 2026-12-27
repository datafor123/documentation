---
source: d12c6bbd97
title: Búsqueda y paginación
description: Filtre por una palabra clave que el nombre de un miembro contiene o con la que empieza o termina, o recorra uno a uno los miembros de un campo.
---

# Búsqueda y paginación

![Buscar con la palabra clave zhou y Paginación en East China, los dos vinculados a un gráfico Net Sales by City que ahora muestra Hangzhou y Suzhou](./images/search-paginate-linked.jpg)

## Buscar

**Buscar** filtra los componentes vinculados por los miembros cuyo nombre visible coincide con la palabra clave que escribe el lector, por ejemplo *Shang* para Shanghai.

1. Añada **Componentes › Filtros › Buscar**.
2. En **Datos**, elija el **Modelo de análisis** y el **Campo de búsqueda**, por ejemplo **City**.
3. En **Acciones › Palabra clave › Condición**, elija cómo se compara la palabra clave (se explica a continuación).
4. En **Acciones › Interacciones**, marque los **Componentes vinculados**. También está disponible **Filtrar en cascada otros filtros**.

| Condición | Conserva los miembros cuyo nombre | Con *ville* quedan |
| --- | --- | --- |
| **Contiene** (predeterminado) | contiene la palabra clave en cualquier posición | Nashville, Villeneuve |
| **No contiene** | no la contiene | todas las demás ciudades |
| **Empieza por** | empieza por ella | Villeneuve |
| **Termina en** | termina en ella | Nashville |
| **Es** | es exactamente la palabra clave | ninguna |

La comparación no distingue mayúsculas de minúsculas, y los caracteres especiales se buscan tal cual. Con **Varias palabras clave** activado, los lectores las separan con espacios o con una barra (**Separador**), y **Coincidencia** decide si un miembro debe cumplir **Todas** o **Cualquier elemento**. Con **No contiene**, *Todas* quita los miembros que contienen todas las palabras clave y *Cualquier elemento*, los que contienen alguna de ellas.

Los lectores escriben una palabra clave y presionan Enter o hacen clic en el botón de búsqueda; con **Búsqueda automática** activado, se busca mientras escriben, tras un breve **Retraso**. La palabra clave se conserva cuando cambia otro filtro y se borra con **Borrar selecciones**, en la barra del filtro.

## Paginación

**Paginación** muestra un solo miembro cada vez, con las flechas **‹** y **›**, por ejemplo para recorrer las regiones en una presentación.

1. Añada **Componentes › Filtros › Paginación**.
2. En **Datos**, elija el **Modelo de análisis**, el **Campo** y, si lo desea, un miembro en **Predeterminado**.
3. Marque los **Componentes vinculados**.

Sin selección, el control muestra **Todos**. Desde el primer miembro, **‹** vuelve a **Todos**; **›** se detiene en el último y no vuelve a empezar. En el modo de edición también se puede avanzar y retroceder: así se define el valor predeterminado, y el informe queda marcado como modificado. Paginación no tiene el botón **Borrar selecciones** ni valores predeterminados relativos.

Ver también: [Filtros](/documentation/Visualization/Filters/) · [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/)
