---
source: f173d9b646
title: Introducción a Datafor
description: Qué es Datafor, dónde está cada parte en la consola y por qué página empezar según lo que necesite hacer.
---


# Introducción a Datafor

Datafor es una plataforma de inteligencia de negocio y análisis integrado. Se conectan bases de datos o archivos y los datos se describen una sola vez en un modelo de análisis: relaciones, jerarquías, medidas y cálculos. Todo lo demás parte de ese modelo: crear paneles e informes, preguntar con sus palabras al agente de IA o incrustar informes en su propia aplicación. Por usuario y por rol se controla quién abre cada contenido y qué filas y columnas puede consultar.

## Dónde está cada cosa

Las áreas de la navegación izquierda de la consola:

| Área | Qué se hace ahí | Por dónde empezar |
| --- | --- | --- |
| **Inicio**, **Personal**, **Público**, **Favoritos**, **Recientes** | Abrir, organizar y compartir informes y otros contenidos. | [Recorrido por la consola](/documentation/Console/Quick-Tour-of-the-Console/) |
| **Agente AI** | Preguntar por los datos de un modelo con sus palabras y obtener gráficos, tablas y conclusiones. No es obligatorio seleccionar el modelo: con **Modelo automático**, el agente elige uno. Antes, un administrador configura el servicio de IA. | [Agente de IA](/documentation/AI-Agent/AI-Chat/), [Introducción al agente de IA](/documentation/AI-Agent/AI-Agent-Overview/) |
| **Conexión de datos** | Conectar bases de datos y almacenes de datos, o importar archivos de Excel y CSV. | [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/), [Conjuntos de datos de archivo](/documentation/Datasource/File-Dataset/) |
| **Modelos** | Crear modelos de análisis: tablas, relaciones, jerarquías, medidas y medidas calculadas. | [Qué es un modelo de análisis](/documentation/Model/Analysis-Model-Overview/) |
| **Biblioteca de métricas** | Mantener la definición oficial de cada métrica de negocio, con su responsable, sus sinónimos y su certificación, y vincularla en cada modelo a la medida que la calcula. | [Qué es la biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/) |
| **Informes** | Diseñar paneles con gráficos, tablas y filtros sobre un lienzo, con filtro cruzado, exploración por niveles y perforación, es decir, abrir otro informe desde un dato. | [El Visualizador, el editor de informes](/documentation/Start/Basic-Operations-for-Report-Design/), [Elegir un gráfico](/documentation/Visualization/Choose-a-Chart/) |
| **Informes paginados** | Componer un informe en páginas de papel para imprimirlo, exportarlo a PDF y Excel o enviarlo por correo de forma programada: estados mensuales, listados largos, documentos aprobados. Se crean en una carpeta con **Nuevo › Informe paginado** (complemento opcional). | [Qué son los informes paginados](/documentation/Paginated-Reports/Understanding-Paginated-Reports/) |
| **Linaje** | Ver qué informes usan cada modelo y cada fuente de datos, y qué dejará de funcionar si se modifica o elimina un modelo, una medida o una fuente de datos. | [Qué es el linaje](/documentation/Lineage/Understanding-Lineage/), [Ver el linaje de un elemento](/documentation/Lineage/Viewing-an-Items-Lineage/) |
| **Configuraciones** | Solo para administradores: licencia, correo, marca, inicio de sesión único, tokens de incrustación, controladores de base de datos, motor de consultas, **Agente de IA** (servicio de IA e índices de conocimiento) y copia de seguridad. | [Resumen de las configuraciones](/documentation/System/Settings-Overview/) |

El acceso a los datos hay que configurarlo. A quien no se le aplica ninguna política de filas activa no se le deniega el acceso de forma automática; los modelos gobernados necesitan tener activada la opción **Aplicar seguridad de datos**, y un parámetro del informe para elegir cliente o región es un filtro, no una barrera de seguridad. Consulte [Seguridad de datos](/documentation/Datasource/Data-Security/).

## Por dónde empezar

| Su punto de partida | Siguiente paso |
| --- | --- |
| Ya hay un modelo disponible y quiere explorarlo | Abra el [agente de IA](/documentation/AI-Agent/AI-Chat/), si la IA está configurada, o cree un informe a partir del modelo |
| Quiere crear su primer panel | Siga [Crear su primer informe de análisis](/documentation/Start/Create-Your-First-Analysis-Report/) |
| Tiene que preparar los datos para su equipo | Empiece por [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/) |
| Va a incorporar el análisis a un producto | Empiece por [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/) |
