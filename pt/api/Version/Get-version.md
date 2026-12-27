---
source: c0bc421f9e
title: Consultar a versão
description: Consulta a versão instalada do Datafor e se há uma mais nova publicada.
---

Consulta a versão instalada do Datafor e a mais nova já publicada. Use `current` para saber que versão um servidor roda antes de chamar endpoints que mudaram de uma versão para outra.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/version/info` |
| Permissão | Qualquer pessoa |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `refresh` | query | boolean | Não | Com `true`, o servidor procura a versão mais nova antes de responder. Padrão: `false`, que retorna o resultado da última busca. |

O servidor procura a versão mais nova na internet (no arquivo de versão publicado no GitHub ou, se não conseguir, no SourceForge) uma vez por dia, a partir de um segundo depois de iniciar. Em um servidor sem acesso à internet, a busca falha sem aviso e `newest` continua vazio.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/version/info"
```

```json
{
  "success": true,
  "current": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "newest": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "status": 0
}
```

| Campo | Descrição |
| --- | --- |
| `current` | A versão instalada: `version`, `branch` e `buildId` (data da compilação). Lida de `pentaho-solutions/system/datafor/version.xml`. |
| `newest` | A versão mais nova publicada, com os mesmos campos. É `{}` até que uma busca dê certo. |
| `status` | `1`: há uma versão mais nova (`version` maior, ou a mesma `version` com um `buildId` posterior). `0`: a versão instalada é a mais nova. `-1`: a versão instalada é mais nova que a publicada, por exemplo uma compilação de pré-lançamento. |

`status` é `1` até que a primeira busca dê certo; por isso, leia-o junto com `newest`: se `newest` está vazio, nenhuma comparação foi feita.

## Erros

Se não for possível montar as informações de versão, `success` é `false` e `msg` é `cannot fetch version info`.

Veja também: [Notas da versão 11.00](/release/11.00/)
