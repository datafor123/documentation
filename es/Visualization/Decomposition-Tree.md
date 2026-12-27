---
source: 0a519e6cf7
title: Árbol de descomposición
description: Divida una medida por varias dimensiones, nivel a nivel, de forma manual o con División inteligente, y use la ruta seleccionada para filtrar otros componentes.
---

# Árbol de descomposición

Explora una medida dividiéndola por dimensiones. Sirve para averiguar dónde se concentra un resultado, por ejemplo qué regiones, tiendas o categorías de producto aportan a las ventas. Cada división es un desglose, no una explicación de las causas.

## Configurar el análisis

1. Añada **Componentes › Gráficos › Flujo y desglose › Árbol de descomposición** (el nuevo mide 600 × 320 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Net Sales en **Analizar**.
3. Añada Region, Store y Product Category a **Explicar por**. Son las dimensiones que se podrán elegir al desplegar los nodos.
4. Limite **Filtros** a la población y al periodo que quiera investigar. Añada **Color**, **Tooltips** o **Icono** solo si dan contexto útil a los nodos.
5. Contraste el valor de la raíz con una tabla que tenga la misma medida y los mismos filtros.

| Cuadro | Contenido |
| --- | --- |
| **Analizar** | Una medida. El nodo raíz muestra su total. |
| **Explicar por** | Las dimensiones que se ofrecen al dividir un nodo, en el orden de la lista. Cada nivel consulta una de ellas. |
| **Color**, **Tooltips**, **Icono** | Campos adicionales para los nodos, opcionales. |
| **Eje temporal** | Campo de fecha opcional, para un filtro **Fecha** de la página que filtre por el eje temporal. |
| **Filtros** | Filtros del componente. |

Empiece con pocas dimensiones, las que de verdad ayuden. Los campos con un número muy alto de miembros pueden crear más ramas de las que se pueden revisar, y División inteligente omite los que tienen demasiados (el árbol muestra entonces *Se omitió {field}: más de {limit} miembros.*).

## Seguir una ruta

1. Haga clic en **+** en el nodo raíz y elija Region.
2. Haga clic en una región para seleccionarla y después en **+** en ese nodo, y elija Store.
3. Añada otra de las dimensiones disponibles para investigar el subconjunto seleccionado.
4. Para tomar otra ruta, haga clic en **×** en el encabezado de un nivel (**Quitar nivel**). Se quitan ese nivel y todos los posteriores.

![El menú + del nodo seleccionado East China muestra los campos de Explicar por aún sin usar y, después, Valor alto y Valor bajo](./images/decomposition-tree-add-split-menu.jpg)

Si falta una dimensión en el menú **+**, revise **Explicar por**, las dimensiones ya usadas en la ruta y el resultado actual de los datos.

Cada nivel hereda las selecciones de los anteriores: el valor de una tienda bajo East China no es su total en todas las regiones. Vuelva a comprobar la ruta después de cambiar un filtro del informe.

La ruta que crea en el editor se guarda con el informe y es la primera que ven los lectores. Ellos pueden crear la suya al ver el informe, pero no se guarda: al volver a abrirlo aparece de nuevo la guardada. Un árbol admite hasta 50 niveles y 5000 puntos de datos.

![Árbol de descomposición en Vista previa con una ruta guardada: Net Sales dividida por Region y, después, el nodo East China dividido por Category L1](./images/decomposition-tree-region-category.jpg)

## Selección y filtro cruzado

| Acción | Resultado |
| --- | --- |
| Clic en un nodo | Selecciona la ruta hasta ese nodo y aplica un filtro cruzado a los componentes vinculados. |
| Otro clic en el nodo seleccionado | Anula la selección y quita el filtro que aplicaba. |
| Clic en el nodo raíz (con el texto **Borrar selección** al situar el puntero) | Borra la selección y todos los filtros que el árbol aplicaba a otros componentes. |

Los componentes que se filtran se eligen en **Acciones**; consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Usar División inteligente con criterio

Con **Estilo › Configuración del análisis › División inteligente** activado (así está de forma predeterminada), el menú **+** ofrece también **Valor alto** y **Valor bajo**: el árbol evalúa las dimensiones de **Explicar por** aún sin usar, divide por la que contiene el miembro con la puntuación más alta (o más baja) y selecciona ese miembro. La recomendación es determinista; no interviene ningún modelo de lenguaje. **Modo de comparación** define cómo se puntúan los miembros y aparece solo con División inteligente activada.

| **Modo de comparación** | Cómo compara los candidatos |
| --- | --- |
| **Absoluto** (predeterminado) | Compara directamente los valores de los miembros. Útil para encontrar el resultado mayor o menor. |
| **Relativo** | Compara el valor de cada miembro con el promedio absoluto de su dimensión. Útil para encontrar un valor que destaca dentro de esa dimensión. |

![Bajo East China, Valor alto compara el mejor miembro de cada campo sin usar. Absoluto puntúa por valor: gana Beverages (300) y el árbol se divide por Category L1. Relativo divide entre el promedio del campo: S01 (240 ÷ 120 = 2,0) supera a Beverages (300 ÷ 200 = 1,5) y el árbol se divide por Store. Quitar nivel, en Store, quita también todos los niveles posteriores](./images/decomposition-smart-split.svg)

En caso de empate gana el campo que está antes en **Explicar por**. En modo **Relativo** se omiten los campos cuyo promedio es 0.

![Pestaña Estilo con Configuración del análisis (División inteligente activada y Modo de comparación en Absoluto) y Diseño del árbol (Densidad, Adaptable, Ancho del nodo y Espaciado entre niveles)](./images/decomposition-tree-style-settings.png)

Lo que recomienda el modo relativo no tiene por qué ser lo que más vende en términos absolutos. Y un valor alto o bajo no equivale a un resultado bueno o malo. Divida de forma manual si la pregunta de negocio exige una dimensión concreta o si un candidato no está disponible con los filtros actuales. Al añadir un nivel manual por debajo de niveles de Valor alto o Valor bajo, estos quedan fijados en la dimensión que eligieron.

## Dar sentido a la escala de las barras

En **Estilo › Barras de datos › Escalar a**:

- **Máximo del nivel** compara los elementos de un mismo nivel.
- **Valor del nodo principal** compara cada elemento con el nodo del que sale.
- **Máximo del árbol visible** usa una referencia común para todo el árbol visible.

La elección cambia la longitud de las barras, no los valores de la medida. En razones, promedios y conteos distintos, los valores de un nivel pueden no sumar el del nodo superior; no lea todas las barras como contribuciones que se suman. **Barras de datos** tiene además **Color positivo**, **Color negativo** y **Color condicional**, que prevalece sobre los otros dos; consulte [Formato condicional](/documentation/Visualization/Conditional-Colors/).

Para que la ruta se lea bien, use **Diseño del árbol**, **Nodos**, **Conectores**, **Etiquetas de categoría**, **Valores** y **Encabezados de nivel**. Deje ancho suficiente para los nombres de las categorías; un nivel con más nodos de los que caben se desplaza dentro del componente.
