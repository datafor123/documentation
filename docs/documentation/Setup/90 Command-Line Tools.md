---
title: Command-Line Tools
permalink: /documentation/Setup/Command-Line-Tools/
tags:
  - Setup
description: Copy folders of reports between servers from a script with import-export, and write obfuscated passwords for configuration files with encr.
createTime: 2026/12/23 10:00:00
---

# Command-Line Tools

Two scripts in the installation folder `bi-server` are for administrators who work from a shell: `import-export` copies repository folders between servers, and `encr` writes a password in the obfuscated form that configuration files use. On Windows run the `.bat` file, on Linux the `.sh` file. Since 11.00 you can call them from any directory.

For everyday copying the console is easier: tick reports in a folder and use **Download** and **Upload**. Use the script when the copy has to run without anyone, for example every night from a test server to production.

## Copy a folder with import-export

The script talks to a running Datafor server over HTTP, so it can also run on another machine that has the installation folder. Sign in as an administrator.

**1. Export the folder from the source server.** On Linux:

```bash
./import-export.sh --export --url=http://localhost:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public/Sales --file-path=/tmp/sales.zip \
  --charset=UTF-8 --withManifest=true --logfile=/tmp/export.log
```

**2. Import the ZIP file on the target server.** `--path` is the folder that receives the content, so the example puts the folder back under `/public`:

```bash
./import-export.sh --import --url=http://target-server:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public --file-path=/tmp/sales.zip \
  --charset=UTF-8 --overwrite=true --permission=true --logfile=/tmp/import.log
```

On Windows the options are the same; write each command on one line and use `import-export.bat`.

| Option | Use |
| --- | --- |
| `--url` | Address of the server, with `/datafor` at the end |
| `--username`, `--password` | An administrator account |
| `--path` | The repository folder to export, or the folder to import into. **Public** is `/public`. |
| `--file-path` | The ZIP file to write or read |
| `--charset` | Use `UTF-8`, so names in any language survive |
| `--withManifest` | Export only: `true` adds the permissions of files and folders to the ZIP file |
| `--permission` | Import only: `true` applies the permissions from the ZIP file. Users and roles must have the same names on the target server. |
| `--overwrite` | Import only: `true` replaces files that exist |
| `--retainOwnership` | Import only: `true` keeps the owner of each file |
| `--logfile` | Full path of the log file. Read it after the run. |

`--help` lists all options.

What to know before you rely on it:

- **Models and connections are not in the folder.** The export contains what is stored under `--path`. Move analysis models with **Download** and **Upload** on the [Models](/documentation/Model/Managing-Analysis-Models/#upload-and-download) page, and create the data source on the target server first. Otherwise the reports open with errors.
- **It is not a backup.** Users, system settings, subscriptions and uploaded data are not included. Use [Backup and Restore](/documentation/System/backup/), not the script's `--backup` and `--restore` options.
- **The password is on the command line**, so it can end up in the shell history and the process list. Run the script from a protected file, with an account made for this purpose.
- Try the import on a test folder first: with `--overwrite=true` the reports in the target folder are replaced without a question.

## Obfuscate a password with encr

Some configuration files hold passwords as `Encrypted 2be98afc86a…` instead of plain text. To write such a value for a new password:

```bash
./encr.sh -kettle 'new-password'
```

The script prints one line that starts with `Encrypted `. Copy the whole line, with that word and the space after it, over the old value, and restart Datafor.

- Do this only in `repository.conf`, or where the file already has a value that starts with `Encrypted `. Other settings read the text as it is, and the sign-in would fail.
- This hides the password from a passing glance; it does not protect it. Anyone with the value can turn it back into the password, so restrict who can read the file.

Related: [Upgrading Datafor](/documentation/Setup/Upgrading-Datafor/) · [Backup and Restore](/documentation/System/backup/)
