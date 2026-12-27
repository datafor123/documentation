---
source: c40e2286e0
title: Dirección del sitio
description: Defina la URL del sitio, la única dirección pública del servidor de Datafor. A partir de ella se forman las direcciones de los inquilinos, los enlaces de los mensajes, las aplicaciones de mensajería y la dirección predeterminada del agente de IA.
---

# Dirección del sitio

La **URL del sitio** es la dirección con la que se abre Datafor. Defínala cuando el servidor tenga su nombre de host definitivo, por ejemplo después de ponerlo detrás de un proxy inverso.

Hay una sola para todo el servidor. Esta página la ven únicamente los administradores del inquilino predeterminado; los demás inquilinos usan el valor del servidor, y sus administradores no la ven.

## Definir la URL del sitio

1. Abra **Configuraciones › Acceso e integración › Dirección del sitio**.
2. En **URL del sitio**, escriba la dirección que se usa en el navegador, incluida la ruta `/datafor/`, por ejemplo `https://bi.example.com/datafor/`.
3. Haga clic en **Guardar**.

Si falta la `/` final, Datafor la añade. Mientras no se guarde ningún valor, el campo muestra `fully-qualified-server-url`, de `pentaho-solutions/system/server.properties`, que de fábrica es `http://localhost:28080/datafor/`. El valor se guarda en el repositorio y no hace falta reiniciar. Los que guardaron los inquilinos antes de la versión 10.02 no se tienen en cuenta.

## Dónde se usa

| Dónde | Dirección que se forma con la **URL del sitio** |
| --- | --- |
| Lista de **Multitenencia** | La dirección de cada inquilino: la **URL del sitio** seguida de `t/<tenant id>`, por ejemplo `https://bi.example.com/datafor/t/tenant16`. Consulte [Arquitectura multiinquilino](/documentation/Multi-tenancy/Multi-tenancy/). |
| Agente de IA | Con la **URL pública** vacía en **Configuraciones › Agente de IA › Servicio de IA**, los navegadores llegan al agente de IA en la **URL del sitio** seguida de `ai`, por ejemplo `https://bi.example.com/datafor/ai`. Consulte [Activar las funciones de IA](/documentation/AI-Agent/AI-Feature/). |
| **Plataformas de mensajería** | Las direcciones de callback, de la página de inicio de la aplicación y de redirección que se indican en WeCom, DingTalk y Feishu, por ejemplo `https://bi.example.com/datafor/plugin/datafor-im/api/sso/dingtalk/<app id>/start`; los enlaces de las tarjetas de mensajería y el paquete de la aplicación de Teams. Consulte [Plataformas de mensajería](/documentation/System/IM-Platforms/#addresses-to-enter-in-the-platform). |
| Suscripciones y alertas | Los enlaces **Abrir el informe** y los de los archivos adjuntos de los mensajes; en un inquilino, la **URL del sitio** seguida de `t/<tenant id>/` |
| Enlaces compartidos | Los enlaces que se copian en el cuadro de diálogo del enlace compartido, incluido el código de incrustación |

Con el valor de fábrica, todas estas direcciones apuntan a `localhost` y solo funcionan en el propio servidor. El administrador de un inquilino puede notarlo, por ejemplo, por la advertencia de **Plataformas de mensajería** de que las aplicaciones de mensajería y los teléfonos no llegan a la dirección del sitio. En ese caso, tiene que pedir el cambio al administrador del sistema.

La opción **Dominios de confianza**, que antes estaba en esta página, se configura ahora por inquilino en [Acceso entre orígenes (CORS)](/documentation/System/CORS/#settings).

## Ajuste relacionado en server.properties

`fully-qualified-server-url`, en `server.properties`, es un ajuste aparte que Datafor lee al arrancar. De él toma el inicio de sesión único el protocolo de sus direcciones de retorno, y SAML 2.0 forma con él su URL de ACS (consulte [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)).

Detrás de un proxy inverso, ponga la misma dirección pública en los dos sitios: en el archivo, como se explica en [Implementar Datafor detrás de Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/), y en la **URL del sitio** de esta página.
