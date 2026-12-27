---
source: 7af69de1c9
title: Elementos auxiliares
description: Textos, imágenes, iconos, formas, botones, páginas web, insights de IA y pestañas. Qué tienen en común y cómo se llamaban en versiones anteriores.
---

# Elementos auxiliares

Los elementos auxiliares ponen en el informe los títulos, las explicaciones, los adornos y la navegación. En la biblioteca están en la sección **Asistentes**. No necesitan un modelo de datos, con dos excepciones: los bloques de valor de Texto enriquecido, que consultan una medida, y la Página web, si se vincula a datos.

![Sección Asistentes de la biblioteca de componentes](./images/assists-palette.png)

| Componente | Para qué sirve | Tamaño predeterminado (px) |
| --- | --- | --- |
| [Texto](/documentation/Visualization/Text/) | Títulos y textos cortos, con valores dinámicos | 240 × 60 |
| [Texto enriquecido](/documentation/Visualization/TextBox/) | Párrafos con formato, listas y valores de medidas que cambian con los datos | 200 × 200 |
| [Imagen](/documentation/Visualization/Image/) | Logotipos e imágenes fijas | 240 × 160 |
| [Icono](/documentation/Visualization/Icon/) | Iconos de fuente o un SVG propio | 64 × 64 |
| [Forma](/documentation/Visualization/Shapes/) | Rectángulos, líneas, flechas, bocadillos y otras formas, con texto | 160 × 100 |
| [Línea](/documentation/Visualization/Shapes/#connectors) | Una Forma que empieza como línea horizontal; cambie su tipo para obtener una flecha, un conector en codo o un conector en horquilla | 200 × 12 |
| [Botón de acción](/documentation/Visualization/Action-Button/) | Navegación y acciones como restablecer los filtros | 120 × 36 |
| [Página web](/documentation/Visualization/Web-Page/) | Una página web incrustada | 480 × 300 |
| [Insight de IA](/documentation/AI-Agent/Insight-Component/) | Una lectura automática de los datos, que se abre con un clic | 400 × 240 |
| [Pestañas](/documentation/Visualization/Multi-Tabbed-Page/) | Varios grupos de contenido en una misma página | 200 × 200 |

## Qué tienen en común

- **Estilo › Efectos**: fondo (**Sólido** o **Degradado**, con color inicial, color final y ángulo), borde, radio de las esquinas, sombra, **Relleno**, **Opacidad** (del contenido, no del fondo) y **Efecto al pasar el cursor** (**Ninguno**, **Aclarar**, **Elevar (sombra)**). Las formas tienen solo Opacidad y Efecto al pasar el cursor; el Botón de acción y Pestañas tienen sus propios ajustes de estilo.
- **Acciones › Acción al hacer clic** (Imagen, Icono y Forma): ir a un informe, abrir un enlace, cambiar de pestaña, restablecer o borrar los filtros, entre otras. Texto y Texto enriquecido no la tienen; en Texto enriquecido se puede insertar un enlace. Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).
- **Acciones › Visibilidad**: muestra el componente siempre, nunca en el informe o solo con ciertos valores de un parámetro, usuarios o roles.
- **Valores dinámicos**, como `{{param.Region}}` o `{{date}}`, en Texto, el texto de una Forma, Texto enriquecido, la URL de una Imagen y la dirección de una Página web. Consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/).

## Nombres en versiones anteriores

| Antes de la 10.00 | Ahora |
| --- | --- |
| Text Box | **Texto enriquecido** |
| Image file | **Imagen** |
| Font icon, SVG | **Icono** |
| Rectangle, Line, Ellipse | **Forma** |
| Image Button | **Botón de acción** (sin datos vinculados); un Image Button vinculado a un campo del modelo queda como **Botón de datos (antiguo)** |
| Iframe | **Página web** |
| Insight | **Insight de IA** |
| Image (en Charts) | **Imagen dinámica** (Gráficos → Otros) |

Los antiguos componentes Rectangle, Line, Ellipse, SVG y Data button de los informes existentes siguen funcionando, aunque ya no están en la biblioteca (la entrada **Línea** crea ahora una Forma). Un Rectangle, Line o Ellipse se convierte con **Estilo › Forma › Convertir en forma**, y un Data button sin datos vinculados, con **Estilo › Contenido › Convertir en botón de acción**.
