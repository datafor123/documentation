---
source: 56775dc8f0
title: Análisis de uso e impacto
description: Lea la lista de impacto que muestra Datafor antes de eliminar un modelo, una tabla, un campo, una fuente de datos o un conjunto de datos, vea cuántos campos de un modelo no usa ningún informe y conozca qué abarca el registro de uso a nivel de campo.
---

# Análisis de uso e impacto

El linaje entre objetos dice que un informe usa un modelo. El uso baja un nivel más: qué informes, y qué gráficos dentro de ellos, usan *esta* medida o *este* atributo, y qué dejará de funcionar si se quita una tabla o una columna. Datafor lo muestra en la confirmación de cada eliminación o cambio que puede estropear informes, y también como número de miembros sin usar de un modelo, en el gráfico de linaje.

Los dos salen del registro a nivel de campo, que se escribe al guardar un informe (versión 10.01 y posteriores) o con **Reconstruir datos de linaje**. Los informes sin ese registro no se pueden valorar, y Datafor lo dice en lugar de suponer.

## Listas de impacto antes de eliminar o cambiar algo

Al confirmar una acción que puede estropear informes, el cuadro de diálogo muestra primero el impacto. En el modelador, la confirmación se abre de inmediato con *Comprobando qué informes y métricas se ven afectados…* y completa la lista cuando termina la comprobación, de modo que puede leerla antes de hacer clic en **Eliminar**.

![Confirmación para eliminar “Net Sales”: la medida todavía se usa; la eliminación afecta a 43 informes y 1 métrica, con los cinco primeros informes, sus números de gráficos y sus propietarios, “38 más” y la métrica vinculada](./images/modeler-delete-measure-impact.png)

| Acción | Dónde | Qué enumera |
| --- | --- | --- |
| Eliminar una medida, un miembro calculado o un atributo | Modelador, menú contextual del árbol | Informes (con el número de gráficos) y métricas vinculadas |
| Eliminar una tabla del lienzo | Modelador | Informes que usan algún campo de la tabla, y métricas |
| Eliminar un modelo, o varios a la vez | Lista **Modelos** | Informes y métricas |
| Cambiar la fuente de datos de un modelo | **Modelos › Cambiar fuente de datos** | Informes, en forma resumida |
| Eliminar una fuente de datos | Lista **Conexión de datos** | Modelos que dependen de ella, con sus informes y métricas; informes paginados cuyos conjuntos de datos SQL la usan; conjuntos de datos cargados en ella |
| Eliminar un archivo de conjunto de datos | **Conexión de datos › Conjuntos de datos de archivo** | Modelos que usan sus tablas, con sus informes y métricas |

Cada lista muestra hasta cinco informes, con el número de gráficos, el propietario y el último cambio, y después *n más*; las métricas y los modelos aparecen como etiquetas. **Ver linaje**, donde el cuadro de diálogo lo ofrece, muestra el linaje del objeto. Debajo de la lista puede haber dos notas:

- *n informes más usan este modelo pero no tienen registros a nivel de campo, por lo que su impacto es desconocido.* Esos informes se guardaron antes de la versión 10.01 y no se han reconstruido; pueden usar el campo o no. Un administrador debe ejecutar **Reconstruir datos de linaje** en **Configuraciones › Operaciones › Comprobación de linaje › Más (⋯)**; después, abra otra vez el cuadro de diálogo.
- *Según los informes que puede ver.* Usted no es administrador, así que en el recuento faltan los informes de las carpetas personales de otros usuarios.

En lugar de una lista, la comprobación puede terminar con *Ningún informe ni métrica se ve afectado.*, o con *No se pudo comprobar qué informes y métricas se ven afectados. Asegúrese de que nada dependa de ello antes de continuar.* si el servicio de linaje no respondió. En este segundo caso la eliminación funciona igualmente; mire antes el objeto con **Ver linaje del elemento**. La lista de impacto informa, no bloquea. La excepción es un modelo que todavía usan informes que usted no puede ver: solo un administrador puede eliminarlo; consulte [Eliminar un modelo](/documentation/Model/Managing-Analysis-Models/#deleting-a-model). En el modelador, una eliminación se deshace con **Ctrl+Z** hasta que guarda.

## Encontrar los campos que ningún informe usa

Abra **Ver linaje del elemento** en un modelo, haga clic en **Gráfico** y señale el nodo del modelo. **Uso** muestra, por ejemplo, *5 informes · 1 métricas · 7 miembros sin usar*: son las medidas, los miembros calculados y los atributos que no usa ningún informe del gráfico de linaje. Una medida que solo se usa dentro de un miembro calculado cuenta como usada si un informe usa ese miembro.

El recuento corresponde a los informes del gráfico de linaje. Los administradores deben mantener marcada **Incluir las carpetas personales de otros usuarios**; para los demás, un miembro que se usa en la carpeta personal de otra persona parece no usado. La cifra de miembros sin usar se omite (*5 informes · 1 métricas*) mientras algún informe del modelo no tenga registro a nivel de campo, porque ese informe haría que casi todos los miembros parecieran no usados; para completar los registros, ejecute **Reconstruir datos de linaje**.

El modelador ya no muestra el uso de cada campo: la versión 10.02 quitó la sección **Uso** del panel de propiedades y el diagnóstico *not used by any report*. Para comprobar un campo antes de quitarlo, empiece a eliminarlo: la confirmación enumera los informes y las métricas que lo usan, y **Cancelar** deja el modelo como estaba. Si lo elimina de todos modos, **Ctrl+Z** lo recupera hasta que guarda.

## Límites

- El registro de uso enumera los campos que consulta un componente: medidas, niveles de jerarquía, filtros, miembros calculados y medidas calculadas del informe. Los campos que solo se usan dentro de una medida calculada definida en el informe se atribuyen a esa medida, no directamente al informe.
- Los componentes estáticos (texto, imágenes, botones) no tienen uso.
- Los informes paginados cuentan con los campos de sus conjuntos de datos de modelo. Los campos que lee un conjunto de datos SQL no se siguen hasta el modelo; al eliminar o cambiar una fuente de datos, esos informes paginados aparecen en la lista de impacto.
- El uso se guarda en caché durante poco tiempo y se renueva al guardar el modelo o un informe.

## Temas relacionados

- [Qué es el linaje](/documentation/Lineage/Understanding-Lineage/)
- [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Comprobación de linaje](/documentation/Lineage/Lineage-Check/)
- [Administrar los modelos de análisis](/documentation/Model/Managing-Analysis-Models/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
