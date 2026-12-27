---
source: 7c81f3e6ed
title: Importar os relatórios de exemplo
description: Baixe o pacote de exemplos da versão 10.02 e importe os painéis, relatórios paginados, modelos e dados em uma instalação atualizada.
---

# Importar os relatórios de exemplo

Uma instalação nova da versão 10.02 já traz os relatórios de exemplo em **Público › Samples**. Uma instalação atualizada a partir de uma versão anterior não traz: baixe o pacote de exemplos e execute o importador uma vez. Ele inclui, com os relatórios, os modelos e os dados de que eles precisam, e assim todos conseguem abri-los logo em seguida.

## Baixar

| Arquivo | Conteúdo |
| --- | --- |
| [datafor-samples-10.02.zip](/downloads/datafor-samples-10.02.zip) (1,9 MB) | O importador (`import.bat` e `import.sh`), `import-settings.txt`, um README e o conteúdo listado abaixo. |

SHA-256: `1542675c123da2c519defb800882b8c648ab6e7694958d0bc7e247b9e14646e3`

O que o pacote acrescenta:

| | |
| --- | --- |
| **Público › Samples** | 11 painéis (três deles na subpasta **Drill-through Pages**) e 7 relatórios paginados em **Paginated Reports** |
| Modelos de análise | Larkwood Retail Sales, Swiftline Global Network, Lifestats, Brightside Online Sales, Halden Group Financials, Kestrel Subscriptions, Halden Group Income Statement, Halden Group Balance Sheet |
| Conjuntos de dados de arquivo | Larkwood Retail Demo, Swiftline Global Demo, Lifestats Sample, Brightside Online Sample, Halden Financials Sample, Kestrel Churn Sample, Halden Income Statement Sample, Halden Balance Sheet Sample |

Todas as empresas e pessoas dos dados são fictícias. O pacote não inclui exemplos do foodmart e não altera o `workshop-model`.

## Antes de importar

- **Atualize antes para a versão 10.02** e verifique se o Datafor está em execução e se você consegue entrar. Veja [Atualizar o Datafor](/documentation/Setup/Upgrading-Datafor/). Em uma versão anterior, o importador avisa e para antes de alterar qualquer coisa.
- **Uma conta de administrador.** Para importar em um locatário, use um administrador desse locatário e tenha em mãos o ID do locatário.
- **Onde executar.** O importador se comunica com o Datafor por HTTP; por isso, o servidor não precisa de acesso à internet. Execute-o no servidor do Datafor, com o Java que vem com a instalação. No Windows, o importador encontra esse Java sozinho (`bi-server\jre`); no Linux, ele fica em `bi-server/java`, onde o importador não procura. Por isso, defina `DATAFOR_JAVA` como mostra a etapa 2 abaixo. Em outro computador que alcance o servidor, ele precisa do Java 8 ou posterior no `PATH` ou em `DATAFOR_JAVA` (o caminho completo do programa `java`).

## Importar

1. Descompacte o pacote, por exemplo no servidor.
2. Inicie o importador:
   - **Windows:** clique duas vezes em `import.bat` ou execute-o no Prompt de Comando.
   - **Linux:** na pasta descompactada, execute os comandos a seguir. Se o Datafor estiver instalado em outro lugar, troque `/opt/bi-server`. Os outros comandos `sh import.sh` desta página precisam da mesma variável `DATAFOR_JAVA`.

     ```bash
     export DATAFOR_JAVA=/opt/bi-server/java/bin/java
     sh import.sh
     ```

3. Responda às perguntas. Para manter o valor entre colchetes, pressione Enter.

   | Pergunta | O que informar |
   | --- | --- |
   | Endereço do servidor | O endereço em que você abre o Datafor; o padrão é `http://localhost:28080/datafor` |
   | Conta de administrador | O padrão é `admin` |
   | ID do locatário | Vazio para o locatário padrão |
   | Senha | A senha do administrador (não aparece enquanto você digita) |

4. O importador entra no Datafor, verifica o servidor, lista o que vai fazer e pergunta `Continue? [Y/n]`. Pressione Enter.

   ```text
   To import:
     File datasets 8
     Models        8
     Reports       18  -> /public/Samples
     Into the default tenant only; other tenants are not affected.
   Continue? [Y/n]:
   ```

5. Ele importa os conjuntos de dados, depois os modelos, depois os relatórios, e no fim testa cada item: todo modelo precisa responder a uma consulta, e todo relatório paginado precisa ser gerado. A última linha é `Done: 44 succeeded, 0 skipped, 0 failed.` Na pasta do pacote fica um log, `import-<date>-<time>.log`.

As mensagens seguem o idioma do computador em que o importador roda; para escolher outro, acrescente `--lang en` ou `--lang zh`.

## Depois da importação

