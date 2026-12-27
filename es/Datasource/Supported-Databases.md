---
source: dbe85c6f47
title: Bases de datos compatibles
description: Tipos de base de datos a los que se puede conectar Datafor, la fuente de datos genérica y qué conexiones solo puede crear un administrador.
---


# Bases de datos compatibles

Abra **Conexión de datos** (Data sources) en la navegación izquierda, haga clic en **Nueva conexión**, en la pestaña **Fuentes de base de datos**, y elija un conector en **Elegir un tipo de base de datos**. Para reducir los mosaicos, escriba en **Buscar tipo de base de datos**. Los conectores son:

- **Apache Doris**
- **Amazon Redshift**
- **Azure SQL**
- **Azure Synapse**
- **ClickHouse**
- **Cloudera Impala**
- **Dameng (DM)**
- **Databricks**
- **DuckDB**
- **GaussDB**
- **GaussDB 200**
- **Google BigQuery**
- **Greenplum**
- **Hive 2**
- **Impala**
- **InfluxDB**
- **KingbaseES**
- **MariaDB**
- **MongoDB**
- **MySQL**
- **OceanBase**
- **Oracle**
- **PostgreSQL**
- **SAP HANA**
- **Snowflake**
- **Spark SQL**
- **SQL Server (nativo)**
- **TiDB**
- **Transwarp Inceptor**
- **Vertica**
- **Fuente de datos genérica**

La edición Community ofrece solo **MySQL**, **PostgreSQL**, **Oracle** y **SQL Server (nativo)**.

Los archivos CSV y de Excel no se conectan como una base de datos: se cargan como [conjunto de datos de archivo](/documentation/Datasource/File-Dataset/).

![Elegir un tipo de base de datos: mosaicos de MySQL y PostgreSQL a Snowflake, Google BigQuery, Databricks, MariaDB, OceanBase, KingbaseES, Dameng y la fuente de datos genérica, con un cuadro de búsqueda encima](./images/datasource-type-picker.png)

Toda conexión necesita un controlador JDBC en el servidor. Las conexiones nuevas empiezan con el controlador predeterminado de Datafor para ese tipo de base de datos, por ejemplo `mysql8` para MySQL; para usar otro, elíjalo en **Avanzado › Controlador**. Si el servidor no tiene ninguno, el formulario lo indica nada más abrirse: a los administradores les ofrece **Subir un controlador**, y a los demás les indica que se lo pidan a un administrador. Consulte [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/).

En [Configurar una fuente de datos MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/) hay un ejemplo paso a paso. Para Snowflake, BigQuery, Databricks y Azure, consulte [Conectar almacenes de datos en la nube](/documentation/Datasource/Cloud-Data-Warehouses/).

## MariaDB, OceanBase, KingbaseES y Dameng

Estas cuatro bases de datos tienen conector propio desde la versión 11.00. El formulario es el de [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/), con estas diferencias:

| Base de datos | Puerto | Controlador | Observaciones |
| --- | --- | --- | --- |
| **MariaDB** | `3306` | El de MySQL | |
| **OceanBase** (modo MySQL) | `2881`, o el puerto de su OBProxy | El de MySQL | **Usuario** incluye el inquilino: `user@tenant` o, a través de OBProxy, normalmente `user@tenant#cluster`. |
| **KingbaseES** | `54321` | Hay que subirlo: `com.kingbase8.Driver` | |
| **Dameng (DM)** | `5236` | Hay que subirlo: `dm.jdbc.driver.DmDriver` | No tiene el campo **Base de datos**, porque un servidor Dameng es una sola base de datos. Para abrir un esquema distinto del propio del usuario, añada la opción `schema` en **Avanzado**. |

Los controladores de KingbaseES y Dameng no vienen con Datafor. Tome el JAR incluido en la instalación de su base de datos, que corresponde a la versión del servidor, y pida a un administrador que [lo suba](/documentation/Datasource/JDBC-Driver-Management/).

## Fuente de datos genérica

**Fuente de datos genérica** sirve para las bases de datos que tienen controlador JDBC pero no conector propio. En lugar de host, puerto y nombre de la base de datos, indique:

| Campo | Valor |
| --- | --- |
| **Conexión** | El nombre que se muestra en Datafor. |
| **Controlador** | El controlador JDBC de esa base de datos. Súbalo antes en **Configuraciones › Datos › Controladores de base de datos**. |
| **URL de conexión** | La URL JDBC completa, según la documentación del controlador; por ejemplo, `jdbc:vendor://your-server:port/database`. |
| **Nombre de la clase del controlador** | La clase principal del controlador, según su documentación. |
| **Usuario** / **Contraseña** | La cuenta de la base de datos. |

Con esta conexión, Datafor usa un dialecto SQL genérico, por lo que algunas funciones propias de la base de datos pueden no estar disponibles. Pruebe los informes que necesita antes de confiar en ella.

## Quién puede crear una conexión

Los usuarios con la capacidad **Crear contenido** pueden crear conexiones a servidores de base de datos. Desde la versión 10.00, solo los administradores pueden crear:

- conexiones a motores que se ejecutan dentro de Datafor, como **DuckDB**;
- conexiones JNDI y conexiones cuyo destino Datafor no puede identificar;
- conexiones al servidor de base de datos donde está el repositorio de Datafor.

Si lo intenta otro usuario, la prueba no se ejecuta y la conexión no se guarda; la página indica *Solo un administrador puede crear esta conexión: apunta al propio servidor de Datafor, a una base de datos en proceso o a JNDI.* Una conexión a la propia base de datos del repositorio de Datafor se rechaza con *Esta dirección es la base de datos del sistema de Datafor y no se puede usar como conexión de datos.*

Creadas por un administrador, casi todas estas conexiones las pueden usar también los usuarios normales con el permiso **Leer**; las JNDI son la excepción. En las conexiones sensibles, eso sí, el SQL personalizado está restringido. Consulte [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).
