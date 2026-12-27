---
source: 6550ec13dd
title: Configuración del sistema
description: "Las zonas horarias de la plataforma y del inquilino, los valores predeterminados de informes y modelos, como el tema de los informes, los límites de consulta y actualización, el primer día de la semana, la carpeta de ejemplos que muestra Inicio y dónde se guardan los datos de archivos."
---

# Configuración del sistema

En **Configuraciones › General › Configuración del sistema** están la zona horaria y los valores predeterminados de todo el inquilino. Solo la ven los administradores.

![Configuración del sistema en el inquilino predeterminado: la sección Zona horaria, con Zona horaria de la plataforma en Asia/Shanghai y su descripción, sobre los ajustes de Informes](./images/settings-sysconfig-top.png)

## Zona horaria

De la zona horaria dependen, en cada inquilino:

- cuándo se ejecutan las suscripciones, las alertas y las suscripciones a informes paginados, qué significan *hoy*, *el mes pasado* o *este año* en sus filtros y periodos de alerta, y las fechas de los mensajes y los nombres de archivo;
- en las aplicaciones de mensajería, las fechas de las preguntas de usuarios sin zona horaria, las horas de silencio y la programación de la sincronización del directorio;
- en qué día se cuenta cada registro en los paneles del [registro de auditoría](/documentation/System/Audit-Log/#overview-tab).

Hay dos niveles. En el inquilino predeterminado, la fila se llama **Zona horaria de la plataforma** y vale para todos los inquilinos que no han definido la suya. En los demás se llama **Zona horaria del sistema**, y su primera opción, **Igual que la plataforma (*zona*)**, mantiene al inquilino en la zona de la plataforma aunque esta cambie.

![Sin zona horaria propia, un inquilino usa la de la plataforma, y esta, la del servidor; de la zona dependen las programaciones, las fechas relativas, las fechas de los mensajes, la mensajería y las estadísticas de auditoría. Una suscripción diaria a las 08:00 se ejecuta a las 08:00 de Shanghái en los inquilinos que siguen a la plataforma y a las 08:00 de Los Ángeles en uno con America/Los_Angeles](./images/time-zone-resolution.svg)

| | Inquilino predeterminado | Otros inquilinos |
| --- | --- | --- |
| Título de la fila | **Zona horaria de la plataforma** | **Zona horaria del sistema** |
| Valor predeterminado | **Igual que el servidor (*zona*)**: la zona del sistema operativo del servidor de Datafor | **Igual que la plataforma (*zona*)** |
| Quién puede cambiarla | Los administradores de la plataforma (*Solo los administradores de la plataforma pueden cambiarla.*) | Los administradores de ese inquilino (*Solo los administradores de este inquilino pueden cambiarla.*) |
| A quién afecta un cambio | A la zona de la plataforma y a todos los inquilinos que la siguen | Solo a este inquilino |

Elija la zona en la que se cuentan los días de trabajo de la empresa. Solo se ofrecen nombres de región, como *Asia/Shanghai*, *Europe/Berlin* o *America/New_York*, y *UTC*: incluyen las reglas del horario de verano, que un desfase fijo como UTC+08:00 no tiene. Escriba en la lista para buscar; la búsqueda se hace sobre el texto que se ve, así que con *Igual* vuelve a aparecer la primera opción después de haber elegido una zona.

El cambio de zona horaria se guarda junto con los demás ajustes de la página. En unos 30 segundos se recalculan las próximas ejecuciones de las suscripciones y alertas de los inquilinos afectados, y sus estadísticas de auditoría se vuelven a resumir, lo que puede tardar bastante si el registro es grande. Los demás inquilinos no cambian. El cambio queda en el registro de auditoría como **Editar configuración del sistema**.

## Ajustes

Algunos ajustes solo dan el valor inicial a los informes o modelos **nuevos**; otros se aplican a **todos** los informes cuando se vuelven a abrir.

| Grupo | Ajuste | Valor predeterminado | Se aplica a |
| --- | --- | --- | --- |
| **Informes** | **Fuente predeterminada de los informes** | Predeterminada del sistema | Informes nuevos. Es independiente de la fuente de la interfaz. |
| | **Tema predeterminado de informes**: Clásico, Sencillo, Negocios, Verde azulado, Cálido, Suave, Oscuro, Azul tecnológico, Grafito | Clásico | Informes nuevos. El tema fija el fondo de la página, la paleta y los estilos de los componentes; consulte [Configuración de la página](/documentation/Visualization/Size-Display/). |
| | **Esquema de colores predeterminado**: Predeterminado, Clásico, Apto para daltonismo, Pastel, Emparejado, Oscuro | Predeterminado | Informes nuevos |
| | **Estilo de información sobre herramientas predeterminado**: Oscuro, Claro | Oscuro | Informes nuevos |
| | **Mensaje sin datos**: **Mostrar** y **Texto** (hasta 100 caracteres) | Mostrar activado, texto vacío | Todos los informes y componentes sin una configuración propia para cuando no hay datos, al volver a abrirlos. Con el texto vacío se muestra *Sin datos* en el idioma de cada usuario. |
| **Modelado** | **Formato predeterminado de las medidas**: **Número** (`#,##0`, `#,##0.0`, `#,##0.00`) y **Porcentaje** (`0%`, `0.0%`, `#,##0.00%`) | `#,##0.00` y `#,##0.00%` | Medidas nuevas, al volver a abrir el modelador. **Número** se usa en las medidas y medidas calculadas nuevas; **Porcentaje**, solo en una medida calculada creada a partir de una métrica de la biblioteca de métricas cuya unidad es %. |
| | **Caducidad de caché predeterminada de los modelos** (segundos, 0 = nunca) | 0 | Modelos nuevos, al volver a abrir el modelador |
| | **Primer día de la semana**: Lunes, Domingo | Lunes | Todos los informes al volver a abrirlos: “esta semana”, “la semana pasada”, los selectores de fecha y el gráfico de calendario. Debe coincidir con la definición de semana del modelo. |
| **Consultas y actualización** | **Límite predeterminado de filas de consulta de los gráficos** (100-200.000 filas) | 20.000 | Todos los informes al volver a abrirlos, salvo que la página tenga su propio **Máximo de registros de consulta** |
| | **Intervalo mínimo de actualización automática** (1-86.400 s) | 2 | Todos los informes, también los compartidos e incrustados: los intervalos más cortos se ejecutan con este valor |

<div align="left"><img src="./images/settings-sysconfig-report-theme.png" alt="Tema predeterminado de informes en Clásico, con la lista Clásico, Sencillo, Negocios, Verde azulado, Cálido, Suave, Oscuro y Azul tecnológico abierta, y la nota de que se aplica a los informes nuevos y los existentes conservan su propia configuración" width="790px" /></div>

Un informe nuevo guarda la fuente, el tema, el esquema de colores y el estilo de la información emergente la primera vez que se usa **Guardar** o **Guardar como**; los cambios posteriores en esta página no lo modifican. Los informes creados antes de la versión 11.00 usan el tema **Clásico** y se ven como antes.

El **Límite predeterminado de filas de consulta de los gráficos** fija cuántas filas obtiene un gráfico como máximo. Si tiene más puntos de datos, no se dibuja y pide añadir un filtro. El límite protege el navegador, no la base de datos: la consulta que recibe esta es la misma. Hasta la versión 11.00 el valor predeterminado era de 5000, así que los gráficos de entre 5000 y 20.000 puntos que antes pedían un filtro ahora se dibujan. Un informe cuya página tiene su propio **Máximo de registros de consulta** conserva ese valor.

El mensaje sin datos no se guarda en los informes: se lee al abrir cada uno. Los informes nuevos empiezan además con el estilo de tabla **Minimalista**, que no se configura aquí.

El tiempo de espera y la concurrencia de las consultas están en la página [Motor de consultas](/documentation/System/Query-Engine/), a la que los administradores del inquilino predeterminado llegan desde **Consultas y actualización**; los de los demás inquilinos no pueden cambiarlos. Los informes esperan una consulta el tiempo de espera del motor más 10 segundos.

El interruptor **Construir automáticamente el índice de conocimiento**, que estuvo aquí hasta la versión 10.02, está ahora en la parte superior de **Configuraciones › Agente de IA › Índices de conocimiento**; consulte [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

## Página de inicio

![Sección Página de inicio: Carpeta de ejemplos con el valor /public/Samples, su descripción y Usar valores predeterminados](./images/settings-sysconfig-samples-folder.png)

De la **Carpeta de ejemplos** salen los **Informes de ejemplo** de Inicio: los cinco informes modificados más recientemente de los que están directamente en ella. **Ver todo** abre la carpeta. El valor predeterminado es **Público › Samples**. Solo se pueden elegir carpetas de **Público**, y al guardar se comprueba que la carpeta existe. El cambio se ve cuando los usuarios actualizan Inicio. En [Informes de ejemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports) se explica cómo se forman la lista y las portadas.

Los permisos de la carpeta los define usted: quien pueda leer uno de sus informes lo ve en Inicio, con su portada. Conceda solo lectura a los lectores; así, si alguien abre un ejemplo y lo guarda, no lo cambia para todos.

## Datos de archivos

La sección **Datos de archivos** aparece únicamente si el administrador de la plataforma permite que el inquilino guarde los datos de los archivos cargados en su propio PostgreSQL. En ese caso, **Almacenamiento de datos de archivos** indica dónde se guardan los conjuntos de datos nuevos, en la base de datos integrada de Datafor o en la del inquilino, y **Cambiar** pasa de una a otra. Lo que está en la base de datos del inquilino no forma parte de las copias de seguridad de Datafor. Consulte [Conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/).

## Trabajar en la página

- **Buscar configuración** filtra las filas por nombre y descripción.
- Cada fila muestra **Usar valores predeterminados** o **Personalizado**; si se ha cambiado, muestra también el valor predeterminado y **Restablecer**.
- Con el primer cambio aparece en la parte inferior una barra que los cuenta (*n cambios sin guardar*) y ofrece **Ver cambios** (el valor anterior y el nuevo de cada ajuste), **Descartar** y **Guardar**. Un valor que vuelve a ser el de antes deja de contar. **Guardar** envía solo los ajustes modificados, incluida la zona horaria. Al salir de la página, o al cerrar o recargar la pestaña del navegador con cambios sin guardar, Datafor pregunta antes.
- Dos administradores pueden guardar a la vez sin pisarse los ajustes; si los dos cambian el mismo, vale el último que se guarda. Después de guardar, la página muestra los valores más recientes, también los que hayan cambiado otros administradores.
- Cada cambio guardado queda en el [registro de auditoría](/documentation/System/Audit-Log/) como **Editar configuración del sistema**, con su valor anterior y el nuevo.

Los ajustes se guardan por inquilino.

Ver también: [Resumen de las configuraciones](/documentation/System/Settings-Overview/) · [Configuración de la página](/documentation/Visualization/Size-Display/) · [Fuentes tipográficas](/documentation/Console/Fonts/)
