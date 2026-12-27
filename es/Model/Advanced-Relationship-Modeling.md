---
source: 3949060afc
title: Relaciones avanzadas
description: Modele tablas que cumplen varios roles, varias tablas de hechos y asociaciones de muchos a muchos con alias, dimensiones compartidas y tablas puente.
---

# Relaciones avanzadas

Los patrones de esta página sirven para modelos con varias tablas de hechos, con una tabla de origen que cumple varias funciones en el negocio o con una asociación que es realmente de muchos a muchos. El objetivo no cambia: una ruta previsible desde cada grupo de medidas hasta cada dimensión que le corresponde.

Antes de aplicarlos, compruebe las claves, el tipo de unión y la casilla **Los valores clave son únicos**, como se explica en [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/). Una clave de negocio formada por varias columnas va en una sola relación; consulte [Claves compuestas](/documentation/Model/Establishing-Table-Relationships/#composite-keys).

## Un alias para cada rol de una tabla

Una misma tabla de origen puede cumplir varios roles. Una tabla de fechas, por ejemplo, puede ser **Order Date**, **Ship Date** y **Return Date**. Dé a cada rol su propio alias de tabla y su propia relación, para que los usuarios y las consultas distingan las rutas.

1. Abra el menú de la tabla de origen y elija **Clonar**.
2. Abra el menú de la tabla clonada y elija **Renombrar alias**.
3. Escriba un alias único que describa el rol.
4. Cree la relación de ese rol.
5. Ponga a su dimensión y a sus atributos nombres visibles propios del rol.

**Clonar** crea en el modelo otro alias de la misma tabla física, con sus columnas calculadas. Genera una dimensión y un grupo de medidas nuevos con los valores predeterminados, pero no copia la jerarquía ni la semántica de negocio originales. Quite el grupo de medidas que el rol nuevo no necesita y configure de forma expresa su jerarquía, sus roles de tiempo, sus nombres visibles y sus descripciones.

El modelo siguiente usa dos alias de la tabla de tiendas. En el menú de la tabla están **Clonar** y **Renombrar alias**, con los que se mantienen esos roles.

<div align="left"><img src="./images/analysis-model-role-playing-table.png" alt="Lienzo del modelo con dos alias de la tabla de tiendas y las acciones Clonar y Renombrar alias" width="100%" /></div>

No use un mismo alias para dos claves foráneas distintas solo porque ambas apunten a la misma tabla de origen. Con alias separados queda claro cuál es la ruta de unión prevista.

Cuando una tabla de fechas cumple varios roles, asigne el **Campo de tiempo predeterminado** de cada medida al rol de fecha correcto. La **Dimensión temporal predeterminada**, que se define para todo el modelo, solo puede señalar una dimensión y no sustituye a esos ajustes de las medidas.

## Compartir dimensiones entre tablas de hechos

En un modelo con varias tablas de hechos, conecte cada dimensión común directamente con todas las tablas de hechos que usan la misma clave de negocio y las mismas definiciones de miembros. Deje las medidas de cada tabla de hechos en su propio grupo de medidas.

Antes de publicar, compruebe:

- La clave de la dimensión es única en el lado **1** de todas las relaciones.
- La misma clave de miembro significa lo mismo en todas las tablas de hechos.
- Los tipos de unión conservan los registros que necesita cada proceso de negocio.
- Una dimensión que no corresponde a un grupo de medidas no se presenta como si le correspondiera.
- Ningún grupo de medidas depende de llegar a una dimensión pasando por otra tabla de hechos (se explica a continuación).

Si dos tablas de hechos usan la misma dimensión de origen con roles o granularidades diferentes, cree alias separados en lugar de forzar ambas rutas por un solo alias.

### Dimensiones a las que solo se llega por otra tabla de hechos

Datafor asocia una dimensión a un grupo de medidas solo si se puede llegar a ella desde la tabla de hechos del grupo sin ningún paso de uno a muchos. Las claves foráneas directas de la tabla de hechos, las cadenas de muchos a uno, como `product` → `product_class`, y las tablas puente de muchos a muchos funcionan como antes. Si el grupo de medidas solo llega a la dimensión a través de otra tabla de hechos, la dimensión no se le asocia.

Por ejemplo, `inventory_fact` y `sales_fact` se unen a `product`, y solo `sales_fact` se une a `customer`. La ruta del inventario a `customer` pasa por `product` → `sales_fact` → `customer`, y el paso `product` → `sales_fact` es de uno a muchos. Por eso, desde la versión 10.00, `customer` no se asocia al grupo de medidas del inventario:

![Desde inventory_fact se siguen los pasos de muchos a uno hasta product y product_class, así que ambas dimensiones se asocian al grupo de medidas del inventario. El paso de product a sales_fact es de uno a muchos: el recorrido se detiene y customer, unida solo a sales_fact, no se asocia. Antes de la 10.00 se seguía esa ruta y las filas de inventario se repetían una vez por cada fila de ventas coincidente](./images/fan-out-through-another-fact.svg)

- `customer` no tiene relación con las medidas del inventario: un gráfico que las combine no reparte el inventario por cliente, y una política de filas sobre `customer` no limita el inventario. Consulte [Modelos con varias tablas de hechos](/documentation/Datasource/Row-Level-Security-in-Analytics/#models-with-several-fact-tables).
- Las versiones anteriores seguían esa ruta y repetían cada fila de inventario una vez por cada fila de ventas coincidente; en una prueba, un total de ventas de almacén salía unas 9,4 veces mayor que el valor real.
- Las tablas de agregación se enlazan del mismo modo.

Si una dimensión corresponde a varios grupos de medidas, relaciónela directamente con cada tabla de hechos. Si no corresponde a un grupo de medidas, déjela sin asociar en lugar de llegar a ella por otra tabla de hechos.

## Modelar una asociación de muchos a muchos con una tabla puente

Use una tabla puente cuando una entidad de negocio pueda estar asociada a varios miembros de una dimensión, como un pedido asignado a varios representantes de ventas.

El diseño habitual tiene:

- Una relación 1:N desde la clave única de la dimensión hasta la clave repetida en la tabla puente.
- Una relación 1:N desde la clave única que marca la granularidad de la tabla de hechos hasta la clave repetida en la tabla puente.
- Una fila en la tabla puente por cada asociación válida.

Con una tabla puente, un mismo hecho puede participar en varias asociaciones. Valide las medidas aditivas en el total y en cada nivel de la dimensión unida por el puente.

Desde la versión 11.00, Datafor cuenta cada fila de hechos una vez por miembro mostrado, sean cuantas sean las filas coincidentes al otro lado de una relación de uno a muchos o de muchos a muchos. Si un pedido tiene dos representantes de ventas, su importe aparece completo en cada uno de ellos y una sola vez en el total. Las filas pueden sumar entonces más que el total, y eso es lo correcto en una asociación de muchos a muchos. Antes de la 11.00, los importes situados detrás de uniones de uno a muchos o de cadenas de varias uniones se multiplicaban por el número de filas coincidentes.

No muestre medidas de las filas de la tabla puente, salvo que esos valores tengan un significado de negocio buscado.

Si una relación N:N directa es intencionada, deje **Los valores clave son únicos** desmarcada en ambos lados y valide los resultados con una consulta fiable al origen. El modelador advierte de la cardinalidad N:N, pero no impide confirmarla. Es preferible una tabla puente cuando la propia asociación necesita una granularidad definida o atributos.

**Tabla izquierda**, **Tabla derecha** y el tipo de unión determinan qué filas conserva la unión SQL. No indican la dirección de ningún filtro cruzado.

## Evitar rutas ambiguas

Dos relaciones válidas pueden dar un modelo que no lo es si crean rutas que compiten entre las mismas tablas. Suele ocurrir al añadir una relación de atajo a un modelo con varias tablas de hechos, o al conectar una tabla de varios roles con el alias equivocado.

Después de añadir o cambiar una relación avanzada:

1. Abra **Diagnóstico del modelo**.
2. Resuelva los ciclos, los objetos desconectados y las rutas que falten entre grupos de medidas y dimensiones.
3. Ejecute consultas representativas con un solo grupo de medidas cada vez y, después, consultas que combinen las dimensiones compartidas previstas.
4. Compare los totales y el número de registros sin correspondencia con una consulta fiable al origen.
5. Guarde solo cuando las relaciones y los resultados concuerden.

Una constelación intencionada de varias tablas de hechos puede tener varias ramas de relaciones sin que eso sea un error. El diagnóstico de ciclos no examina los componentes con varias tablas de grupos de medidas, así que revise usted las rutas que compiten. Lo que importa es que cada combinación de medida y dimensión que se consulte tenga una única ruta de negocio, sin ambigüedad.

## Temas relacionados

- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Seguridad a nivel de fila en los análisis](/documentation/Datasource/Row-Level-Security-in-Analytics/)
