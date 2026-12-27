---
source: daf8c9991e
title: Conjunto de dados de arquivo
description: Envie arquivos CSV e Excel como conjunto de dados, confira como colunas e datas são lidas, adicione tabelas, atualize ou anexe dados, mude tipos de coluna e exclua envios ou conjuntos inteiros.
---

# Conjunto de dados de arquivo

Um conjunto de dados de arquivo guarda as linhas de arquivos CSV e Excel em tabelas administradas pelo Datafor. Ele fica em **Fontes de dados › Conjuntos de dados de arquivo** e é usado como uma conexão com banco de dados: você cria modelos de análise sobre ele e relatórios sobre os modelos. Um conjunto pode ter várias tabelas, e cada tabela sabe qual envio gravou quais linhas. Por isso você pode atualizar uma tabela, anexar dados a ela ou retirar só o que veio de um envio.

São aceitos arquivos `.csv`, `.txt`, `.xlsx` e `.xls` de até 200 MB cada, a menos que o administrador tenha definido outro limite. Outro tipo de arquivo é recusado com *“…” não é um arquivo CSV ou Excel*; um arquivo maior, com *“…” tem mais de 200 MB e não pode ser enviado*.

## A lista de conjuntos de dados

Abra **Fontes de dados** no menu lateral e selecione **Conjuntos de dados de arquivo**.

![Aba Conjuntos de dados de arquivo filtrada por Sample, com o botão Enviar arquivo, o campo de busca e as colunas Nome, Tabelas, Último envio, Enviado por e Usada por](./images/file-dataset-list.png)

| Coluna | O que mostra |
| --- | --- |
| **Tabelas** | Quantas tabelas o conjunto tem. |
| **Último envio** / **Enviado por** | Data e autor do envio mais recente. |
| **Usada por** | Quantos modelos foram criados sobre o conjunto. |

Clique em um nome para abrir o conjunto. O menu **⋮** de cada linha tem **Novo modelo**, **Permissões**, **Segurança de dados**, **Ver linhagem do item**, **Ver atividade** e **Excluir**; você vê as opções que as suas permissões nesse conjunto liberam.

## Criar um conjunto de dados

1. Clique em **Enviar arquivo** e escolha um arquivo, ou arraste um CSV ou Excel para qualquer ponto da lista. Enquanto não há nenhum conjunto, a aba mostra no lugar uma área para soltar o arquivo, com **Escolher arquivo**.
2. Em **Enviar arquivo**, confira a prévia (veja abaixo), defina os tipos das colunas e informe o **Nome do conjunto de dados**, que já vem com o nome do arquivo.
3. Clique em **Criar**.

A importação é feita no servidor. Quando termina, o novo conjunto se abre e aparece a mensagem *“Store Sales” criado*.

Um arquivo CSV gera uma única tabela, com o nome do conjunto. Em um arquivo Excel, marque à esquerda, em **Planilhas**, as que devem ser importadas; cada uma vira uma tabela com o nome da planilha. As planilhas que têm linhas já vêm marcadas, e um clique em uma delas mostra a prévia.

O nome do conjunto é único no servidor inteiro, entre todos os locatários; um nome em uso é recusado com *Fonte de dados … já existe*. Os nomes `public` e `information_schema` e os que começam com `pg_` são reservados pelo banco de dados e também são recusados.

## Conferir como o arquivo é lido

![Caixa de diálogo Enviar arquivo para store-sales-june-2026.csv: nome do conjunto Store Sales, codificação UTF-8, delimitador vírgula, nomes das colunas na linha 1 e uma prévia com um ícone de tipo antes do nome de cada coluna, como Abc em Store Code e um calendário em Order Date](./images/file-dataset-upload-dialog.png)

O Datafor detecta a codificação, o delimitador e a linha em que estão os nomes das colunas, e a prévia mostra as primeiras 100 linhas lidas dessa forma. Se algo parecer errado, como caracteres trocados, tudo em uma coluna só ou uma linha de título no lugar dos nomes das colunas, clique em **A prévia está errada?** e corrija:

