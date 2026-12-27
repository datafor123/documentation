---
source: 78e905be8a
title: Grupos de membros
description: Mostre vários membros de um campo de dimensão como um único item com nome em um gráfico ou uma tabela, como Digital para três canais de venda, sem mudar o modelo.
---

# Grupos de membros

**Grupos de membros** mostram vários membros de um campo de dimensão como um item só. No exemplo Larkwood Retail Sales, agrupar *Mobile App*, *Social Media* e *Website* como *Digital* transforma cinco canais de aquisição em três linhas, barras ou fatias. O valor de um grupo é recalculado a partir dos dados dos membros, com a agregação da própria medida.

![Net Sales por Acquisition Channel antes e depois do agrupamento: Mobile App $1,561,191, Social Media $682,533 e Website $3,157,480 viram um item, Digital $5,401,204, ao lado de In-Store Sign-up e Referral](./images/member-groups-concept.svg)

Os grupos são salvos com o componente em que foram criados. O modelo não muda, e os outros componentes que usam o mesmo campo continuam mostrando os membros um a um. Um agrupamento de que muitos relatórios precisam deve ser um campo próprio no modelo.

## Criar grupos

1. Selecione o componente e abra **Dados**.
2. Passe o mouse sobre o campo de dimensão, por exemplo *Acquisition Channel*, e escolha **⋮ › Grupos de membros**.

   ![Menu do campo Acquisition Channel na aba Dados de um gráfico de pizza, com Grupos de membros entre Top/Bottom N e Ordenar](./images/member-groups-menu.png)

3. Na lista à esquerda, marque os membros do primeiro grupo. **Pesquisar membros** reduz a lista, e a caixa de seleção abaixo dela marca ou desmarca tudo o que a lista mostra. Uma lista longa mostra os primeiros 300 membros: digite parte de um nome para chegar aos outros.
4. Clique em **Agrupar seleção**. À direita aparece um cartão do grupo, com o nome *Grupo 1*; digite por cima o nome que você quer.
5. Para criar outro grupo, marque mais membros e clique de novo em **Agrupar seleção**. Os membros que entram em um grupo saem da lista à esquerda; cada membro fica, portanto, em um grupo no máximo.
6. Para mostrar todos os membros sem grupo como mais um item, marque **Agrupar o restante como** e digite um nome. Sem nome, o item se chama *Outros*.
7. Clique em **OK**.

![Janela Grupos de membros de Acquisition Channel: In-Store Sign-up e Referral ainda na lista à esquerda, um grupo chamado Digital à direita com Mobile App, Social Media e Website, e Agrupar o restante como marcado](./images/member-groups-dialog.png)

A lista contém todos os membros do campo, inclusive os que os filtros atuais escondem do gráfico. O nome de um grupo pode ter até 50 caracteres e precisa ser diferente dos nomes dos outros grupos do campo; **OK** fica indisponível enquanto houver um nome vazio ou repetido.

Com *Digital* como único grupo, a tabela e o gráfico o mostram depois dos dois canais que não estão em nenhum grupo:

![Tabela dinâmica e gráfico de colunas de Net Sales por Acquisition Channel, cada um com três itens: In-Store Sign-up $4,508,006, Referral $1,182,047 e Digital $5,401,204](./images/member-groups-result.png)

Um campo com grupos tem uma marca de seleção ao lado de **Grupos de membros** no menu e um ícone de controles deslizantes no próprio campo, na aba **Dados**. Passe o mouse sobre o ícone para ver quantos grupos o campo tem.

![Campo Acquisition Channel na aba Dados com o ícone de controles deslizantes e a dica Configurações de dados alteradas: Grupos de membros: 1](./images/member-groups-mark.png)

## Mudar ou remover grupos

Abra de novo **⋮ › Grupos de membros** no campo.

| Para | Faça isto |
| --- | --- |
| Acrescentar membros a um grupo | Marque-os à esquerda e clique em **Adicionar seleção** no cartão do grupo. O botão aparece enquanto há membros marcados. |
| Tirar um membro | Clique no **×** da etiqueta dele. O membro volta para a lista. Tirar o último membro remove o grupo. |
| Renomear um grupo | Digite por cima do nome. |
| Remover um grupo | Clique no ícone de lixeira do cartão (**Excluir grupo**). Os membros voltam para a lista. |

