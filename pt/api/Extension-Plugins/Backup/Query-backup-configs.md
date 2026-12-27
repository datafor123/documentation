---
source: f0124558e7
title: Listar os agendamentos de backup
description: Lista os agendamentos de backup, com o conteúdo, a frequência e a próxima execução de cada um.
---

Lista os agendamentos de backup que aparecem em **Agendamentos**, na página Backup e restauração, com a hora da próxima execução.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-backup/api/query` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | form | string | Não | Só este agendamento. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "enable": "1",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "cron": "{\"complexJobTrigger\":{\"uiPassParam\":\"DAILY\",\"startTime\":\"2026-10-01T02:00:00.000+08:00\",\"endTime\":null,\"repeatInterval\":86400}}",
      "jobid": "<scheduler job ID>",
      "state": "NORMAL",
      "lastRun": 1791568800000,
      "nextRun": 1791655200000,
      "add_by": "admin",
      "add_time": "2026-10-01 01:30:00.0"
    }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `config` | Conteúdo do backup, como string JSON: `db` é **Conteúdo e configurações**, `upload` é **Arquivos de dados enviados** e `file` é **Arquivos do programa**. |
| `cron` | A frequência, como string JSON no formato de gatilho do agendador. |
| `state`, `lastRun`, `nextRun` | Estado do agendador e horas de execução (epoch, em milissegundos). |

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | Quem faz a chamada não é administrador. |

Veja também: [Backup e restauração](/documentation/System/backup/)