| Configuração | Opções |
| --- | --- |
| **Codificação** | `UTF-8`, `GB18030`, `UTF-16`, `Big5`, `Shift_JIS`, `ISO-8859-1` (só CSV). |
| **Delimitador** | **Vírgula**, **Ponto e vírgula**, **Tabulação**, **Barra vertical** (só CSV). |
| **Nomes das colunas em** | De **Linha 1** a **Linha 10**, ou **Sem linha de cabeçalho**. |

Quando os nomes das colunas são encontrados mais abaixo, a prévia avisa: *Nomes das colunas abaixo da linha 2; as 2 linhas acima não serão importadas*. A prévia se atualiza a cada alteração.

Um CSV salvo pelo Excel como **CSV UTF-8** começa com uma marca invisível de ordem de bytes (BOM). Ela é retirada, e o nome da primeira coluna fica exatamente igual ao texto do cabeçalho.

## Tipos de coluna

O ícone antes do nome mostra com que tipo a coluna será armazenada: **Texto** (Abc), **Número** (123), **Data**, **Data/hora** ou **Hora**. Clique no ícone para mudar.

![Menu de tipos da coluna Store Code: Texto está selecionado; em Número há a observação de que alguns valores começam com 0 e convém manter como texto para preservar os zeros; Data, Data/hora e Hora estão esmaecidos porque 034 não é um valor válido para eles](./images/file-dataset-column-type.png)

O Datafor só propõe um tipo quando todos os valores não vazios da coluna inteira cabem nele, e não apenas os das linhas da prévia. No menu, os tipos em que algum valor não cabe ficam esmaecidos, com o primeiro desses valores, por exemplo *“n/a” não é um Número válido*.

- **Números** podem ter separador de milhar a cada três dígitos (`1,280.50`), símbolo de moeda na frente (`$`, `€`, `£`, `¥`) ou sinal de porcentagem (`12%` é armazenado como `0.12`).
- **Códigos com zeros à esquerda**, como o código de loja `007` ou o CEP americano `02134`, continuam como **Texto**, para não perder os zeros. O menu observa: *Alguns valores começam com 0; mantenha como texto para preservar os zeros*. Valores como `0%`, `0.5`, `08:30` ou `06/01/2026` não são confundidos com esses códigos.
- **Datas** são reconhecidas nos formatos `2026-06-01`, `2026/06/01`, `2026.06.01`, `01 Jun 2026` e com dia e mês em qualquer ordem, como `01/06/2026` ou `06-01-26`. Uma data com hora, como `2026-06-01 14:30`, é **Data/hora**; `14:30` ou `14:30:15` sozinho é **Hora**.

### Ordem de dia e mês

Em `05/06/2026`, o dia pode vir primeiro ou depois. O Datafor decide a ordem uma vez por coluna, a partir de todos os valores dela:

- Se algum valor só faz sentido com o dia na frente, como `13/06/2026`, a coluna inteira é lida com o dia primeiro; se algum só faz sentido com o mês na frente, como `06/13/2026`, com o mês primeiro.
- Se a coluna tem os dois casos, não é uma coluna de datas e continua como **Texto**.
- Se nenhum valor decide (todos os dias são 12 ou menos), a coluna é lida com o mês primeiro.

Confira algumas datas na prévia antes de clicar em **Criar**. Um arquivo com o dia na frente em que todos os dias são 12 ou menos é lido com o mês primeiro, ou seja, com dia e mês trocados. Para evitar isso, escreva as datas no arquivo como `2026-06-05`.

Ao anexar dados a uma tabela ou atualizá-la, um arquivo cujas datas definem a ordem é lido nessa ordem. Se elas não definem, vale a ordem usada nos envios anteriores da tabela.

## Trabalhar com um conjunto de dados

![Conjunto Store Sales na aba Dados: à esquerda, as tabelas Store Sales (36 linhas) e Stores (5 linhas), com Adicionar tabela; à direita, a tabela Store Sales, com 36 linhas de 2 arquivos, o botão Atualizar dados e o menu aberto com Anexar arquivo, Estrutura da tabela e Excluir esta tabela](./images/file-dataset-detail.png)

