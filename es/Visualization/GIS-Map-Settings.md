---
source: ee75306899
title: Configuración de los mapas
description: Defina el mapa base predeterminado, las claves de Tianditu, Google y Mapbox que usan los mapas de marcadores y de calor y los servicios propios de teselas y geocodificación, y resuelva problemas con los mapas base y la geocodificación.
---

# Configuración de los mapas

En **Configuraciones › Datos › Mapas** se decide qué mapas base en línea pueden elegir los autores de informes para el [Mapa de marcadores y el Mapa de calor](/documentation/Visualization/Marker-Map/), y qué servicio convierte los nombres de lugares en coordenadas. Solo los administradores ven la página. El mapa base **Contornos de regiones**, el [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/) y el [Mapa de imagen](/documentation/Visualization/Image-Map/) no necesitan nada de aquí: dibujan mapas de la [herramienta GeoJSON](/documentation/Tools/GeoJSON/) o su propia imagen.

## Mapa base

![Configuraciones › Datos › Mapas, tarjeta Mapa base: Mapa base predeterminado en OpenStreetMap y los campos Clave de Tianditu, Clave de API de Google y Token de acceso de Mapbox, todos completados y enmascarados](./images/settings-maps-basemap.png)

| Campo | Qué hace |
| --- | --- |
| **Mapa base predeterminado** | El mapa base en línea que recibe un mapa de marcadores o de calor nuevo cuando se sitúa por longitud y latitud, o cuando los nombres de sus lugares no coinciden con ningún mapa de la herramienta GeoJSON. Los autores pueden cambiarlo en cada componente. La lista contiene solo los que se pueden dibujar en este momento: OpenStreetMap y OpenFreeMap, siempre; Tianditu, Google Maps y Mapbox, cuando se ha escrito su clave. Si más adelante quita la clave del mapa base predeterminado, este pasa a ser OpenStreetMap. |
| **Clave de Tianditu** | Una clave de navegador de la consola de Tianditu. Si la clave tiene una lista de dominios permitidos, añada la dirección de su sitio de Datafor. Con ella se dibuja el mapa base de Tianditu y se ubican los nombres de lugares con su geocodificador. Los rótulos del mapa de Tianditu están en chino en todos los idiomas de la interfaz. |
| **Clave de API de Google** | Active la **Map Tiles API** para la clave en Google Cloud; si no, Google rechaza las teselas. Para ubicar nombres de lugares sobre un mapa base de Google hace falta también la **Geocoding API**. |
| **Token de acceso de Mapbox** | Dibuja el mapa base de Mapbox y ubica los nombres de lugares con Mapbox. El uso comercial en BI requiere una licencia comercial de Mapbox. |

Los campos de las claves están enmascarados y siguen así después de guardar. Al modificar un campo aparece abajo una barra con el número de cambios sin guardar y los botones **Descartar** y **Guardar**.

