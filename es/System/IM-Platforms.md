---
source: 3bda7d837f
title: Plataformas de mensajería
description: Para administradores. Conecte a Datafor aplicaciones de WeCom, DingTalk, Feishu, Slack y Microsoft Teams para iniciar sesión desde la mensajería, sincronizar el directorio, hacer preguntas en el chat y recibir suscripciones y alertas por mensaje directo, y vincule a las personas con sus cuentas de mensajería.
---

# Plataformas de mensajería

En **Configuraciones › Notificaciones › Plataformas de mensajería** se conecta a Datafor una aplicación que usted crea en WeCom, DingTalk, Feishu, Slack o Microsoft Teams. Esta página es para administradores. Lo que hacen las personas en la aplicación se describe en [Usar Datafor en aplicaciones de mensajería](/documentation/System/Using-Datafor-in-IM-Apps/).

Lo que puede hacer una aplicación depende de la plataforma:

| | WeCom | DingTalk | Feishu | Slack | Microsoft Teams |
| --- | --- | --- | --- | --- | --- |
| Mensajes directos de suscripciones y alertas | Sí | Sí | Sí | Sí | Sí |
| Canales que se eligen directamente en suscripciones y alertas | No | No | No | Sí | Sí |
| Abrir Datafor desde la mensajería sin iniciar sesión | Sí | Sí | Sí | No | No |
| Sincronización del directorio | Sí | Sí | Sí | Solo miembros, sin departamentos | Solo miembros, sin departamentos |
| Cuentas vinculadas automáticamente por correo | No | No | No | Sí | Sí |
| Preguntas y comandos de chat | Mensajes directos a la aplicación | Mensajes directos y @ en grupos | Mensajes directos y @ en grupos | Mensajes directos y @ en canales; necesita el App-Level Token | No |
| Datafor tiene que ser accesible desde internet | Sí | Solo en modo Callback | Solo en modo Callback | No | No |

Los robots de grupo y los webhooks que solo publican en un grupo no necesitan una aplicación: son canales de entrega. Consulte [Canales de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

## Antes de empezar

- **Licencia.** Las plataformas de mensajería necesitan una licencia Enterprise o superior. Sin ella, al guardar una aplicación aparece el error *Su licencia no incluye plataformas de mensajería*.
- **Dirección del sitio.** Todas las direcciones que da la página se forman con la **URL del sitio**, de **Configuraciones › Acceso e integración › Dirección del sitio** (consulte [Dirección del sitio](/documentation/System/Site-Address/)). Las páginas de inicio de sesión se abren en los teléfonos y equipos de las personas, que por tanto tienen que poder llegar a esa dirección; en modo Callback tienen que llegar también, desde internet, los servidores de la plataforma. Mientras la dirección del sitio sea `localhost` o una dirección privada, la página muestra una advertencia con **Cambiar dirección del sitio**.
- **Acceso saliente.** El servidor de Datafor llama a la plataforma: `qyapi.weixin.qq.com` (WeCom), `api.dingtalk.com` y `oapi.dingtalk.com` (DingTalk), `open.feishu.cn` (Feishu), `slack.com` (Slack), `login.microsoftonline.com`, `graph.microsoft.com`, `api.botframework.com` y `smba.trafficmanager.net` (Teams). Las conexiones Stream, persistente y Socket Mode son WebSockets salientes a las mismas plataformas.
- **Regla de seguridad.** Al inicio de sesión desde la mensajería, a la página de vinculación de cuentas y a los callbacks de las plataformas se llega sin una sesión de Datafor. La actualización añade esta regla en `pentaho-solutions/system/applicationContext-spring-security.xml`, antes de la regla `\A/plugin/.*\Z`; si al entrar desde la mensajería se acaba en la página de inicio de sesión de Datafor, compruebe que la regla está ahí y reinicie:

  ```xml
  <sec:intercept-url pattern="\A/plugin/datafor-im/api/(sso|callback|bind)/.*\Z" access="Anonymous,Authenticated" />
  ```

- **Servicio de IA.** Para las preguntas en el chat se usa el agente de IA; consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/).

## La página

![Plataformas de mensajería: una tarjeta por plataforma con el número de aplicaciones, correctas y con error; la tabla Aplicaciones contiene WeCom Datafor (Callback), DingTalk Datafor (Stream, Conectado), datafor-slack (Socket Mode, Conectado) y datafor (Microsoft Teams, Solo notificaciones), con Activa, Credenciales, Última sincronización y Vinculados](./images/im-platforms.png)

Las tarjetas indican cuántas aplicaciones hay por plataforma y cuántas tienen credenciales que funcionan. La tabla **Aplicaciones** muestra:

