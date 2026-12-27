---
source: 909cf33a11
title: Crear parámetros
description: Cree parámetros del informe y globales, elija de dónde salen sus valores y úselos en fórmulas, títulos, textos, SQL del modelo y URL.
---

# Crear parámetros

Un parámetro es un valor con nombre, como `GrowthRate = 0.1` o `Scenario = Base`, que leen las fórmulas, los títulos, los textos y las consultas. Los lectores lo cambian con un filtro vinculado al parámetro o a través de la URL del informe.

| Tipo | Alcance | Dónde se administra |
| --- | --- | --- |
| **Parámetro del informe** | Un informe | Barra de herramientas del editor de informes → **Gestionar parámetros** (icono de controles deslizantes) |
| **Parámetro global** | Todos los informes y modelos de análisis | Consola → **Herramientas › Parámetros** (solo los administradores pueden cambiarlos) |
| **Variable del sistema** | El usuario con la sesión iniciada y su sesión; solo lectura | Aparece en **Herramientas › Parámetros › Variables del sistema** |

Si un parámetro del informe y uno global tienen el mismo nombre, el informe usa el suyo y el editor lo advierte.

## Crear un parámetro del informe

1. En el editor de informes, haga clic en **Gestionar parámetros** en la barra de herramientas.
2. Haga clic en **+**.
3. Complete el cuadro de diálogo y haga clic en **Guardar**. Guarde después el informe.

![Cuadro de diálogo Parámetros con dos parámetros del informe](./images/manage-parameters.png)

| Campo | Reglas |
| --- | --- |
| **Nombre** | De 1 a 32 caracteres: letras, cifras, guiones bajos, puntos y caracteres chinos; no puede empezar por `system.`. Distingue mayúsculas de minúsculas. |
| **Descripción** | Opcional; la ven quienes crean informes. |
| **Tipo** | **Texto**, **Numérico** o **Fecha**. Al cambiar el tipo se borran el origen de los valores y el valor predeterminado. |
| **Valores sugeridos** | **Cualquier valor**, **SQL**, **Lista de valores** o, en los parámetros del informe, **Campo** (consulte [Cambiar de dimensión con parámetros de campo](/documentation/Analysis/Field-Parameters/)). |
| **Valor predeterminado** | Un cuadro numérico, un selector de fecha (se guarda como `YYYY-MM-DD`) o una opción de la lista, según el tipo. |

![Parámetro de tipo Texto con una lista de valores](./images/parameter-dialog-list.png) ![Parámetro de tipo Numérico con Cualquier valor](./images/parameter-dialog-numeric.png)

Del origen de los valores depende qué filtros pueden controlar el parámetro:

| Valores sugeridos | Se vincula a |
| --- | --- |
| **Lista de valores** o **SQL** (cualquier tipo) | Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla |
| **Cualquier valor**, Numérico | Deslizador numérico |
| **Cualquier valor**, Fecha | Componente Fecha |
| **Campo** | Desplegable, Grupo de botones; además, el parámetro se coloca en un eje de un gráfico o en las filas o columnas de una tabla dinámica para cambiar el campo por el que se agrupa el componente |

### Valores con SQL

Con **SQL**, escriba una sola instrucción `SELECT` (o `WITH … SELECT`) sobre una conexión que pueda leer. Los valores salen de la primera columna, y la vista previa lo indica: *12 filas devueltas; la primera columna “region” se usa como valores*. Se usan 1000 filas como máximo. Las instrucciones que escriben datos se rechazan.

### Eliminar un parámetro

Al eliminar un parámetro se indica dónde se usa (*Usado en 3 lugares: …*). En un parámetro del informe, la eliminación se puede deshacer hasta que guarde el informe.

## Parámetros globales

Los administradores crean los parámetros globales en **Herramientas › Parámetros**, con el mismo cuadro de diálogo. Los demás usuarios ven la lista en modo de solo lectura. Antes de eliminar un parámetro global, compruebe que ningún informe ni modelo lo sigue usando.

## Variables del sistema

Las variables del sistema describen al usuario actual y su sesión. Se pueden usar en medidas calculadas (`ParamRef("system.username")`), en texto dinámico (`{{param.system.username}}`), en el SQL del modelo (`#{system.username}`, con `#` en lugar del `$` de los parámetros del informe y globales) y en las reglas de pestaña predeterminada. Una condición de acceso a filas solo admite **Nombre del usuario actual** (`system.username`) y **Roles del usuario actual** (`system.business-roles-array`). Las variables del sistema no se pueden vincular a un filtro.

![Variables del sistema del usuario con la sesión iniciada](./images/system-variables.png)

| Variable | Valor |
| --- | --- |
| `system.username`, `system.userid` | Nombre de inicio de sesión e identificador del usuario |
| `system.tenant-id` | Inquilino del usuario |
| `system.roles`, `system.roles-array` | Todos los roles, separados por comas o como array JSON |
| `system.business-roles-array` | Solo los roles de negocio (sin tipos de usuario ni roles de la plataforma), como array JSON |
| `system.locale`, `system.locale-language`, `system.locale-country` | Configuración regional de la sesión, como `zh-CN`, `zh`, `CN` |

