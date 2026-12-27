---
source: 7f949f77f2
title: Radar
description: Compare perfiles según unos pocos criterios dispuestos en círculo. Posición, diámetro, escala de valores y lo que el radar no admite.
---

# Radar

Compara perfiles según unos pocos criterios dispuestos en círculo. Use escalas comparables, por ejemplo puntuaciones de 0 a 100. Un polígono grande no indica por sí solo un resultado mejor.

## Crear una comparación de perfiles

1. Añada **Componentes › Gráficos › Otros › Radar** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Ejes radiales** la dimensión que da nombre a los criterios. Cada miembro es un radio.
3. Ponga en **Medidas** la puntuación u otro valor comparable.
4. Use **Leyenda** para separar lo que quiere comparar, por ejemplo Store o Team. También puede comparar medidas compatibles entre sí; después de añadirlas, compruebe qué cuadros quedan disponibles.
5. Configure **Filtros** de modo que todos los perfiles usen el mismo periodo y los mismos criterios. Añada información de apoyo en **Tooltips** si hace falta.

No junte en un mismo perfil importes, número de empleados y porcentajes sin una normalización que tenga sentido. Prepare en el modelo puntuaciones normalizadas y explique qué significa una puntuación alta.

![Radar en Vista previa: Category L2 en Ejes radiales, Net Sales de 2025 y Region en Leyenda, filtrada a tres regiones](../images/current/radar-category-region.jpg)

## Dar formato a los perfiles

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Posición › Horizontal**, **Vertical** | Posición del centro del radar en el componente, en porcentaje. | 50&nbsp;%, 50&nbsp;% |
| **Área de trazado › Diámetro** | Diámetro, como porcentaje (10–100) del lado más corto del componente. Deje sitio para las etiquetas de los ejes. | 75&nbsp;% en los nuevos; 60&nbsp;% en informes de versiones anteriores |
| **Área de trazado › Color de relleno** | Rellena los polígonos. | Desactivado |
| **Etiquetas de eje › Mostrar** | Muestra el nombre de la categoría en el extremo de cada radio. | Activado |
| **Etiquetas de eje › Escala de valores** | Muestra marcas con valores en el eje superior. | Activado en los nuevos; desactivado en informes de versiones anteriores |
| **Etiquetas de eje › Fuente** | Fuente de los nombres de las categorías. | 12 px |
| **Leyenda** | Mostrar, fuente, paginación y posición; consulte [Leyendas](/documentation/Visualization/Legends/). Los marcadores de la leyenda son puntos. | |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima, con el mismo estilo que en los demás gráficos; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

**Escala de valores** pone etiquetas solo en el eje superior, que es la primera categoría de los datos. Todos los ejes comparten un mismo rango, dividido en 4 partes con números enteros, así que las etiquetas valen para todos los radios. La unidad (K, M o B) depende del intervalo entre marcas y del máximo. El mínimo, en el centro, no lleva etiqueta.

En un radar pequeño, cuando el lado más corto del componente mide menos de 220 px, los nombres de las categorías no se dibujan y el radar ocupa ese espacio. La categoría de un punto se ve al situar el puntero sobre él. El ajuste **Mostrar** no cambia, y los nombres vuelven al agrandar el componente.

Si los perfiles se superponen, use pocas series para que se pueda seguir cada contorno. La forma del polígono depende del orden de las categorías: mantenga el mismo orden de criterios y la misma escala en los gráficos que los lectores vayan a comparar.

## Interacción

El clic en un radar no filtra otros componentes, no profundiza ni abre el menú del punto de datos. Por eso, en **Acciones** no están **Componentes vinculados** ni **Ver detalle**; sí están **Actualización de datos** y **Eventos** (por ejemplo, **Clic en el área de trazado**). El radar sigue respondiendo a los filtros y a los clics en otros componentes; consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Leer los perfiles

Sitúe el puntero sobre cada criterio, en lugar de fiarse solo del área del polígono. Confirme que una puntuación ausente no se está leyendo como un mal resultado, y compruebe si en todos los criterios el sentido deseable es el mismo.

Si las etiquetas se superponen, acorte los nombres, reduzca los criterios o agrande el componente. Si hay muchos elementos que comparar, valores muy próximos o unidades mezcladas, use una tabla o [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/).

::: details Abrir informes creados antes de la 10.00
- Los marcadores de la leyenda son puntos en lugar de pines de mapa, y la información emergente tiene el estilo común de los gráficos y obedece a **Mostrar información emergente**.
:::
