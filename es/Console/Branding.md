---
source: db8174da75
title: Marca blanca
description: Sustituya el logotipo, el nombre y los colores de Datafor en la consola, la página de inicio de sesión, el cuadro Acerca de, los correos y los mensajes; vea cómo el color de marca determina los demás colores, qué heredan los inquilinos, los informes de ejemplo de Inicio y cómo importar, exportar y restablecer.
---

# Marca blanca

**Configuraciones › General › Marca** sustituye el logotipo, el nombre del producto y los colores de Datafor que los usuarios ven alrededor de sus informes: en la consola, en la página de inicio de sesión, en el cuadro Acerca de y en los correos y mensajes que envía Datafor. Solo los administradores ven la página. Si no aparece, es posible que su licencia no incluya la marca blanca.

![La consola con la marca aplicada: el logotipo de Northstar en la barra lateral, el menú seleccionado y los botones en verde azulado y el subtítulo de Inicio Sales and operations in one place](./images/branding-result-home.jpg)

Con tres ajustes de **Básico** la marca queda completa: **Logotipo**, **Nombre del producto** y **Color de marca**. Todo lo demás tiene un valor predeterminado que corresponde al aspecto estándar de Datafor y sigue el color de marca; cámbielo solo si lo necesita.

## Activar la marca

La primera tarjeta, **Usar marca personalizada**, decide si alguien ve sus ajustes:

- **Activado**: todos los usuarios ven la marca definida en la página.
- **Desactivado**: todos ven el aspecto predeterminado de Datafor. Sus ajustes e imágenes se conservan, así que puede preparar la marca con el interruptor desactivado y activarlo más adelante.

El interruptor se guarda junto con el resto de la página. Los cambios se aplican en cuanto hace clic en **Guardar**: los demás usuarios los ven al actualizar la página, y usted puede comprobar el resultado en una ventana nueva del navegador. Para ver la página de inicio de sesión, ábrala en una ventana privada, porque un navegador con la sesión iniciada pasa directamente a la consola.

El mensaje que aparece al guardar indica el resultado: *Guardado y activado*, *Guardado y desactivado* o *Guardado. La marca personalizada sigue desactivada; active el interruptor de arriba.*

## Orientarse en la página

- Los botones que hay debajo del título (**Básico**, **Página de inicio de sesión**, **Navegación**, **Inicio**, **Acerca de y ayuda**) saltan a una sección; la página es un solo formulario largo. **Buscar ajustes** encuentra cualquier ajuste por su nombre, incluidos los que están dentro de **Ajustes avanzados**.
- Cada sección muestra los ajustes habituales. **Ajustes avanzados (*n*)** abre los colores detallados, los tamaños de fuente y los radios de esquina; la etiqueta indica cuántos tiene personalizados.
- Un ajuste modificado muestra **Personalizado (predeterminado: …)** y **Restablecer**. Los colores sin modificar muestran **Sigue el color de marca**.
- Una fila editada se colorea y dice **Sin guardar**. Una barra en la parte inferior cuenta los cambios y contiene **Ver cambios** (una lista de cada ajuste antes y después), **Descartar** y **Guardar**. Al salir de la página con cambios sin guardar, se pide confirmación.

![La barra flotante, con 1 cambio sin guardar, Ver cambios, Descartar y Guardar, sobre la fila Nombre del producto editada y marcada como Sin guardar](./images/branding-unsaved-bar.png)

