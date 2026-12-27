---
source: b15ef2994d
title: Listar os backups feitos
description: Lista os backups que já foram feitos, com o status e o conteúdo de cada um.
---

Lista os backups de **Histórico de backups**: agendados, manuais e enviados.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-backup/api/log/query` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | form | string | Não | Só este backup. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "Backup_2026.10.10-02.00.00.205+0800",
      "backupid": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "status": "1",
      "add_by": "admin",
      "add_time": "2026-10-10 02:00:00.207",
      "update_time": "2026-10-10 02:03:41.118"
    }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `id` | ID do backup, que é também o nome do arquivo zip. Use-o em [Baixar um pacote de backup](/api/Extension%20Plugins/Backup/Download%20backup%20zip/). |
| `backupid` | ID do agendamento que fez o backup, obtido em [Listar os agendamentos de backup](/api/Extension%20Plugins/Backup/Query%20backup%20configs/). |
| `status` | `0`: em execução; `1`: concluído; `2`: falhou (nesse caso, o motivo está em `msg`). |
| `config` | Conteúdo do backup: `db` é **Conteúdo e configurações**, `upload` é **Arquivos de dados enviados** e `file` é **Arquivos do programa**. |

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | Quem faz a chamada não é administrador. |

Veja também: [Backup e restauração](/documentation/System/backup/)
