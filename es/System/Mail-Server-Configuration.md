---
source: d537e9b34f
title: Configuración del servidor de correo
description: Configure el servidor SMTP, el remitente y el cifrado con los que Datafor envía el correo, y pruebe la conexión antes de guardar.
---
# Configuración del servidor de correo

Datafor envía todo su correo por medio del servidor SMTP configurado en la página **Correo electrónico**:

- las suscripciones, las alertas de métricas y las suscripciones a informes paginados que se reciben por correo, y los avisos a sus propietarios cuando falla una ejecución (consulte [Qué son las suscripciones y alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/));
- los códigos de verificación para una contraseña olvidada;
- los códigos de verificación del registro de usuarios, si está permitido que se registren por su cuenta;
- desde la versión 10.03, un aviso al administrador cuando alguien se registra por su cuenta, con el nombre de usuario, el correo y la hora del registro. Se envía a la dirección de la cuenta de administrador del inquilino, en el idioma y la zona horaria de esa cuenta; si la cuenta no tiene dirección de correo, no se envía;
- el resultado de la aprobación de una carga de datos, para el usuario que cargó el archivo.

Sin un servidor de correo que funcione, estos mensajes no se envían. Solo los administradores pueden abrir la página.

## 1. Abrir la página Correo electrónico

Vaya a **Configuraciones › Notificaciones › Correo electrónico**.

<div align="left"><img src="./images/settings-email.png" alt="Página de configuración del correo electrónico" width="80%" /></div>

## 2. Completar la configuración

Todos los campos de **Servidor** y **Remitente** son obligatorios.

| Sección | Campo | Qué indicar | Observaciones |
| --- | --- | --- | --- |
| Servidor | **Servidor SMTP** | Nombre de host del servidor SMTP, por ejemplo `smtp.example.com`. | |
| Servidor | **Puerto** | Puerto SMTP. Valores habituales: `25` (sin cifrar), `465` (SSL), `587` (STARTTLS). | El formulario empieza con `25`. |
| Servidor | **Protocolo** | **SMTP** o **SMTPS**. | Use el que exija su proveedor de correo. |
| Servidor | **Usuario** | Cuenta con la que se inicia sesión en el servidor SMTP. | |
| Servidor | **Contraseña** | Contraseña de esa cuenta. | Algunos proveedores exigen una contraseña de aplicación en lugar de la del buzón. |
| Remitente | **Dirección del remitente** | Dirección que aparece como remitente, normalmente el mismo buzón que **Usuario**. | Debe ser una dirección de correo válida (si no, aparece *El formato del correo electrónico es incorrecto*). |
| Remitente | **Nombre del remitente** | Nombre visible del remitente. | |
| Cifrado | **Usar STARTTLS** | Márquelo para pasar la conexión a cifrada con STARTTLS. | Opcional. |
| Cifrado | **Usar SSL/TLS** | Márquelo para conectar por SSL/TLS. | Opcional. |

## 3. Probar la conexión

Haga clic en **Probar conexión**, al final de los ajustes de **Cifrado**.

- La prueba usa los valores **que hay en ese momento en el formulario**, también los cambios sin guardar, de modo que se pueden probar antes de guardarlos.
- Para que se ejecute, tienen que estar completos todos los campos obligatorios.
- El servidor envía con esos valores un mensaje de prueba a la **Dirección del remitente**. El resultado aparece como **Validación exitosa** o como **Validación fallida**, con el motivo que devuelve el servidor de correo.

## 4. Guardar

Con el primer cambio aparece en la parte inferior una barra con el número de cambios sin guardar y los botones **Descartar** y **Guardar**. Haga clic en **Guardar**; si falta un campo obligatorio, la página se desplaza hasta él. Al salir con cambios sin guardar, Datafor pregunta si quiere seguir editando, descartar los cambios o guardar y salir.

## 5. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| **Validación fallida** con un error de autenticación | El **Usuario** o la **Contraseña** son incorrectos, o el proveedor exige una contraseña de aplicación | Revise la cuenta y genere una contraseña de aplicación si el proveedor las usa. |
| **Validación fallida** con un error de conexión o de tiempo de espera | El **Servidor SMTP** o el **Puerto** son incorrectos, o un firewall bloquea el puerto | Confirme el host y el puerto con su proveedor y permita el tráfico saliente a ese puerto. |
| Errores de SSL/TLS | Las opciones de cifrado no corresponden al puerto | Ajuste **Usar SSL/TLS** o **Usar STARTTLS** y el **Protocolo** a lo que el proveedor exige para ese puerto. |
| Los correos se bloquean o no llegan | Política de seguridad del proveedor | Permita en la cuenta el acceso por SMTP o de terceros, y revise la carpeta de correo no deseado del destinatario. |