O cabeçalho mostra o número de tabelas e quantos modelos usam o conjunto, com **Novo modelo** e o mesmo menu **⋮** da lista. A aba **Dados** lista as tabelas e o número de linhas de cada uma. Da tabela selecionada, aparecem as primeiras 100 linhas e os arquivos de onde as linhas vieram.

| Ação | Onde | O que faz |
| --- | --- | --- |
| **Adicionar tabela** | Abaixo da lista de tabelas | Envia outro arquivo como tabela nova. Para um CSV, informe o **Nome da tabela**; de um arquivo Excel, cada planilha marcada vira uma tabela. Um nome que já existe é recusado: *Já existe uma tabela “…”. Para substituir os dados, use Atualizar dados nessa tabela.* |
| **Atualizar dados** | Acima da tabela | Substitui as linhas da tabela pelo conteúdo de um arquivo novo. A caixa de diálogo diz quantas linhas a tabela tem agora e quantas terá depois, inclusive quando as atuais vieram de vários arquivos. |
| **Anexar arquivo** | **⋮** acima da tabela | Acrescenta à tabela as linhas de um arquivo. |
| Mudar o tipo de uma coluna | Ícone de tipo no cabeçalho da coluna | Converte a coluna armazenada. Veja abaixo. |
| **Estrutura da tabela** | **⋮** acima da tabela | Adiciona, edita ou exclui colunas diretamente na tabela, com tamanho, precisão, aceitação de nulos, valor padrão e comentário. |
| **Excluir esta tabela** | **⋮** acima da tabela | Exclui a tabela, as linhas dela e o histórico de envios. |

### Atualizar e anexar: associar as colunas

As colunas do arquivo são associadas às da tabela pelo nome, nunca pela posição. Se todas coincidem, **Anexar arquivo** acrescenta as linhas na hora, sem caixa de diálogo, e uma mensagem informa quantas entraram e o novo total, como *6 linhas anexadas, agora 36 linhas*.

Se alguns nomes são diferentes, a caixa de diálogo lista essas colunas, cada uma com um valor de exemplo, e pergunta para onde vão: escolha uma coluna da tabela ou **Não importar esta coluna**. As colunas que já têm origem aparecem como **Já associada**. As de tipo incompatível com os valores ficam esmaecidas, com o motivo, como *“n/a” não é um Número válido*. **Anexar** ou **Atualizar** só fica disponível quando todas as colunas da lista têm uma escolha.

![Caixa de diálogo Anexar a Store Sales para store-sales-july-week-1.csv: Sales Amount foi associada a Sales, e Cashier está em Não importar esta coluna](./images/file-dataset-append-mapping.png)

As colunas da tabela que não recebem nada do arquivo ficam vazias nas linhas novas; a caixa de diálogo diz quais são antes de você confirmar. Se os nomes das colunas do arquivo estiverem errados, por exemplo porque o cabeçalho não está na primeira linha, clique em **Nomes de coluna errados?** para definir a codificação, o delimitador e a linha de cabeçalho.

A atualização importa primeiro o arquivo novo e só depois remove as linhas antigas. Por isso, se ela falhar, a tabela continua como estava, e aparece *Não atualizado:* com o motivo.

### Mudar o tipo de uma coluna

Clique no ícone de tipo no cabeçalho da coluna, na aba **Dados**, e escolha outro tipo. Os tipos em que os valores armazenados não cabem ficam esmaecidos, com o primeiro valor que não cabe. As datas são convertidas com a ordem de dia e mês decidida para a coluna inteira, como no envio.

Se houver modelos usando o conjunto, o Datafor pergunta antes. Ao mudar uma coluna para **Texto**, ele avisa que somas e médias dessa coluna deixarão de funcionar; nas outras mudanças, pede que você abra os modelos e confira a coluna. Em tabelas armazenadas como tabelas largas, não é possível mudar o tipo das colunas uma a uma.

### Histórico de envios

A aba **Histórico de envios** tem uma linha por arquivo e tabela: **Arquivo**, **Tabela**, **Linhas**, **Enviado em** e **Enviado por**. Somadas, as linhas de todos os arquivos de uma tabela dão o total de linhas dela. Uma importação que não deu certo aparece como **Falhou**; passe o mouse sobre ela para ler o motivo. Uma que ainda está em andamento aparece como **Importando**.

