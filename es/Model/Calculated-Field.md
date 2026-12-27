---
source: f6d56f23fe
title: Columnas calculadas
description: Añada a una tabla del modelo una columna con una expresión SQL por fila mediante Columna personalizada, en el editor de consultas; compruébela, úsela como atributo o medida y modifique las columnas calculadas de versiones anteriores.
---

# Columnas calculadas

Una columna calculada evalúa una expresión SQL en cada fila de una tabla del modelo. Úsela cuando el modelo necesite, de forma reutilizable, un valor por fila que no está guardado en el origen.

| Necesidad | Use |
| --- | --- |
| Obtener de cada fila una categoría, una etiqueta, una parte de una fecha o un valor normalizado | Columna calculada |
| Agregar una columna de origen | [Medida](/documentation/Model/Measures-and-Calculated-Measures/#configure-a-measure) |
| Calcular a partir de medidas al ejecutar la consulta | [Medida calculada](/documentation/Model/Measures-and-Calculated-Measures/#create-a-calculated-measure) |

Desde la versión 11.00, las columnas calculadas se añaden en el [editor de consultas](/documentation/Model/Query-Editor/); el menú de la tabla ya no contiene **Nueva columna**.

## Añadir una columna calculada

1. Abra el menú **⋯** de la tabla en el lienzo y elija **Editar consulta**. Si la tabla aún no está en el modelo, haga clic en **Nueva consulta** en la barra de herramientas y elija la tabla.
2. En la pestaña **Agregar columna**, haga clic en **Columna personalizada**.
3. Escriba el **Nombre de la nueva columna**, distinto del de las demás columnas de la tabla.
4. En **Fórmula de columna personalizada**, escriba una expresión SQL en el dialecto de la fuente de datos. Las columnas se citan como `[column name]`: haga doble clic en una de **Columnas disponibles**, o selecciónela y haga clic en **<< Insertar**.
5. Espere el resultado de la comprobación, debajo de la fórmula. Datafor ejecuta la expresión en la base de datos; *No se detectaron errores de sintaxis.* significa que se ejecutó, y el tipo que devuelve la base de datos pasa a ser el de la columna. Si hay un error, indica el problema, por ejemplo una columna que no existe.
6. Haga clic en **Aceptar**. La columna aparece en la vista previa como el paso **Columna personalizada**.
7. Haga clic en **Cerrar y aplicar** y guarde el modelo.

<div align="left"><img src="./images/query-editor-custom-column.png" alt="Cuadro de diálogo Columna personalizada: Nombre de la nueva columna call_time, fórmula CAST([job_time] AS TIMESTAMP), Columnas disponibles agent_name, client_ip, input_tokens, job_time, output_tokens, spend_time, status_code, total_tokens y agent_group con sus iconos de tipo, el botón << Insertar y el estado No se detectaron errores de sintaxis." width="85%" /></div>

La pestaña **Agregar columna** tiene además columnas ya preparadas que no necesitan SQL, como **Columna condicional**, **Combinar columnas**, **Extraer**, **Fecha y hora** y **Diferencia de tiempo**. Consulte [Editor de consultas](/documentation/Model/Query-Editor/#add-column).

## Ejemplo: convertir un texto en marca de tiempo

En el registro de llamadas `vllm_traffic_log_v1`, `job_time` está guardado como texto, por ejemplo `2026-09-01 08:01:23.510`. En PostgreSQL, la columna personalizada `call_time` lo convierte en una marca de tiempo:

```sql
CAST([job_time] AS TIMESTAMP)
```

Datafor comprueba la fórmula y da a `call_time` el tipo de fecha y hora. El atributo creado con ella recibe así una jerarquía de fechas y se puede convertir a [Hora o Minuto](/documentation/Model/Time-Dimensions-and-Time-Intelligence/#hour-and-minute-levels). Si los informes no deben usar la versión de texto, quite `job_time` en la misma consulta.

## Usar el resultado en el modelo

**Cerrar y aplicar** añade la columna a la dimensión de la tabla como atributo y, si es un número, también a su grupo de medidas como suma, igual que las columnas de una tabla recién añadida. Para cambiarlo, abra el menú **⋯** del campo en el lienzo:

- **Configurar como dimensión**: para agrupar, filtrar, etiquetar o formar jerarquías con el atributo.
- **Configurar como medida**: para un valor que hay que agregar. Los resultados numéricos empiezan con **Suma**; los de otros tipos, con **Contar**.

El atributo o la medida que se genera se configura en el árbol **Modelo de análisis** como cualquier otro creado con una columna de origen.

## Modificar o eliminar

Abra la tabla con **Editar consulta** y seleccione el paso **Columna personalizada** en **Pasos aplicados**. Con su engranaje (**Editar configuración**) se cambia la fórmula, y con **×** se elimina el paso. Si otros objetos del modelo usan la columna, se enumeran antes de que **Cerrar y aplicar** la quite; consulte [Editor de consultas](/documentation/Model/Query-Editor/#apply-the-query-to-the-model).

Las columnas calculadas creadas con **Nueva columna** antes de la versión 11.00 siguen funcionando y conservan sus opciones en el menú del campo:

- **Editar columna calculada** cambia la expresión o el tipo del resultado. El nombre de la columna es de solo lectura. Al cambiar el tipo entre Fecha y Marca de tiempo se actualiza también el formato de fecha del atributo creado con la columna, y los valores de fecha y hora conservan la hora.
- **Eliminar columna calculada** la quita del editor de inmediato. Borra las referencias en **Campo de título** y **Campo de ordenación**, pero no todas las que haya como clave de un atributo, columna de una medida o clave de una relación. Antes de guardar, revise **Diagnóstico del modelo**, repare las referencias a campos inexistentes y pruebe los informes afectados.

## Permisos en conexiones sensibles

La expresión de una columna calculada es SQL personalizado que Datafor envía a la base de datos.

- El editor de consultas, y con él la comprobación de la fórmula, solo está disponible para quienes pueden ejecutar SQL en la conexión; los demás no ven **Nueva consulta** ni **Editar consulta**. Consulte [Quién puede usar el editor de consultas](/documentation/Model/Query-Editor/#who-can-use-the-query-editor).
- Quien no es administrador no puede guardar un modelo que contenga una expresión de columna sobre una conexión sensible; el guardado falla con *Este modelo usa SQL personalizado (vistas SQL, columnas calculadas o scripts), que requiere permiso de SQL personalizado en su origen de datos.*

Son sensibles los motores que se ejecutan dentro de Datafor (DuckDB y similares), las conexiones JNDI y las conexiones al servidor de base de datos donde está el repositorio de Datafor si su cuenta puede llegar a él. Pida a un administrador que añada la columna, o construya el modelo sobre una conexión de base de datos normal. Consulte [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

## Recomendaciones prácticas

- Mantenga la expresión a nivel de fila. Para agregar, use medidas; para traer columnas de otras tablas, **Combinar consultas** o relaciones.
- Trate de forma expresa los nulos y las conversiones de tipo cuando la base de datos no deduzca el tipo previsto.
- Compruebe en la vista previa casos límite representativos, no solo las primeras filas.
- Las expresiones complejas se ejecutan en el SQL del origen y pueden encarecer las consultas. Cuando convenga, lleve a una vista de la base de datos la lógica costosa o muy reutilizada.

## Temas relacionados

- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Trabajar con las tablas y el lienzo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Medidas y medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