Tianditu, Google y Mapbox solo aparecen en la lista **Mapa base** de un componente de mapa cuando su clave está guardada. Un informe guardado con uno de ellos se dibuja sobre OpenStreetMap mientras falte la clave; consulte [Qué mapa base se dibuja](/documentation/Visualization/Marker-Map/#which-basemap-is-drawn). Amap ya no es un mapa base: los informes que lo usaban se abren con Tianditu.

Todos los mapas base oficiales muestran abajo a la derecha el crédito de su proveedor: © OpenStreetMap contributors, el de OpenFreeMap, el de Tianditu con su número de revisión cartográfica, el logotipo de Mapbox con sus enlaces o el de Google. No se puede ocultar, porque lo exigen las condiciones de los proveedores.

### Comprobar una clave

Abra un informe con un mapa de marcadores, elija en la pestaña **Datos** el mapa base que ha configurado y observe el mapa en el editor:

- Aparecen las teselas: la clave funciona.
- El mapa sigue en OpenStreetMap y un mensaje amarillo dice *No se pudo cargar el mapa base Google (puede que la clave no tenga habilitada la API necesaria). Se usa OpenStreetMap por ahora.*: Google ha rechazado la clave. Active para ella la Map Tiles API o revise sus restricciones de URL de referencia (referrer). El mensaje aparece solo en el editor; los lectores ven el mapa base de OpenStreetMap.
- Las teselas se quedan grises o vacías: el navegador no llega al proveedor. Compruebe que el firewall o el proxy dejan pasar el host de teselas del proveedor.

## Avanzado

La sección **Avanzado** está contraída. Ábrala solo para usar sus propios servidores de teselas o de geocodificación, cambiar el intervalo de geocodificación o borrar una caché.

![Sección Avanzado desplegada: la tarjeta OpenStreetMap, con URL de teselas (vacía, con la URL oficial en gris), URL de geocodificación, Intervalo entre solicitudes de geocodificación (ms) en 1200 y Borrar caché de geocodificación, y la tarjeta OpenFreeMap, con URL del estilo](./images/settings-maps-advanced.png)

| Tarjeta | Campos | Valor predeterminado (campo vacío) |
| --- | --- | --- |
| **OpenStreetMap** | **URL de teselas**, **URL de geocodificación**, **Intervalo entre solicitudes de geocodificación (ms)**, **Borrar caché de geocodificación** | `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, `https://nominatim.openstreetmap.org/search`, 1200 ms |
| **OpenFreeMap** | **URL del estilo** | `https://tiles.openfreemap.org/styles/positron` (el estilo oscuro, si el estilo del mapa es **Oscuro**) |
| **Tianditu** | **URL de teselas**, **URL de geocodificación**, **Borrar caché de geocodificación** | Teselas oficiales, `https://api.tianditu.gov.cn/geocoder` |
| **Mapa Google** | **URL de teselas**, **URL de geocodificación**, **Borrar caché de geocodificación** | Teselas oficiales, `https://maps.googleapis.com/maps/api/geocode/json` |
| **Mapbox** | **URL de geocodificación**, **Borrar caché de geocodificación** | `https://api.mapbox.com/geocoding/v5/mapbox.places/` |

- **URL de teselas** apunta a su propio servidor de teselas, con los marcadores `{z}`, `{x}` e `{y}` para el nivel de zoom y la posición de la tesela. Con un servidor propio no se añade al mapa el crédito del proveedor, salvo el de OpenStreetMap.
- Una **URL de teselas** de Tianditu o de Google basta, sin clave, para que ese mapa base esté disponible. Sobre él no se pueden ubicar nombres de lugares sin clave; el editor avisa: *No se encontró la clave de API del mapa, configúrela en Configuraciones > Clave de API del mapa.* Use campos de longitud y latitud con un mapa base así.
- **Intervalo entre solicitudes de geocodificación (ms)** espacia las solicitudes al geocodificador de OpenStreetMap. El servicio público Nominatim admite más o menos una por segundo; mantenga 1200 salvo que tenga su propio Nominatim.
- OpenFreeMap no tiene geocodificador. Sobre él, los nombres de lugares se ubican con los datos de la tarjeta OpenStreetMap.

## Geocodificación y su caché

La geocodificación convierte en coordenadas los valores de un **Campo geográfico** (países, ciudades, direcciones). Solo se hace sobre un mapa base en línea. Los mapas situados por **Longitud** y **Latitud** no la necesitan, y con **Contornos de regiones** cada lugar se coloca en el centro de su región en el mapa de la herramienta GeoJSON.

- **Qué servicio se usa**: el del mapa base que se dibuja en realidad. Un informe guardado con Google que se dibuja sobre OpenStreetMap por falta de clave ubica sus lugares también con OpenStreetMap.
- **Caché del servidor**: los resultados correctos se guardan en una caché por servicio, y las siguientes visitas ya no lo llaman. Las búsquedas fallidas no se guardan en el servidor.
- **Fallos en el navegador**: el navegador recuerda durante 24 horas los lugares que no se pudieron ubicar. En ese tiempo no se vuelven a solicitar, pero siguen apareciendo en el mensaje de error. Pasadas las 24 horas se intenta de nuevo; si sale bien, el registro se borra.
- **Resultados de OpenStreetMap**: se prefiere un límite administrativo; después, un lugar con nombre y, por último, el primer resultado, así que se pueden ubicar lugares emblemáticos y direcciones postales. Los nombres con `&`, `#` o `+` se envían completos.
- **Borrar caché de geocodificación**, en una tarjeta, elimina la caché de ese servicio en el servidor, previa confirmación (*Después de borrarla, la geocodificación se volverá a solicitar al ver mapas GIS.*). Úselo tras cambiar una clave o una URL, o si una ubicación guardada es incorrecta. No borra los fallos que el navegador recuerda durante 24 horas.

## Solución de problemas

Los mensajes de los mapas aparecen solo en el editor, como notificación; quienes ven el informe no reciben ninguno.

| Mensaje | Causa y solución |
| --- | --- |
| *Lugares que no se pudieron ubicar ({count}): {list}* | En un mapa base en línea, el servicio no encontró resultados para estos nombres (se muestran hasta 10). Con **Contornos de regiones**, los nombres no coinciden con ninguna región del mapa elegido. Revise cómo están escritos, añada el país a los datos, elija otro mapa o use campos de longitud y latitud. |
| *El servicio de geocodificación no está disponible, por lo que los nombres de lugares no se pudieron convertir en coordenadas. Revise la configuración de la clave del servicio de mapas o use campos de longitud/latitud.* | El servicio rechazó la solicitud, por ejemplo porque la clave no está autorizada para geocodificar o se ha agotado la cuota. El mensaje del propio proveedor está en la consola del navegador. |
| *No se encontró la clave de API del mapa, configúrela en Configuraciones > Clave de API del mapa.* | Hay nombres de lugares sobre un mapa base de Tianditu o Google sin clave, con solo una URL de teselas. Escriba la clave. |
| *No se pudo cargar el mapa base {name} (puede que la clave no tenga habilitada la API necesaria). Se usa OpenStreetMap por ahora.* | El proveedor rechazó las teselas. En el caso de Google, active la Map Tiles API. |
| *No se muestran los puntos cuya longitud/latitud no es un número o está fuera de rango ({count}): {list}. …* | Algunas coordenadas no son válidas. Consulte las [reglas para las coordenadas](/documentation/Visualization/Marker-Map/#coordinate-rules). |
| *URL de solicitud incorrecta* | La URL de geocodificación responde “no encontrado”. Revise la URL. |
| *Permiso denegado* | El servicio denegó el acceso (HTTP 403). Revise la clave y sus restricciones. |
| *El servicio de mapas no responde, por favor contacte al administrador.* | No se pudo llegar al servicio. Compruebe la red, el firewall y el acceso del proxy a la URL del servicio. |

Si el mapa base se carga, pero un marcador está en un lugar equivocado, revise los valores de ubicación y los campos de coordenadas; si las coordenadas proceden de aplicaciones de mapas chinas, defina el [Origen de las coordenadas](/documentation/Visualization/Marker-Map/#coordinate-source). Después, borre la caché de geocodificación y pruebe de nuevo.
