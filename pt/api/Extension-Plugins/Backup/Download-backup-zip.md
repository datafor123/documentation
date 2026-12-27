---
source: dd78078957
title: Baixar um pacote de backup
description: Baixa um pacote de backup, para guardar uma cópia fora do servidor.
---

Baixa um pacote de backup da pasta `backup/` do servidor, por exemplo para guardar uma cópia em outro lugar.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-backup/api/log/download` |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | query | string | Sim | ID do backup, obtido em [Listar os backups feitos](/api/Extension%20Plugins/Backup/Query%20backup%20logs/), por exemplo `Backup_2026.10.10-02.00.00.205+0800`. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/download" \
  --data-urlencode "id=Backup_2026.10.10-02.00.00.205+0800" \
  -o backup.zip
```

Em caso de sucesso, o corpo da resposta é o arquivo zip, com o nome `<id>.zip` em `Content-Disposition`.

## Erros

Os erros vêm com HTTP 200, em um anexo de texto puro chamado `info.txt`. Verifique o cabeçalho `Content-Disposition` antes de salvar o corpo da resposta.

| Conteúdo de `info.txt` | Quando |
| --- | --- |
| `no permission` | Quem faz a chamada não é administrador. |
| `<id>.zip not found` | Nenhum backup tem esse ID. |

Veja também: [Backup e restauração](/documentation/System/backup/)
