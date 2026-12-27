---
source: f1ade171de
title: Licencia y activación
description: Instale y renueve una licencia de Datafor, administre las plazas, complete el registro de la licencia con o sin conexión y resuelva los cambios de servidor y los problemas de licencia.
---

# Licencia y activación

Esta guía trata de las licencias V2. Cada instalación de Datafor tiene la suya, y los administradores la gestionan en **Configuraciones › General › Licencia**.

## 1. El estado, de un vistazo

| Estado | Qué significa y qué hacer |
| --- | --- |
| **Válido** | Use Datafor dentro de las funciones y la capacidad de la licencia. |
| **Válido (requiere atención)** | Lea el motivo en la página y actúe antes de la fecha límite que se muestra. |
| **Período de gracia** | Los informes existentes, las consultas y las exportaciones correspondientes siguen disponibles. No se pueden añadir usuarios que ocupen plaza, activar más usuarios de IA ni crear inquilinos. Renueve la licencia, complete el registro o actualice la licencia antes de la fecha límite. |
| **Restringido** | Las operaciones de negocio sujetas a licencia, como los informes, las consultas y las exportaciones, están restringidas. Los administradores pueden seguir iniciando sesión, desactivar usuarios y administrar la licencia. |

Mire el motivo que aparece debajo del estado: una licencia vencida, un registro atrasado, un exceso de usuarios y un cambio de máquina se resuelven de forma distinta.

## 2. Activar un servidor

1. En la página de la licencia de la instalación que quiere activar, haga clic en **Obtener código de máquina** y copie el código completo.
2. Envíelo a Datafor e indique la edición, el número de usuarios y el plazo que necesita, y si el servidor tiene acceso a internet.
3. Haga clic en **Subir su licencia** y seleccione el archivo `.lic` que reciba. Si tiene una cuenta en el portal de licencias, también puede descargarlo de ahí.
4. Compruebe el número de licencia, las funciones, la capacidad, la fecha de vencimiento y el modo de registro. Si hace falta registrarse, hágalo como se explica en el apartado 6.

Obtenga el código de máquina en la propia instalación de destino y no modifique el archivo de licencia.

Una instalación nueva tiene una prueba de 90 días con 5 plazas de creador. Los administradores ocupan plazas de creador: cuéntelos al elegir la capacidad.

## 3. Renovar o cambiar la capacidad

Envíe a Datafor el número de licencia y el plazo, las plazas o las funciones que quiere cambiar. Descargue el archivo actualizado y súbalo. Un registro correcto, automático o manual, también puede instalar una revisión actualizada de la misma licencia.

Después, compruebe en la página de la licencia la nueva fecha de vencimiento, la capacidad y la revisión. La revisión identifica cada actualización de una misma licencia; una más antigua no puede reemplazar a la instalada.

### Vencimiento

Las fechas de la licencia usan **UTC+8 (hora de Pekín)**. La licencia es válida durante todo el día de vencimiento y vence a las 00:00 del día siguiente. El periodo de gracia predeterminado es de 15 días; guíese por la fecha límite que muestra la página de la licencia. Sin periodo de gracia, o cuando termina, las operaciones de negocio quedan restringidas.

Preste atención a los avisos del producto y a los correos. Renovar la licencia y renovar el arrendamiento son cosas distintas: registrarse no alarga el plazo contratado, y renovar la licencia no evita tener que registrarse.

<a id="4-moving-to-another-server"></a>

## 4. Cambiar de servidor

| Operación | Qué hacer con la licencia |
| --- | --- |
| Llevar informes y otro contenido de negocio | Use la función de migración de contenido de Datafor. La instalación de destino usa su propia licencia. |
| Reemplazar un servidor | Envíe a Datafor el número de la licencia actual y el código de máquina del servidor nuevo para transferirla. Instale el archivo actualizado en el servidor nuevo y detenga la instalación antigua en el momento acordado para el cambio. |
| Añadir una instalación de producción o de pruebas | Envíe el código de máquina de cada instalación y acuerde una licencia para cada una. |
| Restaurar una copia de seguridad | Detenga la instancia que se va a reemplazar. Si restaura en otra máquina, pregunte a Datafor si hace falta transferir la licencia. |

Al reinstalar o volver a crear contenedores, conserve el almacenamiento persistente del repositorio del sistema y de los datos de la implementación. Compruebe después el estado de la licencia y el resultado del registro. Si la máquina no coincide o el registro da un error, envíe al soporte de Datafor el código de máquina actual y el mensaje.

