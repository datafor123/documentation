---
source: d569e67e6c
title: Conjuntos de dados e parâmetros
description: "Conjuntos de dados de modelo e SQL, a sintaxe de parâmetros #{} e ${} no SQL, como os parâmetros filtram os conjuntos, de onde vêm os valores, datas relativas como padrão, listas de opções, dependência em cascata, parâmetros ocultos e os marcadores que podem entrar nos textos."
---

# Conjuntos de dados e parâmetros

As linhas de um relatório paginado vêm de **conjuntos de dados**, e o leitor as restringe com **parâmetros**. Um parâmetro não filtra nada sozinho: quem lê o valor dele são os **filtros** de um conjunto de dados de modelo ou os marcadores `#{parameter}` de um conjunto de dados SQL. O mesmo parâmetro pode controlar vários conjuntos.

## Conjuntos de dados

Os conjuntos de dados aparecem na aba **Dados**, abaixo dos parâmetros; **+** adiciona um. O conjunto de modelo leva o nome do modelo; o conjunto SQL, o da conexão. Clique em um conjunto para recolher ou expandir a árvore de campos. Cada linha tem botões para editar e excluir e, nos conjuntos SQL, também **Executar**, que busca os campos e as linhas de exemplo. A tabela ou tabela cruzada, a lista de opções de um parâmetro e os campos do cabeçalho ou do rodapé indicam de qual conjunto leem os dados. Um conjunto em uso não pode ser excluído; a mensagem diz quais elementos o usam.

![Caixa de diálogo Adicionar conjunto de dados: Tipo, com Conjunto de dados de modelo e Conjunto de dados SQL, e o modelo de análise](./images/dataset-dialog-model.png)

### Conjunto de dados de modelo

Um conjunto de dados de modelo lê um **modelo de análise** pelo mesmo mecanismo dos gráficos de painel. Escolha o modelo, e a árvore de campos mostra as dimensões (com hierarquias, níveis e atributos), as medidas e as medidas calculadas. Você não escreve consulta: o designer a monta a partir dos campos que você põe no relatório, e o conjunto devolve uma linha para cada combinação dos campos de dimensão em uso.

