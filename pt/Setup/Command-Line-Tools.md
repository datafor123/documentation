---
source: dbf787e9ba
title: Ferramentas de linha de comando
description: Copie pastas de relatórios de um servidor para outro por script, com o import-export, e gere senhas ofuscadas para arquivos de configuração, com o encr.
---

# Ferramentas de linha de comando

A pasta de instalação `bi-server` traz dois scripts para administradores que trabalham no terminal. O `import-export` copia pastas do repositório de um servidor para outro, e o `encr` grava uma senha na forma ofuscada que os arquivos de configuração usam. No Windows, execute o arquivo `.bat`; no Linux, o `.sh`. Desde a versão 11.00, os dois podem ser chamados de qualquer diretório.

Para as cópias do dia a dia, o console é mais prático: marque os relatórios de uma pasta e use **Baixar** e **Carregar**. O script serve para a cópia que precisa rodar sem ninguém por perto, por exemplo toda noite, do servidor de teste para o de produção.

## Copiar uma pasta com o import-export

O script se comunica por HTTP com um servidor do Datafor em execução. Por isso, pode rodar também em outra máquina que tenha a pasta de instalação. Use uma conta de administrador.

**1. Exporte a pasta do servidor de origem.** No Linux:

```bash
./import-export.sh --export --url=http://localhost:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public/Sales --file-path=/tmp/sales.zip \
  --charset=UTF-8 --withManifest=true --logfile=/tmp/export.log
```

**2. Importe o arquivo ZIP no servidor de destino.** `--path` é a pasta que recebe o conteúdo; no exemplo, a pasta volta para dentro de `/public`:

```bash
./import-export.sh --import --url=http://target-server:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public --file-path=/tmp/sales.zip \
  --charset=UTF-8 --overwrite=true --permission=true --logfile=/tmp/import.log
```

No Windows as opções são as mesmas; escreva cada comando em uma única linha e use `import-export.bat`.

| Opção | Para que serve |
| --- | --- |
| `--url` | Endereço do servidor, com `/datafor` no final |
| `--username`, `--password` | Uma conta de administrador |
| `--path` | A pasta do repositório a exportar ou a pasta que recebe a importação. **Público** é `/public`. |
| `--file-path` | O arquivo ZIP a gravar ou a ler |
| `--charset` | Use `UTF-8`, para preservar nomes em qualquer idioma |
| `--withManifest` | Só na exportação: `true` inclui no arquivo ZIP as permissões dos arquivos e pastas |
| `--permission` | Só na importação: `true` aplica as permissões do arquivo ZIP. Os usuários e as funções precisam ter os mesmos nomes no servidor de destino. |
| `--overwrite` | Só na importação: `true` substitui os arquivos que já existem |
| `--retainOwnership` | Só na importação: `true` mantém o proprietário de cada arquivo |
| `--logfile` | Caminho completo do arquivo de log. Leia-o depois da execução. |

`--help` lista todas as opções.

O que saber antes de contar com o script:

- **Modelos e conexões não estão na pasta.** A exportação contém o que está gravado em `--path`. Leve os modelos de análise com **Baixar** e **Carregar**, na página [Modelos](/documentation/Model/Managing-Analysis-Models/#upload-and-download), e antes disso crie a fonte de dados no servidor de destino. Sem isso, os relatórios abrem com erros.
- **Isso não é um backup.** Usuários, configurações do sistema, assinaturas e dados enviados ficam de fora. Use [Backup e restauração](/documentation/System/backup/), não as opções `--backup` e `--restore` do script.
- **A senha vai na linha de comando** e pode ficar no histórico do shell e na lista de processos. Execute o script a partir de um arquivo protegido, com uma conta criada só para isso.
- Teste a importação antes em uma pasta de teste: com `--overwrite=true`, os relatórios da pasta de destino são substituídos sem nenhuma pergunta.

## Ofuscar uma senha com o encr

Alguns arquivos de configuração guardam as senhas na forma `Encrypted 2be98afc86a…`, em vez de texto simples. Para gerar esse valor para uma senha nova:

```bash
./encr.sh -kettle 'new-password'
```

O script mostra uma linha que começa com `Encrypted `. Copie a linha inteira, com essa palavra e o espaço que vem depois dela, no lugar do valor antigo e reinicie o Datafor.

- Faça isso só no `repository.conf` ou onde o arquivo já tem um valor que começa com `Encrypted `. Outras configurações leem o texto como está, e o login falharia.
- A ofuscação esconde a senha de um olhar de passagem, mas não a protege. Quem tem o valor consegue recuperar a senha; por isso, restrinja quem pode ler o arquivo.

Veja também: [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/) · [Backup e restauração](/documentation/System/backup/)