Los pasos concretos están en [Copia de seguridad y restauración](/documentation/System/backup/) y en [Implementar Datafor con Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).

## 5. Plazas y funciones

| Elemento | Cómo se cuenta |
| --- | --- |
| Plazas de creador | Cuentas activas de Creador y de administrador. |
| Plazas de lector | Cuentas activas de Lector. Los lectores pueden usar plazas de creador libres. |
| Plazas de IA | Cuentas activas con **Activar AI Agent** activado. Cada una ocupa además su plaza de creador o de lector. |
| Inquilinos | No cuentan el inquilino predeterminado ni el inquilino de plantilla del sistema. |
| Funciones | La incrustación, la marca blanca, la arquitectura multiinquilino y la IA dependen de las funciones que figuran en la licencia. |

Las plazas cuentan cuentas activas, no sesiones simultáneas. Para liberar plazas, desactive las cuentas que no se usen. Las plazas de IA no fijan ninguna cantidad de solicitudes ni de tokens.

Datafor rechaza la creación, la activación o la importación de usuarios y los cambios de tipo de usuario que superen el límite de plazas. Después de una operación por lotes, revise la lista de elementos fallidos. La administración de cuentas se explica en [Usuarios y tipos de usuario](/documentation/System/Users/).

**Superar la capacidad de creadores o de lectores restringe de inmediato las operaciones de negocio, sin un periodo de gracia adicional.** Las cuentas y los datos se conservan. Los administradores pueden desactivar las cuentas sobrantes o subir una licencia con plazas suficientes. Por ejemplo, si un servidor tiene 5 cuentas activas de Creador y recibe una licencia para 1, hay que desactivar 4 cuentas o ampliar la capacidad.

Antes de pasar de la prueba a una licencia de pago, o de reducir la capacidad, revise las cuentas activas y reserve plazas de creador para los administradores.

### Instalaciones multiinquilino

Los usuarios tienen que caber en la capacidad total de la instalación y en la cuota de su inquilino. La suma de las cuotas de creadores de los inquilinos no puede superar la capacidad de creadores de la licencia; lo mismo vale para las cuotas de lectores.

Un inquilino nuevo necesita una plaza de creador para su primer administrador. Los administradores activos del inquilino predeterminado y del de plantilla también cuentan en el total de la instalación.

Si el exceso de usuarios es el único motivo de la restricción, los administradores autorizados pueden seguir ajustando las cuotas de los inquilinos existentes y desactivando usuarios. Mientras dure la restricción no pueden crear inquilinos.

## 6. Registro de la licencia

Con el registro (check-in) se confirma que la instalación está autorizada. El **arrendamiento** (lease) es el periodo de validez que da un registro correcto; hay que volver a registrarse antes de que venza.

| Modo habitual | Cómo registrarse | Arrendamiento predeterminado |
| --- | --- | --- |
| **Registro obligatorio** | El servidor lo intenta automáticamente cada 24 horas. También se puede hacer a mano. | 30 días |
| **Registro manual sin conexión** | Un administrador se registra a mano. El servidor no contacta con el portal automáticamente. | 180 días |

Guíese por el modo, la fecha límite del arrendamiento y el periodo de gracia que muestra la página de la licencia. Una instalación que requiere registro queda restringida cuando terminan el arrendamiento y el periodo de gracia, si lo hay.

### Desde el servidor

Para el registro automático, permita el acceso HTTPS de salida a la dirección del portal que muestra la página de la licencia. Haga clic en **Registrarse ahora** y compruebe que cambian **Último registro** y **Arrendamiento válido hasta**. El registro de la licencia no necesita ningún puerto de entrada.

Si falló el último registro en línea, el estado es **Válido (requiere atención)** con *El último registro en línea falló*, y los detalles de la licencia muestran **Último error**. Las dos causas más comunes se explican en lenguaje llano; con **Detalles** se ve el mensaje original del servidor, para el soporte:

<div align="left"><img src="./images/license-last-error.png" alt="Detalles de la licencia: modo de registro Registro obligatorio, Último registro, Arrendamiento válido hasta y Último error, que explica que no se pudo verificar el certificado de seguridad del portal de licencias, con Detalles" width="778px" /></div>

