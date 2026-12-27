---
source: 2a0d9984fa
title: Biblioteca de métricas
description: Busque, cree, certifique y vincule métricas empresariales, genérelas en bloque desde un modelo de análisis y revise cómo las implementan los modelos.
---

# Biblioteca de métricas

La biblioteca de métricas guarda la definición de negocio gobernada de cada métrica empresarial. No calcula datos por sí misma: la implementación que se ejecuta es una medida o una medida calculada de un modelo de análisis.

Si es la primera vez que la usa, empiece por [Qué es la biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/), donde se explica qué es, cuándo hace falta y qué relación tienen las métricas con las medidas y medidas calculadas.

| Objeto | De qué se encarga |
| --- | --- |
| **Métrica empresarial** | ID estable, nombre de negocio, sinónimos, definición, relación de cálculo, unidad, dirección, responsable y estado de gobierno. |
| **Medida del modelo** | Fórmula, agregación, filtros y fuente de datos con los que se calcula un valor. |
| **Vinculación de métrica** | Une una medida del modelo con una métrica empresarial y puede declarar una granularidad válida. |

## 1. Buscar y evaluar una métrica

Abra **Datos › Biblioteca de métricas**.

<div align="left"><img src="./images/metrics-library-overview-bound.png" alt="Biblioteca de métricas con las métricas de ejemplo de Retail Chain Operations, su estado, las referencias de modelo y los filtros Todas, Certificada, Borrador y Sin referencias de modelo" width="100%" /></div>

Se puede buscar por nombre de negocio, por ID de métrica, por sinónimo o por el nombre de un campo del modelo vinculado a la métrica: `Net Sales` encuentra también una métrica llamada *Revenue after returns* si está vinculada a la medida **Net Sales**. El nombre del modelo no entra en la búsqueda. Para acotar la tabla use **Certificada**, **Borrador**, **Sin referencias de modelo**, **Del modelo** (aparece si hay métricas generadas desde un modelo) y el filtro de responsable. Toda la biblioteca se muestra en una sola página.

Los indicadores responden a preguntas distintas:

| Indicador | Significado |
| --- | --- |
| **Borrador** | La definición todavía está en revisión. |
| **Certificada** | La definición de negocio está aprobada. La certificación no crea ni valida ninguna implementación en un modelo. |
| **Sin referencias de modelo** | Ningún modelo de análisis tiene ahora una medida vinculada a esta métrica. |
| **Referencias de modelo** | Hay una o varias medidas vinculadas. Abra la métrica para revisar cada vinculación y el resultado de su comparación. |

Una métrica puede estar certificada y no tener ninguna referencia de modelo. También puede estar certificada y vinculada, y que la comparación de su implementación requiera atención.

En el ejemplo siguiente, **Net Sales** está certificada y vinculada al modelo **Retail Chain Operations**, con el resultado **Coincide con la definición**. En el detalle, cada vinculación tiene un botón para hacer la comparación desde ahí: **Comparar** si nunca se comparó y **Volver a comparar** después de la primera vez. **Más alto es mejor** o **Más bajo es mejor** solo aparecen si la métrica tiene una dirección; si su dirección es **Sin especificar**, no se muestra ninguna de las dos indicaciones.

<div align="left"><img src="./images/net-sales-metric-detail-bound.png" alt="Métrica Net Sales certificada, con su definición, sus sinónimos y una vinculación a Retail Chain Operations que coincide con la definición" width="480px" /></div>

## 2. Crear y certificar una métrica

Haga clic en **Nueva métrica** y complete:

