---
source: 303071e2d0
title: Editor de consultas
description: Transforme uma tabela de origem em tabela do modelo com etapas registradas (remover colunas, mudar tipos, filtrar, mesclar, agrupar, adicionar colunas), leia o SQL gerado, escreva SQL à mão e aplique o resultado sem perder relacionamentos e medidas.
---

# Editor de consultas

O editor de consultas prepara uma tabela de origem antes que ela vire tabela do modelo. Você monta com cliques etapas como remover colunas, filtrar linhas, mesclar outra tabela ou agrupar, e vê o resultado depois de cada uma. O Datafor transforma as etapas em um único `SELECT` SQL, executado na fonte de dados do modelo, e **Fechar e aplicar** adiciona o resultado ao modelo como uma tabela com o selo **SQL**. Nada é gravado no banco de origem, e as tabelas de origem não mudam.

![Editor de consultas: as etapas aplicadas viram uma única consulta SQL, e o resultado vira uma tabela do modelo](./images/query-editor-steps-to-sql.svg)

Use-o quando a tabela está perto do que o modelo precisa, mas não chega lá: tem colunas que ninguém deve usar, uma coluna com o tipo errado, linhas a descartar, uma coluna que está em outra tabela ou mais detalhe do que os relatórios pedem. Para uma única expressão por linha, basta uma [coluna personalizada](/documentation/Model/Calculated-Field/), que também é adicionada aqui.

## Abrir o editor de consultas