![Aba Histórico de envios: store-sales-june-2026.csv (30 linhas) e store-sales-july-week-1.csv (6 linhas) na tabela Store Sales, stores.csv (5 linhas) em Stores, e o menu da linha com Baixar arquivo original e Excluir os dados deste envio](./images/file-dataset-upload-history.png)

O menu **⋮** de cada linha tem:

- **Baixar arquivo original**: o arquivo exatamente como foi enviado.
- **Excluir os dados deste envio**: exclui as linhas que este arquivo acrescentou a esta tabela; as de outros arquivos permanecem. Não é possível desfazer.

## Permissões

| Para | Você precisa de |
| --- | --- |
| Criar um conjunto de dados | A capacidade **Criar conteúdo**. |
| Ver as linhas na aba **Dados** e o **Histórico de envios**, **Adicionar tabela**, **Atualizar dados**, **Anexar arquivo** | **Editar** no conjunto de dados. |
| Excluir os dados de um envio, excluir o conjunto de dados | **Excluir** no conjunto de dados. |
| Mudar o tipo de uma coluna, **Estrutura da tabela**, **Excluir esta tabela**, **Permissões**, **Segurança de dados** | **Controle total** no conjunto de dados. |

**Leitura** basta para criar modelos e relatórios sobre um conjunto de dados. Nesse caso valem as regras de linha e de coluna, que os dados brutos da aba **Dados** não respeitariam; é por isso que as linhas brutas exigem **Editar**.

O SQL personalizado sobre um conjunto de dados de arquivo não é exclusivo dos administradores. **Leitura** basta para salvar um modelo com views SQL ou colunas calculadas e para ver a prévia dos dados com uma condição `where` ou uma expressão de coluna. Usar o [editor de consultas](/documentation/Model/Query-Editor/#who-can-use-the-query-editor), ver a prévia do seu próprio SQL e escrever condições de acesso a linhas exige **Controle total**. Um conjunto de dados SQL de um relatório paginado não pode ser escrito sobre um conjunto de dados de arquivo, nem por administradores. Para todos, inclusive administradores, o SQL sobre um conjunto de dados de arquivo só pode ler as tabelas desse mesmo conjunto. Isso vale para views SQL, colunas calculadas, condições `where`, condições de acesso a linhas, a prévia dos dados e o SQL de parâmetros e dicionários de dados. Um SQL que cita a tabela de outro conjunto é recusado com *O SQL de um conjunto de dados de arquivo só pode consultar as tabelas desse conjunto. … não é permitido.* Veja [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

Em um locatário, um conjunto marcado como **Conjunto de dados integrado** vem do locatário-modelo. Modelos e relatórios podem usá-lo, mas ninguém no locatário pode enviar dados para ele nem alterá-lo. Veja [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0).

## Excluir um conjunto de dados

Escolha **Excluir** no menu **⋮** do conjunto, na lista ou na página dele. Antes de você confirmar, a caixa de diálogo lista o que deixará de funcionar, como *Isto afeta 1 modelo, 3 relatórios*. A exclusão remove as tabelas do conjunto e todas as linhas delas.

Para excluir uma única tabela, use **Excluir esta tabela** na aba **Dados**. A última tabela de um conjunto não pode ser excluída sozinha; nesse caso, exclua o conjunto.

## Onde os dados ficam armazenados

As linhas enviadas ficam no banco de dados integrado do Datafor e entram nos backups do Datafor. Em um locatário para o qual o administrador da plataforma libera isso, o administrador do locatário pode guardar os novos conjuntos de dados de arquivo em um PostgreSQL próprio do locatário, em **Configurações › Configuração do sistema › Dados de arquivos**. Os conjuntos guardados ali não entram nos backups do Datafor. Veja [Armazenamento dos dados de arquivos](/documentation/Multi-tenancy/Multi-tenancy/#file-data-storage).

## Veja também

- [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/)
- [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
- [Segurança de dados](/documentation/Datasource/Data-Security/)
