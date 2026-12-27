---
source: 482475ba83
title: Mapas GeoJSON
description: Mantenga los mapas GeoJSON que usan el Mapa coroplético y el mapa base Contornos de regiones del Mapa de marcadores y del Mapa de calor - añada mapas y submapas, suba archivos GeoJSON y defina alias de mapas y regiones y centros de región.
---


# Mapas GeoJSON

En **Herramientas › GeoJSON** se mantienen los mapas de regiones que usan:

- el **Mapa coroplético**, que colorea estas regiones;
- el **Mapa de marcadores** y el **Mapa de calor** con el mapa base **Contornos de regiones**, que dibujan estos límites y sitúan cada lugar en el centro de su región. El editor también elige en esta lista el mapa que corresponde a los datos ([El mapa base que se elige automáticamente](/documentation/Visualization/Marker-Map/#the-basemap-chosen-for-you));
- el Mapa de marcadores sobre un mapa base en línea: los nombres que coinciden con una región del mapa encontrado para los datos se sitúan en el centro de la región, sin geocodificarlos.

Aquí se puede:

- añadir mapas y submapas para la exploración por niveles (por ejemplo, **World › United States › California**);
- subir el archivo GeoJSON de cada mapa;
- definir alias de un mapa y de sus regiones para que coincidan con los nombres de sus datos;
- definir el centro (latitud y longitud) de cada región, donde los mapas de marcadores colocan las marcas.

<div align="left"><img src="./images/geojson-tool-united-states.jpg" alt="Herramienta GeoJSON con el mapa United States en la vista de la izquierda y el árbol Mapas a la derecha" width="100%" /></div>

La vista del mapa, a la izquierda, tiene dos pestañas: **Región administrativa** muestra los límites de las regiones del mapa seleccionado, y **Punto central**, el centro de cada región como un punto.

## El árbol Mapas

Los botones de la parte superior del panel **Mapas** actúan sobre todos los mapas:

| Botón | Acción |
| --- | --- |
| **Añadir mapa** (+) | Añade un mapa de primer nivel con el nombre que indique. |
| **Importar** | Sube un `.zip` exportado desde esta herramienta. Los mapas del archivo reemplazan a los que tienen el mismo nombre; los demás se conservan. |
| **Exportar** | Descarga todos los mapas en un `.zip`, por ejemplo para copiarlos a otro servidor. |

Cada mapa del árbol tiene estos botones, cuyo nombre aparece al pasar el cursor:

| Botón | Acción |
| --- | --- |
| **Configurar alias de mapa** | Otros nombres del mapa, separados por `/`. |
| **Configurar archivo GeoJSON** | Sube el archivo GeoJSON del mapa. El icono está en rojo mientras no hay ningún archivo asociado. |
| **Establecer alias de región** | Otros nombres de cada región del mapa. |
| **Establecer centro de región** | Latitud y longitud del centro de cada región. |
| **Añadir mapa** (+) | Añade un submapa, elegido entre las regiones de este mapa. |
| **Eliminar mapa** (−) | Elimina el mapa y todos sus submapas, previa confirmación. |

## Añadir un mapa o un submapa

1. En el mapa superior (por ejemplo, **World**), haga clic en **Añadir mapa** (+).
2. En **Añadir submapa**, busque y seleccione la región, por ejemplo **United States**, y haga clic en **Guardar**.

   <div align="left"><img src="./images/geojson-add-sub-map-world.png" alt="Cuadro Añadir submapa con las regiones del mapa World" width="520px" /></div>

3. El mapa nuevo aparece debajo del superior. Asócielo a su archivo GeoJSON (sección siguiente) antes de usarlo en un informe.

La lista de **Añadir submapa** sale del archivo GeoJSON del mapa superior, así que este necesita su archivo para poder añadirle submapas. En **United States**, por ejemplo, aparecen los estados:

<div align="left"><img src="./images/geojson-add-sub-map-california.png" alt="Cuadro Añadir submapa del mapa United States con California, encontrada al buscar Cal" width="520px" /></div>

<div align="left"><img src="./images/image-20250720154730287.png" alt="Submapa California debajo de United States, con los límites de sus condados" /></div>

Cuando un usuario profundiza en una región, el Mapa coroplético y el Mapa de marcadores con **Contornos de regiones** pasan a su submapa. En estos mapas no se puede profundizar en una región que no lo tenga.

## Subir el archivo GeoJSON

1. En el mapa, haga clic en **Configurar archivo GeoJSON**.
2. Haga clic en **Subir archivo** y elija un archivo `.json` o `.geojson`. No debe superar 5 MB (1 MB en la 11.00 y versiones anteriores).

   <div align="left"><img src="./images/geojson-set-file.png" alt="Cuadro Configurar archivo GeoJSON con el botón Subir archivo y el límite de 5 MB" width="520px" /></div>

3. Haga clic en **Guardar**. La vista del mapa muestra los límites del archivo subido.

   <div align="left"><img src="./images/geojson-united-states-boundaries.jpg" alt="Mapa United States con los límites de sus estados después de asociar el archivo GeoJSON" width="494px" /></div>

## Definir alias

En **Configurar alias de mapa** se escriben otros nombres del mapa separados por `/`, por ejemplo `USA/United States/America`.

<div align="left"><img src="./images/geojson-set-map-alias.png" alt="Cuadro Configurar alias de mapa de United States con los alias United States / US" width="520px" /></div>

**Establecer alias de región** enumera todas las regiones del mapa por **Nombre de la región**. Escriba en **Alias de la región** las otras formas que usan sus datos, separadas por `/`, por ejemplo `CA/06` para California, y haga clic en **Guardar**.

<div align="left"><img src="./images/geojson-set-region-alias.png" alt="Cuadro Establecer alias de región con un alias para cada estado, como CA para California" width="80%" /></div>

En [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched) se explica cómo se comparan los valores del informe con los nombres, códigos y alias de las regiones; el Mapa de marcadores lo hace del mismo modo. No dé a una región un alias igual al nombre o al código de otra: ese alias no se usa nunca, porque la otra región coincide antes.

## Definir los centros de región

En el mapa, haga clic en **Establecer centro de región**, escriba **Latitud del centro** y **Longitud del centro** de cada región y haga clic en **Guardar**. Para comprobar las posiciones, cambie la vista del mapa a **Punto central**.

Si una región no tiene centro, la marca se coloca en el centro de su parte más grande. Defina uno cuando ese punto no sea el adecuado para sus lectores, por ejemplo en un país cuya capital no está en la parte más grande.

<div align="left"><img src="./images/geojson-center-point-view.jpg" alt="Vista Punto central con un punto por cada estado de United States" width="494px" /></div>

<div align="left"><img src="./images/geojson-region-center.png" alt="Cuadro Coordenadas del centro de la región con Latitud del centro y Longitud del centro de cada estado" width="80%" /></div>

## Importar alias o centros desde un archivo

Los dos cuadros de diálogo de regiones tienen un botón **Importar** que lee un archivo `.xlsx`, `.xls` o `.csv`:

- Solo se lee la primera hoja.
- La columna A es el nombre de la región. Tiene que ser idéntico al **Nombre de la región** que muestra el cuadro de diálogo; las filas que no corresponden a ninguna región se ignoran.
- En **Establecer alias de región**, la columna B contiene los alias, separados por `/`. Se suman a los que ya hay, sin los duplicados.
- En **Establecer centro de región**, la columna B es la latitud y la C, la longitud. Reemplazan los valores actuales.

| A | B | C |
| --- | --- | --- |
| California | CA/06 | |
| Texas | TX/48 | |

La importación solo completa el cuadro de diálogo. Para conservar el resultado, haga clic en **Guardar**.

## Formato del archivo GeoJSON

Los datos de mapa que se suben deben ser una `FeatureCollection` estándar de GeoJSON:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "California",
        "aliases": ["CA", "California"],
        "center": [-119.4179, 36.7783]
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [...]
      }
    }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `name` | Nombre de la región (identificador del sistema) |
| `adcode` | Código administrativo opcional, como el de 6 dígitos de una división administrativa china (110000 para Pekín) |
| `aliases` | Alias de la región para que coincida con los datos de negocio |
| `center` | Coordenadas del centro de la región [longitud, latitud]; también se lee `cp`. Se define con **Establecer centro de región** |
| `geometry` | Límite de la región; admite Polygon / MultiPolygon |