- **Nova consulta**, na barra de ferramentas do modelador, abre o editor em uma tabela da fonte de dados do modelo. Fica disponível depois que uma **Fonte de dados** é selecionada.
- **Editar consulta**, no menu **⋯** de uma tabela na tela do modelo ou no cabeçalho do [painel de prévia](/documentation/Model/Working-with-Tables-and-the-Canvas/#preview-source-data), abre o editor em uma tabela que já está no modelo, com as etapas feitas até ali.
- **Limpar este campo**, no menu **⋯** de um campo, abre o editor na tabela do campo, com essa coluna selecionada.

<div align="left"><img src="./images/query-editor-new-query.png" alt="Editor de consultas aberto com Nova consulta em Larkwood Retail Demo: à esquerda, a lista Tabelas com o seletor de esquema, Pesquisar tabelas e sete tabelas, com fact_sales selecionada; a aba Página Inicial da faixa de opções; a prévia de fact_sales com o tipo de cada coluna no cabeçalho; Propriedades com Nome fact_sales e Etapas aplicadas com Tabela de origem; e o rodapé com 16 colunas, mais de 50 linhas, Cancelar e Fechar e aplicar" width="100%" /></div>

O editor tem cinco áreas:

| Área | O que você faz nela |
| --- | --- |
| **Tabelas** (só com **Nova consulta**) | Escolher a tabela de origem. Troque o esquema na lista acima e digite em **Pesquisar tabelas** para filtrar. Ao mudar de tabela, as etapas feitas em cada uma são mantidas; um lápis marca as tabelas com alterações não aplicadas. |
| Faixa de opções | Adicionar etapas nas abas **Página Inicial**, **Transformar** e **Adicionar coluna**. |
| Prévia | Ver as primeiras 50 linhas depois da etapa selecionada. O rodapé conta as colunas e as linhas; *50+ LINHAS* quer dizer que há mais. |
| **Propriedades** › **Nome** | Dar nome à tabela do modelo. Ele precisa ser diferente dos nomes das outras tabelas do modelo. |
| **Etapas aplicadas** | Acompanhar a receita, a partir de **Tabela de origem**. Selecione uma etapa para ver os dados naquele ponto. |

A prévia executa na fonte de dados o SQL da etapa selecionada. Por isso ela mostra dados reais, conforme as suas permissões, e fica lenta se a origem for lenta. Para executá-la de novo, clique em **Atualizar prévia**.

## Acompanhar um exemplo

A conexão SampleData tem uma tabela `ORDERFACT` com uma linha por item de pedido: são 16 colunas, os pedidos cancelados estão incluídos e a linha de produto só existe em `PRODUCTS`. Os relatórios precisam das vendas por dia e linha de produto, sem os pedidos cancelados. As etapas abaixo montam essa tabela; as imagens seguintes vêm deste exemplo.

1. Clique em **Nova consulta** e selecione `ORDERFACT`.
2. Com Ctrl+clique, selecione os cabeçalhos `PRICEEACH`, `ORDERLINENUMBER`, `REQUIREDDATE`, `SHIPPEDDATE`, `COMMENTS`, `TIME_ID`, `QTR_ID`, `MONTH_ID` e `YEAR_ID` e escolha **Remover colunas › Remover colunas**. Etapa: **Remover colunas**.
3. Clique no ícone de tipo no cabeçalho de `ORDERNUMBER` e escolha **Texto**: números de pedido são rótulos, não valores. Etapa: **Tipo alterado**.
4. Abra a lista no cabeçalho de `STATUS`, desmarque **Cancelled** e clique em **OK**. Etapa: **Filtrar linhas**.
5. Clique em **Mesclar consultas**, escolha `PRODUCTS`, clique em `PRODUCTCODE` nas duas tabelas, mantenha **Externa esquerda** e, em **Colunas a adicionar**, deixe só `PRODUCTLINE`. Etapa: **Mesclar consultas**.
6. Selecione `ORDERDATE` e `PRODUCTLINE` e clique em **Agrupar por**. Adicione as saídas **Orders** (**Contagem distinta sem nulos** de `ORDERNUMBER`), **Sales** (**Soma** de `TOTALPRICE`) e **Units** (**Soma** de `QUANTITYORDERED`). Etapa: **Agrupar por**.
7. Em **Nome**, digite `daily_product_line_sales` e clique em **Fechar e aplicar**.

<div align="left"><img src="./images/query-editor-applied-steps.png" alt="Consulta daily_product_line_sales pronta: colunas ORDERDATE, PRODUCTLINE, Orders, Sales e Units, linhas a partir de 2003-01-05 Vintage Cars 1 12133.25 151, e Etapas aplicadas com Tabela de origem, Remover colunas, Tipo alterado, Filtrar linhas, Mesclar consultas e Agrupar por, esta selecionada" width="100%" /></div>

A tela do modelo ganha a tabela `daily_product_line_sales` com o selo **SQL**, uma dimensão com as cinco colunas como atributos e um grupo de medidas com **Fact Count**, **Orders**, **Sales** e **Units**. `ORDERFACT` aparece marcada no painel de dados, e a caixa **Esquema** mostra *public 1 em uso*. Se os relatórios não devem agrupar por `Orders`, `Sales` e `Units`, remova-as da dimensão. Depois, salve o modelo.

<div align="left"><img src="./images/query-editor-model-table.png" alt="Modelador depois de Fechar e aplicar: SampleData com Esquema public 1 em uso, ORDERFACT marcada na lista de tabelas, a tabela daily_product_line_sales com o selo SQL e os campos ORDERDATE, Orders, PRODUCTLINE, Sales e Units na tela, e daily_product_line_sales em Dimensões e Métricas" width="100%" /></div>

## Trabalhar com colunas

Cada cabeçalho de coluna tem um ícone de tipo, o nome da coluna e **▾**.

- **Selecionar colunas**: clique em um cabeçalho; Ctrl+clique ou Shift+clique acrescenta outras. Muitos comandos atuam sobre as colunas selecionadas e ficam indisponíveis, com a dica *Selecione uma coluna primeiro*, até você selecionar uma. Os que precisam de duas colunas, como **Mesclar colunas**, dizem *Selecione duas ou mais colunas*.
- **Mudar o tipo**: clique no ícone de tipo e escolha **Decimal (28, 8)**, **Inteiro**, **Texto**, **Data** ou **Data e hora**.
- **Renomear**: clique duas vezes no nome da coluna.
- **Filtrar**: clique em **▾**. Veja [Filtrar linhas](#filter-rows).
- **Menu do cabeçalho**: clique com o botão direito em um cabeçalho para **Remover colunas**, **Remover outras colunas**, **Duplicar coluna**, **Tipo de dados**, **Formato** (colunas de texto), **Substituir valores**, **Agrupar por**, **Preenchimento**, **Transformar colunas em linhas**, **Transformar outras colunas em linhas**, **Renomear** e **Mover**.
- **Menu da célula**: clique com o botão direito em uma célula para **Copiar**, filtrar por aquele valor (**Filtros de texto**, **Filtros de número** ou **Filtros de data**, conforme o tipo da coluna; **É nulo** e **Não é nulo** em uma célula vazia) e **Substituir valores**.

### Filtrar linhas

**▾** abre uma lista com os valores da coluna na etapa atual, com **Remover vazios**, os filtros do tipo da coluna (**Filtros de texto**, **Filtros de número** ou **Filtros de data**) e **Pesquisar**. Desmarque os valores que devem sair e clique em **OK**.

<div align="left"><img src="./images/query-editor-filter-list.png" alt="Lista de valores de STATUS com Remover vazios, Filtros de texto, Pesquisar, (Selecionar tudo) marcado em parte, Cancelled desmarcado e Disputed, In Process, On Hold, Resolved e Shipped marcados, com OK e Cancelar" width="80%" /></div>

- A lista traz os valores distintos da consulta inteira, e não só os das 50 linhas da prévia, em blocos de 1.000. Se há mais, ela avisa *A lista pode estar incompleta.* e oferece **Carregar mais**.
- Valores vazios aparecem como **(null)** e **(em branco)**.
- Se você desmarca menos da metade dos valores, a etapa mantém todos os outros, inclusive os que estão além da parte carregada da lista e os NULL. Caso contrário, mantém exatamente os valores marcados.

### Mudar tipos

Quando a mudança de tipo falha em um valor, ele vira NULL, e a consulta não para. Acima da prévia, **Verificar amostra** compara a entrada e a saída da etapa nas linhas da prévia: *Linhas de entrada 50 · Nulos originais 0 · Falhas de conversão 0*. **Verificar todas as linhas** faz a contagem na tabela inteira e lista exemplos de valores que falharam. Confira esse resultado antes de confiar em uma coluna convertida.

### Mesclar outra tabela

**Mesclar consultas** traz colunas de outra tabela da mesma fonte de dados, associada por uma ou mais colunas de chave, como uma busca em uma tabela de referência.

<div align="left"><img src="./images/query-editor-merge-queries.png" alt="Janela Mesclar consultas: ORDERFACT em cima, com PRODUCTCODE selecionada; PRODUCTS embaixo, com PRODUCTCODE selecionada; Tipo de junção Externa esquerda (todas da primeira, correspondentes da segunda); a mensagem A seleção corresponde a 50 das primeiras 50 linhas.; e Colunas a adicionar com (Selecionar todas as colunas) e Usar o nome da tabela como prefixo" width="85%" /></div>

1. Escolha o esquema e a **Outra tabela**. A lista aceita busca.
2. Clique na coluna de chave da primeira tabela e depois na coluna correspondente da outra. Se a chave é composta, clique em mais pares, na mesma ordem dos dois lados.
3. Escolha o **Tipo de junção**: **Externa esquerda** mantém todas as linhas da primeira tabela e deixa as novas colunas vazias onde não há correspondência; **Interna** mantém só as linhas correspondentes.
4. Leia a linha de correspondência, por exemplo *A seleção corresponde a 50 das primeiras 50 linhas.*
5. Marque as **Colunas a adicionar**. Com **Usar o nome da tabela como prefixo**, elas recebem nomes como `PRODUCTS.PRODUCTLINE`; desmarque a opção para manter os nomes simples.

Se as duas tabelas já têm um relacionamento no modelo, a janela avisa *Estas tabelas já estão relacionadas no modelo.* Para filtrar ou agrupar pelas colunas da outra tabela, o relacionamento muitas vezes é suficiente.

Depois da mesclagem, **Verificar amostra** mostra *Linhas de entrada · Linhas da esquerda com correspondência · Linhas da esquerda sem correspondência · Linhas adicionais · Linhas de saída*. **Linhas adicionais** acima de 0 quer dizer que uma chave encontrou várias linhas na outra tabela e duplicou linhas da primeira, o que infla as somas. Nesse caso, **Fechar e aplicar** pergunta *Foram encontradas várias correspondências. Aplicar?* Corrija as chaves ou, se a duplicação é intencional, escolha **Aceitar várias correspondências**.

**Acrescentar consultas** adiciona as linhas de outras tabelas abaixo das atuais.

### Agrupar linhas

**Agrupar por** reduz a tabela a uma linha por combinação das colunas de grupo. As colunas que você selecionou já vêm como grupos; **Adicionar agrupamento** acrescenta outras.

<div align="left"><img src="./images/query-editor-group-by.png" alt="Janela Agrupar por, com grupos ORDERDATE e PRODUCTLINE, as saídas Orders como Contagem distinta sem nulos de ORDERNUMBER, Sales como Soma de TOTALPRICE e Units como Soma de QUANTITYORDERED, e os botões Adicionar agrupamento e Adicionar agregação" width="70%" /></div>

Cada saída tem um **Nome da nova coluna**, uma **Operação** (**Soma**, **Média**, **Mínimo**, **Máximo**, **Contagem de linhas**, **Contagem distinta sem nulos**) e uma **Coluna**. **Adicionar agregação** acrescenta outra saída. As colunas que não são agrupadas nem agregadas saem da tabela.

O agrupamento fixa a granularidade da tabela. `daily_product_line_sales` tem uma linha por dia e linha de produto; por isso, os relatórios sobre ela não podem filtrar por cliente nem por status do pedido. Deixe nos grupos todas as colunas pelas quais você precisa analisar os dados, ou mantenha a tabela de detalhes como está e agregue com medidas.

## Comandos da faixa de opções

**Página Inicial** reúne os comandos mais usados: **Atualizar prévia**, **Editor avançado**, **Escolher colunas**, **Remover colunas**, **Remover duplicatas**, **Tipo de dados**, **Substituir valores**, **Dividir coluna**, **Agrupar por**, **Mesclar consultas** e **Acrescentar consultas**. As outras duas abas são estas:

<div align="left"><img src="./images/query-editor-ribbon-transform.png" alt="Aba Transformar: grupo Tabela com Agrupar por e Contar linhas; Qualquer coluna com Tipo de dados, Renomear, Substituir valores, Preenchimento, Coluna dinâmica, Transformar colunas em linhas e Mover; Coluna de texto com Dividir coluna, Extrair e Formato; Coluna de número com Arredondamento, Trigonometria e Científico; Coluna de data e hora com Data e hora" width="100%" /></div>

| Grupo de Transformar | Comandos |
| --- | --- |
| **Tabela** | **Agrupar por**, **Contar linhas** |
| **Qualquer coluna** | **Tipo de dados**, **Renomear**, **Substituir valores**, **Preenchimento** (**Para baixo**, **Para cima**, **Preencher nulos com um valor**), **Coluna dinâmica**, **Transformar colunas em linhas** (**Transformar colunas em linhas**, **Transformar outras colunas em linhas**), **Mover** (**Mover para a esquerda**, **Mover para a direita**, **Para o início**, **Para o fim**) |
| **Coluna de texto** | **Dividir coluna**, **Formato** (**minúsculas**, **MAIÚSCULAS**, **Aparar**, **Remover espaços à esquerda**, **Remover espaços à direita**), **Extrair** (**Comprimento do texto**, **Por posição**, **Antes do primeiro delimitador**, **Após o primeiro delimitador**) |
| **Coluna de número** | **Arredondamento** (**Arredondar**, **Arredondar para cima**, **Arredondar para baixo**), **Científico** (**Valor absoluto**, **Potência**, **Raiz quadrada**, **Exponencial**, **Logaritmo natural**, **Sinal**), **Trigonometria** |
| **Coluna de data e hora** | **Data e hora** (do ano ao segundo) |

Os comandos de Transformar alteram as próprias colunas selecionadas.

### Adicionar coluna

Os comandos de Adicionar coluna mantêm as colunas selecionadas e criam uma nova.

<div align="left"><img src="./images/query-editor-ribbon-add-column.png" alt="Aba Adicionar coluna: grupo Geral com Coluna personalizada, Coluna condicional, Coluna de índice, Duplicar coluna, Coluna constante, Coluna agregada por grupo e Hora atual; Do texto com Mesclar colunas e Extrair; Do número com Padrão, Arredondamento, Científico e Trigonometria; De data e hora com Data e hora e Diferença de tempo" width="100%" /></div>

| Grupo de Adicionar coluna | Comandos |
| --- | --- |
| **Geral** | **Coluna personalizada** (uma expressão SQL, veja [Colunas calculadas](/documentation/Model/Calculated-Field/)), **Coluna condicional**, **Coluna de índice** (**De 0**, **De 1**, **Personalizado…**), **Duplicar coluna**, **Coluna constante**, **Coluna agregada por grupo**, **Hora atual** |
| **Do texto** | **Mesclar colunas**, **Extrair** |
| **Do número** | **Padrão** (**Adicionar**, **Subtrair**, **Multiplicar**, **Dividir**), **Científico**, **Arredondamento**, **Trigonometria** |
| **De data e hora** | **Data e hora**, **Diferença de tempo** |

A divisão sempre retorna decimais, mesmo entre duas colunas de inteiros, e uma divisão por zero retorna NULL em vez de erro.

Um comando fica indisponível quando não serve para a coluna selecionada, com a dica *Tipo de coluna incompatível*, ou quando o banco da fonte de dados não consegue executá-lo, com *Indisponível para este dialeto de banco de dados*.

## Gerenciar as etapas aplicadas

<div align="left"><img src="./images/query-editor-step-menu.png" alt="Etapas aplicadas com Mesclar consultas selecionada e o menu aberto: Editar configurações, Excluir, Excluir até o fim, Inserir etapa depois e Exibir SQL; acima da prévia, Verificar amostra com Linhas de entrada 50, Linhas da esquerda com correspondência 50, Linhas da esquerda sem correspondência 0, Linhas adicionais 0 e Linhas de saída 50" width="100%" /></div>

- Clique em uma etapa para ver os dados depois dela. A prévia, a lista de colunas e os comandos passam a trabalhar naquele ponto.
- A engrenagem (**Editar configurações**) reabre a janela da etapa; **×** (**Excluir etapa**) ou a tecla Delete a remove. As setas abaixo da lista movem a etapa selecionada para cima ou para baixo.
- Clique com o botão direito em uma etapa para **Editar configurações**, **Excluir**, **Excluir até o fim**, **Inserir etapa depois** e **Exibir SQL**.
- Uma etapa nova vai para o fim da lista. Se uma etapa anterior está selecionada, o Datafor pergunta antes: *Tem certeza de que deseja inserir uma etapa? Uma etapa intermediária pode afetar as etapas seguintes.* Ao excluir uma etapa do meio, pergunta: *Tem certeza de que deseja excluir esta etapa? As etapas seguintes que dependem dela podem falhar.*
- **Fechar e aplicar** sempre aplica todas as etapas, qualquer que seja a selecionada.

### Quando uma etapa falha

Uma etapa que deixou de funcionar, como um filtro em uma coluna removida por uma etapa inserida antes, fica vermelha e com um sinal de alerta. A prévia mostra os dados da última etapa que funciona, e a mensagem diz qual etapa falhou e por quê:

<div align="left"><img src="./images/query-editor-failed-step.png" alt="Etapa com falha: Filtrar linhas, Coluna indisponível, STATUS, com Última etapa concluída e o botão Editar configurações" width="85%" /></div>

Clique em **Editar configurações** para corrigir a etapa ou exclua-a.

## Ver e escrever o SQL

**Exibir SQL**, no menu de uma etapa, mostra o SQL até aquela etapa, com **Copiar**. Cada etapa envolve a anterior em uma subconsulta. O Datafor escreve o SQL no dialeto da fonte de dados e põe os nomes entre aspas como aquele banco exige. Desde a versão 11.00, isso inclui BigQuery, Databricks, Redshift, SAP HANA e Dameng.

<div align="left"><img src="./images/query-editor-view-sql.png" alt="Exibir SQL da etapa Agrupar por: SELECT ORDERDATE, PRODUCTLINE, COUNT(DISTINCT ORDERNUMBER) AS Orders, SUM(TOTALPRICE) AS Sales e SUM(QUANTITYORDERED) sobre subconsultas aninhadas com a lista de colunas, o CAST de ORDERNUMBER, WHERE STATUS NOT IN ('Cancelled') OR STATUS IS NULL, LEFT JOIN public.PRODUCTS por PRODUCTCODE e GROUP BY ORDERDATE, PRODUCTLINE, com Copiar e Fechar" width="85%" /></div>

**Editor avançado**, na aba **Página Inicial**, abre o SQL de todas as etapas para edição. Escreva um único `SELECT`, sem ponto e vírgula no fim, no dialeto SQL da fonte de dados, e dê um alias a cada coluna calculada: os nomes das colunas viram os campos da tabela.

<div align="left"><img src="./images/query-editor-advanced-editor.png" alt="Editor avançado de daily_product_line_sales com a observação Editar o SQL substitui as etapas aplicadas por este SQL., o SQL gerado em uma caixa editável e os botões Cancelar e Concluído" width="85%" /></div>

Se você muda o SQL e clica em **Concluído**, ele substitui as etapas: **Etapas aplicadas** passa a ter só **SQL editado manualmente**, e uma barra informa *Esta consulta usa SQL escrito à mão.* A prévia continua funcionando, e **Fechar e aplicar** aplica esse SQL. Para mudá-lo de novo, clique em **Editor avançado** na barra. **Voltar aos passos visuais** pergunta *Gerar SQL a partir dos passos visuais e substituir as alterações manuais?* e recupera as etapas como estavam antes da edição.

<div align="left"><img src="./images/query-editor-hand-written-sql.png" alt="Barra Esta consulta usa SQL escrito à mão. com Editor avançado e Voltar aos passos visuais, e Etapas aplicadas com a única entrada SQL editado manualmente" width="100%" /></div>

## Aplicar a consulta ao modelo

**Fechar e aplicar** executa a consulta e leva as colunas dela para a tabela do modelo. **Cancelar** fecha o editor; se há etapas não aplicadas, pergunta antes *Descartar alterações não aplicadas?* Com **Nova consulta**, **Fechar e aplicar** aplica a tabela em que você está; se outras tabelas da lista têm alterações não aplicadas, a próxima delas se abre.

Se a tabela já está no modelo, ela é atualizada no lugar. Os relacionamentos, os atributos, as medidas e as medidas calculadas que os usam continuam como estão:

- **Colunas novas** entram na dimensão e no grupo de medidas, como em uma tabela recém-adicionada.
- **Colunas removidas** levam junto o atributo ou a medida, se foi o Datafor que os gerou e você nunca os editou.
- **Colunas removidas que ainda estão em uso**, por um atributo ou medida editada, uma chave, um relacionamento ou um nível de hierarquia, são listadas antes: *O novo SQL não tem mais N campo(s) em uso*. **Voltar para editar** retorna ao editor. **Salvar mesmo assim** aplica a consulta e mantém as referências; elas aparecem como erros no [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/), onde você corrige ou remove cada uma antes que os relatórios usem o modelo.

<div align="left"><img src="./images/query-editor-dropped-fields.png" alt="O novo SQL não tem mais 1 campo(s) em uso: Units, medida Units sold, com a explicação de que as referências são mantidas e sinalizadas no painel de diagnóstico, e os botões Voltar para editar e Salvar mesmo assim" width="520px" /></div>

- **Colunas que mudam de tipo** e são usadas por um relacionamento ou por outro objeto do modelo aparecem em *Tipo alterado em colunas em uso*, com *Revise as relações e os objetos afetados antes de aplicar.* Depois de conferi-los, clique em **Aplicar ao modelo**.
- **Renomear uma coluna** equivale a remover a antiga e adicionar uma nova. Para renomear um campo em uso, mantenha o nome da coluna e mude a legenda do atributo ou da medida.
- Se você excluir todas as etapas, a tabela do modelo volta a ser a tabela de origem simples.

Nada é armazenado até você clicar em **Salvar** no modelador.

## Quem pode usar o editor de consultas

Cada prévia e cada verificação executa SQL na fonte de dados. Por isso, **Nova consulta** e **Editar consulta** só aparecem para quem pode fazer isso:

- Administradores.
- Outros usuários com **Controle total** na conexão, se ela não for sensível. São sensíveis as conexões com mecanismos que rodam dentro do Datafor (DuckDB e semelhantes), as conexões JNDI e as conexões com o servidor de banco de dados que hospeda o repositório do Datafor, quando a conta usada alcança o repositório.
- Em um conjunto de dados de arquivo, os usuários que podem gerenciá-lo. O SQL sobre ele só pode ler as tabelas desse mesmo conjunto.

O Datafor recusa SQL que chame funções de servidor bloqueadas, como `dblink`, `pg_read_file`, `load_file`, `sleep` ou `xp_cmdshell`. Quem não é administrador não consegue salvar um modelo que tenha uma tabela criada no editor de consultas em uma conexão sensível: o salvamento falha com *Este modelo usa SQL personalizado (visões SQL, colunas calculadas ou scripts), o que exige permissão de SQL personalizado na fonte de dados.* Veja [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

## Views SQL de versões anteriores

Desde a versão 11.00, a barra de ferramentas tem **Nova consulta** no lugar de **SQL**, e não se criam mais views SQL. As que já existem nos modelos continuam funcionando, também com o selo **SQL**:

- **Editar consulta** abre a view no editor de consultas, com o SQL dela como **Tabela de origem**, e você pode acrescentar etapas a partir daí.
- **Editar** abre a janela anterior, **Editar visualização SQL**: mude o **Nome da Visualização** ou a **Expressão SQL**, clique em **Executar** para ver os campos e linhas de amostra e clique em **OK**. As colunas que o novo SQL deixa de ter, mas o modelo ainda usa, são listadas como em [Aplicar a consulta ao modelo](#apply-the-query-to-the-model).

## Veja também

- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Colunas calculadas](/documentation/Model/Calculated-Field/)
- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
