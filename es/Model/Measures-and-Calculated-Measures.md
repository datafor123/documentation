---
source: 05acd2e3dd
title: Medidas y medidas calculadas
description: Configure las medidas, cree medidas calculadas y rápidas, deje que la IA redacte y compruebe una fórmula a partir de una frase, y cambie o elimine medidas sin romper informes.
---

# Medidas y medidas calculadas

Una medida agrega un campo de origen. Una medida calculada se evalúa al ejecutar la consulta, con una expresión reutilizable del modelo que puede hacer referencia a medidas. Si el cálculo debe hacerse fila por fila en la capa SQL de la fuente de datos, use una columna calculada.

## Configurar una medida

Al añadir una tabla, sus campos numéricos aptos se crean como medidas de suma. El grupo de medidas generado contiene además **Fact Count**.

Para convertir un campo de origen en medida, o para quitarla, abra el menú del campo y active o desactive **Configurar como medida**. Si la tabla no tiene grupo de medidas, el modelador lo crea al añadir la medida. La agregación inicial no se puede configurar: las medidas nuevas empiezan siempre con **Suma** en los campos numéricos y con **Contar** en los demás.

Seleccione una medida en el árbol **Modelo de análisis** y configure sus propiedades.

<div align="left"><img src="./images/analysis-model-net-sales-properties.png" alt="Net Sales seleccionada en el árbol Medidas, con Subtítulo, Tipo de agregación, Formato de datos, Escala de visualización y Semántica de negocio, incluida Unidad" width="510px" /></div>

| Propiedad | Qué indicar |
| --- | --- |
| **Subtítulo** (Caption) | El nombre de negocio que ven quienes crean informes. |
| **Tipo de agregación** | Cómo se combinan los valores de origen al ejecutar la consulta. |
| **Formato de datos** | El formato con el que se muestra el resultado. |
| **Descripción** | Qué representa la medida y cómo se calcula. |
| **Alias** | Otros términos con los que los usuarios o la IA pueden referirse a la medida. |
| **Unidad** | Moneda, porcentaje, cantidad, duración u otra unidad de negocio. Se guarda como un código independiente del idioma y se muestra en el idioma de cada usuario. |
| **Escala de visualización** | La magnitud con la que los informes muestran la medida de forma predeterminada (**mil**, **M**, **mil M**; en otros idiomas, también 万 y 亿). Consulte [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/). |
| **Dirección** | **Más alto es mejor**, **Más bajo es mejor** o **Neutral**. Además de orientar al agente, da color a las comparaciones de la **Tarjeta de medida** y la **Tarjeta de tendencia KPI** si la **Dirección de comparación** de la tarjeta es **Según la medida**: con **Más bajo es mejor**, una bajada lleva el color favorable; con **Neutral**, los cambios salen en gris. |
| **Campo de tiempo predeterminado** | La fecha que el agente debe usar con esta medida. |
| **Dimensiones recomendadas** | Las dimensiones por las que se suele analizar la medida. |

Los tipos de agregación son la suma, el promedio, el mínimo, el máximo, el recuento, el recuento distinto y la desviación estándar y la varianza, ambas de población o de muestra. Elija según el significado de negocio: un precio unitario, por ejemplo, suele necesitar **Promedio** y no **Suma**.

El modelador no ofrece la mediana, porque varias bases de datos no pueden calcularla. Quienes crean informes sí pueden elegirla para un campo de un componente con **Más › Agregación › Mediana** en el Visualizador; consulte [Agregación de las medidas](/documentation/Analysis/Aggregation-for-Measures/).

### Formato predeterminado de las medidas nuevas

Las medidas nuevas toman el formato **Número** de **Configuraciones › General › Configuración del sistema › Formato predeterminado de las medidas**, que es `#,##0.00` si ningún administrador lo ha cambiado (opciones: `#,##0`, `#,##0.0`, `#,##0.00`). Lo mismo vale para las medidas calculadas creadas con **Nueva medida**. **Fact Count** empieza siempre con `#,##0`.

El ajuste incluye también un formato **Porcentaje** (`#,##0.00%` de forma predeterminada; opciones: `0%`, `0.0%`, `#,##0.00%`) para las medidas cuya unidad es %.

- El modelador lee estos valores al abrirse. Si un administrador los cambia, vuelva a abrir el modelador.
- Las medidas existentes conservan su formato. Se cambia en cada una, en **Formato de datos**.

Consulte [Configuración del sistema](/documentation/System/System-Configuration/).

## Crear una medida calculada

Haga clic en **Crear medida calculada** y elija:

- **Nueva medida**, para escribir una fórmula.
- **Nueva medida rápida**, para generar una fórmula a partir de una plantilla.

<div align="left"><img src="./images/analysis-model-create-calculated-measure.png" alt="Menú Crear medida calculada con Nueva medida rápida y Nueva medida" width="100%" /></div>