- **Início.** **Relatórios de exemplo** passa a listar os relatórios de **Público › Samples**, com **Ver tudo**. Os cinco que aparecem dependem da ordem em que os exemplos foram importados; para trazer um relatório para a frente, abra-o e salve-o de novo. As capas dos painéis surgem na primeira vez em que a página inicial os mostra e dependem do serviço de renderização. Se ainda houver cartões de relatório salvos em [Identidade visual (white label)](/documentation/Console/Branding/#cards-saved-in-an-earlier-version), a página inicial continua mostrando esses cartões. Veja [Relatórios de exemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).
- **Permissões.** Em **Público › Samples**, os usuários conectados só podem ler, e os administradores podem alterar tudo. Os 8 modelos e as conexões dos 8 conjuntos de dados são somente leitura para os tipos de usuário **SYS_Reader** e **SYS_Creator** e totalmente editáveis pelos administradores, como a conexão foodmart que vem com o produto. Assim, quem não é administrador abre os exemplos, mas não pode alterá-los nem excluí-los.
- **Locatários.** Os exemplos vão para o locatário em que você entrou. Os outros não mudam, e a página inicial deles continua como estava.

## Executar de novo

Repetir a importação é seguro: os conjuntos de dados, modelos e relatórios que já existem são ignorados, e a verificação final é refeita. O importador também redefine como somente leitura, para SYS_Reader e SYS_Creator, as permissões dos modelos e das conexões de exemplo que já existem.

| Situação | O que acontece |
| --- | --- |
| Um item já existe | É ignorado. Acrescente `--overwrite` para substituí-lo: os conjuntos de dados são esvaziados e carregados de novo, e os modelos e relatórios recebem o conteúdo do pacote. O importador lista cada item que vai substituir e só continua depois que você digita `yes`. |
| **Público › Samples** já existe e tem relatórios seus | O importador lista esses relatórios e pergunta `Put the samples into this folder anyway? [y/N]`. Seus relatórios não são alterados e a pasta mantém as permissões, mas a página inicial mostra os cinco relatórios da pasta modificados mais recentemente e pode passar a mostrar os exemplos. |

## Opções

| Opção | Para que serve |
| --- | --- |
| `--url ADDRESS` | Endereço do servidor |
| `--user ACCOUNT` | Conta de administrador |
| `--tenant TENANT_ID` | Locatário que recebe a importação |
| `--overwrite` | Substitui os conjuntos de dados, modelos e relatórios que já existem, inclusive os dados |
| `--yes` | Não pede nenhuma confirmação |
| `--lang zh` ou `--lang en` | Idioma das mensagens |
| `--help` | Lista as opções |

A senha também pode vir da variável de ambiente `DATAFOR_PASSWORD`. Por exemplo, para uma execução sem ninguém por perto no Linux:

```bash
DATAFOR_PASSWORD='…' sh import.sh --url http://localhost:28080/datafor --user admin --yes
```

**Arquivo de configurações.** Para não digitar toda vez o endereço, a conta e o locatário, preencha-os uma vez no `import-settings.txt`, na pasta do pacote (`url`, `user`, `tenant` e, se quiser, `overwrite`, `yes` e `lang`). Com `url` preenchido, o importador pede só a senha. As opções da linha de comando têm prioridade sobre o arquivo. Não coloque a senha no arquivo.

## Locatários e template0

O nome de um conjunto de dados de arquivo é único em todo o servidor, entre todos os locatários. Por isso, em cada servidor, os exemplos podem ser importados em apenas um dos locatários comuns; em um segundo, a importação para com `this dataset name is already used by another tenant on this server`, antes de incluir qualquer relatório.

A exceção é o **template0**, o locatário-modelo a partir do qual os novos são criados. Importe nele com a conta de administrador dele:

```bash
sh import.sh --user admin-/pentaho/template0 --tenant template0
```

O template0 recebe uma cópia própria dos conjuntos de dados, com ` Template` no fim do nome (por exemplo, *Larkwood Retail Demo Template*), e os modelos dele passam a apontar para essa cópia. Não importa se o locatário padrão já tem os exemplos. Os locatários criados depois a partir do template0 já vêm com os exemplos, os modelos e as conexões e leem a cópia dos dados que pertence ao template0. Os que já existem não mudam.

## Solução de problemas

| Mensagem | O que fazer |
| --- | --- |
| `This server runs an older Datafor; the samples need Datafor 10.02 or later.` | Atualize o Datafor antes. Nada foi alterado. |
| `Cannot reach <address>` | Confira o endereço e se o Datafor está em execução. Se estiver em outro computador, verifique se a porta está aberta. |
| `This address is not a Datafor server` | O endereço responde, mas não é do Datafor. Inclua o caminho `/datafor`. |
| `Sign-in failed. Check the account, password and tenant ID.` | Confira os três. Um administrador de locatário precisa informar o ID do locatário. |
| `This account is not an administrator.` | Use uma conta de administrador. |
| `Java was not found. Enter the Datafor bi-server folder` | **Windows:** informe a pasta que contém `jre`, por exemplo `D:\datafor-server\bi-server`. **Linux:** informar a pasta não resolve, porque o Java fica em `java`, e não em `jre`. Defina `DATAFOR_JAVA` com o caminho completo de `java`, por exemplo `/opt/bi-server/java/bin/java`, e execute de novo. |
| `[NOTE] … read access for SYS_Reader and SYS_Creator could not be added to its database connection …` | O conjunto de dados foi importado, mas só administradores conseguem abrir os exemplos que o usam. Dê a **SYS_Reader** e **SYS_Creator** acesso de leitura à conexão com o banco de dados citada na mensagem. |
| `[NOTE] … the model's permissions could not be set …` | O modelo foi importado com as permissões que herda. Defina-as você: leitura para **SYS_Reader** e **SYS_Creator**, controle total para **Administrator**, sem herança. |
| `[FAIL] Model query failed` ou `Paginated report does not render` | Abra o log na pasta do pacote; ele traz a resposta do servidor. Corrija a causa e execute o importador de novo: o que já foi importado é ignorado. |

## Remover os exemplos

1. No console, exclua a pasta **Público › Samples**.
2. Exclua os 8 modelos de análise e depois os 8 conjuntos de dados de arquivo listados em [Baixar](#download). No template0, o nome dos conjuntos de dados termina em ` Template`.