Para voltar a mostrar os membros do campo um a um, remova todos os grupos e clique em **OK**.

## O que um grupo mostra

- **Valor.** A medida é agregada sobre todos os membros do grupo. Em uma soma, os valores dos membros se somam; uma contagem distinta, uma média ou uma razão é calculada para o grupo como um todo. No exemplo, *Customers* conta clientes distintos: Illinois tem 1.073, Michigan, 521 e Ohio, 597, e um grupo com os três mostra 1.289, e não 2.191, porque um cliente que comprou em dois dos estados conta uma vez.
- **Filtros.** Um grupo segue os filtros como qualquer membro: conta só os membros que passam por eles e, se não sobra nenhum, não aparece.
- **Totais e participações.** Os totais e as participações percentuais ficam como estavam sem grupos, porque cada membro continua contando uma vez.
- **Ordem.** Ao ordenar por uma medida, o grupo ocupa o lugar que o valor dele lhe dá entre os outros membros. Sem ordenação, ele vem depois dos membros sem grupo, e o item do restante vem depois dos grupos. Os gráficos desenham o item do restante em cinza.
- **Limite de linhas.** Em um [limite de linhas](/documentation/Analysis/Top-Bottom-N/), um grupo é classificado como qualquer membro. Um grupo grande pode ficar entre os N primeiros; um pequeno sai ou entra em *Outros* do limite de linhas.
- **Membros que surgem e somem.** Um grupo é uma lista fixa de membros. Um membro que aparece nos dados mais tarde não está em nenhum grupo: é mostrado sozinho ou dentro do item do restante. Um membro que não existe mais fica de fora, e um grupo sem nenhum membro desaparece.
- **Interação.** Clicar em um grupo equivale a clicar em todos os membros dele juntos: os outros gráficos são filtrados por esses membros, o detalhamento mostra o que está abaixo deles, **Ver detalhes** lista as linhas deles, e um relatório aberto pelo clique vem filtrado por eles. A condição mostra o nome do grupo, por exemplo *Region = MW+NE*. O item do restante funciona do mesmo jeito, com os membros sem grupo. Se os membros de um grupo não existem mais nos dados, ou se um clique representaria mais de 1.000 combinações de membros, uma mensagem avisa e nada é filtrado. O item *Outros* do limite de linhas continua permitindo só copiar.

## Com mais de um campo no eixo

Campos de dimensões diferentes não limitam um ao outro. Em uma tabela com *Region* e *Acquisition Channel* nas linhas, cada região tem a própria linha *Digital*, e **Agrupar o restante como** está disponível.

É diferente quando o campo está abaixo de outro nível da mesma hierarquia, por exemplo *State* abaixo de *Region*:

- Um grupo só pode ter membros do mesmo pai, porque é mostrado dentro dele: três estados do Midwest, mas não dois do Midwest e um do South. Membros marcados com pais diferentes não são agrupados nem acrescentados; eles continuam marcados, e uma mensagem abaixo da lista explica o motivo.
- **Agrupar o restante como** não é oferecido.
- Com um limite de linhas no campo, os grupos sempre aparecem e não contam para o N.
- **Grupos de membros** só é oferecido no nível mais baixo da hierarquia que está no eixo: aqui, *State*, e não *Region*.

![Janela Grupos de membros de State com um grupo Great Lakes que contém Illinois, Michigan e Ohio; Florida está marcada e não foi acrescentada, e uma mensagem diz que um grupo só pode conter membros do mesmo pai](./images/member-groups-same-parent.png)

*Great Lakes* aparece então dentro do Midwest, depois do estado do Midwest que não está em nenhum grupo:

![Tabela dinâmica por Region e State: em Midwest, Minnesota $359,419 e Great Lakes $1,644,780; depois, os quatro estados do Northeast](./images/member-groups-under-region.png)

## Onde não está disponível

- Campos de data. Use os níveis da hierarquia de data e os [filtros de data](/documentation/Analysis/Relative-Date-Filtering/).
- Componentes de filtro.
- Gráficos de funil e de Sankey, mapas e gráfico de calendário.

Veja também: [Limite de linhas](/documentation/Analysis/Top-Bottom-N/) · [Ordenação](/documentation/Analysis/Sorting/)