Para una medida calculada normal:

1. Escriba el nombre en **Subtítulo**.
2. Escriba la **Fórmula**.
3. Seleccione un **Formato**.
4. Haga clic en **Agregar**.

<div align="left"><img src="./images/analysis-model-calculated-measure-editor.png" alt="Editor Nueva medida con Subtítulo, Fórmula y Formato" width="100%" /></div>

Las medidas del modelo se citan en la fórmula con esta sintaxis:

```text
[Measures].[Net Sales]
```

Una referencia a una medida desconocida da lugar a una advertencia en el diagnóstico.

## Pedir a la IA que redacte la fórmula

Si tiene la IA a su disposición, el cuadro de diálogo **Nueva medida** empieza con un cuadro de texto encima de los campos. Describa en una frase y con palabras de negocio qué hay que calcular, y presione Enter o haga clic en **Generar**. Indique también las condiciones, como “solo pedidos completados”; en el borrador se convierten en un filtro sobre los miembros correspondientes.

![Cuadro de diálogo Nueva medida con la petición de un margen bruto porcentual: ventas menos costo, dividido entre ventas, solo pedidos completados; el Subtítulo, el Formato 0.00% y la fórmula IIF generados; Qué calcula; y Comprobación con datos con Sales, Cost y la medida nueva por Category y una fila Total](./images/analysis-model-ai-draft-measure.png)

La IA lee las medidas del modelo y los miembros que necesita (*Leyendo miembros…*), redacta la fórmula y la somete a la comprobación del motor (*Validando…*). Si el motor rechaza el borrador, la IA lo revisa una vez. El borrador completa:

- El **Subtítulo** (al modificar una medida existente se mantiene el que tenía) y el **Formato**, como `0.00%` para una tasa.
- La **Fórmula**, repartida en varias líneas. Una división suele llevar una protección que devuelve un valor vacío cuando el denominador está vacío o es cero.
- **Qué calcula**: la definición explicada con palabras.
- **Comprobación con datos**: la medida nueva junto a las medidas que usa, por un nivel del modelo y con una fila **Total**. Compare algunas cifras con las que espera antes de hacer clic en **Agregar**.

Lea la fórmula antes de agregarla, como haría con la de un compañero. Las cifras de **Comprobación con datos** se calculan con la fórmula generada; si después modifica la fórmula, dejan de corresponderle, y el cuadro de diálogo lo indica. Las fórmulas con un parámetro y las que se calculan a lo largo de las filas de un informe no se calculan en el cuadro de diálogo.

Si agrega la medida sin cambiar la fórmula, el texto de **Qué calcula** pasa a ser la **Descripción** de la medida, y el agente de IA y quienes crean informes leen la misma definición.

Para cambiar una medida calculada existente, ábrala y diga qué hay que cambiar, por ejemplo “solo pedidos pagados”. Si el modelo ya tiene una medida que calcula lo mismo, la IA lo dice (*El modelo ya tiene «Gross Margin Rate». Úsela en lugar de crear otra.*) y no redacta nada: con una sola definición por cifra, las respuestas son coherentes.

Si el motor rechaza también el borrador revisado, la fórmula se queda en el cuadro para que la corrija; también puede describir la petición de otra manera y volver a generar.

## Usar una medida rápida

Las medidas rápidas generan fórmulas para los cálculos habituales. Los grupos de plantillas actuales son, entre otros:

- Cálculo básico
- Valor del período comparable
- Tasa de cambio entre períodos
- Valor de cambio entre períodos
- Acumulado
- Agregado por categoría
- Cálculo de porcentaje

<div align="left"><img src="./images/analysis-model-quick-measure-templates.png" alt="Cuadro de diálogo Nueva medida rápida con los grupos de cálculo disponibles" width="100%" /></div>

Después de crear una medida rápida, revise la fórmula generada y confirme que la jerarquía de tiempo, el periodo de comparación, la agregación y el denominador corresponden a la definición de negocio. Antes de usar una plantilla de inteligencia de tiempo, consulte [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

## Cambiar o eliminar medidas sin riesgos

- Cambiar el nombre de una medida o eliminarla puede romper las referencias de las medidas calculadas.
- Fact Count no se puede eliminar por separado.
- Las medidas y las medidas calculadas se eliminan de inmediato; un grupo de medidas pide confirmación.
- Al eliminar una medida vinculada, se intenta quitar también su vinculación con la métrica empresarial. **Deshacer** puede recuperar el objeto en el editor, pero no revertir la actualización del registro externo.

Revise siempre el [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/) después de cambiar nombres, fórmulas, grupos o campos de origen de las medidas.

## Temas relacionados

- [Cuestionario de negocio](/documentation/Model/Business-Questionnaire/)
- [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/)
- [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
- [Funciones MDX](/documentation/Advanced/MDX-Functions/)
