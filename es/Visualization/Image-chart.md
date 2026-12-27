---
source: 2c2a285512
title: Imagen dinámica
description: Muestre una imagen cuya URL o cuyos datos Base64 proceden de un campo del modelo, con su nombre, el tipo de relleno y la opacidad.
---

# Imagen dinámica

Muestra imágenes cuya referencia procede del modelo de análisis, por ejemplo la foto de un producto que cambia con el producto seleccionado. Para un logotipo o una ilustración fijos, use **Asistentes › Imagen**.

## Asignar la imagen y el nombre

1. Añada **Componentes › Gráficos › Otros › Imagen dinámica** (240 × 160 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Campo de imagen** el campo que contiene la imagen. Admite la URL de una imagen (`https://…`, `//…` o una ruta del servidor de Datafor) o una imagen codificada en Base64 y escrita como data URI, por ejemplo `data:image/png;base64,iVBORw0…`.
3. Ponga en **Nombre** el texto que la identifica, como Product Name.
4. Configure **Filtros** para obtener el resultado previsto, o prepare un filtro del informe que controle el componente.
5. Compruebe que la imagen obtenida corresponde al nombre antes de ocuparse del estilo.

Use referencias a las que tengan acceso quienes ven el informe. Una ruta que solo funciona en el equipo del autor no es un origen fiable para la imagen de un informe.

## Configurar la presentación

**Estilo › Imagen** tiene dos opciones:

| Opción | Valores | Valor predeterminado |
| --- | --- | --- |
| **Tipo de relleno** | **Automático** ajusta la imagen entera al componente y conserva sus proporciones; **Original** la muestra en su tamaño; **Estirar** llena el componente y puede deformarla. | **Automático** |
| **Opacidad** | De 0 a 100&nbsp;%. | 100&nbsp;% |

Con **Automático**, dé al componente las proporciones de la imagen para evitar márgenes vacíos. En **Datos vacíos** se define un mensaje claro para cuando no hay resultado.

El componente muestra solo la imagen de la **primera fila**. Si los lectores deben elegir la imagen, filtre por un solo miembro, por ejemplo con un Desplegable sobre Product.

## Mensajes e imágenes que faltan

Dos mensajes distinguen las causas. *«{value}» no es una dirección de imagen. Elija un campo que contenga URL de imágenes* significa que el campo contiene otra cosa; *No se pudo cargar la imagen*, que la dirección es correcta pero el navegador no puede cargarla (por falta de acceso o porque el enlace ha vencido). Una consulta vacía muestra el mensaje de que no hay datos. Si la imagen es correcta pero el nombre no, revise la relación en el modelo y la granularidad del campo.

Para una selección interactiva, consulte [Filtros vinculados y en cascada](/documentation/Visualization/Filter-Subscriptions/). Deje a la vista un nombre o un pie de imagen, para que se sepa de qué elemento se trata aunque la imagen no se cargue.