- A segurança em nível de linha e as permissões do modelo valem para o leitor que executa o relatório.
- Os níveis de uma hierarquia de datas chegam como texto, por exemplo `2025`, `2025-Q3`, `2025-08` ou `2025-08-15`.
- As medidas mantêm a agregação do modelo. O relatório pode totalizar somas e contagens; para médias, contagens distintas e medidas calculadas, use **Calculado pelo modelo** (veja [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/#totals)).
- Serve para resumos. O conjunto de modelo é calculado e mantido na memória como um único resultado e exporta no máximo 100.000 linhas; listagens longas de detalhes devem ficar em um conjunto SQL.
- Precisa do plugin de painéis no servidor. Sem ele, a caixa de diálogo avisa: *O Visualizer não está instalado; conjuntos de dados de modelo não estão disponíveis*.

#### Filtros

O jeito mais rápido de filtrar é [criar um parâmetro a partir de um campo](#add-a-parameter): ele filtra todos os conjuntos de modelo do relatório que têm esse campo. A tabela **Filtros** de um conjunto de modelo, na caixa de diálogo do conjunto, mostra essas condições e aceita outras suas, com valores fixos ou parâmetros:

| Filtro | Valor | Comportamento |
| --- | --- | --- |
| **É um de** | Nomes fixos de membros ou um parâmetro | Mantém os membros listados. O nome precisa ser exatamente igual. Funciona tanto com níveis de texto quanto com numéricos. |
| **Intervalo de datas** | Início e fim, cada um com uma data ou um parâmetro | Mantém os dias entre os dois, inclusive os próprios; uma das pontas pode ficar vazia. |

Um filtro cujo parâmetro não tem valor é ignorado. Ou seja, um parâmetro opcional vazio quer dizer “sem filtro”, e não “nenhuma linha”.

O intervalo de datas cobre dias inteiros, do começo do primeiro ao fim do último, no [fuso horário](/documentation/System/System-Configuration/#time-zone) do locatário.

### Conjunto de dados SQL

Um conjunto de dados SQL executa o SQL que você escreve sobre uma **conexão com o banco de dados** de **Fontes de dados**. **Executar** roda a consulta com os valores atuais dos parâmetros e mostra os campos e as linhas de exemplo; os nomes dos campos são os das colunas do resultado.

![Conjunto de dados SQL com uma condição sobre #{startDate} e outra, opcional, sobre #{regions}; a dica de sintaxe abaixo do SQL, os campos de valor dos dois parâmetros e o botão Executar](./images/dataset-dialog-sql.png)

```sql
select region, city, order_date, amount
from sales
where order_date >= #{startDate}
  [[ and region in (#{regions}) ]]
```

Os parâmetros são escritos como nas views SQL de um modelo:

| Sintaxe | O que acontece | Use para |
| --- | --- | --- |
| `#{name}` | Parâmetro preparado: é trocado por `?` e vinculado com o tipo do parâmetro. Um parâmetro de seleção múltipla se expande para `?, ?, ?`, e por isso `in (#{regions})` funciona. Não use aspas em volta. | Quase tudo: datas, números, texto, listas. |
| `'${name}'` | Substituição de texto dentro de aspas que você mesmo escreve. As aspas simples do valor são duplicadas, e valores com barra invertida são recusados. Vários valores viram `a','b`, e por isso `in ('${regions}')` funciona; sem valor, o resultado é uma string vazia. | Montar parte de uma string, por exemplo `like '${prefix}%'`. |
| `${name}` sem aspas | Um número entra no SQL como está (um número negativo, como `(-5)`); qualquer outro valor é vinculado como em `#{name}`. | Relatórios escritos para uma versão anterior e contas como `time_id = ${t}`. |

Um parâmetro que o SQL usa, mas que o relatório ainda não tem, aparece em **Parâmetros** como *Usados no SQL, ainda não definidos*; clique nele para criá-lo.

Regras verificadas ao salvar. Se alguma não for cumprida, o relatório é salvo, mas não pode ser aberto no visualizador até ser corrigido:

- Um parâmetro só pode ficar onde caberia um valor. Nenhuma das duas sintaxes substitui o nome de uma tabela ou coluna, e um parâmetro logo depois de `order by` ou `group by`, ou seguido de `asc`/`desc`, não é permitido.
- `#{name}` dentro de aspas não é permitido.
- Todo parâmetro usado precisa estar definido no relatório. Se o nome só difere em maiúsculas e minúsculas, a mensagem mostra a grafia certa.
- A instrução precisa ser um único `select` somente leitura: sem `select … into`, sem `for update` e, para quem não é administrador, sem funções que leiam ou gravem arquivos do servidor ou executem algo em outros bancos. Além disso, a consulta roda em uma transação somente leitura, que é desfeita no fim.
- Parâmetros dentro de comentários são ignorados, e `[[ ]]` dentro de aspas ou comentários é texto comum.

Ponha uma condição entre `[[ … ]]` para que ela seja retirada quando algum parâmetro dentro dela não tiver valor. Sem os colchetes, um parâmetro `#{}` vazio vincula `NULL`, e `region in (NULL)` não devolve nenhuma linha.

Um parâmetro de seleção múltipla é vinculado com o tipo do campo das opções: se elas vêm de uma coluna de inteiros, `in (#{storeIds})` compara inteiros. Se você nunca executou o conjunto que fornece as opções, o designer o executa uma vez em segundo plano para saber os tipos dos campos.

**Bancos de dados.** Os conjuntos SQL são testados em PostgreSQL (e Greenplum), MySQL, SQL Server, Oracle, ClickHouse e, a partir da versão 11.00, BigQuery, Databricks e Vertica. Em todos eles, parâmetros de data e de data e hora são vinculados como datas, e `order_date >= #{startDate}` dispensa conversão. Um ponto e vírgula no fim é retirado antes da execução, e em uma conexão com o SQL Server são aceitos nomes entre colchetes, como `[Order Date]`. Valores que o driver devolve em um tipo próprio (arrays, tuplas) chegam como texto.

**Datas nos resultados.** **Executar**, as linhas de exemplo da tela e as listas de opções mostram datas como `yyyy-MM-dd` e datas com hora como `yyyy-MM-dd HH:mm:ss` (com `.SSS` quando o valor tem milissegundos). No relatório, uma coluna de data sem **Formato** sai do mesmo jeito; para mudar, dê à coluna um padrão de data como `dd.MM.yyyy` ou `MMM yyyy`. Uma dimensão de data em uma tabela cruzada sai como `yyyy-MM-dd`, ou com a hora, se algum dos valores tiver hora. As datas continuam sendo datas: ordenação, comparações e células de data do Excel usam o valor, não o texto.

**Permissões.** Escrever SQL é uma ação restrita:

- Para adicionar um conjunto SQL, mudar o SQL ou a conexão dele ou executá-lo no designer, você precisa de permissão de *SQL nativo* na conexão, isto é, da permissão de gerenciá-la. A lista de conexões da caixa de diálogo só mostra aquelas em que você pode escrever SQL. Um conjunto SQL que você não pode editar continua no relatório sem alteração, e você pode editar o resto.
- Mudar um parâmetro do qual um conjunto SQL depende, de forma que ele fique menos restrito (por exemplo, reexibir um parâmetro oculto cujo padrão é `currentUser`), conta como mudar esse SQL.
- O leitor só precisa de permissão de leitura no relatório e de permissão para ver a conexão. Sem esta última, o painel de parâmetros mostra *sem acesso à conexão de dados*.
- Um erro de SQL aparece como *Dataset X failed:*, seguido da primeira linha da mensagem do banco. Quando os tipos não combinam (um texto vinculado a uma coluna numérica, um valor sim/não vinculado a uma coluna 0/1), há também uma dica.
- É possível exportar até 200.000 linhas de um conjunto SQL.

### Quando um campo deixa de existir

Quando você aponta uma tabela ou tabela cruzada para outro conjunto, ou muda o modelo, o cubo ou o SQL de um conjunto, o designer primeiro lista os campos usados no relatório que o novo conjunto não tem. **Manter campos** os deixa no lugar, marcados em vermelho na tela, na estrutura e nas listas de campos, para você substituí-los um a um. **Remover estes campos** os exclui da tabela, da tabela cruzada, do cabeçalho e do rodapé. Os campos que faltam em um conjunto de modelo geram avisos ao salvar e ficam fora da consulta, e o resto do relatório continua funcionando.

## Parâmetros

Os parâmetros ficam no alto da aba **Dados**, com o rótulo e o tipo. Clique em um deles para editá-lo no painel de propriedades.

### Adicionar um parâmetro

Clique em **+** ao lado de **Parâmetros** e responda *Filtrar por qual campo?*:

<img src="./images/parameter-add-by-field.png" alt="O botão + ao lado de Parâmetros abre a caixa Filtrar por qual campo?, com uma lista pesquisável de campos e Parâmetro manual no fim" width="420" />

- **Um campo como Region** cria um parâmetro de seleção múltipla que tem como opções os membros do campo.
- **Um campo de data** cria um intervalo de datas: dois parâmetros, como `date_from` e `date_to`, que o leitor preenche em um único seletor de período.
  <img src="./images/parameter-date-range.png" alt="Propriedades de um parâmetro de intervalo de datas: Seleção em Intervalo de datas, com Padrão · de e Padrão · até" width="300" />

- **Parâmetro manual** cria um parâmetro vazio. Use-o para conjuntos SQL, textos de busca e limites.

Um parâmetro criado a partir de um campo filtra **todos** os conjuntos de modelo do relatório que têm esse campo, inclusive os que você adicionar depois; o designer diz quais são. Cada campo tem um só parâmetro: escolher o campo de novo seleciona o que já existe. O menu de contexto de um campo na árvore faz o mesmo, com **Filtrar por parâmetro** ou **Filtrar por parâmetros de intervalo de datas**:

![Menu de contexto do campo Region: Adicionar como coluna, Filtrar por parâmetro](./images/designer-field-context-menu.png)

### Propriedades do parâmetro

<img src="./images/designer-parameter-props.png" alt="Parâmetro region: Nome, Rótulo, Origem do valor em Dados, com Larkwood Retail Sales e o valor armazenado Store › Geography › Region, Exibido como, Seleção múltipla, Valor padrão, Obrigatório, Ocultar no painel de parâmetros e, em Filtra, Region (do campo de opções) e Filtrar um campo" width="300" align="right" />


| Propriedade | Significado |
| --- | --- |
| **Nome** | Usado em `#{name}`, `${name}`, `{name}`, nas URLs (`p_name`) e nas listas. Letras, dígitos e sublinhados, começando por uma letra. Um nome novo passa a valer quando você sai do campo ou pressiona Enter, e todas as referências (filtros de conjuntos, SQL, textos, campos do cabeçalho e do rodapé) são renomeadas junto. |
| **Rótulo** | O que o leitor vê no painel de parâmetros e em `{_filters}`. |
| **Tipo** | **Texto**, **Número**, **Data**, **Data e hora** ou **Sim/Não**. Aparece quando o tipo não decorre do campo ou da origem. Mudá-lo apaga um valor padrão que deixe de servir. |
| **Seleção múltipla** | O leitor pode escolher vários valores. |
| **Seleção** | Para datas: **Data única** ou **Intervalo de datas**, com início e fim. Um intervalo são dois parâmetros, `<name>_from` e `<name>_to`, cada um com o seu padrão (**Padrão · de**, **Padrão · até**); no SQL, use cada um pelo próprio nome. |
| **Valor padrão** | O valor usado quando nenhum é passado. Precisa servir para o tipo; caso contrário, o relatório é salvo, mas não pode ser aberto no visualizador até ser corrigido. Para datas, use uma data relativa (abaixo) ou fixa, como `2026-01-31`; texto aceita `currentUser`; se há opções, escolha o padrão entre elas. |
| **Obrigatório** | O relatório só é executado quando o parâmetro tem valor. A verificação é feita no visualizador e de novo no servidor, em visualizações, exportações e assinaturas. |
| **Ocultar no painel de parâmetros** | O parâmetro não aparece; o valor vem da URL (`p_name`), de uma assinatura ou do padrão, e ele fica fora de `{_filters}`. Um parâmetro oculto e obrigatório sem valor padrão gera um aviso na validação. |
| **Origem do valor** | De onde vêm as opções do leitor; veja abaixo. |
| **Filtra** | Os campos de modelo que este parâmetro filtra. **Filtrar um campo** acrescenta um, por exemplo quando dois modelos dão nomes diferentes à mesma coisa; **×** retira. Um intervalo de datas filtra campos de data. |

<br clear="all" />

Se você excluir um parâmetro que ainda é usado, o designer primeiro lista onde. Ao salvar, há um aviso sobre os parâmetros que nenhum conjunto, texto ou campo usa.

### Origem do valor

| Opção | O que o leitor recebe |
| --- | --- |
| **Manual** | Um campo para digitar o valor. Datas, com ou sem hora, têm sempre um seletor de data. |
| **Dados** | Uma lista suspensa preenchida por um conjunto de dados: **Conjunto de dados**, **Valor armazenado** (o campo cujo valor é passado adiante) e, se quiser, **Exibido como** (o campo que o leitor vê). |
| **Global** | Um parâmetro global de **Ferramentas › Parâmetros**. O padrão e as opções dele valem quando o relatório não define os próprios; um parâmetro global do tipo consulta executa o SQL somente leitura dele (primeira coluna, o valor; segunda, o rótulo). |
| **Usuário** | Uma variável do sistema, sempre com o valor do usuário conectado. O parâmetro não aparece no visualizador, e valores passados em uma URL, requisição ou assinatura são ignorados, para que ninguém se passe por outra pessoa. Os downloads em segundo plano usam o valor de quem os executa; as assinaturas, o do proprietário, exceto com **Parâmetros por pessoa**, que usa o nome de usuário de cada destinatário. |

Para restringir os dados à pessoa que vê o relatório, use **Usuário**. Um parâmetro visível com o padrão `currentUser` apenas *sugere* o nome de usuário, e o leitor pode trocá-lo; o designer avisa quando um parâmetro assim alimenta um conjunto de dados. Já um parâmetro oculto com o padrão `currentUser` também só aceita o usuário conectado.

### Datas relativas

O valor padrão de um parâmetro de data, com ou sem hora, pode ser uma data calculada cada vez que o relatório é aberto ou executado. Escolha-a na lista **Valor padrão**; a dica abaixo mostra que data ela dá hoje.

![Parâmetro de intervalo de datas com a lista Padrão · de aberta: Hoje, Ontem, Segunda-feira desta semana, Domingo desta semana e as outras datas relativas com as palavras-chave](./images/designer-date-parameter.png)

| Palavra-chave | Data |
| --- | --- |
| `today`, `yesterday` | Hoje, ontem |
| `firstDayOfWeek`, `lastDayOfWeek` | Segunda-feira e domingo desta semana |
| `firstDayOfLastWeek`, `lastDayOfLastWeek` | Segunda-feira e domingo da semana passada |
| `firstDayOfMonth`, `lastDayOfMonth`, `firstDayOfLastMonth`, `lastDayOfLastMonth` | Este mês e o mês passado |
| `firstDayOfQuarter`, `lastDayOfQuarter`, `firstDayOfLastQuarter`, `lastDayOfLastQuarter` | Este trimestre e o trimestre passado |
| `firstDayOfYear`, `lastDayOfYear`, `firstDayOfLastYear`, `lastDayOfLastYear` | Este ano e o ano passado |

A semana começa na segunda-feira. Em um parâmetro de data e hora, `today` é o momento atual, `lastDayOf…` termina às 23:59:59 e as outras começam às 00:00. As palavras-chave também funcionam em uma URL (`p_startDate=firstDayOfLastMonth`) e nas assinaturas, que as recalculam a cada execução. É assim que um relatório diário, semanal ou mensal cobre sempre o período certo.

“Hoje” é a data no [fuso horário](/documentation/System/System-Configuration/#time-zone) do seu locatário, não no do servidor nem no do leitor. Por isso, a visualização no designer, o visualizador, as exportações e as assinaturas coincidem: para quem está em Nova York e abre às 22h um relatório de um locatário configurado como Asia/Shanghai, `today` já é o dia seguinte.

### Como os valores se comportam no visualizador

- **Não passado e limpo são coisas diferentes.** Um parâmetro que não é passado recebe o valor padrão. Um que o leitor limpou continua vazio, e assim dá para voltar a **Todos** mesmo em um parâmetro com padrão. Strings vazias, listas vazias e itens vazios em uma lista contam como sem valor.
- **Parâmetros Sim/Não** oferecem **Todos / Sim / Não**; os obrigatórios, só **Sim / Não**.
- **Parâmetros de seleção múltipla com opções** têm **Selecionar tudo** e **Limpar**; depois de uma pesquisa, **Selecionar resultados (n)** marca o que foi encontrado. Vazios, mostram **Todos** e não filtram. São carregadas no máximo 1.000 opções; quando a lista chega ao limite, aparece *Somente os primeiros 1000 são listados; você pode digitar outros valores*, e **Selecionar tudo** não é oferecido.
- **Intervalos de datas** oferecem, ao lado do calendário, **Esta semana**, **Semana passada**, **Este mês**, **Mês passado** e o mesmo para trimestre e ano.
- **Em cascata.** As opções de um parâmetro só dependem dos que estão acima dele na lista. Quando um valor de cima muda, a lista é recarregada e os valores selecionados que deixaram de ser oferecidos são retirados; os outros ficam.
- **Valores inválidos.** Um valor da URL que não serve para o tipo é descartado com uma mensagem. Um valor que não está entre as opções é mantido e marcado como *Fora das opções*. Se o início de um intervalo de datas vem depois do fim, os dois são trocados.
- Em uma URL, repita a chave para passar vários valores de uma lista: `p_region=East&p_region=North`.

## Marcadores no texto

Os blocos de texto e os textos do cabeçalho ou do rodapé podem mostrar valores de parâmetros e totais. **Inserir**, abaixo do texto, acrescenta os marcadores para você: um parâmetro, `{_filters}`, a hora atual, o usuário atual, um total ou o número de linhas do conjunto de dados principal.

| Escreva | Aparece |
| --- | --- |
| `{region}` | O texto do valor do parâmetro (o rótulo da opção, se houver), com vírgulas entre vários valores e **Todos** quando está vazio; datas como `2026-10-27`, datas com hora como `2026-10-27 09:30`, sim/não como Sim/Não. |
| `{_filters}` | Todos os parâmetros visíveis, no formato `Label: value; Label: value`. Um par de datas de início e fim aparece como um item só: `Date: 2026-06-01 – 2026-06-30`, ou, quando só uma ponta está definida, `from 2026-06-01` ou `until 2026-06-30`. O designer insere um bloco de texto `{_filters}` acima da tabela quando você cria o primeiro parâmetro; mova-o para o cabeçalho se quiser vê-lo em todas as páginas. |
| `{_user}` | O usuário conectado. Em um link de compartilhamento aberto sem login, *Visitante anônimo*. Em uma assinatura, o proprietário; com **Parâmetros por pessoa**, o destinatário. |
| `{=Sum(amount)}`, `{=Count()}`, `{=Avg(x)}`, `{=Min(x)}`, `{=Max(x)}` | Um total do conjunto de dados inteiro, que por isso pode ficar acima da tabela ou no cabeçalho. Para relatórios com várias tabelas ou com seções, veja [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/#totals-and-texts). |
| `{=Now()}` | Data e hora da geração, no fuso horário do locatário, `yyyy-MM-dd HH:mm`. |
| `{=Format(Sum(amount), "#,##0.00")}` | Um valor formatado; também estão disponíveis `If(cond, a, b)`, `Param("name")`, `Field("name")` e `User()`. |

Um total sozinho aparece como `#,##0.##`, e um `Now()` sozinho, como `yyyy-MM-dd HH:mm`; para outro formato, use `Format()`. Uma expressão com erro de sintaxe é apontada na validação e impressa como foi escrita. Escreva os nomes de campos como estão no conjunto de dados, sem colchetes nem aspas, mesmo quando têm espaços ou caracteres não latinos: `{=Sum(Net Sales)}`, `Field(Store Name)`. O nome não pode conter parênteses, vírgulas nem aspas duplas.

Se uma expressão falha durante a execução, por exemplo por uma divisão por zero ou um valor do tipo errado, essa parte `{=…}` não imprime nada; o resto do texto e as outras expressões dele saem normalmente. Antes da versão 10.02, a linha inteira mostrava um erro como `LibFormulaErrorValue{…}`. Para imprimir outra coisa, trate o caso você mesmo: `{=If(Sum(sales_ly) > 0, Format(Sum(sales) / Sum(sales_ly) - 1, "+0.0%"), "n/a")}`.

## Valores de parâmetros vindos de fora do visualizador

- **URL:** `…/viewer?p_region=East%20China&p_startDate=2026-01-01`. Veja [Parâmetros de URL do visualizador](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#viewer-url-parameters).
- **Drill-through de um painel:** a caixa de diálogo liga os campos clicados aos parâmetros do relatório. Veja [Drill-through e incorporação](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).
- **Assinatura:** os valores ficam guardados na assinatura ou vêm da tabela de destinatários. Veja [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/).

Os valores de fora são convertidos com o mesmo rigor dos padrões: datas como `yyyy-MM-dd` ou uma palavra-chave de data relativa, datas com hora como `yyyy-MM-dd HH:mm:ss` (também com `T`), sim/não só como `true`, `false`, `1` ou `0`. Qualquer outra coisa, como `2026-02-30` ou `yes`, é recusada com um erro que cita o rótulo do parâmetro.

## Veja também

- [Criar um relatório paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/)
- [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/)
