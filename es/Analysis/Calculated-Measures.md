---
source: fd3914b931
title: Medidas calculadas
description: Cree una medida calculada del informe desde el panel Modelo de análisis o desde un componente, escriba su fórmula MDX o pida a la IA un borrador, evite la división entre cero y modifique o elimine la medida sin riesgos.
---

# Medidas calculadas

Una medida calculada sirve para una razón, una variación, un escenario o cualquier otro cálculo que deba responder a la agrupación y a los filtros de la consulta. La que se crea en un informe pertenece a ese informe y a un modelo de análisis, y la pueden usar todos los componentes del informe basados en ese modelo. Para usarla también en otros informes, defínala en el modelo.

## Crear una medida

1. Abra el cuadro de diálogo desde uno de estos dos lugares:
   - En el panel **Modelo de análisis**, sitúe el puntero sobre el grupo **Medida** y haga clic en **+ › Nueva medida**. No hace falta seleccionar ningún componente: la medida se crea para el modelo que aparece en la parte superior del panel, queda en **Medidas calculadas** y desde ahí se arrastra a los componentes que la necesiten.
   - Con un componente seleccionado, abra **Datos**, haga clic en **+** debajo de un cuadro de medidas y elija **Nueva medida ▾ › Nueva medida**, en la parte inferior del selector. La medida se coloca además en ese cuadro.
2. Complete **Subtítulo**, **Fórmula** y **Formato**. **Formato** empieza con `#,##0.00`; para una razón, cámbielo a `0.0%`.
3. Si la fórmula necesita el valor de un parámetro, use **Insertar parámetro**; consulte [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
4. Haga clic en **Agregar**.

![Menú + del grupo Medida en el panel Modelo de análisis, con Nueva medida rápida y Nueva medida](./images/measure-pane-new-menu.png)

![Cuadro de diálogo Nueva medida: arriba, la línea de la IA con Generar; Subtítulo Gross Margin, Formato 0.0% y una fórmula IIf que divide Gross Profit entre Net Sales](./images/calculated-measure-new.png)

Las fórmulas usan referencias MDX a las medidas, por ejemplo **[Measures].[Net Sales]**. Para cambiar la escala basta con **[Measures].[Net Sales] / 1000**; indique en el nombre y en el formato que el resultado está en miles.

**Formato** admite una cadena de formato, como `#,##0.00`, `0.0%` o `#,##0;(#,##0);-`, o una expresión MDX que la devuelva, si el formato de la medida depende de un parámetro. Consulte [Cambiar de medida con un grupo de botones](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/#switch-the-measure-with-a-button-group).

### La fórmula se comprueba al hacer clic en Agregar

Antes de guardar la medida, Datafor ejecuta la fórmula una vez con el modelo. Si falla, el cuadro de diálogo sigue abierto e indica el motivo:

| Mensaje | Causa |
| --- | --- |
| El mensaje del propio motor, como un error de sintaxis con línea y columna o unos argumentos incorrectos en una función | La fórmula no se puede analizar o evaluar. Aquí falla también una función de periodo como `ParallelPeriod` en una jerarquía sin formato de fecha. |
| *La fórmula nombra una jerarquía o un nivel que no está en el modelo. Revise cómo está escrito.* | Un nombre entre corchetes no existe, por ejemplo `[Date].[Calender]`. |
| *La fórmula nombra una medida, [Measures].[Profit], que no está en el modelo. Revise cómo está escrito.* | La medida está escrita con su nombre visible, y el modelo la conoce por otro. Use el nombre que le da el modelo, que aparece en la lista de campos del cuadro de diálogo o en **Ver miembros**, en los metadatos del modelo. |

No se detecta un nombre de medida que no coincide con nada, como `[Measures].[Net Sale]` en lugar de Net Sales: el motor lo trata como vacío y la medida se guarda. Si una medida nueva muestra celdas vacías, vuelva a abrirla y revise los nombres. Tampoco se rechazan las funciones que solo trabajan con las filas de un informe, como la posición a lo largo de las filas: se evalúan cuando un componente usa la medida.

### Pedir a la IA un borrador de la fórmula

Si la IA está activada para usted, el cuadro de diálogo muestra una línea encima de la fórmula. Describa la medida en una frase, por ejemplo *margen bruto: ganancia bruta dividida entre ventas, solo pedidos pagados*, y haga clic en **Generar**. La IA completa el nombre, la fórmula y el formato, y la fórmula se comprueba como se explica más arriba. El cuadro muestra entonces **Qué calcula**, con palabras, y **Comprobación con datos**, con el total y algunas filas, para comparar las cifras con las que espera. Nada se guarda hasta que haga clic en **Agregar**. Si modifica una medida existente, describa el cambio, por ejemplo *solo pedidos pagados*.

La IA trabaja con los campos y las descripciones del modelo. Cómo se elabora el borrador y qué hay que comprobar se explica en [Pedir a la IA que redacte la fórmula](/documentation/Model/Measures-and-Calculated-Measures/#let-ai-draft-the-formula). Si la línea no aparece, la IA está desactivada o la licencia no la incluye.

## Ejemplo: margen bruto con protección contra el cero

Subtítulo `Gross Margin`, formato `0.0%`:

```mdx
IIf([Measures].[Net Sales] = 0, NULL, [Measures].[Gross Profit] / [Measures].[Net Sales])
```

La fórmula se evalúa en cada celda del resultado, también en los totales: la fila de total muestra el margen del total, no la suma ni el promedio de los márgenes de las filas.

Sin `IIf`, una categoría con Net Sales igual a 0 y Gross Profit distinto de cero devuelve infinito. Una categoría en la que alguna de las dos medidas está vacía devuelve una celda vacía, y con Gross Profit igual a 0 el resultado es 0. La protección convierte el caso del cero en una celda vacía, que en las tablas se puede mostrar como `-` con **Valores vacíos como**.

## Modificar o eliminar

Las medidas calculadas del informe, incluidas las [medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/), aparecen en el panel **Modelo de análisis**, en **Medida › Medidas calculadas**, junto a las del propio modelo. Sitúe el puntero sobre una medida del informe y haga clic en **…**:

![Grupo Medidas calculadas con la medida del informe Gross Margin debajo de las del modelo y su menú … abierto, con Editar y Eliminar](./images/calculated-measure-actions.png)

- **Editar** abre **Editar medida calculada**. El nombre es fijo; cambie la fórmula o el formato y haga clic en **Guardar**. Todos los componentes que usan la medida vuelven a consultar los datos.
- **Eliminar** pide confirmación. Una medida en uso no se puede eliminar: **No se puede eliminar** enumera los componentes (**Objetos visuales**) y las demás **Medidas calculadas** que la usan, también a través de la fórmula de otra medida. Quítela primero de ellos.

Las medidas calculadas del modelo no tienen **…**; se cambian en el modelador.

## Informe, modelo o columna calculada

| Nivel | Alcance | Cómo se evalúa |
| --- | --- | --- |
| Medida calculada del informe | Este informe, en los componentes del mismo modelo | MDX, al ejecutar la consulta y sobre el resultado agregado |
| [Medida calculada del modelo](/documentation/Model/Measures-and-Calculated-Measures/) | Todos los informes del modelo | MDX, al ejecutar la consulta y sobre el resultado agregado |
| [Columna calculada](/documentation/Model/Calculated-Field/) | Todos los informes del modelo | SQL de la fuente de datos, fila por fila y antes de agregar |

Para cálculos ya preparados, como la variación interanual o el porcentaje del total, consulte [Medidas rápidas](/documentation/Analysis/Quick-Calculated-Measures/).
