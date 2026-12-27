---
source: 3299abd9e0
title: Trabalhar com parâmetros
description: "Guia prático dos parâmetros de relatório: como o valor é decidido, quando usar Manual, Dados, Global ou Usuário, o que faz o padrão currentUser e por que ele não é um filtro de segurança, e qual configuração serve para cada tarefa comum."
---

# Trabalhar com parâmetros

Um parâmetro é um valor que o leitor define antes de as páginas serem geradas: um período, uma lista de regiões, o número de um pedido. Esta página ajuda a escolher de onde deve vir o valor de cada parâmetro. A lista completa de propriedades, a sintaxe no SQL e as regras do visualizador estão em [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/#parameters).

:::: tip Em resumo
- A **Origem do valor** decide como o leitor preenche o parâmetro: em **Manual**, ele digita; em **Dados** ou **Global**, escolhe em uma lista suspensa; em **Usuário**, não preenche nada, porque o valor é o usuário conectado.
- O **Valor padrão** é só o valor inicial. Com `currentUser` como padrão, o parâmetro já vem com o nome do próprio leitor, que pode trocá-lo.
- Para limitar as linhas ao usuário conectado, sem que ninguém veja as de outra pessoa, use **Origem do valor: Usuário**, e não o padrão `currentUser`.
::::

## Como o valor é decidido

![O valor de um parâmetro vem de uma das quatro origens definidas no designer, é decidido na execução em uma ordem fixa (primeiro o valor de usuário imposto, depois o valor informado, depois o padrão e por fim a verificação de obrigatório) e então é usado pelos filtros dos conjuntos de modelo, pelos marcadores no SQL, pelos textos da página e pelas opções de outros parâmetros](./images/parameter-value-sources.svg)

Cada vez que o relatório é executado (no visualizador, em uma exportação, em uma assinatura ou por um link), o valor de cada parâmetro é decidido nesta ordem:

1. **Valor de usuário imposto.** Um parâmetro **Usuário**, ou um parâmetro oculto cujo padrão é `currentUser`, recebe o valor do usuário conectado. O que vier de fora é ignorado.
2. **Valor informado.** Um valor do painel de parâmetros, da URL (`p_name=…`), de um drill-through ou de uma assinatura. Um valor que o leitor limpou conta como informado e vazio: significa “sem filtro”, e o padrão não volta a ser preenchido.
3. **Valor padrão.** O padrão do relatório; em um parâmetro **Global** que não tem um, o padrão do parâmetro global.
4. **Verificação de obrigatório.** Um parâmetro obrigatório que continua vazio impede a execução. Um opcional vazio não filtra nada: os filtros de conjuntos de modelo que o usam são ignorados, e no SQL você põe a condição dele entre `[[ … ]]`.

## Escolher de onde vem o valor

Com conjuntos de dados de modelo, em geral não há o que escolher: clique em **+** ao lado de **Parâmetros**, selecione o campo que vai filtrar, e o parâmetro já vem com as opções e os filtros definidos. Veja [Adicionar um parâmetro](/documentation/Paginated-Reports/Datasets-and-Parameters/#add-a-parameter). Nos outros casos, clique em um parâmetro na aba **Dados** e escolha uma das quatro opções de **Origem do valor** no painel de propriedades. Trocar de opção apaga as configurações da anterior.

| Opção | O que o leitor vê | Escolha para |
| --- | --- | --- |
| **Manual** | Um campo para digitar; um seletor de data para datas; **Todos / Sim / Não** para sim/não. | Valores sem lista fixa ou com uma lista longa demais para escolher. |
| **Dados** | Uma lista suspensa preenchida por um campo de um conjunto de dados deste relatório. | Uma lista própria deste relatório: regiões, famílias de produtos, lojas. |
| **Global** | Uma lista suspensa preenchida por um parâmetro global do gerenciamento de parâmetros. | Uma lista que muitos relatórios compartilham e que um administrador mantém em um só lugar. |
| **Usuário** | Nada; o parâmetro fica oculto. | Filtrar por quem está lendo: nome de login, departamento, funções. |

### Manual: o leitor digita

Manual é a escolha certa quando uma lista de opções seria inútil ou impossível:

- **Texto de busca**: parte do nome de um cliente ou produto, `where customer_name like '%${keyword}%'`.
- **Códigos**: o número de um pedido, contrato ou funcionário. São muitos para listar, e o leitor já sabe qual procura.
- **Limites**: um **Número**, como “valor acima de” ou “N maiores”, `where amount > #{minAmount}`.
- **Datas**: um parâmetro do tipo **Data** sempre tem um seletor de data, e o padrão pode ser uma data relativa.
- **Chaves**: um **Sim/Não**, como “incluir pedidos cancelados”.
- **Valores ocultos**: parâmetros preenchidos por uma URL, um drill-through ou uma assinatura, que o leitor nunca digita.

![Parâmetro com a origem do valor Manual. A nota diz: Digitado na visualização; sem lista de opções](./images/parameter-source-manual.png)

Se o valor vem de um conjunto conhecido e limitado (regiões, departamentos, categorias, anos), não use Manual: um erro de digitação dá um relatório vazio. Use **Dados** ou **Global**, para que o leitor escolha na lista.

### Dados: escolher entre os dados deste relatório

Escolha o **Conjunto de dados**, o campo de **Valor armazenado** (o valor que filtra, como um código) e, se quiser, um campo em **Exibido como** (o que o leitor lê, como um nome). O campo **Valor padrão** passa então a oferecer as mesmas opções.

![Parâmetro region com a origem do valor Dados: conjunto de dados Larkwood Retail Sales, valor armazenado Store › Geography › Region, Exibido como, Seleção múltipla marcada e o campo Valor padrão](./images/parameter-source-dataset.png)

Um parâmetro criado a partir de um campo do modelo já vem com essa origem. Para uma cascata país → cidade, faça as opções de cidade lerem o parâmetro de país e mantenha o de país acima do de cidade na lista.

### Global: a mesma lista em vários relatórios

Escolha um parâmetro global do gerenciamento de parâmetros (veja [Criar parâmetros](/documentation/Analysis/Creating-Parameters/#global-parameters)). O parâmetro assume o tipo dele, as opções aparecem abaixo do seletor, e um **Valor padrão** vazio usa o padrão global. Quando a lista muda no gerenciamento de parâmetros, muda em todos os relatórios que a usam.

![Origem do valor Global, com o seletor Escolha um parâmetro global do gerenciamento de parâmetros, seguido do campo Valor padrão](./images/parameter-source-global.png)

Se o parâmetro global for excluído ou renomeado depois, o painel avisa: *Não existe no gerenciamento de parâmetros; sem efeito na visualização*.

### Usuário: filtrar por quem está lendo

Escolha uma variável do sistema; `system.username` já vem selecionada. O parâmetro sempre contém o valor do próprio leitor, fica oculto no visualizador e ignora valores passados em uma URL, um drill-through ou uma assinatura. Os downloads em segundo plano usam o valor de quem os executa; as assinaturas, o do proprietário, exceto com **Parâmetros por pessoa**, que usa o nome de usuário de cada destinatário.

![Parâmetro com a origem do valor Usuário e a variável do sistema system.username; as notas dizem Usa o valor do usuário conectado; oculto no visualizador, valores da URL são ignorados e Seu valor atual: admin](./images/parameter-source-user.png)

```sql
select order_id, customer, amount
from orders
where salesperson = #{login_user}
```

Outras variáveis úteis são `system.dept`, `system.company` e `system.business-roles-array`. Com **Seleção múltipla** marcada, uma variável que guarda vários valores vira uma lista, e assim `where role in (#{my_roles})` funciona. Todas as variáveis estão em [Criar parâmetros](/documentation/Analysis/Creating-Parameters/#system-variables).

## Valores padrão

O **Valor padrão** é o valor com que o parâmetro começa no visualizador e o que se usa quando nenhum é informado. Ele precisa servir para o tipo; se não servir, aparece em vermelho.

- **Valores fixos**: um número, um texto, uma data como `2026-01-31` ou, com **Seleção múltipla**, vários valores.
- **Datas relativas** para parâmetros de data, como `firstDayOfMonth` ou `yesterday`, calculadas no dia em que o relatório é aberto ou executado. Com o par `firstDayOfLastMonth` / `lastDayOfLastMonth`, uma assinatura mensal cobre sempre o mês passado. Todas as palavras-chave estão em [Datas relativas](/documentation/Paginated-Reports/Datasets-and-Parameters/#relative-dates).
- **`currentUser`** para parâmetros de texto e de lista, descrito a seguir.

![Parâmetro de intervalo de datas com a lista Padrão · de aberta: Hoje · today, Ontem · yesterday, Segunda-feira desta semana · firstDayOfWeek e outras](./images/parameter-default-relative-dates.png)

### currentUser é um valor inicial, não um filtro

Em um parâmetro de **Texto**, a lista **Valor padrão** oferece `currentUser`, o nome de login do leitor. Serve para o caso “mostre primeiro as minhas linhas, mas me deixe ver as dos outros”: um relatório de vendas se abre com os pedidos do leitor, e um gerente digita o nome de alguém da equipe para ver os dessa pessoa.

Como o leitor pode trocá-lo, `currentUser` não protege nada.

:::: warning Restringir as linhas ao leitor
Quando um parâmetro visível com o padrão `currentUser` alimenta um conjunto de dados, o designer avisa que o leitor pode trocá-lo por outro usuário. Para que cada leitor veja só as próprias linhas, defina a **Origem do valor** como **Usuário** (`system.username`). Já o que cada pessoa pode ver, no geral, continua sendo decidido pela segurança em nível de linha do modelo e pelas permissões do banco de dados.
::::

| Configuração | O leitor pode trocar? | Use quando |
| --- | --- | --- |
| **Manual**, padrão `currentUser` | Sim | As próprias linhas aparecem primeiro; ver as dos outros é permitido. |
| **Usuário**, `system.username` | Não | Cada leitor só pode ver as próprias linhas. |
| **Manual**, padrão `currentUser`, oculto | Não | Relatórios antigos. Comporta-se como **Usuário**; use **Usuário** nos parâmetros novos. |

## No visualizador

O leitor vê todos os parâmetros não ocultos, na ordem da lista do designer e preenchidos com os valores padrão. Ele muda o que quiser e clica em **Exibir**.

![Painel de parâmetros do visualizador com Product family aberto: Selecionar tudo e Limpar no alto da lista, e as opções Drink, Food e Non-Consumable; o resumo dos filtros na página mostra Product family: All](./images/viewer-parameter-list.png)

O período é escolhido em um só controle, com **Este mês**, **Trimestre passado** e outros intervalos prontos ao lado do calendário:

<img src="./images/viewer-date-range.png" alt="Seletor de período do visualizador: Esta semana, Semana passada, Este mês, Mês passado, Este trimestre, Trimestre passado, Este ano e Ano passado ao lado de um calendário de dois meses" width="640" />

Uma lista vazia mostra **Todos** e não filtra. Ponha na página um bloco de texto `{_filters}` (o designer cria um junto com o seu primeiro parâmetro), para que as páginas impressas e exportadas digam que filtros foram aplicados. O limite de 1.000 opções, a dependência em cascata e os valores que não estão entre as opções são explicados em [Como os valores se comportam no visualizador](/documentation/Paginated-Reports/Datasets-and-Parameters/#how-values-behave-in-the-viewer).

## Configurações comuns

| O leitor deve… | Tipo | Origem do valor | Valor padrão |
| --- | --- | --- | --- |
| Buscar por parte de um nome | Texto | Manual | vazio |
| Consultar um pedido ou contrato | Texto | Manual | vazio, **Obrigatório** |
| Definir um limite ou “N maiores” | Número | Manual | um número razoável |
| Escolher um período | Data, **Intervalo de datas** | Manual | `firstDayOfMonth` e `today` |
| Escolher uma ou mais regiões deste relatório | **Seleção múltipla** | Dados | vazio (todas) |
| Escolher em uma lista usada na empresa inteira | Texto, com ou sem **Seleção múltipla** | Global | vazio (o padrão global) |
| Ver os próprios pedidos, e só eles | Texto | Usuário, `system.username` | — |
| Começar pelos próprios pedidos, mas poder ver os dos outros | Texto | Manual | `currentUser` |
| Ver os dados do próprio departamento | Texto | Usuário, `system.dept` | — |

## Veja também

- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Criar parâmetros](/documentation/Analysis/Creating-Parameters/) (parâmetros globais e variáveis do sistema)