| Columna | Significado |
| --- | --- |
| **Activa** | Al apagar el interruptor, la aplicación queda en pausa: no se envía nada con ella y se cierra su conexión de entrada. Los vínculos y la configuración se conservan. |
| **Credenciales** | Resultado de la última comprobación de credenciales: **Correcto**, **Error**, **Sin comprobar** o **Faltan permisos**, en una aplicación de Slack que funciona pero a la que le falta alguno. Pase el puntero para ver el error y la hora de la comprobación. |
| **Entrante** | Cómo llegan a Datafor los mensajes de la plataforma y el estado de la conexión; consulte [Modo de entrada](#inbound-mode). Pase el puntero para ver la hora del último mensaje recibido. |
| **Última sincronización** | Resultado y hora de la última sincronización del directorio. Al hacer clic se abre **Historial de sincronización**. |
| **Vinculados** | Número de usuarios de Datafor vinculados a una cuenta en esta aplicación. |

El menú ⋮ de una fila contiene **Editar**, **Comprobar credenciales**, **Sincronizar ahora**, **Enviar prueba**, **Historial de sincronización** y **Eliminar**.

## Crear una aplicación

1. Cree la aplicación en la consola de desarrollo o de administración de la plataforma, como se describe más abajo para cada una.
2. En Datafor, haga clic en **Nueva aplicación** y elija la **Plataforma**. No se puede cambiar después de guardar.
3. Escriba un **Nombre**. Es el que ven las personas en los canales de entrega, en **Cómo recibo** y en **Mi cuenta › Cuentas de mensajería vinculadas**. En Slack es además el nombre de la aplicación dentro de Slack.
4. Complete **Credenciales** y después las secciones [Sincronización del directorio](#directory-sync) y [Preguntas](#asking-questions-in-chat).
5. Haga clic en **Guardar**. En WeCom, DingTalk y Feishu, el cuadro de diálogo siguiente enumera las [direcciones para la plataforma](#addresses-to-enter-in-the-platform). Las credenciales de Slack y Teams se comprueban al guardar, y el cuadro de diálogo muestra el resultado.
6. Use **Comprobar credenciales** y **Enviar prueba**, en el menú de la fila, para confirmar que todo funciona; consulte [Comprobar y probar](#check-and-test).

Los secretos se guardan cifrados y se muestran como asteriscos. Al editar una aplicación, deje un secreto como está para conservar su valor.

![Cuadro de diálogo Nueva aplicación con DingTalk seleccionado: Nombre DingTalk Datafor, Activa, Modo de entrada con Stream (recomendado, sin URL pública) o Callback, Client ID (AppKey), Client secret (AppSecret), Código de robot y Agent ID](./images/im-app-new-dingtalk.png)

### WeCom

En la consola de administración de WeCom, cree una aplicación propia en **App Management**. Después indique:

| Campo | Dónde se encuentra |
| --- | --- |
| **Corp ID** | **My Company › Company Information** |
| **Agent ID**, **Secret** | La página de detalles de la aplicación |
| **Token de callback**, **EncodingAESKey de callback** | **Receive Messages › Set API Receiving** de la aplicación, donde se generan los dos. Opcionales: sin ellos, la aplicación solo envía y no se pueden hacer preguntas en WeCom. |

WeCom solo entrega los mensajes por callback, así que la **URL de callback** tiene que ser accesible desde internet. Defina además en la aplicación de WeCom el **Trusted domain** (autorización web), la **App homepage** y, en **Receive Messages**, la **URL de callback**, con los valores de [Direcciones para la plataforma](#addresses-to-enter-in-the-platform). WeCom comprueba el dominio de confianza con un archivo de verificación (`WW_verify_….txt`) que debe estar accesible en la raíz de ese dominio; publíquelo desde el servidor web o el proxy inverso.

Las aplicaciones de WeCom más recientes solo aceptan llamadas a la API desde las direcciones IP de **Enterprise trusted IP**, al final de la página de la aplicación, que se puede completar una vez definido el dominio de confianza o la URL de Receive Messages. Si **Comprobar credenciales** devuelve `60020` (*not allow to access from your ip*), añada la dirección IP que aparece en el error: es la dirección pública de salida del servidor de Datafor.

Las aplicaciones nuevas de WeCom no reciben los números de teléfono ni los correos de los miembros. Busque la coincidencia por **ID de la plataforma = nombre de inicio de sesión**, si los ID de usuario de WeCom son iguales a los nombres de inicio de sesión de Datafor, o deje que cada persona se vincule abriendo la aplicación una vez.

### DingTalk

En la consola de desarrollo de DingTalk (`open-dev.dingtalk.com`), cree una aplicación interna y añádale la función **Robot**. Después indique:

| Campo | Dónde se encuentra |
| --- | --- |
| **Client ID (AppKey)**, **Client secret (AppSecret)** | La página de credenciales de la aplicación |
| **Código de robot** | La página de configuración del robot |
| **Agent ID** | La información básica de la aplicación; opcional |
| **Token de callback**, **EncodingAESKey de callback** | Solo en modo **Callback**: el token y la clave AES de la suscripción a eventos de la aplicación |

El **Modo de entrada** es **Stream** (recomendado: el servidor se conecta a DingTalk y no necesita una dirección pública) o **Callback**. Ponga en DingTalk el mismo modo de recepción de mensajes del robot; si es Callback, indique la **URL de callback**. Ponga también la **URL de inicio de la aplicación** como página de inicio de la aplicación y registre la **URL de redirección** para el inicio de sesión. Conceda a la aplicación permiso para leer el directorio (miembros y departamentos) y para enviar mensajes como el robot, y publique una versión de la aplicación para que los cambios surtan efecto.

### Feishu

En la consola de desarrollo de Feishu (`open.feishu.cn/app`), cree una aplicación personalizada y añádale la función **Bot**. Después indique:

| Campo | Dónde se encuentra |
| --- | --- |
| **App ID**, **App secret** | **Credentials & Basic Info** |
| **Token de verificación**, **Encrypt key** | Solo en modo **Callback**: el cifrado de eventos de la aplicación. **Encrypt key** es opcional. |

El **Modo de entrada** es **Conexión persistente** (recomendado, sin dirección pública) o **Callback**. En la configuración de eventos de la aplicación, elija la conexión persistente o indique la **URL de callback**, y suscríbase al evento de mensajes recibidos. Ponga la **URL de inicio de la aplicación** como página de inicio y añada la **URL de redirección** en la configuración de seguridad. Conceda los permisos para leer el directorio, enviar mensajes y subir imágenes y archivos, y publique una versión de la aplicación.

### Slack

Las aplicaciones de Slack no necesitan una dirección pública: los mensajes entran por Socket Mode, una conexión saliente.

![Cuadro de diálogo Nueva aplicación con Slack seleccionado: tres pasos numerados y el manifiesto con el enlace Copiar; Modo de entrada muestra Solo notificaciones porque todavía no se ha indicado un App-Level Token](./images/im-app-new-slack.png)

1. Escriba primero el **Nombre**: el manifiesto lo usa como nombre de la aplicación en Slack (35 caracteres como máximo).
2. Haga clic en **Copiar** para copiar el manifiesto. En `api.slack.com/apps`, elija **Create New App › From a manifest**, seleccione el espacio de trabajo, péguelo y cree la aplicación. Después instálela en el espacio de trabajo.
3. En la página **OAuth & Permissions** de la aplicación, copie el **Bot User OAuth Token** (empieza por `xoxb-`) en **Bot Token**.
4. Para que se puedan hacer preguntas y usar comandos de chat en Slack, vaya a **Basic Information › App-Level Tokens**, genere un token con el permiso `connections:write` (empieza por `xapp-`) y péguelo en **App-Level Token**. Sin él, el **Modo de entrada** muestra **Solo notificaciones**.
5. Haga clic en **Guardar**. El cuadro de diálogo muestra **Conectado a** *espacio de trabajo* o los permisos que le faltan a la aplicación. Añada en Slack los que falten y vuelva a instalar la aplicación.

El manifiesto solicita `chat:write`, `im:write`, `im:history`, `app_mentions:read`, `files:write`, `users:read`, `users:read.email`, `channels:read`, `groups:read` y `channels:join`. El bot lee únicamente los mensajes directos y los mensajes que lo mencionan.

Una aplicación de Slack sirve para un solo espacio de trabajo; cree una por cada uno.

### Microsoft Teams

La aplicación de Teams solo envía. No responde a mensajes, así que no necesita una dirección pública.

![Cuadro de diálogo Nueva aplicación con Microsoft Teams seleccionado: tres pasos con enlaces a Entra, a Azure Portal y al centro de administración de Teams, y los seis permisos de aplicación de Graph que requieren consentimiento, con el enlace Copiar](./images/im-app-new-teams.png)

1. En el centro de administración de Microsoft Entra, registre una aplicación de inquilino único y cree un secreto de cliente. Añada estos permisos **de aplicación** de Microsoft Graph y conceda el consentimiento de administrador: `TeamsAppInstallation.ReadWriteSelfForUser.All`, `TeamsAppInstallation.ReadWriteSelfForTeam.All`, `AppCatalog.Read.All`, `User.ReadBasic.All`, `Team.ReadBasic.All`, `Channel.ReadBasic.All`.
2. En Azure Portal, cree un recurso **Azure Bot**: elija inquilino único, escriba el identificador de la aplicación del paso 1 y deje vacío el endpoint de mensajería. En **Channels**, habilite **Microsoft Teams**.
3. En Datafor, complete **Id. de inquilino (Id. de directorio)**, **Id. de aplicación (cliente)** y **Secreto de cliente**, y guarde.
4. Haga clic en **Descargar paquete de la aplicación** y suba el archivo zip en el centro de administración de Teams, en **Manage apps › Upload new app**. De vuelta en Datafor, use **Comprobar credenciales**.

La aplicación está lista cuando el editor muestra *El paquete está en el catálogo de su organización; listo para enviar*. Hasta entonces indica lo que falta: los permisos de Graph, el paquete de la aplicación, o el recurso Azure Bot y su canal de Teams.

### Mensajes directos y canales

- **Slack y Teams.** Al guardar una aplicación nueva se crea también su canal de entrega de mensajes directos (**Mensaje directo de Slack** o **Mensaje directo de Teams**), y las personas ya pueden elegirlo en **Cómo recibo**. Con **Permitir que los usuarios elijan canales** (activado de forma predeterminada), todos los que pueden crear suscripciones y alertas eligen los canales públicos de la aplicación en **Enviar a canales**; si se desactiva, solo los administradores. Los canales privados son siempre solo para administradores, y en los de Slack hay que invitar antes al bot. **Destinos**, en el editor, enumera los canales a los que envían las suscripciones y alertas, quién los usa y la última entrega; para dejar de enviar a un canal, desactive o edite esas suscripciones y alertas.
- **WeCom, DingTalk y Feishu.** Cree un canal de entrega de tipo **Mensaje de app WeCom**, **Mensaje de aplicación de DingTalk** o **Mensaje de aplicación de Feishu** y elija la aplicación; consulte [Canales de mensajes directos](/documentation/Subscriptions-and-Alerts/Delivery-Channels/#direct-message-channels).

## Direcciones para la plataforma

En WeCom, DingTalk y Feishu, el cuadro de diálogo que sigue al guardado enumera las direcciones que hay que copiar en la plataforma, con una nota sobre lo demás que hay que configurar en su consola. Al editar la aplicación vuelven a aparecer en **Direcciones para la plataforma**.

![Cuadro de diálogo DingTalk Datafor guardada: Introduzca estas direcciones en la aplicación de la consola de administración de DingTalk, con la URL de callback, la URL de inicio de la aplicación y la URL de redirección, cada una con un icono para copiarla](./images/im-app-saved.png)

| Dirección | Forma | Uso |
| --- | --- | --- |
| **URL de callback** | `<site>plugin/datafor-im/api/callback/<platform>/<app id>` | Adonde la plataforma envía los mensajes. Hace falta en WeCom, y en DingTalk y Feishu en modo Callback. |
| **URL de inicio de la aplicación** | `<site>plugin/datafor-im/api/sso/<platform>/<app id>/start` | La página de inicio de la aplicación en la mensajería. Al abrirla se inicia la sesión de la persona en Datafor; consulte [Cómo se vinculan las personas](#how-people-get-linked). |
| **URL de redirección** | `<site>plugin/datafor-im/api/sso/<platform>/<app id>/callback` | DingTalk y Feishu: regístrela como dirección de redirección del inicio de sesión. |
| **Dominio de confianza** | La dirección del sitio | WeCom: el dominio admitido para el inicio de sesión web. |

`<site>` es la **URL del sitio**. La URL de inicio abre la consola de Datafor; para llegar a otra página, añada `?target=` y una ruta del servidor, por ejemplo `?target=/datafor/biagent` para el agente de IA. Si más adelante cambia la dirección del sitio, actualice también estas direcciones en la plataforma.

## Modo de entrada

La entrada es la vía por la que llegan a Datafor los mensajes que las personas envían a la aplicación. Datafor la necesita para responder preguntas y comandos de chat; para enviar mensajes no hace falta.

| Modo | Plataformas | Cómo funciona |
| --- | --- | --- |
| **Stream** | DingTalk | El servidor mantiene una conexión saliente con DingTalk. No hace falta una dirección pública. |
| **Conexión persistente** | Feishu | Lo mismo con Feishu. |
| **Socket Mode** | Slack | Lo mismo con Slack; necesita el App-Level Token. |
| **Callback** | WeCom (único modo), DingTalk, Feishu | La plataforma envía cada mensaje a la **URL de callback**, que tiene que ser accesible desde internet. |
| **Solo notificaciones** | Teams; Slack sin App-Level Token | No entra ningún mensaje. |

La columna **Entrante** muestra el estado de la conexión: **Conectado**, **Conectando**, **Desconectado** (Datafor vuelve a conectarse por su cuenta), **Desactivado** (la aplicación o la entrada están desactivadas), **Esperando callbacks** o **Error**. Al guardar credenciales nuevas, la conexión se rehace con ellas en el momento, sin reiniciar. En el modo Callback de DingTalk, Datafor comprueba la firma de cada callback y descarta los que no coinciden.

## Sincronización del directorio

La sincronización lee los miembros del directorio de la plataforma y los vincula con usuarios de Datafor. Es opcional: las personas también pueden vincularse por su cuenta, y Slack y Teams vinculan por correo sin ella.

![Secciones Sincronización del directorio y Preguntas del editor de la aplicación: Sincronización programada activada, Diario a las 02:00 en Asia/Shanghai, Orden de coincidencia con Número de móvil y Correo electrónico marcados, Departamentos, Crear usuarios Reader para quien no coincida (inhabilitado porque el ajuste del servidor está desactivado) y Permitir preguntas en el chat](./images/im-app-sync.png)

| Ajuste | Efecto |
| --- | --- |
| **Sincronización programada**, **Programación** | Ejecutan la sincronización cada día, semana o mes, a la hora y en la zona horaria que elija. **Sincronizar ahora**, en el menú de la fila, la ejecuta de inmediato. Cada aplicación ejecuta una sola sincronización a la vez. |
| **Orden de coincidencia** | Marque los campos con los que se busca el usuario de Datafor de cada miembro y arrástrelos para ordenarlos: **Número de móvil** (no se tienen en cuenta el prefijo `+86` ni lo que no sean cifras), **Correo electrónico** (sin distinguir mayúsculas de minúsculas), **ID de empleado** e **ID de la plataforma = nombre de inicio de sesión**. Se prueban en orden y vale el primero que encuentra un usuario. En Slack y Teams solo se ofrecen **Correo electrónico** e **ID de la plataforma = nombre de inicio de sesión**. |
| **Departamentos** | ID de los departamentos de la plataforma que se sincronizan, incluidos sus subdepartamentos; presione Enter después de cada uno. Vacío, se sincronizan todos los departamentos que ve la aplicación, es decir, su ámbito de visibilidad en la plataforma. No se muestra en Slack ni en Teams. |
| **Crear usuarios Reader para quien no coincida** | Crea un usuario de tipo Lector (Reader) por cada miembro sin coincidencia, con el ID de usuario de la plataforma como nombre de inicio de sesión, el nombre y el correo de la plataforma y una contraseña aleatoria. Solo está disponible si está activado **Permitir crear usuarios Reader al sincronizar** en [Ajustes para todas las aplicaciones](#settings-for-all-apps); si no, el interruptor aparece inhabilitado. |
| **Vincular cuentas por correo automáticamente** | Solo en Slack y Teams, activado de forma predeterminada. Datafor vincula a una persona en cuanto la necesita (para enviarle un mensaje o porque ella escribe al bot), si hay exactamente un usuario de Datafor con la misma dirección de correo. En Teams también vale que el correo o el nombre de inicio de sesión de Datafor sea igual al correo o al nombre de inicio de sesión de Microsoft 365. Nunca se vinculan los invitados ni las personas de otros espacios de trabajo o inquilinos. |

Qué cambia una sincronización y qué no:

- El miembro que coincide exactamente con un usuario activo de Datafor queda vinculado, con el origen **Sincronización**.
- El miembro que coincide con varios usuarios, o cuyo usuario ya está vinculado a otra cuenta en esta aplicación, es un **conflicto** y no se vincula.
- Nunca se reemplazan los vínculos hechos por las propias personas (**Autoservicio**) ni por un administrador (**Manual**).
- Si se ha eliminado el usuario de Datafor al que estaba vinculado un miembro, el vínculo se descarta y se vuelve a buscar la coincidencia, o se crea un usuario Lector nuevo si la creación está activada (**Vinculados de nuevo**). El vínculo con un usuario *desactivado* se conserva, y no se crea una segunda cuenta para esa persona.
- **Crear usuarios Reader** no incluye a los invitados y nunca reutiliza un nombre de inicio de sesión que todavía tiene un usuario desactivado.
- Los miembros que ya no están en el directorio, o que la plataforma da por desactivados, se marcan como **Baja**. Conservan sus vínculos, pero no se les envía nada. Si no se pudo leer a todos los miembros (se agotó el tiempo, falló un departamento o se alcanzó el límite de miembros), esa ejecución no marca a nadie como **Baja**, de modo que una lectura incompleta nunca deja a nadie sin mensajes.
- Los números de teléfono y las direcciones de correo de la plataforma se guardan solo como hash.

### Historial de sincronización

**Historial de sincronización**, en el menú de la fila, o un clic en **Última sincronización** muestran las sincronizaciones de la aplicación, de la más reciente a la más antigua, con el disparador, el estado y un resultado que nombra solo lo que ocurrió, por ejemplo *852 miembros: 837 coinciden, 3 creados, 4 sin coincidencia, 2 bajas* (los creados en la ejecución no se cuentan entre los que coinciden) o *852 miembros, todos coinciden*. **Solo ejecuciones con cambios** oculta las que no cambiaron nada. En la lista de aplicaciones, **Última sincronización** muestra el mismo resumen y se pone en naranja si la ejecución dejó miembros sin coincidencia o en conflicto.

![Historial de sincronización de DingTalk Datafor con Solo ejecuciones con cambios: la última ejecución, Completado, 852 miembros: 837 coinciden, 3 creados, 4 sin coincidencia, 2 bajas, expandida con Sin coincidencia (4), lo devuelto por la plataforma (Correo electrónico 812/852, Número de móvil 852/852) y los motivos; Creados (3) con su usuario de Datafor; Vinculados de nuevo (1), Wang Lei de wanglei a wang.lei; Bajas (2), una por No está en el directorio esta vez y otra por Desactivado o de baja en la plataforma; y No incluidos en la coincidencia: 3 invitados](./images/im-sync-history.png)

Expanda una ejecución para ver a quién afectó; solo se muestran las listas que tienen elementos, o *Sin cambios*:

| Lista | Qué muestra |
| --- | --- |
| **Sin coincidencia** | Los miembros para los que no se encontró a nadie, con el **Motivo**: *La plataforma no dio nada que comparar* (no llegó ninguno de los campos de **Orden de coincidencia** de esa persona) o *Ningún usuario activo de Datafor coincide* |
| **Conflictos** | Los miembros que coincidían con varios usuarios, con los usuarios de Datafor candidatos |
| **Creados** | Los usuarios de tipo Lector creados en esta ejecución, con su **Usuario de Datafor** |
| **Vinculados de nuevo** | Los miembros cuyo usuario de Datafor se había eliminado y para los que se buscó otra vez la coincidencia, con el **Usuario anterior** |
| **Bajas** | Los miembros marcados como **Baja** en esta ejecución, con su usuario de Datafor y el motivo: *No está en el directorio esta vez* o *Desactivado o de baja en la plataforma* |

Encima de las listas, *Devuelto por la plataforma: Correo electrónico 812/852, Número de móvil 852/852, ID de empleado 0/852* indica qué campos envió realmente la plataforma. Si no envió el correo ni el teléfono de nadie, la ejecución lo dice de forma directa (*La plataforma no devolvió … de ningún miembro, así que no hubo coincidencias. Revise los permisos de directorio de la aplicación.*). Los invitados y los miembros desactivados en la plataforma se cuentan en *No incluidos en la coincidencia*. Las ejecuciones de Slack y Teams no tienen columna de departamento.

**Completado** significa que la sincronización terminó sin problemas. **Parcial**, que terminó con alguno, por ejemplo un departamento que no se pudo leer o *Se superó el límite de miembros; solo se sincronizaron los primeros …*. **Fallido**, que no se pudo leer el directorio, por ejemplo porque las credenciales ya no funcionan o porque *El servidor se reinició y la sincronización se interrumpió*. Si la plataforma la rechazó por permisos, la ejecución lo concreta: **A la app le faltan permisos** enumera los que hay que conceder (en Feishu, conceda uno y publique una nueva versión de la aplicación), y **Ámbito de contactos insuficiente** significa que el ámbito de visibilidad de la aplicación no abarca los departamentos que se sincronizan. **Conceder permiso** abre la consola de la plataforma, cuando es posible, y **Mensaje original** muestra lo que devolvió la plataforma.

Para resolver un miembro sin coincidencia o un conflicto, complete en Datafor el teléfono, el correo o el ID de empleado del usuario de forma que coincida exactamente uno, vincule a la persona a mano o deje que se vincule ella.

## Preguntas en el chat

Con **Permitir preguntas en el chat** (activado de forma predeterminada; no disponible en Teams) se pueden enviar preguntas a la aplicación. El agente de IA responde a cada una con los permisos de quien pregunta, y la pregunta consume la cuota diaria de IA de esa persona (consulte [Uso y cuotas de la IA](/documentation/AI-Agent/AI-Operations-and-Quotas/)). Si está desactivado, aquí o para todas las aplicaciones en [Ajustes para todas las aplicaciones](#settings-for-all-apps), la aplicación responde que las preguntas de datos no están habilitadas ahí. Los comandos de chat para suscripciones y alertas siguen funcionando.

Para preguntar hacen falta una conexión de entrada que funcione, el servicio de IA y que la persona tenga la cuenta vinculada. En los grupos, la respuesta se publica en el grupo, de modo que todos ven datos calculados con los permisos de quien preguntó; la tarjeta indica de quién son. Lo que ven las personas se describe en [Usar Datafor en aplicaciones de mensajería](/documentation/System/Using-Datafor-in-IM-Apps/#ask-questions).

## Comprobar y probar

- **Comprobar credenciales** pide a la plataforma un token de acceso con las credenciales guardadas; en Slack y Teams comprueba además los permisos y, en Teams, el paquete de la aplicación. Si falla, muestra el código y el mensaje de error de la propia plataforma, que se pueden copiar.
- **Enviar prueba** envía por medio de la aplicación un mensaje directo de prueba a un usuario de Datafor. Escriba el nombre de inicio de sesión (el de usted, de forma predeterminada). El usuario tiene que estar ya vinculado en esta aplicación; si no, la prueba falla con *Este usuario no está vinculado en esta aplicación*.

## Cómo se vinculan las personas

Datafor solo envía mensajes directos a las personas cuyo usuario de Datafor está vinculado a su cuenta en la aplicación. En cada aplicación, una cuenta de la plataforma se vincula a un único usuario de Datafor. El vínculo se hace de una de estas formas, que la columna **Origen** indica:

| Origen | Cómo |
| --- | --- |
| **Sincronización** | La [sincronización del directorio](#directory-sync) o, en Slack y Teams, la coincidencia automática por correo. |
| **Autoservicio** | La persona abre Datafor desde la página de inicio de la aplicación en WeCom, DingTalk o Feishu e inicia sesión una vez en la página de vinculación. Quien no está vinculado y envía un mensaje a la aplicación recibe una respuesta con el botón **Abrir Datafor y vincular**; en Slack, el enlace llega como mensaje directo. |
| **Manual** | Un administrador vincula a la persona en **Usuarios**. |

Para vincular a alguien a mano, abra **Usuarios**, haga clic en ⋮ en la fila del usuario y elija **Cuentas de mensajería**. Elija la **Aplicación**, escriba un nombre para buscar en el directorio de la última sincronización, o indique el ID de usuario de la plataforma, y haga clic en **Vincular**. **Desvincular** elimina el vínculo: el usuario deja de recibir mensajes directos de la aplicación y de iniciar sesión por medio de ella.

![Cuadro de diálogo Cuentas de mensajería de admin: Aplicación WeCom Datafor, ID de la plataforma chenjing, Nombre en la plataforma Chen Jing, Origen Autoservicio, la fecha de actualización, Vincular a otra cuenta de la plataforma con un cuadro de búsqueda y el botón Vincular, y Desvincular](./images/im-user-accounts-dialog.png)

La columna **Cuentas de mensajería** de la lista de usuarios muestra un icono por cada plataforma que tiene una aplicación, en gris si el usuario no está vinculado; pase el puntero por un icono para ver la aplicación y el nombre en la plataforma. Cada persona ve sus propios vínculos, y puede eliminarlos, en **Mi cuenta › Cuentas de mensajería vinculadas**.

## Eliminar una aplicación

**Eliminar** quita la aplicación junto con su inicio de sesión, su historial de sincronización y todos los vínculos de cuentas. No es posible mientras la use un canal de entrega o mientras una suscripción o alerta publique en uno de sus canales; cámbielos o elimínelos antes. Para detener una aplicación solo un tiempo, desactive **Activa**.

La creación, edición y eliminación de aplicaciones, la vinculación y desvinculación de usuarios, las sincronizaciones del directorio y los cambios en los ajustes siguientes pueden quedar en el [registro de auditoría](/documentation/System/Audit-Log/), en el grupo **Plataformas de mensajería**.

## Ajustes para todas las aplicaciones

La sección **Ajustes para todas las aplicaciones**, debajo de la tabla, vale para todas ellas. Los cambios surten efecto al hacer clic en **Guardar**, sin reiniciar.

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| **Recibir mensajes de las aplicaciones IM** | Activado | Desactivado: ninguna aplicación recibe mensajes, así que nadie puede hacer preguntas ni usar comandos de chat. El envío no se ve afectado. |
| **Permitir preguntas en el chat** | Activado | Desactivado: ninguna aplicación responde preguntas, tenga como tenga su propio interruptor. Los comandos de chat siguen funcionando. |
| **Permitir crear usuarios Reader al sincronizar** | Desactivado | Permite activar **Crear usuarios Reader para quien no coincida** en la [sincronización del directorio](#directory-sync) de una aplicación. |
| **Mensajes por persona y minuto** | 10 | Los mensajes que pasan de ese número dentro del minuto reciben la respuesta *Demasiados mensajes, inténtelo más tarde.* |

Los valores predeterminados salen del `settings.xml` del complemento (claves `inbound-enabled`, `ask-enabled`, `auto-create-reader` e `inbound-rate-per-user-minute`). Lo que se guarda aquí tiene prioridad y queda en `settings-override.json`, en la carpeta de salida, por lo que se conserva tras un reinicio. **Restaurar los valores de settings.xml** aparece cuando se ha cambiado alguno y quita esos cambios.

## Ajustes del servidor

El `settings.xml` del complemento, en `pentaho-solutions/system/datafor-im/`, contiene los ajustes que no tienen campo en la página. Para que un cambio surta efecto hay que reiniciar.

| Clave | Valor predeterminado | Significado |
| --- | --- | --- |
| `ask-timeout-seconds` | 120 | Cuánto espera la aplicación una respuesta antes de remitir a Datafor |
| `ask-context-minutes` | 30 | Durante cuánto tiempo una contestación cuenta como seguimiento de la pregunta anterior |
| `agent-url` | vacío | Dirección del agente de IA; vacío, se pasa por la dirección `/ai` del propio Datafor |
| `sync-timeout-minutes` | 30 | Duración máxima de una sincronización del directorio |
| `bind-ticket-minutes` | 10 | Durante cuánto tiempo vale el enlace que lleva de la mensajería a la página de vinculación |
| `send-rate-per-app-minute` | 600 | Mensajes por minuto que envía una aplicación; los demás esperan en cola |
| `public-base-url` | vacío | Prefijo de las direcciones de esta página; vacío, se usa la **URL del sitio**. Defínalo solo si la plataforma tiene que llegar a Datafor por otra dirección. |
| `output-dir` | vacío | Dónde se guardan las aplicaciones, los vínculos y el historial de sincronización; vacío, en `pentaho-solutions/system/datafor-im-output`. Inclúyalo en las copias de seguridad. |

## Solución de problemas

| Síntoma | Causa y solución |
| --- | --- |
| **Credenciales** muestra **Error** | Use **Comprobar credenciales** y lea el error de la plataforma. Suele ser un secreto incorrecto, un secreto que se restableció en la plataforma o, con el error `60020` de WeCom, que falta la dirección IP del servidor en **Enterprise trusted IP** de la aplicación. |
| **Entrante** se queda en **Conectando** o **Desconectado** | El servidor no puede abrir la conexión saliente: revise el acceso de salida y el proxy, si lo hay. En Slack, compruebe que Socket Mode sigue activado en la aplicación y que el App-Level Token es válido. |
| **Esperando callbacks**, pero la aplicación nunca responde | La plataforma no llega a la **URL de callback**. Revise la dirección del sitio y que sea accesible desde internet, y compare el token y la clave con los de la plataforma. |
| Al abrir la aplicación en la mensajería aparece la página de inicio de sesión de Datafor | Falta la regla de seguridad de [Antes de empezar](#before-you-start), o la **URL de inicio de la aplicación** o la **URL de redirección** de la plataforma no corresponden a la dirección del sitio actual. |
| Un destinatario no recibe el mensaje directo | La persona no está vinculada en la aplicación o está marcada como **Baja**. La ejecución de la suscripción muestra el motivo de cada destinatario. Vincúlela o pídale que abra Datafor una vez desde la aplicación. |
| La sincronización encuentra pocas coincidencias en WeCom | La aplicación no recibe los números de teléfono ni los correos; use **ID de la plataforma = nombre de inicio de sesión** o deje que cada persona se vincule. |
| Slack muestra **Faltan permisos** | Añada a la aplicación de Slack los permisos indicados, vuelva a instalarla en el espacio de trabajo y use **Comprobar credenciales**. |

## Temas relacionados

- [Usar Datafor en aplicaciones de mensajería](/documentation/System/Using-Datafor-in-IM-Apps/)
- [Configurar los envíos](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Dirección del sitio](/documentation/System/Site-Address/)
