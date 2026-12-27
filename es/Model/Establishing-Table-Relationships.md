---
source: b5c37525c4
title: Relacionar las tablas
description: Una las tablas de un modelo de análisis con las claves, el tipo de unión y la cardinalidad correctos, también con claves compuestas.
---

# Relacionar las tablas

Las relaciones determinan cómo une Datafor las tablas cuando una consulta usa campos de más de una. Una clave o un tipo de unión equivocados pueden eliminar filas válidas; una cardinalidad equivocada puede multiplicar filas e inflar los totales.

## Crear una relación

1. Abra el menú de una tabla y elija **Unir a**.
2. Seleccione la otra tabla.
3. Elija el tipo de unión.
4. Seleccione en cada lado el campo que corresponde.
5. Con una clave compuesta, haga clic en **Campo** y añada todos los pares de campos necesarios.
6. Marque **Los valores clave son únicos** en cada lado solo si la combinación de claves seleccionada es única en ese lado.
7. Confirme la relación y revise la línea que aparece en el lienzo.

<div align="left"><img src="./images/analysis-model-relationship-editor.png" alt="Editor de relaciones con el tipo de unión, las casillas de unicidad y los pares de campos" width="80%" /></div>

## Elegir el tipo de unión

Los tipos disponibles dependen de la fuente de datos. Si la conexión los admite, el modelador ofrece:

| Unión | Cuándo usarla |
| --- | --- |
| **Unión interna** | Solo deben salir las filas con correspondencia en ambos lados. |
| **Unión izquierda** | Deben conservarse todas las filas de la tabla izquierda, aunque no tengan correspondencia en la derecha. |
| **Unión derecha** | Deben conservarse todas las filas de la tabla derecha, aunque no tengan correspondencia en la izquierda. |
| **Unión completa** | Deben conservarse las filas de ambos lados aunque no tengan correspondencia en el otro. |

Decida el orden de las tablas y el tipo de unión por el resultado que debe dar la consulta, no solo por el sentido de la clave foránea física.

Al elegir las claves, Datafor cuenta las filas sin pareja y avisa en el cuadro de diálogo si la unión las perdería, por ejemplo: *128 filas de «sales» no tienen correspondencia en «customer» y no aparecerán en los informes con esta combinación. Cambiar a Unión izquierda*. Haga clic en la unión sugerida para conservarlas. Ignore el aviso solo si de verdad esas filas no deben estar en los informes, como los pedidos de prueba.

## Definir bien la cardinalidad

Las etiquetas **1** y **N** de la línea de relación salen de las dos casillas de unicidad:

- Con **Los valores clave son únicos** marcada, ese lado lleva la etiqueta **1**.
- Con **Los valores clave son únicos** desmarcada, lleva la etiqueta **N**.

Por ejemplo, una clave de cliente única unida a una tabla de ventas donde los clientes se repiten es una relación 1:N.

El modelador puede comprobar si una combinación de campos es única en los datos actuales. Una advertencia o un resultado no concluyente son indicios que conviene investigar, y no siempre impiden confirmar la relación.

## Claves compuestas

Use varios pares de campos cuando la clave de negocio solo sea única como combinación, y ponga los campos en el mismo orden lógico en ambos lados. No omita los campos de inquilino, organización, fecha o versión si forman parte de la clave real.

Cada par de alias de tabla tiene un único registro de relación. Ponga en él todos los pares de campos necesarios, en lugar de crear varias relaciones entre los mismos dos alias, y compruebe la unicidad de la combinación completa. Cada par se dibuja como una línea en el lienzo: al eliminar una línea se quita ese par, y al eliminar la última desaparece la relación. Una fila con un par a medio completar no se conserva, así que repase todos los pares después de modificarlos.

## Modificar o eliminar una relación

Seleccione una relación para modificar su tipo de unión, sus claves o la unicidad. Para eliminarla, use su menú contextual.

La eliminación es inmediata y no pide confirmación.

Después de cualquier cambio en las relaciones, abra **Diagnóstico del modelo** y busque:

- Tablas o campos que faltan.
- Dimensiones o grupos de medidas desconectados.
- Ciclos inesperados. En los modelos con varias tablas de hechos, revise a mano las rutas de unión que compiten entre sí, aunque no haya ninguna advertencia de ciclo.
- Grupos de medidas que ya no tienen una ruta de relaciones hasta sus dimensiones.
- Medidas calculadas que hacen referencia a medidas inexistentes.

## Comprobaciones prácticas

- Los campos de la unión deben representar el mismo valor de negocio y tener tipos de origen compatibles.
- Con una unión externa, valide tanto los registros con correspondencia como los que no la tienen.
- Evite las relaciones N:N directas, salvo que sean intencionadas y estén probadas. Use una tabla puente cuando la asociación necesite su propia granularidad o sus propios atributos.
- Compare totales representativos con una consulta fiable antes de publicar el modelo.

## Temas relacionados

- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Ordenar el modelo en un esquema en estrella](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