| Campo | Indicaciones |
| --- | --- |
| **Nombre de negocio** | El nombre que se debe ver en los informes y usar en las preguntas. |
| **ID de métrica** | Un sufijo en minúsculas que empiece por una letra y contenga solo letras, dígitos o guiones bajos. Datafor añade el prefijo `metric.`. El ID no se puede cambiar después de crear la métrica. |
| **Sinónimos** | Expresiones de negocio habituales e inequívocas, al menos una. Consulte [Sinónimos](#synonyms). |
| **Definición de negocio** | Qué se incluye, qué se excluye y las condiciones de fechas o de política. Consulte [Definición de negocio y advertencias](#business-definition-and-caveats). |
| **Advertencias / notas** | Trampas de agregación y cambios históricos. El agente de IA añade este texto siempre que da o explica la métrica. |
| **Método de cálculo** y **Relación de cálculo** | Elija **Métrica base**, **Ratio**, **Diferencia**, **Tasa de cumplimiento** o **Fórmula personalizada**, y las métricas base que relaciona. Una **Métrica base** no tiene relación. Las métricas relacionadas tienen que existir en la biblioteca, y las relaciones no pueden formar un bucle; al guardar, importar y certificar se indica qué métrica del cálculo ya no existe. |
| **Unidad / Dirección / Responsable** | La unidad, si es mejor un valor alto o uno bajo (o **Sin especificar**) y la persona responsable (de forma predeterminada, usted), a quien el agente puede indicar como contacto para las dudas. Las unidades se guardan como códigos independientes del idioma y cada usuario las ve en el suyo; consulte [Unidades y escala de visualización](/documentation/Model/Units-and-Display-Scale/). |
| **Dimensiones aplicables (referencias a conceptos)** | Los conceptos de dimensión para los que la métrica tiene sentido. Regístrelos antes en la pestaña **Conceptos de dimensión**. |

Una relación no es SQL ni MDX; la agregación y los filtros que se ejecutan siguen en el modelo de análisis. Una fórmula personalizada admite referencias a métricas, números, operadores aritméticos y paréntesis. Con **Ratio**, **Diferencia** y **Tasa de cumplimiento**, la relación decide qué medidas consulta el agente (consulte la [sección 6](#_6-ask-ai-agent-about-an-enterprise-metric)); la de una **Fórmula personalizada** solo se lee al comparar definiciones.

Haga clic en **Guardar cambios**. Las métricas nuevas son borradores.

### Sinónimos

El agente de IA reconoce las métricas por su nombre y sus sinónimos exactos, sin aproximaciones: “Net Sales”, “Gross Sales” y “Sales after Returns” suenan parecido y significan cosas distintas, y una suposición equivocada daría una cifra incorrecta sin que nadie lo notara. A cambio, una expresión que no esté registrada no se reconoce. El agente recurre entonces al campo del propio modelo, sin ninguna advertencia, y el resultado es el mismo que si el término nunca se hubiera gobernado.

- Incluya las expresiones que de verdad se usan: `AOV, average order value, basket size`. El formulario advierte cuando una métrica no tiene sinónimos.
- Revise los sinónimos antes de certificar. Una métrica certificada sin sinónimos es la definición que más necesita gobierno y la más fácil de pasar por alto.
- Cuando un autor del modelo vincula una medida, el modelador enumera los **Sinónimos que faltan en la biblioteca de métricas** y ofrece **Añadir a la biblioteca de métricas**.

### Definición de negocio y advertencias

Escriba el significado de negocio y, en el mismo lugar, qué se incluye, qué se excluye y cualquier salvedad. El agente usa el texto para resolver ambigüedades, explicar resultados y compararlo con la implementación del modelo. Sea lo bastante concreto para que **Comparar definición** pueda llegar a un veredicto:

- Insuficiente: `Net sales`
- Aceptable: `Sales amount of completed and paid orders, net of returned amounts`
- Buena: `Sales amount of completed and paid orders, net of returned amounts. Cancelled and unpaid orders are excluded. Differs from "Gross Sales", which includes cancelled and unpaid orders and does not deduct returns.`

En **Advertencias / notas** van las trampas y los cambios históricos, como `Do not average line-level margin rates; aggregate numerator and denominator first` o `Data before June 2025 still includes internal transfers`.

### Conceptos de dimensión

En la pestaña **Conceptos de dimensión** se registran las dimensiones de negocio que comparten varios modelos, cada una con **Nombre**, **ID de concepto**, **Sinónimos** y **Descripción** (**Registrar concepto**). Las métricas hacen referencia a ellas en **Dimensiones aplicables**. El agente ve todos los conceptos con sus sinónimos; por eso sabe que “región”, “zona” y “territorio” describen la misma dimensión de negocio, y para qué dimensiones tiene sentido una métrica.

### Certificar

Para certificar una métrica hacen falta **Definición de negocio** y **Unidad**; si faltan, Datafor pide que las complete antes. Use **Marcar como certificada** solo después de revisar la definición, los sinónimos, la relación de cálculo, la unidad, la dirección, el responsable y la implementación prevista en el modelo. La falta de sinónimos o de vinculaciones produce advertencias, pero no impide certificar. Para retirar la certificación, elija **Quitar certificación** en el menú de la métrica: vuelve a **Borrador**, y el agente deja de tratar su definición como obligatoria. Puede certificarla de nuevo cuando quiera.

Los borradores intervienen en las respuestas, pero el agente indica que la definición no está certificada. Una vez certificada, el agente tiene que usar la definición al responder preguntas sobre la métrica y ya no puede improvisar. Una métrica certificada que no está vinculada en ningún modelo se puede explicar por completo; si se pide una cifra, el agente la toma de los campos del modelo e indica que no procede de una vinculación certificada.

### Cambiar una definición certificada o vinculada

Al guardar un cambio en un campo sustancial (**Definición de negocio**, **Relación de cálculo**, **Unidad**, **Dirección**, **Dimensiones aplicables**) de una métrica certificada o vinculada, aparece **El cambio de definición requiere una nueva versión**. **Subir versión y guardar** aumenta la versión, y todas las vinculaciones de los modelos pasan a **Requiere comparación (cambió la definición de la métrica)**. Hasta que un autor del modelo ejecute **Comparar con la nueva definición** en la pestaña **Vinculaciones de métricas**, las respuestas que usan la métrica llevan una nota de que está pendiente de comprobar de nuevo. Los borradores sin vinculaciones se editan libremente y conservan su versión.

La aprobación vale solo para la definición que se aprobó. Al cambiar la definición de una métrica certificada, el cuadro de diálogo dice *Al guardar se quitará la certificación* y nombra los campos modificados; una vez guardada, la métrica es un **Borrador** hasta que alguien la revise y la certifique de nuevo.

## 3. Generar métricas desde un modelo de análisis

Si un modelo ya tiene las medidas, genere sus métricas en un solo paso en lugar de escribirlas una a una. Todo se copia del modelo; la IA no escribe nada.

1. Abra el cuadro de diálogo por cualquiera de estas vías:
   - en **Datos › Biblioteca de métricas › Generar desde un modelo**, seleccione el modelo de análisis y haga clic en **Abrir en el modelador**;
   - o, en el modelador, abra la pestaña **Vinculaciones de métricas** de la parte inferior y haga clic en **Generar métricas desde este modelo** (aparece mientras el modelo tenga medidas sin vincular).
2. En **Generar métricas desde este modelo**, seleccione las medidas que quiere registrar. De entrada están seleccionadas las medidas calculadas y las que usan sus fórmulas; las que ya tienen métrica aparecen como *Ya vinculadas*.
3. En cada fila revise la **Acción** (**Crear métrica**, o **Vincular a existente** si en la biblioteca hay una métrica con exactamente ese nombre o sinónimo), el **Nombre e ID de la métrica**, el **Cálculo** deducido de la fórmula (**Base**, **Ratio**, **Diferencia**, **Fórmula personalizada**), la **Definición de negocio** y **Unidad · dirección**. Los campos vacíos muestran *Pendiente*.
4. Indique el **Responsable** y haga clic en **Generar (n)**.
5. **Guarde el modelo**: las vinculaciones solo surten efecto al guardarlo.

<div align="left"><img src="./images/metrics-generate-dialog.png" alt="Cuadro Generar métricas desde este modelo, con tres medidas seleccionadas" width="100%" /></div>

| Dato que se completa desde el modelo | De dónde sale |
| --- | --- |
| Nombre, sinónimos, definición | Título, alias y descripción de la medida |
| Unidad | Unidad de la medida, o % si el formato es un porcentaje |
| Dirección | Dirección de la medida (vacía si es neutra o no está definida) |
| Cálculo | Fórmula de la medida calculada: A/B es un ratio, A−B una diferencia y cualquier otra operación aritmética, una fórmula personalizada. Si no está seleccionada una de las medidas que intervienen, la métrica se registra sin la relación. |
| ID de métrica | Nombre interno o título; los nombres en alfabetos no latinos reciben un ID breve generado, y los duplicados, _2, _3 |

Las métricas generadas son **Borrador**, versión v1, con la etiqueta **Del modelo**. Un borrador puede quedar sin definición ni unidad; certifíquelo cuando estén completas. Al editar la definición, el cálculo o las notas de una métrica generada, pasa a ser una métrica normal y la etiqueta desaparece. Un borrador generado y sin modificar no provoca avisos de borrador en las respuestas de la IA, porque su definición es solo la descripción del modelo.

El lote se crea entero o no se crea: si una métrica no se puede guardar, no se crea ninguna.

## 4. Vincular una métrica en Retail Chain Operations

1. Abra **Modelos › Retail Chain Operations**.
2. Seleccione la medida o medida calculada que implementa la métrica. Por ejemplo, abra **Medidas calculadas › Gross Margin Rate**.
3. En **Atributos**, despliegue **Gobierno de métricas**. Es un grupo aparte, debajo de **Semántica de negocio**, y de entrada está contraído; el encabezado indica si la medida está vinculada.
4. En **Métrica empresarial**, seleccione la métrica correspondiente de la biblioteca por nombre, ID de métrica o sinónimo.
5. Defina **Granularidad válida** solo si el valor es válido con una granularidad de análisis concreta; de lo contrario, déjela vacía.
6. Haga clic en **Guardar** para guardar el modelo.

<div align="left"><img src="./images/gross-margin-rate-metric-governance-matches.png" alt="Gross Margin Rate seleccionada en Retail Chain Operations, con el grupo Gobierno de métricas, su métrica empresarial, Granularidad válida y Consistencia de definición con el resultado Coincide con la definición" width="500px" /></div>

Al guardar el modelo, la vinculación se registra en la biblioteca de métricas. Las vinculaciones siguen al modelo: al cambiarle el nombre se actualizan, al guardarlo se eliminan las de las medidas que ya no tiene y al eliminarlo desaparecen todas. El modelador deja seleccionar tanto borradores como métricas certificadas; para el análisis gobernado en producción, use una certificada.

Mantenga una sola medida por métrica en cada modelo. Si vincula una métrica que ya usa otra medida del modelo, aparece **Métrica ya vinculada**, porque el agente de IA no sabe con qué medida calcular; si confirma, el diagnóstico del modelo señala las dos medidas como error. Las demás opciones de vinculación están en [Vincular una métrica empresarial gobernada](/documentation/Model/Business-Semantics-for-AI/#bind-a-governed-enterprise-metric).

## 5. Revisar la coherencia de la definición

Abra **Vinculaciones de métricas**, en la parte inferior del modelador. El panel muestra la medida del modelo, la métrica empresarial, el estado de la comparación, la granularidad válida y la hora de la última comparación.

<div align="left"><img src="./images/retail-chain-metric-bindings-compared.png" alt="Panel Vinculaciones de métricas de Retail Chain Operations con 13 medidas vinculadas, cada una con el estado Coincide con la definición, su granularidad y la hora de la última comparación" width="680px" /></div>

Use **Comparar definición** para una vinculación (también está en la fila **Consistencia de definición**, en **Gobierno de métricas** de la medida) o **Comparar todo** para el modelo completo. Datafor envía a la IA la implementación del modelo y la definición de negocio, y guarda el veredicto en la biblioteca de métricas. No cambia la fórmula, la agregación, los filtros ni el modelo. Una métrica sin **Definición de negocio** no tiene con qué compararse: en ella, **Comparar definición** está deshabilitado, y **Comparar todo** la omite.

La comparación juzga solo lo que muestra el modelo: qué medidas combina una fórmula, cómo se agregan, entre qué divide, qué excluye, los valores vacíos y la granularidad. Se da por hecho que una medida vinculada, y cada medida que usa su fórmula, contiene lo que dicen su nombre y su descripción, o lo que dice la definición si no tiene descripción. Las exclusiones cuentan solo si constan en la definición o en sus notas, así que escriba en la definición los alcances que importan, como “el denominador excluye los pedidos cancelados”; si la descripción de una medida la contradice, se señala. Cuando una comparación señale algo que en realidad no está mal, corrija el texto de la descripción o de la definición en lugar de cambiar el modelo para silenciar el aviso. Los veredictos guardados antes de la versión 10.00 se emitieron con reglas más estrictas; ejecute de nuevo **Comparar todo**.

Una comparación completada lleva además la vinculación a la versión actual de la métrica, con lo que desaparece *Vinculado a v1, la versión actual es v2*. Al guardar el modelo, la **Granularidad válida** y la asignación de dimensiones de la medida se escriben en las vinculaciones que se crean.

| Estado | Qué hacer |
| --- | --- |
| **Sin registrar** | La vinculación está en el modelo, pero todavía no en la biblioteca de métricas, porque el modelo se importó o no se guardó desde que se vinculó la medida. Guarde el modelo; después se podrán comparar las definiciones. |
| **Sin comparar** | Haga la comparación antes de aprobar la métrica. |
| **Coincide con la definición** | La implementación examinada respalda la definición. |
| **Posible desviación** | Es probable que la implementación contradiga la definición; el motivo, en una línea, dice en qué. Acuerde con el responsable de la métrica si hay que cambiar la fórmula o la definición, y compare de nuevo. |
| **Requiere comparación (cambió la definición de la métrica)** o **Requiere comparación (implementación del modelo modificada)** | La definición tiene una versión nueva o la implementación cambió. Haga clic en **Comparar con la nueva definición**. |
| **Evidencia insuficiente** | No se pudo leer parte de la implementación, por ejemplo un miembro de tipo desconocido o una fórmula cortada. Revise la medida a mano; el resultado no demuestra que la implementación esté mal. |

## 6. Preguntar al agente de IA por una métrica empresarial

1. Abra **Agente AI** en la navegación izquierda.
2. Deje **Modelo automático** en el selector de modelo, o seleccione **Retail Chain Operations**. No es obligatorio seleccionar el modelo: una métrica vinculada a un modelo lleva a ese modelo, y la tarjeta de la respuesta lo indica con *Base: un indicador que corresponde a la pregunta está vinculado a este modelo.* Si la métrica está vinculada en varios modelos que usted puede usar, la tarjeta enumera los demás, o el agente pregunta cuál usar.
3. Pregunte con el nombre oficial de la métrica o con un sinónimo inequívoco, e indique el periodo y el desglose que necesita.

Ejemplo:

> ¿Cuál fue la Gross Margin Rate por región en 2025?

<div align="left"><img src="./images/gross-margin-rate-by-region-agent-answer.jpg" alt="Respuesta del agente de IA con Modelo automático: procede de Retail Chain Operations porque la métrica gobernada Gross Margin Rate está vinculada a ese modelo, con un gráfico de columnas de la tasa de margen bruto de 2025 por región" width="700px" /></div>

La biblioteca de métricas aporta el significado gobernado y los sinónimos. La vinculación del modelo aporta la medida que se consulta. Una métrica de la biblioteca sin una vinculación utilizable no da por sí sola ningún valor calculado.

El **Método de cálculo** influye también en cómo se calcula el valor. En una métrica de tipo **Ratio**, **Diferencia** o **Tasa de cumplimiento**, el agente localiza el numerador y el denominador (o los dos términos) por sus propias vinculaciones en el modelo, los consulta y calcula él mismo el resultado, salvo que la fórmula del modelo ya los declare. Así, las comparaciones interanuales del ratio son exactas, y las preguntas del tipo “¿por qué cambió?” pueden separar el efecto del peso de cada miembro y el de su propio ratio, o las contribuciones de las métricas que intervienen. Para ello, vincule también esas métricas en el modelo. La relación de una **Fórmula personalizada** se usa solo al comparar la definición.

Los sinónimos no deben ser ambiguos. En los datos de ejemplo, **GM%** corresponde a **Gross Margin Rate** y **AOV** a **Average Order Value**. Si un término está registrado como sinónimo de dos métricas, el agente pregunta a cuál se refiere. Cuando un término pueda señalar más de una métrica, use el nombre oficial o el ID de métrica.

Las vinculaciones en borrador, desactualizadas, con una posible desviación o sin un resultado concluyente pueden añadir advertencias de gobierno a la respuesta del agente. Tómelas como una petición de revisión. Un borrador generado desde el modelo y nunca editado no lleva aviso de borrador. Los clientes de IA conectados por MCP no reciben estas advertencias en el modo de datos predeterminado.

## 7. Preguntas frecuentes

| Pregunta | Respuesta |
| --- | --- |
| **Si una métrica está certificada, ¿se puede consultar?** | No. La certificación aprueba la definición. El modelo de análisis seleccionado necesita además una vinculación utilizable. |
| **Si está vinculada, ¿está aprobada la definición?** | No. Por ahora también se puede vincular un borrador. Revíselo y certifíquelo aparte. |
| **¿Comparar definición corrige la medida?** | No. Registra un veredicto de la IA y nunca edita el modelo. |
| **¿Por qué una métrica certificada muestra Evidencia insuficiente?** | La certificación aprueba la definición; la comparación examina el modelo por separado. **Evidencia insuficiente** significa que no se pudo leer parte de la implementación. Un veredicto guardado antes de la versión 10.00 puede proceder de las reglas antiguas; compare de nuevo. Revise la fórmula, la agregación, los filtros y las descripciones que los acompañan. |
| **¿Puede usarse una métrica en varios modelos?** | Sí. Cada modelo aporta su propia vinculación y su implementación. Revise cada vinculación por separado. |
| **¿Por qué me preguntó el agente a qué métrica me refería?** | Un nombre o un sinónimo corresponde a varias métricas. Use el nombre oficial o el ID de métrica, y elimine los sinónimos ambiguos en la revisión de gobierno. |
| **¿Puedo cambiar un ID de métrica?** | No. Cree una métrica que la sustituya y vuelva a vincular las medidas afectadas de los modelos. |
| **¿Qué significa Métrica inexistente en el modelador?** | La métrica a la que se hace referencia ya no existe en la biblioteca. Use **Volver a vincular**, o vacíe **Métrica empresarial** y guarde el modelo. |

## 8. Mantenimiento en bloque y acceso

- **Importar:** admite archivos JSON o CSV exportados de hasta 2 MB. Para cada conflicto se elige Omitir o Sobrescribir. Las métricas nuevas entran como borrador y las existentes conservan su estado, salvo que marque **Conservar el estado de certificación del archivo**; hágalo solo al migrar un entorno completo. Incluso en ese caso, una métrica certificada cuya definición en el archivo no coincide con la de la biblioteca pasa a borrador y hay que certificarla de nuevo; la vista previa la señala. Las vinculaciones con los modelos no se importan nunca; al sobrescribir una métrica se conservan las que ya tiene.
- **Exportar:** **Exportar CSV (editable en Excel)** es lo adecuado para editar en bloque sinónimos y definiciones; **Exportar JSON (paquete completo)**, para pasar la biblioteca de un entorno a otro. Con filas seleccionadas se exporta la selección; sin ninguna, la biblioteca completa. La búsqueda y los filtros no limitan lo que se exporta.
- **Eliminar:** la eliminación es definitiva. Una métrica que todavía interviene en la relación de cálculo de otra no se puede eliminar por sí sola: el mensaje nombra las métricas que la usan. Cámbielas, o selecciónelas también y elimínelas todas juntas. Las vinculaciones con los modelos producen una advertencia, pero no impiden eliminar; después, vuelva a vincular esas medidas.
- **Acceso:** la página Biblioteca de métricas requiere permiso de administrador o de creación de métricas. Las definiciones, en cambio, las puede leer cualquier usuario con la sesión iniciada (no quien entra por un enlace compartido), para que el agente de IA pueda usarlas pregunte quien pregunte. De una vinculación en un modelo que usted no puede abrir solo se ven el modelo, la medida, el resultado de la comparación y la versión, no sus tablas, columnas, granularidad ni motivo. Para añadir, cambiar o quitar vinculaciones, y para **Generar métricas desde este modelo**, hace falta permiso de escritura en el modelo; para repetir una comparación basta el de lectura.