Los campos del perfil del usuario están disponibles como `system.name`, `system.company`, `system.dept`, `system.title`, `system.email`, `system.mobile`, `system.dob` (fecha de nacimiento) y `system.description`. Un campo vacío da un texto vacío. Los valores se guardan en caché durante la sesión. Lo que cambie en su propio perfil se aplica al momento; lo que un administrador cambia en el perfil de otra persona, cuando esa persona vuelve a iniciar sesión.

Cada consulta evalúa las variables del sistema con la identidad del usuario que la ejecuta. Antes de la versión 10.00, una consulta podía evaluarse en alguna ocasión con la identidad de otro usuario con la sesión iniciada; consulte las [notas de la versión](/release/10.00/).

## Usar un parámetro

| Dónde | Sintaxis | Ejemplo |
| --- | --- | --- |
| Medida calculada | `ParamRef("name")` o `${name}` | `[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))` |
| Título de un componente | `${name}` (consulte [Títulos de los componentes](#component-titles)) | `Sales Scenario (rate: ${GrowthRate})` |
| Texto, texto de una forma, Texto enriquecido, URL de una imagen, dirección de una Página web | `{{param.name}}` (consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/)) | `Scenario: {{param.Scenario}}` |
| SQL del modelo (vistas SQL, SQL personalizado) | `${name}` para los parámetros del informe y globales; `#{system.name}` para las variables del sistema | `WHERE sales_year = ${ReportYear} AND owner = #{system.username}` |
| URL del informe | `?name=value` o `?param_name=value` | `?GrowthRate=0.15` |
| [Reglas de pestaña predeterminada](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules), reglas de visibilidad | Elija el parámetro en el cuadro de diálogo | Mostrar la pestaña *Details* si `Scenario` es *Optimistic* |

El valor actual de un parámetro se toma, por este orden, del filtro vinculado, de la URL y del **Valor predeterminado** del parámetro. Si el informe se abre con el parámetro en la URL, el filtro vinculado empieza con ese valor. Varios valores (por una selección múltiple o por una lista separada por comas en la URL) se pasan como array JSON, que solo `${name}` en el SQL del modelo convierte en una lista `IN`.

Al cambiar el valor, solo vuelven a consultar los datos los componentes que usan el parámetro. Si hay varios filtros vinculados al mismo parámetro, todos muestran siempre el mismo valor.

![El valor actual sale del filtro vinculado, después de la URL y por último del Valor predeterminado; lo leen medidas, títulos, textos, SQL del modelo y reglas de pestañas](./images/parameter-value-flow.svg)

### Títulos de los componentes

Para mostrar el valor de un parámetro en un título, seleccione el componente, abra **Estilo › Título** (active **Mostrar** si hace falta) y escriba un texto con uno o varios marcadores `${name}`, por ejemplo `Sales Scenario (rate: ${GrowthRate})`. Si `GrowthRate` vale `0.1`, el título queda **Sales Scenario (rate: 0.1)**. El valor se inserta tal cual: un signo de porcentaje detrás no convierte una tasa decimal en puntos porcentuales.

![Estilo → Título contiene la plantilla con ${GrowthRate}; el gráfico muestra el título con el valor ya insertado, Sales Scenario (rate: 0.1)](../Visualization/images/current/parameter-title-template.png)

- El nombre dentro de `${...}` tiene que coincidir exactamente con el del parámetro, incluidas las mayúsculas y los espacios, y no puede haber espacios junto a las llaves.
- El valor se inserta en el título al ejecutar la consulta del componente, así que el título solo cambia después de una consulta correcta.
- **Subtítulo** (desde la versión 10.03), en la misma sección, añade debajo del título una segunda línea más pequeña, con su propia **Fuente del subtítulo**. Admite los mismos marcadores `${name}` que el título. Si lo deja vacío, no hay segunda línea. Úselo para el alcance o la unidad de la cifra; así el título puede ser corto.

![Gráfico titulado Net sales by region con el subtítulo Fiscal year 2025 · all channels; Estilo → Título muestra los ajustes Subtítulo y Fuente del subtítulo](./images/component-subtitle.png)

- Los marcadores de los títulos no son MDX. En una medida calculada, use `ParamRef("name")` o `${name}`; consulte [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).

## Dejar que los lectores cambien el valor

Vincule un filtro al parámetro: en un Desplegable, Cuadro de lista, Grupo de botones, Radio / Casilla, Deslizador numérico o Fecha, elija **Datos › Origen de datos › Parámetro**. Consulte [Vincular filtros a parámetros](/documentation/Analysis/Parameter-Controllers/).

Ver también: [Análisis de hipótesis](/documentation/Analysis/What-if-Analysis/) · [Usar parámetros en medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) · [Reglas de pestaña predeterminada](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules)
