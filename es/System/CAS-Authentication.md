---
source: 3287eccdea
title: Autenticación CAS
description: Configure en la página Inicio de sesión único la entrada en Datafor mediante un servidor CAS.
---

CAS se configura en **Configuraciones › Acceso e integración › Inicio de sesión único**. En la [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/) se describen la página, el proceso de inicio de sesión, las direcciones que hay que registrar en el proveedor y los ajustes de **Usuarios nuevos**.

## 1. Configuración de CAS

Seleccione la tarjeta **CAS** (*Inicio de sesión mediante un servidor CAS*). Los campos marcados con * son obligatorios mientras **Activar** está activado.

| Sección | Campo | Qué indicar | Observaciones |
| --- | --- | --- | --- |
| Servidor | **Activar** | Actívelo para usar el inicio de sesión con CAS. | Hágalo antes de modificar los demás campos. |
| Servidor | **Tipo de servidor CAS** | La implementación de CAS del servidor. | De momento solo se admite `jasig` (Jasig/Apereo CAS). |
| Direcciones | **URL del servidor CAS** * | Punto de entrada principal del servidor CAS, por ejemplo `http://127.0.0.1:8080/cas`. | Mientras está vacío, la tarjeta muestra **Sin configurar**. |
| Direcciones | **URL de cierre de sesión** * | Dirección de cierre de sesión de CAS, por ejemplo `http://127.0.0.1:8080/cas/logout`. | Es obligatoria, pero **Cerrar sesión** en Datafor no lleva a los usuarios ahí; consulte [Cierre de sesión](/documentation/System/Single-Sign-On/#logout). |
| Direcciones | **URL de inicio de sesión** * | Dirección de CAS a la que se envía a los usuarios sin autenticar, por ejemplo `http://127.0.0.1:8080/cas/login`. | |
| Reglas de rutas | **Rutas sin inicio de sesión único** | Rutas que nunca pasan por el inicio de sesión único, por ejemplo `/plugin/datafor-modeler/api,/Login`. | Una ruta por línea o separadas por comas. Una solicitud coincide si su URL contiene la ruta. |
| Reglas de rutas | **Rutas con inicio de sesión único** | Rutas que siempre pasan por el inicio de sesión único. | Una ruta por línea o separadas por comas. Una solicitud coincide si su URL contiene la ruta. |
| Usuarios nuevos | **Crear usuarios en el primer inicio de sesión** | Selecciónelo para crear automáticamente el usuario de Datafor la primera vez que alguien inicia sesión con CAS. | |
| Usuarios nuevos | **Tipo de usuario predeterminado** | Tipo de los usuarios que se crean así, por ejemplo `Creator`. | Solo está disponible si se selecciona **Crear usuarios en el primer inicio de sesión**. |
| Usuarios nuevos | **Rol predeterminado** | Uno o varios roles para los usuarios que se crean así. | Igual que el anterior. |

## 2. Autorizar Datafor en el servidor CAS

CAS solo emite tickets para los servicios que conoce. Añada Datafor al registro de servicios del servidor CAS con un patrón que coincida con la dirección con la que se abre Datafor, por ejemplo `^https?://your-server(:28080)?/datafor/.*`. Si Datafor no está registrado, la página de inicio de sesión de CAS rechaza la solicitud por ser de un servicio no autorizado.

Datafor envía como servicio la dirección solicitada, sin el parámetro `ticket` y con la cadena de consulta tal como la envió el navegador, así que el patrón tiene que admitir cadenas de consulta.

## 3. Guardar y probar

1. Haga clic en **Guardar** en la barra que aparece en la parte inferior al cambiar algo; **Descartar** anula los cambios.
2. Para comprobar la configuración, inicie sesión con CAS en otra sesión del navegador. En CAS no hay botón **Probar conexión**.

- Para dejar de usar CAS, desactive **Activar** y haga clic en **Guardar**. Con **Activar** desactivado, Datafor guarda sin comprobar los campos obligatorios.
- Si al guardar no está seleccionado **Crear usuarios en el primer inicio de sesión**, se borran también **Tipo de usuario predeterminado** y **Rol predeterminado**.

## 4. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| Falla el inicio de sesión con CAS | **URL del servidor CAS**, **URL de inicio de sesión** o **URL de cierre de sesión** incorrecta | Compare las direcciones con las del servidor CAS. |
| CAS indica que el servicio no está autorizado o es desconocido | Datafor no está registrado en el servidor CAS | Añada una entrada de servicio que coincida con la dirección de Datafor (consulte el apartado 2). |
| Los usuarios van y vienen sin fin entre Datafor y la página de inicio de sesión de CAS | Configuración de las sesiones de CAS | Revise los ajustes de sesión del servidor CAS. |
| Una página que debería ser pública pide iniciar sesión, o al revés | Reglas de rutas | Ajuste **Rutas sin inicio de sesión único** y **Rutas con inicio de sesión único**. |
| No se crea el usuario de Datafor en el primer inicio de sesión | **Crear usuarios en el primer inicio de sesión** está desactivado | Selecciónelo, defina **Tipo de usuario predeterminado** y **Rol predeterminado** y guarde. |
