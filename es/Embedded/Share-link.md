---
source: 15b71850d1
title: Enlaces compartidos
description: Cree enlaces que abren un panel o un informe paginado sin iniciar sesión, de solo lectura o editables, con fecha de vencimiento y con o sin barra de herramientas.
---

# Enlaces compartidos

Un enlace compartido abre un panel o un informe paginado a cualquiera que tenga el enlace, sin iniciar sesión en Datafor. Sirve para enviar un informe a personas sin cuenta de Datafor o para incrustarlo en un `iframe` de otro sitio.

::: warning El enlace actúa en nombre de usted
Todo lo que se abre con un enlace compartido se ejecuta con el usuario que lo creó. Quien lo abre ve los datos que ve **usted**: no se aplican ni su propia seguridad a nivel de fila ni sus permisos, y cualquiera que reciba el enlace ve los mismos datos. Con un enlace **Editable**, cualquiera que lo tenga puede cambiar el informe y guardar los cambios en el original. Comparta solo informes y datos que puedan ver todos los posibles destinatarios, ponga una fecha de vencimiento y desactive los enlaces cuando ya no hagan falta.

La identidad de usted vale solo para lo que necesita la vista del informe compartido: sus páginas, sus datos y los metadatos del modelo, y los informes que se abren desde él por perforación o navegación, o que tiene incrustados. Con el enlace no se pueden explorar, modificar ni eliminar otros archivos en su nombre, y un enlace **Editable** solo puede guardar el informe compartido.
:::

## Usar la dirección pública

Copie los enlaces con Datafor abierto en la dirección que usarán los destinatarios, por ejemplo `https://bi.example.com/datafor/`, no en `localhost` ni en un nombre de host interno. Un enlace copiado desde `http://localhost:28080/datafor/` funciona solo en el propio servidor. Ponga además esa dirección en **URL del sitio**, en **Configuraciones › Acceso e integración › Dirección del sitio** (consulte [Dirección del sitio](/documentation/System/Site-Address/)).

Un enlace tiene este aspecto:

```text
https://bi.example.com/datafor/plugin/datafor/api/share/open?shareid=<id>
```

## Crear un enlace compartido

1. Abra el informe y haga clic en **Compartir** en la barra de herramientas. En un informe paginado, use **Compartir** en la barra de herramientas del visor.

   <div align="left"><img src="./images/report-toolbar-share.png" alt="Barra de herramientas del informe con el botón Compartir resaltado y su información emergente" width="470px" /></div>

2. En **Enlaces compartidos**, elija las opciones del próximo enlace:

   | Ajuste | Opciones |
   | --- | --- |
   | **Caduca** | **Nunca**, o **Hasta** una fecha y hora a partir de la cual el enlace deja de funcionar. |
   | **Permiso** | Solo en paneles. **Solo lectura**: los destinatarios pueden ver el informe. **Editable**: pueden además modificarlo y guardar los cambios en el original; se ofrece solo si usted puede editar el informe. |
   | **Mostrar barra de herramientas** | Solo en paneles, para enlaces de **Solo lectura**. Activado: el informe se abre con su barra de herramientas. Desactivado: se abre en modo de incrustación, sin barra, que es lo adecuado para un `iframe`. La lista muestra entonces el permiso como *Solo lectura, sin barra de herramientas*. |
   | **Abrir en modo TV** | Solo en paneles. Los enlaces que se copian con la casilla marcada terminan en `&__kiosk=true` y se abren en [modo TV](/documentation/Visualization/TV-Mode/), para una pantalla de pared. Afecta al enlace nuevo y a los que copie otra vez de la lista. La elección no se guarda con el enlace; sin ese final, el mismo enlace se abre de la forma normal. |

3. Haga clic en **Nuevo enlace**. El enlace se crea y queda copiado en el portapapeles (*Enlace creado y copiado*).

![Cuadro de diálogo Enlaces compartidos de un panel: Caduca en Nunca, Permiso en Solo lectura, Mostrar barra de herramientas activado, Nuevo enlace y, en la lista, un enlace con Activo encendido y las acciones de copiar y eliminar](./images/share-links-dialog.png)

A un enlace copiado se le pueden añadir opciones de URL, como `&locale=en-US` para el idioma, `&__device=mobile` para el [diseño móvil](/documentation/Visualization/Mobile-Layout-View/) o `&__kiosk=true` para el [modo TV](/documentation/Visualization/TV-Mode/).

## Administrar los enlaces compartidos

El cuadro de diálogo enumera los enlaces que usted ha creado para ese informe, con **Creado el**, **Caduca**, **Permiso** y **Activo**.

- **Copiar otra vez un enlace**: haga clic en el icono de enlace, en **Acciones**.
- **Detener un enlace**: desactive **Activo**. El enlace deja de funcionar hasta que lo active de nuevo; la URL sigue siendo la misma.
- **Eliminar un enlace**: haga clic en el icono de la papelera y confirme. El enlace deja de funcionar y no se puede restaurar.
- Para cambiar el vencimiento o el permiso, cree un enlace nuevo y elimine el anterior.

Todos sus enlaces compartidos, de todos los informes, están también en **Mi cuenta › Compartir enlace** (consulte [Mi cuenta](/documentation/Console/My-Account/)).

## Qué pueden hacer los visitantes

| | Panel | Informe paginado |
| --- | --- | --- |
| Ver, filtrar, profundizar | Sí | Pasar páginas y cambiar parámetros (también listas de valores y opciones en cascada) |
| Exportar | Como en el informe | PDF, Excel y los demás formatos; los archivos se descargan directamente |
| Perforación, botones y otras acciones al hacer clic | Abren los informes a los que apunta el informe compartido, también si el destino es una ruta relativa | Abren los informes a los que apunta el informe compartido |
| Editar | Solo con enlaces **Editable** | No: el visor no tiene **Editar**, **Descargas de informes** ni **Suscripciones** |
| Barra de herramientas | Sin los botones de linaje, del agente de IA ni del análisis con IA, sin **Suscribirse** y sin alertas: todo eso necesita una cuenta de Datafor | Como en la fila anterior |

Los visitantes no pueden abrir informes a los que no apunte el informe compartido, y los conjuntos de datos SQL de un informe paginado no envían su SQL al navegador. Los informes que se abren con un enlace, también los que se alcanzan por perforación, no se añaden a su lista **Recientes**.

Un enlace con **Mostrar barra de herramientas** desactivado puede ir en un `iframe` de otro sitio. Los botones de navegación y las perforaciones funcionan ahí como en las páginas de Datafor; un destino que se abre en la pestaña actual se abre dentro del `iframe`, siempre con el mismo enlace.

Los enlaces de informes paginados necesitan el complemento de Datafor y el de informes paginados de la versión 10.03 o posterior.

## Si un enlace no se abre

| Mensaje | Significado |
| --- | --- |
| `shareid is not enabled` | **Activo** está desactivado en ese enlace. |
| `shareid is overtime` | El enlace ha vencido. Cree otro. |
| `shareid not found` | El enlace se eliminó. |
| `Access denied, you do not have access to the page!` | No se pudo abrir el informe con el usuario que creó el enlace. Compruebe que su cuenta sigue existiendo y puede abrir el informe. |
