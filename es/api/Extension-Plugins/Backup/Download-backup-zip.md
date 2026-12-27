---
source: dd78078957
title: Descargar una copia de seguridad
description: Descarga un paquete de copia de seguridad para conservarlo fuera del servidor.
---
Descarga un paquete de copia de seguridad de la carpeta `backup/` del servidor, por ejemplo para conservarlo en otro lugar.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-backup/api/log/download` |
| Permiso | Administrador |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | query | string | Sí | ID de la copia de seguridad, que devuelve [Obtener el historial de copias de seguridad](/api/Extension%20Plugins/Backup/Query%20backup%20logs/), por ejemplo `Backup_2026.10.10-02.00.00.205+0800`. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/download" \
  --data-urlencode "id=Backup_2026.10.10-02.00.00.205+0800" \
  -o backup.zip
```

Si todo va bien, el cuerpo es el archivo zip, con el nombre `<id>.zip` en `Content-Disposition`.

## Errores

Los errores se devuelven con HTTP 200, como un archivo adjunto de texto sin formato llamado `info.txt`. Compruebe el encabezado `Content-Disposition` antes de guardar el cuerpo.

| Contenido de `info.txt` | Causa |
| --- | --- |
| `no permission` | Quien hace la llamada no es administrador. |
| `<id>.zip not found` | Ninguna copia de seguridad tiene este ID. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
