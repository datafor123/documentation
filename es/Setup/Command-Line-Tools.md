---
source: dbf787e9ba
title: Herramientas de línea de comandos
description: Copie carpetas de informes de un servidor a otro desde un script con import-export y escriba con encr contraseñas ofuscadas para los archivos de configuración.
---

# Herramientas de línea de comandos

En la carpeta de instalación `bi-server` hay dos scripts para los administradores que trabajan desde la línea de comandos: `import-export` copia carpetas del repositorio de un servidor a otro, y `encr` escribe una contraseña en la forma ofuscada que usan los archivos de configuración. En Windows ejecute el archivo `.bat`; en Linux, el `.sh`. Desde la versión 11.00 se pueden llamar desde cualquier carpeta.

Para las copias del día a día es más cómoda la consola: marque los informes en una carpeta y use **Descargar** y **Subir**. El script sirve cuando la copia tiene que hacerse sin intervención de nadie, por ejemplo cada noche de un servidor de pruebas al de producción.

## Copiar una carpeta con import-export

El script se comunica por HTTP con un servidor de Datafor en marcha, así que también se puede ejecutar en otro equipo que tenga la carpeta de instalación. Use una cuenta de administrador.

**1. Exporte la carpeta desde el servidor de origen.** En Linux:

```bash
./import-export.sh --export --url=http://localhost:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public/Sales --file-path=/tmp/sales.zip \
  --charset=UTF-8 --withManifest=true --logfile=/tmp/export.log
```

**2. Importe el archivo ZIP en el servidor de destino.** `--path` es la carpeta que recibe el contenido, de modo que el ejemplo vuelve a colocar la carpeta debajo de `/public`:

```bash
./import-export.sh --import --url=http://target-server:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public --file-path=/tmp/sales.zip \
  --charset=UTF-8 --overwrite=true --permission=true --logfile=/tmp/import.log
```

En Windows las opciones son las mismas: escriba cada comando en una sola línea y use `import-export.bat`.

| Opción | Para qué sirve |
| --- | --- |
| `--url` | Dirección del servidor, terminada en `/datafor` |
| `--username`, `--password` | Una cuenta de administrador |
| `--path` | Carpeta del repositorio que se exporta, o carpeta en la que se importa. **Público** es `/public`. |
| `--file-path` | Archivo ZIP que se escribe o se lee |
| `--charset` | Use `UTF-8` para conservar los nombres en cualquier idioma |
| `--withManifest` | Solo al exportar: con `true`, el ZIP incluye los permisos de archivos y carpetas |
| `--permission` | Solo al importar: con `true`, se aplican los permisos del ZIP. Los usuarios y los roles deben llamarse igual en el servidor de destino. |
| `--overwrite` | Solo al importar: con `true`, se reemplazan los archivos que ya existen |
| `--retainOwnership` | Solo al importar: con `true`, cada archivo conserva su propietario |
| `--logfile` | Ruta completa del archivo de registro. Léalo después de cada ejecución. |

`--help` muestra todas las opciones.

Antes de confiar en el script conviene saber:

- **Los modelos y las conexiones no están en la carpeta.** Solo se exporta lo que hay guardado debajo de `--path`. Los modelos de análisis se pasan con **Descargar** y **Subir** en la página [Modelos](/documentation/Model/Managing-Analysis-Models/#upload-and-download), después de crear la fuente de datos en el servidor de destino. De lo contrario, los informes se abren con errores.
- **No es una copia de seguridad.** No incluye los usuarios, la configuración del sistema, las suscripciones ni los datos cargados. Use para ello [Copia de seguridad y restauración](/documentation/System/backup/), no las opciones `--backup` y `--restore` del script.
- **La contraseña va en la línea de comandos**, por lo que puede quedar en el historial del shell y en la lista de procesos. Ejecute el script desde un archivo protegido y con una cuenta creada para este fin.
- Pruebe primero la importación en una carpeta de prueba: con `--overwrite=true`, los informes de la carpeta de destino se reemplazan sin preguntar.

## Ofuscar una contraseña con encr

Algunos archivos de configuración guardan las contraseñas como `Encrypted 2be98afc86a…` en lugar de texto sin cifrar. Para obtener ese valor a partir de una contraseña nueva:

```bash
./encr.sh -kettle 'new-password'
```

El script muestra una línea que empieza por `Encrypted `. Sustituya el valor antiguo por la línea entera, con esa palabra y el espacio que la sigue, y reinicie Datafor.

- Hágalo solo en `repository.conf` o donde el archivo ya tenga un valor que empiece por `Encrypted `. Otros ajustes leen el texto tal cual, y el inicio de sesión fallaría.
- Así la contraseña no queda a la vista, pero tampoco está protegida: quien tenga el valor puede volver a obtenerla. Limite quién puede leer el archivo.

Ver también: [Actualizar Datafor](/documentation/Setup/Upgrading-Datafor/) · [Copia de seguridad y restauración](/documentation/System/backup/)
