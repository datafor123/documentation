---
source: 980b243b0e
title: JSON Web Token (JWT)
description: Cree y administre tokens de incrustación (JWT), con los que sistemas externos como un ERP o un CRM inician la sesión de sus usuarios en Datafor.
---

# JSON Web Token (JWT)

Con los tokens de incrustación, un sistema externo, como un ERP o un CRM, entrega a Datafor un JSON Web Token firmado, y sus usuarios entran sin escribir una contraseña de Datafor. Cada configuración define cómo lee y verifica Datafor el token y a qué usuario de Datafor corresponde.

## 1. Abrir la lista de tokens de incrustación

Vaya a **Configuraciones › Acceso e integración › Tokens de inserción (JWT)**. La lista muestra:

| Columna | Significado |
| --- | --- |
| **Nombre de configuración** | Haga clic en él para modificar la configuración. |
| **Habilitado** | **Sí** o **No**. |
| **Última modificación** | Hora a la que se guardó por última vez. |
| **Creado por** | Usuario que creó la configuración. |

Con el cuadro de búsqueda situado encima se filtra la lista.

## 2. Crear o modificar un token de incrustación

1. Haga clic en **Nueva configuración de acceso**, a la izquierda de la barra de herramientas de la tabla, o en un **Nombre de configuración** para modificarla (el título del cuadro de diálogo es entonces **Editar** seguido del nombre).
2. Complete los campos que se describen a continuación. Los marcados con * son obligatorios.
3. Haga clic en **Guardar**. Si el nombre ya se usa, aparece *El nombre ya existe*.

**Información básica**

| Campo | Qué indicar | Observaciones |
| --- | --- | --- |
| **Habilitar** | Actívelo para aceptar los tokens de esta configuración. | Mientras está desactivado, los demás campos aparecen atenuados. |
| **Nombre de configuración** * | Nombre único de la configuración, por ejemplo `ERP`. | |
| **Periodo de validez** * | Cuánto duran los tokens que emite el propio Datafor con esta configuración, en días, horas o segundos, por ejemplo 24 horas. | No influye en los tokens que emite el sistema externo: su vencimiento lo decide su claim `exp`. Los tokens personales emitidos con esta configuración duran un año como máximo. |

**Configuración de acceso**

| Campo | Qué indicar | Observaciones |
| --- | --- | --- |
| **Clave de acceso** (Integration key) * | Con **HS256**/**HS384**/**HS512**: el secreto compartido con el que se firman y verifican los tokens. Con los algoritmos **RS*** y **ES***: la **clave pública** del sistema externo, codificada en Base64 (el cuerpo de un PEM `PUBLIC KEY`, sin las líneas `-----BEGIN`/`-----END`). | Mantenga en secreto una clave HS. Con RS*/ES*, la clave privada se queda en el emisor y nunca se escribe aquí. |
| **Algoritmo de firma** * | Algoritmo con el que se firma y verifica el token: **HS256**, **HS384**, **HS512**, **RS256**, **RS384**, **RS512**, **ES256**, **ES384** o **ES512**. | Tiene que coincidir con el del sistema externo. |

**Tokens personales**

| Campo | Qué indicar | Observaciones |
| --- | --- | --- |
| **Permitir crear tokens de acceso personales** | Selecciónelo para que los usuarios con la sesión iniciada creen con esta configuración tokens para clientes de IA. | Consulte [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens). |

**Configuración avanzada › Nuevas cuentas**

| Campo | Qué indicar | Observaciones |
| --- | --- | --- |
| **Crear una cuenta en el primer inicio de sesión** | Selecciónelo para crear automáticamente las cuentas de usuario a partir del token. | Los dos campos siguientes aparecen solo si está seleccionado. |
| **Tipo de usuario de nuevas cuentas** | Tipo de los usuarios que se crean así, por ejemplo `Reader`. | |
| **Roles predeterminados de nuevas cuentas** | Uno o varios roles para los usuarios que se crean así. | Se aplica solo al crear un usuario. Quien ya existe entra con el tipo de usuario y los roles que tiene en Datafor. |

**Configuración avanzada › Asignación de campos de usuario**

| Campo | Qué indicar | Observaciones |
| --- | --- | --- |
| **Campo de cuenta de acceso** * | Campo del token que contiene el nombre de usuario de Datafor, por ejemplo `loginname`. | |
| **Campo del nombre mostrado** | Campo del token que contiene el nombre completo del usuario, por ejemplo `name`. | |
| **Campo de correo electrónico** | Campo del token que contiene la dirección de correo electrónico, por ejemplo `email`. | |

Al modificar una configuración existente con **Habilitar** desactivado, **Guardar** la guarda sin comprobar los campos obligatorios.

![Cuadro de diálogo Nueva configuración de acceso con la Configuración avanzada desplegada: Información básica, Configuración de acceso, Tokens personales, Nuevas cuentas y Asignación de campos de usuario](./images/jwt-new-token.png)

## 3. Enviar un token

El sistema externo firma un JWT cuyo contenido (payload) incluye al menos el claim indicado en **Campo de cuenta de acceso**, con el nombre de inicio de sesión de Datafor como valor. Datafor verifica la firma con la **Clave de acceso** y el **Algoritmo de firma** de cada configuración habilitada. Si el token tiene un claim `exp` y ha vencido, se rechaza; por eso conviene que todos los tokens lleven `exp`.

El token se envía de una de estas dos formas:

- Encabezado HTTP: `Authorization: Bearer your-jwt-token`
- Parámetro `token` añadido a la URL de Datafor que se abre, por ejemplo `?token=your-jwt-token`. Una configuración anterior a la versión 10.00 con otro **Nombre del token** conserva ese nombre; el cuadro de diálogo ya no lo muestra.

Datafor lee primero el encabezado y usa el parámetro de la URL solo si no hay encabezado.

Ejemplo de contenido, con `loginname` en **Campo de cuenta de acceso**, `name` en **Campo del nombre mostrado** y `email` en **Campo de correo electrónico**:

```json
{
  "loginname": "analyst1",
  "name": "Analyst One",
  "email": "analyst1@example.com",
  "exp": 1767225600
}
```

## 4. Eliminar un token de incrustación

Seleccione una o varias configuraciones y haga clic en **Eliminar** en la barra de herramientas, o elija **Eliminar** en el menú de acciones de una fila. Confirme la eliminación; no se puede deshacer.

## 5. Solución de problemas

| Problema | Causa probable | Qué hacer |
| --- | --- | --- |
| Se rechazan los tokens | **Clave de acceso** o **Algoritmo de firma** distintos de los del sistema externo, o **Habilitar** desactivado | Use la misma clave y el mismo algoritmo en los dos lados y active **Habilitar**. |
| No se reconoce al usuario | **Campo de cuenta de acceso** no coincide con el campo del contenido del token | Indique en **Campo de cuenta de acceso** el campo que contiene el nombre de usuario. |
| Los tokens vencen demasiado pronto | En los tokens que emite Datafor, **Periodo de validez** es demasiado corto; en los externos, el emisor pone un `exp` corto | Aumente **Periodo de validez**, o el `exp` que pone el sistema externo. |
| No se crean los usuarios en el primer acceso | **Crear una cuenta en el primer inicio de sesión** está desactivado | Selecciónelo y defina el tipo de usuario y los roles predeterminados. |
| Un usuario existente no recibió los **Roles predeterminados de nuevas cuentas** | Solo se aplican a los usuarios recién creados | Asigne los roles a los usuarios existentes en la página **Usuarios**. |
