---
source: 5e6985fc17
title: Controladores JDBC
description: Añada, actualice y elimine los archivos JAR de los controladores JDBC con los que Datafor se conecta a las bases de datos, en Configuraciones › Datos › Controladores de base de datos.
---

# Controladores JDBC

Datafor mantiene una lista de controladores JDBC para que cada conexión use la versión adecuada a su servidor de base de datos. Añada uno cuando una base de datos necesite una versión distinta de las que hay en la lista, o cuando no tenga ninguna: los de **KingbaseES** y **Dameng** no vienen incluidos. Los de Snowflake, BigQuery, Databricks y Azure SQL sí, desde la versión 11.00.

Solo los administradores pueden añadir, actualizar o eliminar controladores. Los demás usuarios eligen entre los de la lista, en **Avanzado › Controlador** de cada conexión. Si un tipo de base de datos no tiene controlador, el formulario de conexión lo indica al abrirse, y los administradores pueden subirlo desde ahí con **Subir un controlador**.

## 1. Abrir la lista de controladores

Vaya a **Configuraciones › Datos › Controladores de base de datos**. La lista muestra:

| Columna | Significado |
| --- | --- |
| **Nombre** | Nombre del controlador en la lista, por ejemplo `mysql8`. Haga clic en él para editarlo. |
| **Tipo de base de datos** | Base de datos a la que corresponde, con su nombre oficial: **MySQL**, **PostgreSQL**, **SAP HANA**, etc. |
| **Clase del controlador** | Clase de Java del controlador JDBC, por ejemplo `com.mysql.cj.jdbc.Driver`. |
| **Versión** | Versión del controlador, leída del archivo subido. |
| **Archivos JAR** | Archivos JAR del controlador. |
| **Acciones** | **Editar** y **Eliminar**. |

El cuadro de búsqueda que hay encima filtra la lista por nombre, tipo de base de datos, clase, versión o nombre de archivo. Las columnas se pueden ordenar.

![Lista de controladores de base de datos](./images/settings-drivers.png)

## 2. Añadir un controlador

1. Haga clic en **Nuevo controlador**.
2. Complete el cuadro de diálogo:

   | Campo | Qué indicar | Observaciones |
   | --- | --- | --- |
   | **Nombre** | Un nombre único para el controlador. | Si ya está en uso, aparece “El nombre del controlador ya existe”. |
   | **Tipo de base de datos** | La base de datos a la que corresponde. | Al elegir el tipo se completa la **Clase del controlador** predeterminada. |
   | **Clase del controlador** | La clase de Java del controlador. | Cámbiela si su JAR usa otra. |
   | **Archivos JAR** | Haga clic en **Elegir** y seleccione un archivo `.jar`. | Repítalo con cada JAR que necesite el controlador. |

3. Haga clic en **Aceptar**. Aparece “Guardado” y el controlador queda en la lista.

## 3. Actualizar un controlador

1. Haga clic en el **Nombre** del controlador o elija **Editar** en su menú **Acciones**.
2. Cambie los campos, quite los archivos JAR que ya no necesite o elija otros nuevos.
3. Haga clic en **Aceptar**.

## 4. Eliminar un controlador

Datafor no comprueba si alguna conexión sigue usando el controlador. Antes de eliminarlo, abra una por una las conexiones de ese tipo de base de datos, mire **Avanzado › Controlador** y asigne otro a las que lo usen.

Después, elija **Eliminar** en el menú **Acciones** del controlador y confirme. Se eliminan el controlador y sus archivos JAR, y no se puede deshacer.
