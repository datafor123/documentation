---
source: ef5b46acd0
title: Mapa de imagen
description: Muestre un marcador por tienda, máquina o puesto sobre su propio plano o imagen. Coloque los marcadores con un clic en la imagen o tome su posición de los valores X e Y de los datos.
---

# Mapa de imagen

El **Mapa de imagen** muestra los datos sobre una imagen propia, como un plano de planta, la distribución de un almacén o el esquema de un equipo, con un marcador por ubicación. Al situar el puntero sobre un marcador se ven sus valores; al hacer clic en él, los demás componentes de la página se filtran por esa ubicación. No necesita ningún servicio de mapas.

![Plano de un centro comercial con un marcador por tienda, con el tamaño según las ventas y el color según la categoría. La información emergente de Simple Wear muestra ventas, ventas por m², relación entre alquiler y ventas y afluencia; junto al mapa están las ventas por categoría, las tiendas ordenadas por ventas por m² y las ventas mensuales](./images/image-map-lakeview-plaza.png)

## Dos maneras de situar los marcadores

| | Colocarlos en la imagen | X e Y de los datos |
| --- | --- | --- |
| Campos | Solo **Ubicación** | **Ubicación**, **Coordenada X** y **Coordenada Y** |
| De dónde salen las posiciones | Usted hace clic en el lugar de cada ubicación en la imagen, en el editor. Las posiciones se guardan en el informe. | De dos campos numéricos del modelo, como las coordenadas de cada tienda en metros. |
| Úselo para | Hasta unos cientos de ubicaciones fijas: tiendas, máquinas, puestos, salas. | Muchas ubicaciones, ubicaciones que se mueven o coordenadas que ya tiene. |
| Una ubicación nueva en los datos | Espera en la lista **Por colocar** del editor hasta que la coloque. Entretanto, los lectores no la ven. | Aparece en cuanto tiene X e Y. |

## Configurar el mapa

