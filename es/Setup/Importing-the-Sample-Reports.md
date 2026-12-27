---
source: 7c81f3e6ed
title: Importar los informes de ejemplo
description: Descargue el paquete de ejemplos de la versión 10.02 e importe sus paneles, informes paginados, modelos y datos en una instalación actualizada.
---

# Importar los informes de ejemplo

Una instalación nueva de la versión 10.02 ya trae los informes de ejemplo en **Público › Samples**. Una actualizada desde una versión anterior no los tiene: hay que descargar el paquete de ejemplos y ejecutar una vez su importador. El paquete incluye los informes junto con los modelos y los datos que necesitan, de modo que cualquiera puede abrirlos de inmediato.

## Descargar

| Archivo | Contenido |
| --- | --- |
| [datafor-samples-10.02.zip](/downloads/datafor-samples-10.02.zip) (1,9 MB) | El importador, `import.bat` e `import.sh`, `import-settings.txt` y un README, además del contenido que se detalla abajo. |

SHA-256: `1542675c123da2c519defb800882b8c648ab6e7694958d0bc7e247b9e14646e3`

Qué se añade:

| | |
| --- | --- |
| **Público › Samples** | 11 paneles (tres de ellos en la subcarpeta **Drill-through Pages**) y 7 informes paginados en **Paginated Reports** |
| Modelos de análisis | Larkwood Retail Sales, Swiftline Global Network, Lifestats, Brightside Online Sales, Halden Group Financials, Kestrel Subscriptions, Halden Group Income Statement, Halden Group Balance Sheet |
| Conjuntos de datos de archivo | Larkwood Retail Demo, Swiftline Global Demo, Lifestats Sample, Brightside Online Sample, Halden Financials Sample, Kestrel Churn Sample, Halden Income Statement Sample, Halden Balance Sheet Sample |

Todas las empresas y personas de los datos son ficticias. El paquete no contiene los ejemplos de foodmart ni modifica `workshop-model`.

## Antes de importar

- **Actualice primero a la versión 10.02** y compruebe que Datafor está en marcha y que puede iniciar sesión. Consulte [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/). En una versión anterior, el importador lo advierte y se detiene sin cambiar nada.
- **Cuenta de administrador.** Para importar en un inquilino, use un administrador de ese inquilino y anote el ID del inquilino.
- **Dónde ejecutarlo.** El importador se comunica con Datafor por HTTP, así que el servidor no necesita acceso a internet. Ejecútelo en el propio servidor de Datafor, con el Java incluido. En Windows, el importador lo encuentra solo (`bi-server\jre`); en Linux está en `bi-server/java`, donde el importador no lo busca, así que hay que definir `DATAFOR_JAVA` como se indica en el paso 2 de más abajo. En otro equipo que tenga acceso al servidor necesita Java 8 o posterior en el `PATH`, o en `DATAFOR_JAVA` (la ruta completa del programa `java`).

## Importar

1. Descomprima el paquete, por ejemplo en el servidor.
2. Inicie el importador:
   - **Windows:** haga doble clic en `import.bat`, o ejecútelo en el símbolo del sistema.
   - **Linux:** en la carpeta descomprimida, ejecute lo siguiente. Si Datafor está instalado en otro lugar, cambie `/opt/bi-server`. Los demás comandos `sh import.sh` de esta página necesitan la misma variable `DATAFOR_JAVA`.

     ```bash
     export DATAFOR_JAVA=/opt/bi-server/java/bin/java
     sh import.sh
     ```

3. Responda a las preguntas. Con Enter se acepta el valor que aparece entre corchetes.

   | Pregunta | Qué indicar |
   | --- | --- |
   | Dirección del servidor | La dirección con la que abre Datafor; de forma predeterminada, `http://localhost:28080/datafor` |
   | Cuenta de administrador | De forma predeterminada, `admin` |
   | ID del inquilino | Vacío para el inquilino predeterminado |
   | Contraseña | La del administrador (no se ve mientras la escribe) |

4. El importador inicia sesión, comprueba el servidor, enumera lo que va a hacer y pregunta `Continue? [Y/n]`. Presione Enter.

   ```text
   To import:
     File datasets 8
     Models        8
     Reports       18  -> /public/Samples
     Into the default tenant only; other tenants are not affected.
   Continue? [Y/n]:
   ```

5. Importa los conjuntos de datos, después los modelos y después los informes. Al final comprueba cada elemento: los modelos tienen que responder a una consulta y los informes paginados tienen que generarse. La última línea dice `Done: 44 succeeded, 0 skipped, 0 failed.` En la carpeta del paquete queda un registro, `import-<date>-<time>.log`.

Los mensajes aparecen en el idioma del equipo en el que se ejecuta; para elegirlo, añada `--lang en` o `--lang zh`.

## Después de importar

