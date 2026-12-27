---
source: 53535df2a4
title: Valores dinámicos
description: Inserte valores de parámetros, selecciones de filtros, la fecha de hoy, el usuario y el nombre del informe en textos, formas, URL de imágenes y direcciones de páginas web.
---

# Valores dinámicos

Un valor dinámico es un marcador entre llaves dobles que el informe sustituye al abrirse y cada vez que cambian los filtros o los parámetros: `Sales report for {{filter.Region}}, {{date:YYYY-MM-DD}}`.

## Insertar un valor

En Texto y Forma, use **Estilo › Contenido (o Texto) › Insertar valor dinámico**; en Texto enriquecido, **Insertar valor dinámico** en la barra de herramientas. También puede escribir el marcador a mano.

![Insertar valor dinámico en un componente Texto](./images/text-dynamic-values.png)

| Marcador | Se sustituye por | Opción del menú |
| --- | --- | --- |
| `{{param.NAME}}` | El valor de un parámetro del informe o global, o de una variable del sistema, como `{{param.system.username}}` | **Valor de un parámetro del informe** |
| `{{filter.NAME}}` | La selección del componente de filtro cuyo título o campo es NAME. Si ese filtro está en *Todos* o no existe, los miembros del campo NAME seleccionados en un gráfico de la página (filtro cruzado). Sin nada seleccionado, *Todos* | **Selección actual del filtro** y el grupo **Campos de gráficos (vinculación)** |
| `{{date}}`, `{{date:FORMAT}}` | La fecha y la hora en que se abrió o se actualizó el informe; formato predeterminado: `YYYY-MM-DD` | **Fecha de hoy** |
| `{{user.name}}` | El usuario con la sesión iniciada | **Usuario actual** |
| `{{page.title}}` | El nombre del informe | **Nombre del informe** |

Códigos de formato de fecha: `YYYY`, `YY`, `MM`, `M`, `DD`, `D`, `HH`, `H`, `mm`, `ss`. Ejemplo: `{{date:DD/MM/YYYY HH:mm}}`.

Si el informe tiene parámetros o filtros, el menú muestra cada uno por su nombre. Si no, el marcador se inserta sin nombre (`{{param.}}`); escríbalo después del punto.

## Cómo se muestran

- En el editor se ven los marcadores; en el informe, los valores.
- El nombre de un parámetro o filtro que no existe queda a la vista en el editor y en blanco en el informe.
- Si un filtro tiene varios valores seleccionados, se unen en un solo texto.
- El valor de un parámetro se toma del filtro vinculado a él; después, de la URL (`?NAME=value`) y, por último, de su valor predeterminado.
- En las URL de imágenes y en las direcciones de páginas web, los valores se codifican para URL.

## Dónde se pueden usar

En Texto, el texto de una Forma, Texto enriquecido, la URL de una imagen, la dirección de una Página web y las reglas de [Visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/). Los títulos de los componentes usan otra sintaxis, `${NAME}`; consulte [Parámetros en los títulos de los componentes](/documentation/Analysis/Creating-Parameters/#component-titles).

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/) · [Texto](/documentation/Visualization/Text/)