- *El servidor no puede acceder al portal de licencias.* La configuración de DNS, del firewall o del proxy impide que el servidor llegue al portal. Corrija la ruta de red o regístrese a mano.
- *No se pudo verificar el certificado de seguridad del portal de licencias.* Normalmente, el servidor está detrás de un proxy que inspecciona el tráfico HTTPS o su almacén de confianza de Java está desactualizado. Añada el certificado raíz del proxy al almacén de confianza de Java del servidor de Datafor o regístrese a mano.

Los demás errores, como un rechazo del portal, se muestran tal como los devolvió el portal.

### Desde el navegador de un administrador

Si el servidor no llega al portal pero su equipo sí, haga clic en **¿El servidor no puede acceder al portal? Regístrese manualmente** y después en **Registrarse desde este navegador**. Compruebe que el registro fue correcto y que cambió la fecha límite del arrendamiento. Si el navegador tampoco llega al portal, Datafor lo indica; use entonces un código de registro. En el modo **Registro manual sin conexión**, los controles del registro manual ya están desplegados.

### Desde otro dispositivo con acceso a internet

1. Abra los controles del registro manual y haga clic en **Generar código de registro**. Copie el código completo.
2. En un dispositivo con acceso a internet, abra la dirección de canje del portal que indica la página. Envíe el código y copie el **código de arrendamiento** que devuelve.
3. Vuelva a la instalación que generó la solicitud. Pegue el resultado en **Enviar código de arrendamiento** y envíelo.
4. Compruebe que el registro fue correcto y que cambió la fecha límite del arrendamiento.

Un código de registro es válido durante 30 días. Si genera otro, use solo el último y su respuesta. Genere uno nuevo también después de reemplazar la licencia.

Registrarse a mano no cambia el modo de la licencia ni la duración del arrendamiento. Para un uso continuado sin conexión, pida a Datafor que configure **Registro manual sin conexión** y encargue a un administrador que renueve el arrendamiento antes de cada fecha límite.

El registro de la licencia envía datos de la implementación y de la autorización, y cifras de uso. No envía el contenido de los informes ni los resultados de las consultas.

## 7. Actualizar desde una versión anterior

Antes de actualizar, acuerde con Datafor una licencia V2. Tras la actualización del software, obtenga el nuevo código de máquina, solicite el archivo V2 y súbalo.

Una licencia V1 antigua tiene un **periodo de transición de 14 días** en el software nuevo. Guíese por la fecha límite de la página de la licencia. Durante ese periodo rigen las restricciones del periodo de gracia; después, las operaciones de negocio quedan restringidas. Que el archivo antiguo tenga una fecha de vencimiento posterior no alarga la transición, y un exceso de usuarios sigue causando la restricción inmediata.

Los servidores antiguos que no se han actualizado no pueden usar archivos V2. Planifique a la vez la actualización del software y el cambio de licencia.

## 8. Solución de problemas

| Mensaje o síntoma | Qué hacer |
| --- | --- |
| Licencia o arrendamiento vencidos | Mire las dos fechas límite. Renueve la licencia o regístrese, según el caso. |
| Se superó el límite de plazas | Desactive las cuentas sobrantes o amplíe la capacidad. Cuente a los administradores entre los creadores. |
| La licencia está vinculada a otra implementación o la máquina no coincide | Compruebe que seleccionó el archivo correcto. Envíe al soporte el código de máquina actual e indique si hubo hace poco una migración o cambios de hardware. |
| **Último error**: el servidor no puede acceder al portal de licencias | Revise la configuración de DNS, firewall y proxy del servidor, o regístrese a mano (apartado 6). |
| **Último error**: no se pudo verificar el certificado de seguridad del portal | Añada el certificado raíz del proxy que inspecciona el tráfico HTTPS al almacén de confianza de Java del servidor, o regístrese a mano. |
| Conflicto de registro | Envíe al soporte el mensaje de la página y los cambios recientes en la implementación. |
| Revisión de licencia más antigua | Descargue el archivo más reciente de esa licencia. |
| Archivo no válido, error de firma o producto que no coincide | Descargue de nuevo el archivo correcto, sin modificarlo. Si se sigue rechazando, contacte con el soporte. |
| La licencia antigua ya no se acepta | Obtenga el nuevo código de máquina, solicite un archivo V2 y súbalo. |
| Error del reloj del servidor | Corrija el reloj del sistema y la sincronización de la hora. Si el error continúa, contacte con el soporte. |
| Acceso a la IA denegado | Compruebe la función de IA en la licencia, la opción **Activar AI Agent** del usuario y el estado de la licencia. |

Al contactar con el soporte, incluya una captura de la página de la licencia, el número de licencia y los cambios recientes en el entorno.