- **Inicio.** **Informes de ejemplo** muestra ahora informes de **Público › Samples**, con **Ver todo**. Cuáles son los cinco que se ven depende del orden en que se importaron; para poner un informe el primero, ábralo y guárdelo de nuevo. Las portadas de los paneles aparecen la primera vez que Inicio las muestra, y para generarlas hace falta el servicio de renderizado. Si en [Marca blanca](/documentation/Console/Branding/#cards-saved-in-an-earlier-version) quedan tarjetas de informes guardadas, Inicio sigue mostrando esas tarjetas. Consulte [Informes de ejemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).
- **Permisos.** **Público › Samples** es de solo lectura para los usuarios con la sesión iniciada, y los administradores pueden editarlo todo. Los 8 modelos y las conexiones de base de datos de los 8 conjuntos de datos son de solo lectura para los tipos de usuario **SYS_Reader** y **SYS_Creator** y los administradores pueden editarlos por completo, igual que la conexión foodmart integrada. Así, quienes no son administradores pueden abrir los ejemplos, pero no cambiarlos ni eliminarlos.
- **Inquilinos.** Los ejemplos se añaden al inquilino de la cuenta con la que inicia sesión. Los demás no cambian y conservan su página de inicio como estaba.

## Volver a ejecutarlo

El importador se puede ejecutar otra vez sin riesgo: omite los conjuntos de datos, modelos e informes que ya existen y repite la comprobación final. Además, vuelve a dejar los modelos y conexiones de ejemplo existentes en solo lectura para SYS_Reader y SYS_Creator.

| Situación | Qué ocurre |
| --- | --- |
| Algún elemento ya existe | Se omite. Para reemplazarlo, añada `--overwrite`: los conjuntos de datos se vacían y se cargan de nuevo, y los modelos e informes toman el contenido del paquete. El importador enumera todo lo que va a reemplazar y continúa solo si escribe `yes`. |
| **Público › Samples** ya existe y contiene informes suyos | El importador los enumera y pregunta `Put the samples into this folder anyway? [y/N]`. Sus informes no cambian y la carpeta conserva sus permisos, pero Inicio muestra los cinco informes de la carpeta modificados más recientemente, por lo que después pueden aparecer ejemplos. |

## Opciones

| Opción | Para qué sirve |
| --- | --- |
| `--url ADDRESS` | Dirección del servidor |
| `--user ACCOUNT` | Cuenta de administrador |
| `--tenant TENANT_ID` | Inquilino en el que se importa |
| `--overwrite` | Reemplaza los conjuntos de datos, modelos e informes que ya existen, incluidos sus datos |
| `--yes` | No pide ninguna confirmación |
| `--lang zh` o `--lang en` | Idioma de los mensajes |
| `--help` | Muestra las opciones |

La contraseña también se puede indicar en la variable de entorno `DATAFOR_PASSWORD`. Por ejemplo, para una ejecución desatendida en Linux:

```bash
DATAFOR_PASSWORD='…' sh import.sh --url http://localhost:28080/datafor --user admin --yes
```

**Archivo de configuración.** Para no escribir cada vez la dirección, la cuenta y el inquilino, complételos en `import-settings.txt`, en la carpeta del paquete (`url`, `user`, `tenant` y, si quiere, `overwrite`, `yes` y `lang`). Con `url` definido, el importador pregunta solo la contraseña. Las opciones de la línea de comandos tienen prioridad sobre el archivo. No escriba la contraseña en él.

## Inquilinos y template0

El nombre de un conjunto de datos de archivo es único en todo el servidor, para todos los inquilinos. Por eso los ejemplos solo se pueden importar en un inquilino ordinario por servidor; en un segundo inquilino, la importación se detiene con `this dataset name is already used by another tenant on this server` antes de añadir ningún informe.

La excepción es **template0**, la plantilla con la que se crean los inquilinos nuevos. Importe en ella con la cuenta de administrador de template0:

```bash
sh import.sh --user admin-/pentaho/template0 --tenant template0
```

template0 recibe su propia copia de los conjuntos de datos, cuyos nombres terminan en ` Template` (por ejemplo, *Larkwood Retail Demo Template*), y sus modelos se conectan a esa copia. No importa si el inquilino predeterminado ya tiene los ejemplos. Los inquilinos que se creen después a partir de template0 reciben también los ejemplos, los modelos y las conexiones, y leen los datos de la copia de template0. Los que ya existen no cambian.

## Solución de problemas

| Mensaje | Qué hacer |
| --- | --- |
| `This server runs an older Datafor; the samples need Datafor 10.02 or later.` | Actualice primero. En el servidor no cambia nada. |
| `Cannot reach <address>` | Compruebe la dirección y que Datafor está en marcha. Desde otro equipo, compruebe que el puerto está abierto. |
| `This address is not a Datafor server` | En la dirección responde algo que no es Datafor. Incluya la ruta `/datafor`. |
| `Sign-in failed. Check the account, password and tenant ID.` | Compruebe los tres datos. Un administrador de inquilino debe indicar el ID del inquilino. |
| `This account is not an administrator.` | Use una cuenta de administrador. |
| `Java was not found. Enter the Datafor bi-server folder` | **Windows:** escriba la carpeta que contiene `jre`, por ejemplo `D:\datafor-server\bi-server`. **Linux:** escribir la carpeta no sirve, porque Java está en `java` y no en `jre`. Ponga en `DATAFOR_JAVA` la ruta completa de `java`, por ejemplo `/opt/bi-server/java/bin/java`, y ejecútelo de nuevo. |
| `[NOTE] … read access for SYS_Reader and SYS_Creator could not be added to its database connection …` | El conjunto de datos queda importado, pero solo los administradores pueden abrir los ejemplos que dependen de él. Conceda a **SYS_Reader** y **SYS_Creator** acceso de lectura a la conexión de base de datos que nombra el mensaje. |
| `[NOTE] … the model's permissions could not be set …` | El modelo queda importado con los permisos que hereda. Defínalos usted: lectura para **SYS_Reader** y **SYS_Creator**, control total para **Administrator**, sin herencia. |
| `[FAIL] Model query failed` o `Paginated report does not render` | Abra el registro de la carpeta del paquete, que contiene la respuesta del servidor. Corrija la causa y ejecute de nuevo el importador: lo ya importado se omite. |

## Quitar los ejemplos

1. Elimine en la consola la carpeta **Público › Samples**.
2. Elimine los 8 modelos de análisis y, después, los 8 conjuntos de datos de archivo que se enumeran en [Descargar](#download). En template0, los nombres de los conjuntos de datos terminan en ` Template`.
