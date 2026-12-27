---
source: 6a5052b2a8
title: Motor de consultas
description: Limite las consultas simultáneas, las filas del resultado y el tiempo de consulta, y elija cómo se muestran el infinito y los miembros vacíos.
---

# Motor de consultas

En **Configuraciones › Datos › Motor de consultas** se fijan los límites del motor de análisis, que ejecuta todas las consultas de los informes y de la IA.

![Configuración del motor de consultas](./images/settings-query-engine.png)

| Ajuste | Significado | Valor predeterminado |
| --- | --- | --- |
| **Representación de infinito** (Show infinity as) | Texto que se muestra cuando el resultado es infinito, por ejemplo en una división entre cero: `Infinity` o `-` | `Infinity` |
| **Mostrar miembros vacíos como** | Texto que se muestra para los miembros sin nombre | (vacío) |
| **Límite de consulta** | Consultas que se pueden ejecutar a la vez; las demás esperan | `200` |
| **Límite de resultados** | Número máximo de filas que puede devolver una consulta; 0 = sin límite | `500000` |
| **TiempoDeEsperaDeConsulta** | Segundos tras los que se detiene una consulta; 0 = sin límite de tiempo. Los informes esperan 10 segundos más antes de mostrar *La consulta superó el tiempo de espera*. | `300` |
| **UsarAgregados** / **LeerAgregados** | El motor lee y usa las tablas de agregación asignadas; hacen falta los dos ajustes. En los modelos ya cargados, el cambio surte efecto al borrar la caché del modelo o reiniciar el servidor. Consulte [Usar tablas de agregación](/documentation/Model/Use-Aggregation-Tables/). | Desactivado |

Una barra en la parte inferior cuenta los cambios, con **Descartar** y **Guardar**; un valor que vuelve a ser el guardado deja de contar. **Más › Restablecer valores predeterminados**, en la parte superior de la página, devuelve todos los ajustes del motor a su valor de fábrica, incluidos los que esta página no muestra; el cambio se aplica con **Guardar**.

En un informe se puede bajar el número de filas por componente en **Página › Configuraciones › Rendimiento › Máximo de registros de consulta**. El valor predeterminado de esa opción está en [Configuración del sistema](/documentation/System/System-Configuration/).

## Sentencias SQL del motor

Cada consulta envía sentencias SQL a la base de datos por un conjunto de hilos que comparte todo el motor (`mondrian.rolap.maxSqlThreads`, 100 de forma predeterminada). Con todos los hilos ocupados, las sentencias siguientes esperan en una cola; antes de la versión 10.00, la consulta entera fallaba con *The number of concurrent SQL statements … has been reached*.

Una sola consulta ocupa como máximo `mondrian.rolap.maxSqlThreadsPerQuery` hilos. El valor predeterminado, `0`, equivale a la mitad de `maxSqlThreads`, de modo que una consulta muy amplia no bloquea a las demás. Las dos propiedades se definen en `bi-server/pentaho-solutions/system/datafor/mondrian.properties`, no en esta página, y se aplican al reiniciar.

Ver también: [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/)