Arriba a la derecha, **Más** contiene **Exportar**, **Importar** y **Restablecer todo** (en un inquilino, **Volver a la marca de la plataforma**); consulte [Reutilizar o restablecer una configuración](#reuse-or-restore-a-configuration).

## Básico

![Sección Básico: Logotipo con las vistas previas Barra lateral e Inicio de sesión, Icono pequeño, Nombre del producto Northstar Analytics, Color de marca #0F766E con las muestras Botón, Texto de enlace y Menú seleccionado, y Fuente de la interfaz](./images/branding-basics.png)

| Ajuste | Qué cambia |
| --- | --- |
| **Logotipo** | La barra lateral desplegada y la página de inicio de sesión. Las vistas previas lo muestran sobre el fondo real, para ver si queda demasiado pequeño o demasiado tenue. PNG o JPG con fondo transparente, de al menos 80 px de alto y hasta 1 MB; no se acepta SVG. Desactive **Usar la misma imagen en el inicio de sesión y la barra lateral** para subir una segunda versión, por ejemplo un logotipo claro para una barra lateral oscura. |
| **Icono pequeño** | La barra lateral contraída y la pestaña del navegador. PNG; se recomienda 64 × 64. Si no hay, el logotipo se reduce hasta caber en un cuadrado. |
| **Nombre del producto** | Sustituye a “Datafor” donde lo ven los usuarios y los destinatarios de los mensajes (se explica más abajo). Vacío equivale a *Datafor*. |
| **Color de marca** | Botones, enlaces, elementos de menú y pestañas seleccionados, el botón de inicio de sesión y el foco de los campos. Los tonos claros y los que aparecen al pasar el cursor se calculan a partir de él, y el texto de los botones pasa de blanco a oscuro según el contraste. Con un color muy claro se advierte de que los enlaces pueden leerse mal. |
| **Fuente de la interfaz** | Los textos de la consola y del editor de informes. No cambia las fuentes de los informes; la predeterminada de los informes nuevos está en [Configuración del sistema](/documentation/System/System-Configuration/). Consulte [Fuentes tipográficas](/documentation/Console/Fonts/). |
| Avanzado: **Título del navegador** | Título de la pestaña del navegador. Vacío equivale al nombre del producto. Con un informe abierto, la pestaña muestra *Nombre del informe - título*. |
| Avanzado: **Icono del sitio** | Un ICO o PNG propio (32 × 32 o 48 × 48) para la pestaña. Vacío equivale al icono pequeño. |

Todos los espacios de imagen tienen **Subir imagen** y **Quitar**; al quitarla se vuelve a la imagen predeterminada. Un archivo de tipo o tamaño incorrecto se rechaza, y el motivo aparece debajo.

### Dónde aparece el nombre del producto

Con la marca activada y un nombre de producto definido, ese nombre sustituye a “Datafor” en:

- la pestaña del navegador (salvo que esté definido **Título del navegador**), el cuadro Acerca de y el título de la página de registro;
- la pestaña del visor de informes paginados, que toma también el icono y la fuente de la interfaz de su marca;
- las páginas que los usuarios encuentran fuera de la consola: la de vincular una cuenta de mensajería, la de autorizar un cliente de IA por MCP y la descripción de los tokens personales en **Mi cuenta**;
- los mensajes: el asunto de los correos, el pie de los correos y mensajes de suscripciones y alertas, los mensajes de prueba de los canales de entrega, la página que abre el enlace *pausar notificaciones* de una alerta y las respuestas del bot de mensajería.

Los correos de suscripciones y de informes paginados muestran además los botones en el color de marca. Las páginas de configuración que solo ven los administradores conservan el nombre Datafor.

## Página de inicio de sesión

![Sección Página de inicio de sesión: color de fondo #F6F8FB, el mensaje de bienvenida Welcome to Northstar, Opciones de inicio de sesión con Inicio de sesión único e Inicio con Google activados, y Pie de página con el texto de copyright y la segunda línea vacía](./images/branding-sign-in-page.png)

| Ajuste | Observaciones |
| --- | --- |
| **Fondo** | Un **Color**, o una **Imagen** (JPG o PNG, se recomienda 1920 × 1080, hasta 2 MB) que llena la página y se recorta desde el centro. No ponga texto cerca de los bordes de la imagen. |
| **Mensaje de bienvenida** | La línea que aparece encima del formulario de inicio de sesión, con **Mostrar**. |
| **Opciones de inicio de sesión** | **Recordarme**, **Olvidé mi contraseña**, **Inicio de sesión único**, **Registrarse**, **Inicio con Google**. **Registrarse** abre también el registro por cuenta propia: actívelo solo si acepta que cualquiera que llegue a la página cree una cuenta. Los botones de inicio de sesión único aparecen solo para los métodos configurados según [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/). **Inicio con Google** está desactivado de forma predeterminada; activado, muestra un botón de Google que inicia sesión con OAuth 2.0, y solo en un inquilino que tenga OAuth 2.0 habilitado ([Autenticación OAuth2](/documentation/System/OAuth2-Authentication/#_3-sign-in-button-on-the-datafor-sign-in-page)). |
| **Pie de página** | **Texto de copyright** (se usa también en el cuadro Acerca de), con un **Enlace del pie de página** opcional, y una **Segunda línea** con su propio enlace, por ejemplo para el número de registro de un sitio web. Si la segunda línea está vacía, no se muestra. |

Los **Ajustes avanzados** abarcan el estilo del mensaje de bienvenida, la tarjeta de inicio de sesión (ancho, radio de esquina, sombra, fondo y borde), los campos de entrada, el botón de inicio de sesión y el estilo del pie de página. Sus colores siguen el color de marca hasta que los cambie.

Con la marca activada, las páginas de registro y de recuperación de contraseña usan ese mismo logotipo, fondo, tarjeta y color de los botones, y la página de inicio de sesión usa el título del navegador y la fuente de la interfaz que usted definió, con los enlaces en el color de marca.

## Navegación

![Colores de navegación: las opciones Claro, Oscuro y Color de marca y el mosaico Colores personalizados, seleccionado](./images/branding-navigation.png)

**Colores de navegación** define con un solo clic la barra lateral, la barra superior y el cuadro de búsqueda: **Claro**, **Oscuro** o **Color de marca**. Después de elegir uno, aún puede cambiar colores sueltos en **Ajustes avanzados (18)**: fondo de la barra lateral, texto, títulos de grupo, fondo y texto seleccionados, iconos, texto al pasar el cursor, tamaño de fuente y lo equivalente de la barra superior y del cuadro de búsqueda. En cuanto cambia alguno, el mosaico indica **Colores personalizados**.

Un logotipo oscuro puede no verse sobre una barra lateral oscura o del color de marca. Desactive en **Básico** la opción **Usar la misma imagen en el inicio de sesión y la barra lateral** y suba una versión clara para la barra lateral.

## Inicio

![Sección Inicio: Título Welcome back, {name}, Subtítulo Sales and operations in one place, e Informes de ejemplo con Público / Samples, 8 informes y cinco miniaturas de portada](./images/branding-home-section.png)

- **Título y subtítulo** son el encabezado grande de la parte superior de Inicio y la línea de debajo. `{name}` se sustituye por el nombre del usuario. Los tamaños de fuente están en **Ajustes avanzados**.
- **Informes de ejemplo** muestra la carpeta de ejemplos, cuántos informes contiene y las cinco portadas que se ven en Inicio. La carpeta se elige en **Configuración del sistema**; consulte [Informes de ejemplo en Inicio](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

### Tarjetas guardadas en una versión anterior

Antes de la versión 10.02, Inicio mostraba tarjetas de informes que se configuraban aquí. Si su configuración las tiene, Inicio las sigue mostrando y esta sección dice *Inicio muestra las n tarjetas configuradas antes*, con **Editar tarjetas** (título, imagen, enlace, orden y visibilidad, como hasta ahora) y **Migrar a la carpeta de ejemplos**.

**Migrar a la carpeta de ejemplos** enumera las tarjetas visibles y lo que ocurrirá con cada una, y después:

1. copia el informe de cada tarjeta en la carpeta de ejemplos con el título de la tarjeta (si el informe ya está en la carpeta, solo recibe el título y la portada);
2. convierte la imagen de la tarjeta en la portada del informe;
3. vacía las tarjetas y guarda, y desde ese momento Inicio muestra los informes de la carpeta.

A partir de entonces, Inicio muestra los 5 informes modificados más recientemente en lugar del orden que usted definió, los informes se abren en una pestaña de la consola, las tarjetas ocultas no se trasladan y las copias no se sincronizan con los originales. Si falla alguna tarjeta, se conservan todas y se enumeran los errores; los informes ya copiados se quedan en la carpeta.

## Acerca de y ayuda

| Ajuste | Observaciones |
| --- | --- |
| **Mostrar menú de ayuda** | El **?** de la derecha de la barra superior, con **Documentación** y **Acerca de**. Ocultarlo no restringe nada; dé a los usuarios otra vía para llegar al soporte. |
| **Mostrar la versión en Acerca de** | El número de versión de Datafor, al pie del cuadro Acerca de. |
| **Dirección de la documentación** | La que abre **Documentación** en el menú de ayuda. Lleva a la documentación de Datafor hasta que la cambie; **Ocultar Documentación** quita la opción del menú. |
| **Correo de soporte** | Aparece en el cuadro Acerca de; déjelo vacío para ocultar la línea. Es la dirección de soporte de Datafor hasta que la cambie. |

Con la marca activada, el cuadro Acerca de muestra el nombre del producto, el texto de copyright del pie de página, el correo de soporte y, si está activada, la versión.

## Inquilinos

Un [inquilino](/documentation/Multi-tenancy/Multi-tenancy/) que nunca guardó una marca propia usa la de la plataforma, es decir, la configuración completa y las imágenes del inquilino predeterminado, también en su página de inicio de sesión. En ese caso, la página dice *Este inquilino usa la marca de la plataforma* y muestra los valores de la plataforma. Las tarjetas no se heredan; el Inicio del inquilino usa su propia carpeta de ejemplos.

Cuando un administrador del inquilino guarda la página, el inquilino recibe su propia copia completa y deja de seguir a la plataforma, incluso en los ajustes que no cambió. **Más › Volver a la marca de la plataforma** elimina los ajustes e imágenes propios del inquilino y recupera de inmediato la marca de la plataforma.

## Reutilizar o restablecer una configuración

- **Exportar** descarga en un ZIP la configuración guardada y sus imágenes. No incluye los cambios sin guardar.
- **Importar** lee primero el paquete e indica qué reemplaza (*n ajustes, n imágenes, n tarjetas*); nada cambia hasta que confirma. Solo se aceptan paquetes de marca, y se pierden los cambios sin guardar de la página. Se pueden importar paquetes exportados con versiones anteriores.
- **Restablecer todo** devuelve todos los ajustes al aspecto predeterminado de Datafor, previa confirmación; el interruptor de activación y las tarjetas se quedan como están. Haga clic en **Guardar** para aplicarlo.

Para un solo ajuste, use **Restablecer** en su fila.

### Configuraciones de versiones anteriores

Actualizar Datafor no cambia el aspecto de una instalación con marca propia. Los colores guardados conservan sus valores y se muestran como **Personalizado**; no empiezan a seguir el color de marca. En Navegación aparece seleccionada la opción **Colores de la configuración anterior**.

Los ajustes que aún tienen los valores predeterminados de la versión antigua llevan la indicación **Valor predeterminado de una versión anterior**, y un aviso los cuenta. **Revisar y actualizar** enumera cada uno con su valor actual y el nuevo predeterminado; **Actualizar** pone los nuevos valores (los colores siguen entonces el color de marca) y **Guardar** los aplica.

Con la marca activada, la actualización sí cambia cuatro cosas: el cuadro Acerca de muestra el texto de copyright que usted definió, las páginas de registro y de recuperación de contraseña adoptan el estilo de la de inicio de sesión, y la página de inicio de sesión usa el título del navegador de su marca, así como su fuente de la interfaz y su color de enlaces.

## Qué comprobar antes de mostrarla a los usuarios

- Abra la página de inicio de sesión en una ventana privada: logotipo, fondo, enlace del pie de página y aspecto de los elementos con el foco y al pasar el cursor.
- Despliegue y contraiga la barra lateral; revise un elemento de menú seleccionado y otro con el cursor encima.
- Abra el cuadro Acerca de y el menú de ayuda.
- Envíese una prueba desde un [canal de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) o una suscripción para ver el correo con su nombre y el color de sus botones.
- En una instalación multiinquilino, abra un inquilino que no tenga marca propia.

La marca cambia solo lo que rodea a los informes. Los colores y fuentes de los informes se definen en cada uno y en [Configuración del sistema](/documentation/System/System-Configuration/). La incrustación y el inicio de sesión tienen su propia configuración: consulte [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/) e [Inicio de sesión en informes incrustados](/documentation/Embedded/Signing-In-Users/).