1. Añada **Mapa de imagen** desde **Componentes › Gráficos › Mapas** y elija un modelo de análisis.
2. En **Estilo › Mapa › Imagen de fondo**, seleccione la imagen: PNG, JPG, GIF o SVG. La imagen conserva sus proporciones y queda centrada en el componente. Baje la **Opacidad** si los marcadores no destacan.
3. En la pestaña **Datos**, asigne **Ubicación**: el nivel cuyos miembros son lo que quiere mostrar, por ejemplo *Store*. Cada miembro recibe un marcador. El nombre de la ubicación encabeza la información emergente, y el clic en un marcador usa esa ubicación para filtrar los demás componentes y para la perforación.
4. Sitúe los marcadores: [colóquelos en la imagen](#place-markers-on-the-image) o asigne **Coordenada X** y **Coordenada Y** ([X e Y de los datos](#x-and-y-from-your-data)).
5. De forma opcional, añada **Tamaño del marcador**, **Categoría** y **Tooltips** ([Tamaño, color e información emergente](#size-color-and-tooltip)).

![Pestaña Datos de un mapa de imagen: Ubicación es Store; Coordenada X, X (m); Coordenada Y, Y (m); Tamaño del marcador, Sales; Tooltips, Sales per sqm, Rent-to-sales y Footfall; y Categoría, Category](./images/image-map-data-fields.png)

## Colocar los marcadores en la imagen

Con **Ubicación** asignada y sin X ni Y, el editor muestra junto a la imagen la lista **Por colocar**, con las ubicaciones que faltan y su número.

![Mapa de imagen en el editor, con 30 tiendas ya colocadas en el plano y seis pendientes en la lista Por colocar; Flora está seleccionada](./images/image-map-place-markers.png)

1. La ubicación seleccionada aparece resaltada en **Por colocar**; al principio es la primera. Haga clic en el punto de la imagen que le corresponde. El marcador aparece ahí y se selecciona la ubicación siguiente.
2. Para colocar antes otra ubicación, haga clic en ella en la lista.
3. Para mover un marcador, arrástrelo. **Deshacer** y **Rehacer** recorren los cambios de posición.
4. Cuando todas las ubicaciones están colocadas, la lista desaparece. Haga clic en **Guardar** para guardar el informe.

- Las posiciones se guardan como proporción del ancho y el alto de la imagen. Puede sustituir la imagen por otra más nítida o más reciente de las mismas proporciones sin perder ninguna posición; con otras proporciones, los marcadores se desplazan.
- Las posiciones se guardan por miembro del nivel **Ubicación**. Un miembro que cambia de nombre visible conserva la suya; uno con una clave nueva cuenta como ubicación nueva y hay que colocarlo.
- La lista **Por colocar** y el arrastre existen solo en el editor. El informe muestra los marcadores colocados.
- Los ajustes de los bordes y **Mostrar posición del cursor** se ocultan en este modo, porque no se aplican.

## X e Y de los datos

Asigne **Coordenada X** y **Coordenada Y** a niveles cuyos miembros sean números, por ejemplo los de las columnas de coordenadas de su tabla de tiendas. Las filas con X o Y vacía o no numérica no se dibujan; si faltan marcadores, compare su número con el de filas.

Después, en **Estilo › Mapa**, escriba qué representa cada borde de la imagen en la unidad de sus datos:

![Ajustes de Mapa: Imagen de fondo con Opacidad, X izquierda 0, X derecha 140, Y inferior 0, Y superior 98 y Mostrar posición del cursor desactivado](./images/image-map-edges.png)

| Opción | El valor en | Si está vacía |
| --- | --- | --- |
| **X izquierda** | el borde izquierdo de la imagen | 0 |
| **X derecha** | el borde derecho | El ancho de la imagen en píxeles. Si algún marcador quedara fuera, la X más alta de los datos. |
| **Y inferior** | el borde inferior | 0 |
| **Y superior** | el borde superior | El alto de la imagen en píxeles. Si algún marcador quedara fuera, la Y más alta de los datos. |
| **Mostrar posición del cursor** | Muestra la X y la Y bajo el puntero, redondeadas a números enteros, para leer las coordenadas de un punto de la imagen. | Desactivado |

En un plano de 140 m de ancho y 98 m de fondo, con coordenadas en metros desde la esquina inferior izquierda, escriba 0, 140, 0 y 98. Si las posiciones son píxeles leídos en un editor de imágenes, que cuenta desde la esquina superior izquierda, escriba 0 en **Y superior** y el alto de la imagen en **Y inferior**: con una **Y superior** menor que la **Y inferior**, Y se cuenta hacia abajo y no hay que convertir nada. Del mismo modo, con una **X derecha** menor que la **X izquierda**, X se cuenta desde la derecha.

![El mismo punto en un plano de 1400 × 980 píxeles. En metros desde la esquina inferior izquierda (X izquierda 0, X derecha 140, Y inferior 0, Y superior 98) es (101, 78.5); en píxeles desde la esquina superior izquierda, como los muestra un editor de imágenes (X izquierda 0, X derecha 1400, Y inferior 980, Y superior 0), es (1010, 195)](./images/image-map-coordinates.svg)

Compruebe algunas ubicaciones que conozca antes de publicar el informe. Si todos los marcadores se amontonan en una esquina o quedan fuera de la imagen, los valores de los bordes no corresponden a la unidad de los datos.

## Tamaño, color e información emergente

| Campo u opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Tamaño del marcador** | Una medida. Según su valor, los marcadores van del tamaño mínimo al máximo. Sin ella, todos tienen el tamaño mínimo. | – |
| **Estilo › Marcadores › Tamaño mínimo** | Tamaño del marcador más pequeño, 5–50 px. | 20 px |
| **Estilo › Marcadores › Tamaño máximo** | Tamaño del marcador más grande, 30–200 px. Redúzcalo si los marcadores están muy juntos. | 50 px |
| **Categoría** | Colorea los marcadores por miembro y añade una leyenda debajo del mapa; un clic en un elemento de la leyenda oculta esa categoría. Los colores se cambian en **Color**, en el menú del campo, y la forma del marcador de cada categoría, en **Iconos personalizados**. Con **Colores de miembros coherentes** activado, cada categoría conserva el color que tiene en los demás gráficos de la página ([Colores](/documentation/Visualization/Colors/)). | Colores de la paleta |
| **Color** | Una medida que colorea los marcadores según su valor. **Categoría** define entonces solo la forma del marcador. | – |
| **Tooltips** | Otras medidas en la información emergente, debajo de la ubicación y del tamaño del marcador. | – |
| **Estilo › Marcadores › Sombra del marcador** | Sombra debajo de los marcadores. | Desactivado |
| **Etiquetas de datos** | El valor de **Tamaño del marcador** junto a cada marcador o, si ese campo está vacío, el nombre de la ubicación. | Desactivado |
| **Información emergente › Mostrar información emergente** | Muestra los datos al situar el puntero sobre un marcador ([Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)). | Activado |

En el ejemplo del principio hay 36 tiendas en una planta de 140 × 98 m, así que los marcadores van de 8 a 30 px en lugar de los 20 a 50 px predeterminados.

## Límites

- El mapa no se puede ampliar ni desplazar.
- **Cambio de gráfico** no ofrece otros mapas para el Mapa de imagen, porque sus campos son distintos.
