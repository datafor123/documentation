---
source: f1f03f9b6d
title: Diccionario de datos
description: Convierta códigos almacenados en nombres para mostrar con un diccionario definido en SQL y aplíquelo a un atributo como formateador de miembros.
---


# Diccionario de datos

Un diccionario de datos relaciona las claves almacenadas, como ID de producto o códigos de estado, con el texto que los informes muestran en su lugar. Se define con una consulta SQL cuya primera columna es la clave y la segunda, el valor que se muestra.

Use un diccionario cuando el texto no esté en la tabla del propio atributo, por ejemplo porque se encuentra en otra tabla o en otra fuente de datos. Si está en la misma tabla no hace falta: basta con definir **Campo de título** en el atributo.

## Crear un diccionario

Los diccionarios se administran en **Herramientas › Diccionario**, disponible para los usuarios con la capacidad **Crear contenido** (no existe en la edición Community).

1. Haga clic en **+** (**Nuevo**).

   <div align="left"><img src="./images/dictionary-panel.png" alt="Página Herramientas › Diccionario con el botón Nuevo y la lista vacía" width="100%" /></div>

2. Complete el cuadro de diálogo:

   | Campo | Qué indicar |
   | --- | --- |
   | **Nombre del diccionario** | Un nombre único. No se puede cambiar después. |
   | **Conexión o Conjunto de Datos** | La fuente de datos en la que se ejecuta el SQL. |
   | **SQL** | Una consulta que devuelva dos columnas, primero la clave y después el valor que se muestra, por ejemplo `select product_id, product_name from product`. Las demás columnas se ignoran. Debe ser una sola instrucción `SELECT` de solo lectura; cualquier otra se rechaza al guardar. |
   | **Tiempo de caché (segundos)** | Cuánto tiempo se conservan los valores en la caché, en segundos. Vacío, 0 o un valor negativo equivale a 1 día (86.400 segundos), aunque la indicación del campo diga que vacío nunca caduca. |
   | **Valor predeterminado** | Texto que se muestra para los miembros cuya clave no está en el diccionario. |

3. Haga clic en **Vista previa** para comprobar el resultado. Se muestran los primeros 1000 registros, y si la consulta devuelve menos de dos columnas aparece *Se requieren dos columnas de datos*.

   <div align="left"><img src="./images/dictionary-new-dialog-preview.png" alt="Cuadro de diálogo de un diccionario nuevo con Nombre del diccionario, Conexión o Conjunto de Datos, SQL, Tiempo de caché, Valor predeterminado y la vista previa de los primeros 1000 registros" width="80%" /></div>

4. Haga clic en **Guardar**.

Para modificar un diccionario, haga clic en su nombre o elija **Editar** en el menú de su fila. En ese menú, **Eliminar** lo borra; compruebe antes que ningún modelo lo usa como formateador de miembros.

## Aplicar un diccionario a un atributo

1. Abra el modelo de análisis y seleccione el atributo que contiene las claves, por ejemplo `product_id`.
2. En el panel de propiedades, despliegue **Avanzado** y haga clic en **Formateador de miembros**.
3. Ponga **Tipo** en **Diccionario** y elija debajo el diccionario, en la lista que también se llama **Diccionario** (Dict).

   <div align="left"><img src="./images/1740468229235.png" alt="Cuadro Formateador de miembros con el tipo Diccionario y un diccionario seleccionado" width="72%" /></div>

4. Haga clic en **Aceptar** y guarde el modelo.

Los informes que usan el atributo muestran ahora los valores del diccionario en lugar de las claves:

<div align="left"><img src="./images/1740468477357.png" alt="Componente de tabla que muestra nombres de producto en el campo product_id" width="67%" /></div>

Los demás tipos de formateador de miembros se explican en [Semántica de negocio para la IA](/documentation/Model/Business-Semantics-for-AI/).
