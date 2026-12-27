---
source: 37a1b59810
title: Modo TV y pantallas de pared
description: Muestre un informe en un televisor o una pantalla de pared. El modo TV, los enlaces que se abren directamente en él, cómo mantener los datos actualizados, qué ocurre si falla una actualización y cómo preparar el navegador de la pantalla.
---

# Modo TV y pantallas de pared

El modo TV está pensado para un informe que se queda fijo en un televisor, una pantalla de pared o el monitor de una sala de control. El informe llena la pantalla, la barra de herramientas y los menús de los componentes se ocultan, y nadie tiene que tocar nada para que siga funcionando. Sirve cualquier panel, sin ningún ajuste especial. Para crear un informe pensado para una pantalla de pared, con un reloj y contenido que avanza solo, consulte [Crear una pantalla mural](/documentation/Visualization/Wallboard/).

## Entrar y salir

| Para | Haga esto |
| --- | --- |
| Entrar desde el informe | Abra el informe en una página propia: con **Abrir en una nueva ventana**, en el menú **⋮** del informe en una página de contenido; con **Abrir**, junto a él en **Trabajo reciente**, en la página de inicio; o con un enlace compartido. Después haga clic en **Modo TV** en la barra de herramientas del informe. El navegador pasa además a pantalla completa. Un informe abierto dentro de la consola no tiene el botón **Modo TV**, porque los menús de la consola seguirían a la vista. |
| Abrir un enlace en modo TV | Añada `__kiosk=true` a la URL del informe, o marque **Abrir en modo TV** al crear un [enlace compartido](/documentation/Embedded/Share-link/#create-a-share-link). |
| Salir | Presione **Esc**, o lleve el puntero al borde superior de la pantalla y haga clic en **Salir del modo TV**. En una pantalla táctil, toque el borde superior. Si entró con el botón, al salir de la pantalla completa sale también del modo TV. |

Los navegadores no permiten que una página pase por sí sola a pantalla completa, así que un enlace con `__kiosk=true` abre el modo TV dentro de la ventana del navegador. Presione **F11** para verlo a pantalla completa, o inicie el navegador en modo quiosco (consulte [Preparar la pantalla](#set-up-the-display)).

## Qué cambia en modo TV

- Se ocultan la barra de herramientas del informe, las barras de los componentes que aparecen al situar el puntero y la zona de notificaciones. Los filtros, los clics y la exploración por niveles siguen respondiendo si alguien los usa.
- El puntero se oculta tras 3 segundos sin movimiento.
- Si con **Ajustar a la página** la página no llena la pantalla, los márgenes toman el color de fondo de la página.
- En sitios HTTPS se pide al navegador que mantenga la pantalla encendida.
- La página se recarga una vez al día, a las 04:00, hora local de la pantalla. Así, una pantalla que funciona durante semanas empieza cada día de cero.
- Si una actualización falla por un motivo que puede ser pasajero, el componente conserva su última imagen. Consulte [Cuando falla una actualización](#when-a-refresh-fails).

Al salir, todo esto se deshace y el informe vuelve a verse como antes.

## Mantener los datos actualizados

El modo TV no actualiza nada por sí mismo. Active **Actualización automática de página** en la pestaña **Configuraciones** de la página. A partir de ahí, todos los componentes que muestran datos se actualizan con el intervalo de la página, y a cada uno se le puede dar además el suyo. Consulte [Actualización de datos](/documentation/Visualization/Size-Display/#data-refresh).

- Los filtros con el valor predeterminado **Período más reciente** buscan el último periodo una vez por intervalo de la página. La pantalla pasa sola al nuevo día o mes.
- Deje **Caducidad de la caché** en `0` en los modelos que alimentan una pantalla de pared. Si un modelo guarda los resultados en caché, una actualización automática puede seguir mostrando los datos guardados hasta que alguien haga clic en **Actualizar**. Consulte [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/).

## Cuando falla una actualización

En modo TV, un componente cuya actualización automática falla sigue mostrando su última imagen, y no un error, siempre que el error pueda ser pasajero: se agotó el tiempo de espera, se perdió la conexión de red o hubo un error temporal del servidor. En la esquina superior derecha del componente aparece un pequeño punto ámbar; al situar el puntero sobre él se ve el motivo. El componente vuelve a intentarlo en la siguiente actualización, y el punto desaparece cuando una consulta termina bien.

Después de tres fallos seguidos, el punto pasa a ser un rótulo como *Datos a las 09:36*, con la hora de la última actualización correcta. Así, quien mira la pantalla sabe que los datos son antiguos.

Los errores que no se arreglan con otro intento se muestran como siempre: falta de permiso sobre los datos, un enlace compartido vencido o desactivado, o un modelo o un campo que ya no existe. Fuera del modo TV, los errores de actualización se muestran como antes.

## Recarga diaria

| Opción de la URL | Resultado |
| --- | --- |
| ninguna | La página se recarga todos los días a las 04:00, hora local de la pantalla. |
| `__kioskReload=HH:MM` | Se recarga a esa hora, en formato de 24 horas, por ejemplo `__kioskReload=05:30`. |
| `__kioskReload=off` | No se recarga nunca. |

Antes de recargarse, la página comprueba que el servidor responde. Si no responde, se conserva la imagen actual y se vuelve a comprobar cada 5 minutos.

## Preparar la pantalla

1. Cree un [enlace compartido](/documentation/Embedded/Share-link/) del informe: con **Solo lectura**, un valor de **Caduca** adecuado para la pantalla y **Abrir en modo TV** marcado. Un enlace compartido no necesita inicio de sesión, así que la pantalla sigue funcionando aunque se reinicie el servidor o termine una sesión.

   Todo lo que se abre con un enlace compartido se ejecuta con el usuario que lo creó. Para una pantalla en un lugar público, cree el enlace con una cuenta que solo pueda ver lo que se muestra en ella.

2. En la pestaña **Estilo** de la página, ponga en **Tamaño de página** la resolución de la pantalla: **Full HD 1920×1080**, **4K 3840×2160**, o **Doble Full HD 3840×1080** para dos pantallas Full HD, una junto a otra. Consulte [Tamaño de página](/documentation/Visualization/Size-Display/#page-size).

3. En el equipo de la pantalla, inicie el navegador en modo quiosco con el enlace. En ese modo la página se abre a pantalla completa y sin barra de direcciones; se cierra con **Alt+F4**.

   | Navegador | Comando |
   | --- | --- |
   | Chrome en Windows | `chrome.exe --kiosk "<link>"` |
   | Edge en Windows | `msedge.exe --kiosk "<link>" --edge-kiosk-type=fullscreen` |
   | Chrome en macOS | `open -a "Google Chrome" --args --kiosk "<link>"` |
   | Chromium en Linux | `chromium --kiosk "<link>"` |

   Para que el informe se abra al encender el equipo, ponga el comando en un acceso directo en la carpeta de inicio del sistema o en la configuración de inicio automático. Los televisores inteligentes y los reproductores de cartelería digital suelen tener su propio navegador en modo quiosco; indíquele el enlace.

4. Desactive la suspensión y el protector de pantalla en el equipo de la pantalla.

Ver también: [Crear una pantalla mural](/documentation/Visualization/Wallboard/) · [Configuración de la página](/documentation/Visualization/Size-Display/) · [Enlaces compartidos](/documentation/Embedded/Share-link/) · [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/)
