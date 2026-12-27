---
source: 07e8966e2a
title: Imagen
description: Añada un logotipo o una imagen desde un archivo o una URL, elija cómo se ajusta al marco y haga que responda al clic.
---

# Imagen

**Imagen** muestra una imagen fija, como un logotipo. Si la imagen debe salir de los datos de la consulta, por ejemplo la foto del producto de cada fila, use **Imagen dinámica**, en **Gráficos › Otros**.

## Añadir una imagen

1. En **Componentes › Asistentes**, haga clic en **Imagen** y después en el lienzo.
2. En **Datos › Archivo de imagen**, elija **Origen de la imagen**:
   - **Subir archivo › Seleccionar archivo**: la imagen se guarda dentro del informe. Los archivos grandes aumentan el tamaño del informe.
   - **URL › URL de la imagen**: una dirección `http` o `https`, que se carga cada vez que se abre el informe. Puede contener [valores dinámicos](/documentation/Visualization/Dynamic-Values/), por ejemplo `https://cdn.example.com/logos/{{param.Brand}}.png`.
3. Defina **Estilo › Imagen**.

![Componente Imagen con Origen de la imagen en URL y una URL de la imagen](../images/current/image-url-source.png)

## Estilo → Imagen

| Ajuste | Opciones |
| --- | --- |
| **Ajuste** | **Tamaño original**, **Ajustar (imagen completa)** (predeterminado en las imágenes nuevas), **Estirar**, **Rellenar (recortar bordes)**, **Mosaico** |
| **Posición** | Dónde queda la imagen cuando no llena el marco (nueve posiciones) |
| **Recortar al borde** | Corta lo que sobresale del marco y redondea la imagen con el radio de las esquinas. Activado en las imágenes nuevas. |
| **Texto alternativo** | Texto para los lectores de pantalla |

En **Estilo › Borde** se definen el marco, el radio de las esquinas, el fondo y los efectos. Si una URL no se puede cargar, el componente muestra *Error al cargar*; compruebe que los lectores tienen acceso a la dirección.

## Acciones

**Acción al hacer clic** (por ejemplo, **Ir a informe** o **Cambiar pestaña**), **Visibilidad** y un script de clic en **Eventos**. Consulte [Acciones al hacer clic y visibilidad](/documentation/Visualization/Click-Actions-and-Visibility/).
