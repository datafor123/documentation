---
source: ca7484fe71
title: Resumen de las configuraciones
description: Dónde está cada página de administración en Configuraciones, dentro de la consola.
---

# Resumen de las configuraciones

Los administradores abren **Configuraciones**, el icono de engranaje, en la navegación izquierda. Las páginas se reparten en los grupos siguientes; cada una aparece solo si su complemento está instalado y la licencia lo incluye.

| Grupo | Página | Para qué sirve | Guía |
| --- | --- | --- | --- |
| **General** | **Licencia** | Ver y actualizar la licencia, obtener el código de máquina | [Licencia y activación](/documentation/System/License/) |
| | **Configuración del sistema** | La zona horaria de la plataforma o del inquilino, los valores predeterminados de los informes y modelos nuevos, los límites de consulta y el primer día de la semana | [Configuración del sistema](/documentation/System/System-Configuration/) |
| | **Marca** | Logotipo, nombre del producto, color de marca, página de inicio de sesión, título de Inicio y menú de ayuda | [Marca blanca](/documentation/Console/Branding/) |
| | **Componentes de extensión** | Subir, publicar y desactivar sus propios componentes de gráfico, y descargar el kit de desarrollo | [Componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/) |
| **Acceso e integración** | **Inicio de sesión único** | LDAP, OAuth 2.0, SAML 2.0 y CAS | [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/), [LDAP](/documentation/System/LDAP/), [OAuth2](/documentation/System/OAuth2-Authentication/), [SAML2](/documentation/System/SAML2/), [CAS](/documentation/System/CAS-Authentication/) |
| | **Dirección del sitio** | La dirección pública del servidor | [Dirección del sitio](/documentation/System/Site-Address/) |
| | **Tokens de inserción (JWT)** | El inicio de sesión en los informes incrustados | [JSON Web Token (JWT)](/documentation/System/JWT/) |
| | **Acceso entre orígenes (CORS)** | Permitir que otros sitios llamen al servidor desde el navegador, por ejemplo con el SDK | [Acceso entre orígenes (CORS)](/documentation/System/CORS/) |
| **Notificaciones** | **Correo electrónico** | El servidor SMTP con el que se envían las suscripciones y alertas, los códigos de restablecimiento de contraseña y de registro de usuarios, y los resultados de la aprobación de cargas | [Configuración del servidor de correo](/documentation/System/Mail-Server-Configuration/) |
| | **Plataformas de mensajería** | Conectar aplicaciones de WeCom, DingTalk, Feishu, Slack o Microsoft Teams para iniciar sesión, sincronizar el directorio, preguntar en el chat y enviar mensajes | [Plataformas de mensajería](/documentation/System/IM-Platforms/) |
| | **Canales de entrega** | Robots de grupo, webhooks y canales de mensajes directos para las suscripciones y alertas, y quién puede usarlos | [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| | **Suscripciones y alertas** | Estado, suscripciones y alertas de todos los usuarios, historial de ejecuciones, entrega predeterminada, límites y plantillas de mensajes | [Supervisión y límites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) |
| **Datos** | **Controladores de base de datos** | Subir controladores JDBC | [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/) |
| | **Motor de consultas** | Límites de las consultas y presentación de los valores especiales | [Motor de consultas](/documentation/System/Query-Engine/) |
| | **Mapas** | El mapa base predeterminado de los componentes de mapa nuevos y las claves de Tianditu, Google y Mapbox | [Configuración de los mapas](/documentation/Visualization/GIS-Map-Settings/) |
| **Agente de IA** | **Servicio de IA** | Conectar el agente de IA y los modelos de lenguaje | [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/) |
| | **Índices de conocimiento** | Lo que el agente de IA ha aprendido de cada modelo y cuándo se actualiza | [Preparar los datos para la IA](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| | **Configuración de la plataforma** | Cuánto se conservan los registros del agente de IA en todos los inquilinos; solo para administradores de la plataforma | [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| **Operaciones** | **Copia de seguridad y restauración** | Hacer copias, programarlas y restaurarlas | [Copia de seguridad y restauración](/documentation/System/backup/) |
| | **Registro de auditoría** | Paneles de uso, búsqueda en los registros de inicios de sesión, cambios y aperturas de contenido, y qué se registra y durante cuánto tiempo | [Registro de auditoría](/documentation/System/Audit-Log/) |
| | **Comprobación de linaje** | Informes con referencias rotas, modelos que no usa ningún informe y métricas vinculadas a modelos eliminados; reconstruir los datos de linaje | [Comprobación de linaje](/documentation/Lineage/Lineage-Check/) |
| | **Integración con Git** | Conectar un repositorio Git, asignar fuentes de datos, desplegar informes y modelos, revertir | [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/) |
| | **Multitenencia** | Crear y administrar inquilinos | [Arquitectura multiinquilino](/documentation/Multi-tenancy/Multi-tenancy/) |

Cada página tiene su propia dirección (por ejemplo, `#/settings/sso/ldap`): al recargar se sigue en la misma, y el botón Atrás del navegador vuelve a la página de configuración anterior. Con una ventana de menos de 1280 px de ancho, la navegación de segundo nivel pasa a ser una lista en la parte superior.

Las páginas con formulario se guardan todas igual: Configuración del sistema, Marca, Inicio de sesión único, Dirección del sitio, Acceso entre orígenes, Correo electrónico, Motor de consultas, Mapas, Servicio de IA y la pestaña de configuración de Suscripciones y alertas y de Registro de auditoría.

- Con el primer cambio aparece en la parte inferior una barra con *n cambios sin guardar* y los botones **Descartar** y **Guardar**. Un valor que vuelve a ser el de antes deja de contar.
- Si la validación falla al guardar, la página se desplaza hasta el primer campo con error.
- Con cambios sin guardar, Datafor pregunta antes de salir de la página, cambiar de pestaña dentro de ella, o cerrar o recargar la pestaña del navegador.

En las páginas que se modifican con cuadros de diálogo o interruptores (Licencia, Tokens de inserción, Canales de entrega, Controladores de base de datos, Índices de conocimiento, Copia de seguridad y Multitenencia), cada cambio se guarda por separado. En **Comprobación de linaje** no hay nada que guardar.

Algunos nombres cambiaron en la versión 10.00: *Marca blanca* es ahora **Marca**; *Índices* (Vector indexes), **Índices de conocimiento**; la página OLAP, **Motor de consultas**, y la de JDBC, **Controladores de base de datos**. LDAP, OAuth2, SAML2 y CAS son tarjetas de la página **Inicio de sesión único**, y *Jobs* (Vector jobs) es la columna **Programación** de Índices de conocimiento.
