---
source: 78e905be8a
title: Grupos de miembros
description: Muestre varios miembros de un campo de dimensión como un solo elemento con nombre en un gráfico o una tabla, por ejemplo Digital para tres canales de venta, sin cambiar el modelo.
---

# Grupos de miembros

Los **grupos de miembros** reúnen varios miembros de un campo de dimensión en un solo elemento. En el ejemplo Larkwood Retail Sales, al agrupar *Mobile App*, *Social Media* y *Website* como *Digital*, cinco canales de captación pasan a ser tres filas, barras o sectores. El valor del grupo se vuelve a calcular a partir de los datos de sus miembros, con la agregación propia de la medida.

![Net Sales por Acquisition Channel antes y después de agrupar: Mobile App $1,561,191, Social Media $682,533 y Website $3,157,480 pasan a ser un solo elemento, Digital $5,401,204, junto a In-Store Sign-up y Referral](./images/member-groups-concept.svg)

Los grupos se guardan con el componente en el que se definen. El modelo no cambia, y los demás componentes que usan el mismo campo siguen mostrando sus miembros uno a uno. Si muchos informes necesitan la misma agrupación, conviene que sea un campo propio del modelo.

## Crear grupos

1. Seleccione el componente y abra **Datos**.
2. Sitúe el puntero sobre el campo de dimensión, por ejemplo *Acquisition Channel*, y elija **⋮ › Grupos de miembros**.

   ![Menú del campo Acquisition Channel en la pestaña Datos de un gráfico de pastel, con Grupos de miembros entre Top/Bottom N y Orden de clasificación](./images/member-groups-menu.png)

3. En la lista de la izquierda, marque los miembros del primer grupo. **Buscar miembros** acota la lista, y la casilla situada debajo de la lista marca o desmarca todo lo que se ve en ella. Una lista larga muestra solo los 300 primeros miembros: para llegar a los demás, escriba parte del nombre.
4. Haga clic en **Agrupar selección**. A la derecha aparece la tarjeta del grupo, llamada *Grupo 1*; escriba encima el nombre que quiera.
5. Para otro grupo, marque más miembros y haga clic de nuevo en **Agrupar selección**. Los miembros de un grupo desaparecen de la lista de la izquierda, así que cada uno está como máximo en un grupo.
6. Para mostrar como un elemento más todos los miembros que no están en ningún grupo, marque **Agrupar el resto como** y escriba un nombre. Si lo deja vacío, se llama *Otros*.
7. Haga clic en **Aceptar**.

![Ventana Grupos de miembros de Acquisition Channel: In-Store Sign-up y Referral siguen en la lista de la izquierda; a la derecha, un grupo llamado Digital con Mobile App, Social Media y Website, y Agrupar el resto como marcado](./images/member-groups-dialog.png)

La lista contiene todos los miembros del campo, también los que los filtros actuales ocultan en el gráfico. El nombre de un grupo puede tener hasta 50 caracteres y no puede repetirse en el mismo campo; **Aceptar** no está disponible mientras haya un nombre vacío o repetido.

Con *Digital* como único grupo, la tabla y el gráfico lo muestran después de los dos canales que no están en ninguno:

![Tabla dinámica y gráfico de columnas de Net Sales por Acquisition Channel, ambos con tres elementos: In-Store Sign-up $4,508,006, Referral $1,182,047 y Digital $5,401,204](./images/member-groups-result.png)

Un campo con grupos tiene en su menú una marca junto a **Grupos de miembros** y, en la pestaña **Datos**, un icono de controles deslizantes en su etiqueta. Sitúe el puntero sobre el icono para ver cuántos grupos tiene.

![Etiqueta de Acquisition Channel en la pestaña Datos con el icono de controles deslizantes y su información emergente Ajustes de datos cambiados: Grupos de miembros: 1](./images/member-groups-mark.png)

## Cambiar o quitar grupos

Abra de nuevo **⋮ › Grupos de miembros** en el campo.

| Para | Haga esto |
| --- | --- |
| Añadir miembros a un grupo | Márquelos a la izquierda y haga clic en **Añadir selección** en la tarjeta del grupo. El botón aparece mientras haya miembros marcados. |
| Sacar un miembro | Haga clic en la **×** de su etiqueta. El miembro vuelve a la lista. Al sacar el último, el grupo se elimina. |
| Cambiar el nombre de un grupo | Escriba encima del nombre. |
| Eliminar un grupo | Haga clic en el icono de la papelera de su tarjeta (**Eliminar grupo**). Sus miembros vuelven a la lista. |

