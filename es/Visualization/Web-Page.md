---
source: 37f71c3dc1
title: Página web
description: Incruste una página web a partir de su URL, pase parámetros y valores de filtros en la dirección y controle la actualización, las barras de desplazamiento y los clics.
---

# Página web

**Página web** (llamado *Iframe* antes de la 10.00) incrusta otra página en el informe, por ejemplo un servicio de mapas, un formulario o un portal interno.

## Definir la dirección

1. En **Componentes › Asistentes**, haga clic en **Página web** y después en el lienzo.
2. En **Datos**, defina la dirección de una de estas tres maneras:
   - **URL personalizada**: escriba la URL.
   - **Desde el repositorio**: elija un archivo o un informe del repositorio.
   - **Modelo de análisis** y **Campo de URL**: la dirección se toma de los datos.
3. **Insertar valor dinámico** añade al final de la dirección un valor como `{{param.Region}}`; los valores se codifican para URL. Consulte [Valores dinámicos](/documentation/Visualization/Dynamic-Values/).
4. **Añadir valores de filtro** (activado de forma predeterminada) agrega a la dirección las selecciones de los filtros vinculados como `field=value`.

![Panel Datos de Página web: URL personalizada con un valor dinámico insertado, Desde el repositorio, Insertar valor dinámico y Añadir valores de filtro](../images/current/web-page-address.png)

La página se vuelve a cargar cuando cambian los parámetros o los filtros de la dirección. Solo se usan direcciones `http`, `https` y relativas.

## Estilo → Comportamiento de la página

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Actualización automática** | 0 (desactivada) | En el informe, vuelve a cargar la página cada 5–600 s. No lo hace mientras la pestaña del navegador está en segundo plano. |
| **Barras de desplazamiento** | Automático | **Ocultas** quita las barras de desplazamiento de la página. |
| **Permitir pantalla completa** | Activado en los componentes nuevos | Deja que la página incrustada pase a pantalla completa. |
| **Clic a través** | Desactivado | Los clics pasan a los componentes de debajo, por ejemplo cuando la página es solo un fondo. |

## Acciones

**Visibilidad**, y **Eventos › Antes del cambio**, un script que puede cambiar la dirección antes de que se cargue la página. Consulte [Scripts de eventos](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#events).

## Si la página se queda en blanco

Muchos sitios no se dejan incrustar o exigen su propio inicio de sesión. El navegador muestra entonces su propia página de error dentro del marco; si pasan 20 s sin que se cargue, el componente indica *La página no se cargó: la dirección puede no ser válida o el sitio no permite incrustarse*. En ese caso, use un botón con la acción al hacer clic **Abrir enlace**.
