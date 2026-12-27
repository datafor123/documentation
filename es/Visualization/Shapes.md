---
source: 6fbbef3419
title: Formas
description: Dibuje rectángulos, líneas, flechas, conectores en codo y en horquilla, estrellas y bocadillos con relleno, contorno y texto, úselos como fondo o como botón y convierta las formas antiguas.
---

# Formas

Con **Forma** se dibujan fondos, bloques de título, separadores, flechas, conectores y bocadillos. Sustituye a los componentes Rectangle, Line y Ellipse, que antes estaban separados. En **Componentes › Asistentes** hay dos entradas: **Forma**, que empieza como un rectángulo de 160 × 100, y **Línea**, que empieza como una línea horizontal de 200 × 12. Las dos crean el mismo componente; solo cambian el tipo y el tamaño iniciales.

![Ajustes de estilo de una forma](./images/shape-style.png)

## Estilo → Forma

| Ajuste | Opciones |
| --- | --- |
| **Tipo** | Rectángulo (predeterminado), Rectángulo redondeado, Elipse, Línea, Flecha, Flecha doble, **Conector en codo**, **Flecha en codo**, **Conector en horquilla**, Triángulo, Triángulo rectángulo, Rombo, Pentágono, Hexágono, Estrella, Bocadillo |
| **Estilo predefinido** | **Fondo de tarjeta**, **Separador**, **Bloque de título**, **Barra decorativa**: define a la vez el tipo, el relleno y la línea |
| **Dirección** | Líneas rectas y flechas: Horizontal, Vertical, De arriba izquierda a abajo derecha, De abajo izquierda a arriba derecha |
| **Punta** | Bocadillos: Arriba, Abajo (predeterminado), Izquierda, Derecha |
| **Radio de esquina** | Rectángulo redondeado y bocadillo, 0–100 px |
| **Girar** | 0–360° |

![Estilos predefinidos](./images/shape-presets.png)

### Formas habituales

Añada una forma con **Componentes › Asistentes › Forma** y un clic en el lienzo, y después:

| Forma | Pasos |
| --- | --- |
| Línea o flecha | Añada **Línea** desde la biblioteca, o elija **Tipo › Línea**, **Flecha** o **Flecha doble** (el estilo predefinido **Separador** da una línea gris fina), y después una **Dirección**. La longitud y el ángulo se cambian con el tamaño del componente. |
| Conector con dos codos | **Tipo › Conector en codo** o **Flecha en codo**; consulte [Conectores](#connectors). |
| Un cuadro unido a una fila de cuadros | **Tipo › Conector en horquilla**; consulte [Conectores](#connectors). |
| Círculo o elipse | **Tipo › Elipse**. Para un círculo, dé al componente el mismo ancho que alto. |
| Fondo o tarjeta | **Tipo › Rectángulo** o **Rectángulo redondeado**, o el estilo predefinido **Fondo de tarjeta** o **Bloque de título**. Colóquelo detrás de los gráficos con **Mover capa › Mover al fondo**, en la barra de herramientas o en el menú del botón derecho. |

## Conectores

Los conectores unen cuadros en árboles, diagramas de flujo y desgloses de métricas, como un análisis DuPont. Se dibujan dentro de los límites de su componente y no siguen a los cuadros que unen: coloque primero los cuadros y ajuste después el tamaño del conector al espacio que queda entre ellos.

**Conector en codo** y **Flecha en codo** van de una esquina del componente a la opuesta con dos codos en ángulo recto:

| Ajuste | Opciones |
| --- | --- |
| **Recorrido** | **Primero horizontal** (horizontal, vertical, horizontal; habitual en los diagramas de flujo) o **Primero vertical** (vertical, horizontal, vertical; habitual en los árboles) |
| **Desde / hasta** | **De arriba a la izquierda a abajo a la derecha** o **De abajo a la izquierda a arriba a la derecha**: las dos esquinas que une el conector |
| **Posición del codo** | Dónde queda el tramo central, 0–100&nbsp;%; predeterminado, 50&nbsp;% |
| **Radio del codo** | Redondea los dos codos; con 0 quedan en ángulo recto |

**Conector en horquilla** dibuja un tronco que se divide en ramas repartidas por igual. Es la manera habitual de unir un cuadro superior a una fila de cuadros inferiores con un solo componente:

![Conector en horquilla con cuatro ramas hacia abajo en el lienzo y sus ajustes de Forma: Tipo en Conector en horquilla, Dirección de las ramas en Abajo, Ramas en 4, Posición del tronco en 50 y Posición de la barra en 50](./images/shape-fork-connector.png)

| Ajuste | Opciones |
| --- | --- |
| **Dirección de las ramas** | **Abajo**, **Arriba**, **Derecha** o **Izquierda**; el tronco queda en el lado contrario |
| **Ramas** | 2–12. La primera y la última van en los dos extremos del componente y las demás se reparten por igual, así que dé al componente un ancho igual a la distancia entre los cuadros inferiores de los extremos |
| **Posición del tronco** | Dónde se une el tronco a la barra, 0–100&nbsp;%; predeterminado, 50&nbsp;% |
| **Posición de la barra** | A qué distancia está la barra del extremo del tronco, 0–100&nbsp;%; predeterminado, 50&nbsp;% |

Si los cuadros inferiores no están a la misma distancia, use varias líneas rectas o conectores en codo. El grosor, el color, el estilo de línea y los extremos se definen en **Relleno y línea**, como en las líneas rectas. Los conectores se exportan en los PDF y las imágenes como las demás formas; en el diseño móvil automático se apilan como cualquier componente, así que reserve las páginas con diagramas para el diseño de escritorio.

## Estilo → Relleno y línea

**Relleno**: Ninguno, Sólido (predeterminado) o Degradado, con **Color de relleno** y **Color final**. **Grosor de línea** (0 = sin contorno), **Color de línea**, **Estilo de línea** (Continua, Discontinua, Punteada), **Extremos** en las líneas (Plano, Redondo, Cuadrado) y **Sombra**.

## Estilo → Texto

Escriba en **Texto** lo que deba aparecer dentro de la forma; el texto se ajusta a su ancho. Defina **Fuente**, **Alinear**, **Alineación vertical** y **Relleno**. **Insertar valor dinámico** añade al final del texto un valor como `{{filter.Region}}`. Consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/).

En **Estilo › Efectos** están **Opacidad** y **Efecto al pasar el cursor**.

## Acciones

- **Acción al hacer clic** convierte la forma en un botón: **Ir a informe**, **Abrir enlace**, **Cambiar pestaña**, **Restablecer filtros**, **Borrar filtros**, **Actualizar página**, **Exportar PDF**, **Pantalla completa**, **Abrir análisis con IA**.
- **Visibilidad**, y un **Script de clic** en **Eventos**.
- Una forma sin acción ni script deja pasar los clics a los componentes que tiene debajo, así que un fondo no bloquea los gráficos que lleva encima.

Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).

## Convertir las formas antiguas

Los componentes Rectangle, Line y Ellipse de versiones anteriores siguen funcionando. Seleccione uno y haga clic en **Estilo › Forma › Convertir en forma › Convertir** para reemplazarlo por una Forma con la misma posición, tamaño, estilo, acción al hacer clic y visibilidad.

Ver también: [Elementos auxiliares](/documentation/Visualization/Assist-Components/)