Para volver a mostrar los miembros del campo uno a uno, elimine todos los grupos y haga clic en **Aceptar**.

## Qué muestra un grupo

- **Valor.** La medida se agrega para todos los miembros del grupo. Las sumas se suman; un conteo distinto, un promedio o una razón se calculan para el grupo en su conjunto. En el ejemplo, *Customers* cuenta clientes distintos: Illinois tiene 1073, Michigan 521 y Ohio 597, y el grupo de los tres muestra 1289, no 2191, porque un cliente que ha comprado en dos de los estados cuenta una sola vez.
- **Filtros.** Un grupo responde a los filtros como cualquier miembro: cuentan solo los miembros que los pasan, y un grupo que se queda sin miembros no se muestra.
- **Totales y porcentajes.** Los totales y los porcentajes de participación son los mismos que sin grupos, porque cada miembro se sigue contando una vez.
- **Orden.** Al ordenar por una medida, el grupo se coloca entre los demás miembros según su valor. Sin orden, los grupos van después de los miembros sin agrupar, y el elemento del resto, después de los grupos. Los gráficos dibujan en gris el elemento del resto.
- **Límite de filas.** Un grupo entra en el [límite de filas](/documentation/Analysis/Top-Bottom-N/) como cualquier miembro. Uno grande puede quedar entre los N primeros; uno pequeño queda fuera o pasa a *Otros* del límite de filas.
- **Miembros que aparecen y desaparecen.** Un grupo es una lista fija de miembros. Un miembro que llegue más tarde a los datos no está en ningún grupo: se muestra por separado o dentro del elemento del resto. Un miembro que ya no existe se omite, y un grupo que se queda sin miembros desaparece.
- **Interacción.** El clic en un grupo funciona como si se hubiera hecho clic en todos sus miembros a la vez: los demás gráficos se filtran por ellos, al profundizar se ve lo que hay por debajo, **Ver detalle** muestra sus filas y el informe que se abra con el clic queda filtrado por ellos. La condición muestra el nombre del grupo, por ejemplo *Region = MW+NE*. El elemento del resto funciona igual con los miembros que no están en ningún grupo. Si los miembros de un grupo ya no existen en los datos, o si el clic representa más de 1000 combinaciones de miembros, un mensaje lo indica y no se filtra nada. En *Otros* del límite de filas, lo único posible sigue siendo copiar el valor.

## Con más de un campo en el eje

Los campos de dimensiones distintas no se limitan entre sí. En una tabla con *Region* y *Acquisition Channel* en las filas, cada región tiene su propia fila *Digital*, y **Agrupar el resto como** está disponible.

Es distinto si el campo está por debajo de otro nivel de la misma jerarquía, por ejemplo *State* por debajo de *Region*:

- Un grupo solo puede contener miembros del mismo elemento superior, porque se muestra dentro de él: tres estados de Midwest, pero no dos de Midwest y uno de South. Los miembros marcados que pertenecen a elementos superiores distintos no se agrupan ni se añaden; siguen marcados, y un mensaje debajo de la lista explica el motivo.
- **Agrupar el resto como** no está disponible.
- Con un límite de filas en el campo, los grupos se muestran siempre y no cuentan para N.
- **Grupos de miembros** solo se ofrece en el nivel más bajo de la jerarquía que está en el eje: aquí, en *State* y no en *Region*.

![Ventana Grupos de miembros de State con un grupo Great Lakes que contiene Illinois, Michigan y Ohio; Florida está marcado y no se ha añadido, y un mensaje indica que un grupo solo puede contener miembros del mismo elemento superior](./images/member-groups-same-parent.png)

*Great Lakes* aparece entonces dentro de Midwest, después del estado de esa región que no está en ningún grupo:

![Tabla dinámica por Region y State: en Midwest, Minnesota $359,419 y Great Lakes $1,644,780; después, los cuatro estados de Northeast](./images/member-groups-under-region.png)

## Dónde no está disponible

- En los campos de fecha. Use en su lugar los niveles de la jerarquía de fechas y los [filtros de fecha](/documentation/Analysis/Relative-Date-Filtering/).
- En los componentes de filtro.
- En Embudo, Sankey, los mapas y el Gráfico de calendario.

Ver también: [Límite de filas: los N primeros o últimos](/documentation/Analysis/Top-Bottom-N/) · [Ordenar los datos](/documentation/Analysis/Sorting/)
