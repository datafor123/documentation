---
source: 4f1be0707a
title: Subir archivos
description: Importa en una carpeta del repositorio un archivo, o un zip exportado de Datafor.
---
Importa en una carpeta del repositorio un archivo, o un archivo zip como los que genera [Descargar carpetas y archivos](/api/Files/Download%20folders%20and%20files/). Los modelos de análisis que contiene el zip se registran como modelos.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/repo/files/import` |
| Permiso | Tipo de usuario Creador o Administrador, y **Editar** sobre la carpeta de destino |
| Tipo de contenido | `multipart/form-data` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `fileUpload` | formulario | archivo | Sí | El archivo o el zip que se importa. |
| `importDir` | formulario | string | No | Ruta de la carpeta de destino. Valor predeterminado: `/public`. |
| `smart` | formulario | boolean | No | Valor predeterminado: `true`, que sobrescribe los archivos existentes, conserva la ACL de los elementos que ya existen y asigna a los nuevos una ACL con **Control total** para quien los sube. Envíe `false` para usar las cuatro opciones siguientes. |
| `overwriteFile` | formulario | boolean | No | Valor predeterminado: `true`. Reemplaza los archivos existentes con el mismo nombre. |
| `applyAclPermissions` | formulario | boolean | No | Valor predeterminado: `false`. Aplica las ACL del manifiesto del zip o de `acl`. |
| `overwriteAclPermissions` | formulario | boolean | No | Valor predeterminado: `false`. Reemplaza la ACL de los elementos existentes. |
| `retainOwnership` | formulario | boolean | No | Valor predeterminado: `true`. Conserva el propietario actual de los elementos existentes. |
| `acl` | formulario | string | No | JSON de la ACL que se aplica a los elementos nuevos cuando `smart` es `false`, con el formato de [Cambiar la ACL de archivos](/api/Files/Change%20acl%20for%20files/). |
| `fileNameOverride` | formulario | string | No | Guarda el archivo con este nombre en lugar del nombre del archivo subido. |
| `charSet` | formulario | string | No | Valor predeterminado: `UTF-8`. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/import" \
  -F "importDir=/public/Sales" \
  -F "fileUpload=@export.zip"
```

```json
{ "success": true }
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `User is not authorized to perform this operation` | Quien hace la llamada tiene un tipo de usuario que no puede subir archivos o no tiene **Editar** sobre `importDir`, o bien `importDir` no es una carpeta existente. |
| `INVALID_MIME_TYPE` | El tipo de archivo no se admite. |
| `invalid acl` (`code` 410) | `acl` no es un JSON válido. |
| `Connection MANAGE permission is required to disable data policies` | El zip contiene un modelo con las políticas de datos desactivadas y quien hace la llamada no puede administrar la conexión de ese modelo. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
