---
source: 7045470da6
title: Tabelas e tabelas cruzadas
description: "Colunas, grupos, subtotais e totais gerais de uma tabela; tabelas pai-filho para balanços e outros demonstrativos recuados, inclusive em duas colunas; linhas, colunas, medidas e totais de uma tabela cruzada; como os totais são calculados, em especial com Calculado pelo modelo; formatação condicional e modelos de estilo de tabela."
---

# Tabelas e tabelas cruzadas

O corpo de um relatório paginado contém **tabelas** (listas de linhas, com ou sem grupos) e **tabelas cruzadas** (linhas por colunas, com medidas nas células). Esta página trata de uma de cada vez; para ter várias no mesmo relatório, veja [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). Para selecionar um bloco, clique em uma célula de dados na tela; as propriedades dele ficam nas abas **Dados** e **Estilo**.

## Tabela

<img src="./images/designer-table-data.png" alt="Aba Dados de uma tabela: linha de total geral com o rótulo, a mensagem sem dados, o grupo Region com as marcas Cabeçalho e Subtotal e quatro colunas com os seus totais; Average Order Value está como Calculado pelo modelo" width="340" />

### Colunas

Para adicionar uma coluna, arraste um campo até a tabela ou até **Colunas**, no painel, clique em **+** ao lado de **Colunas** ou use o menu de contexto do campo. Cada linha da lista mostra o total da coluna (por exemplo, **Σ Soma** ou **Σ Calculado pelo modelo**) e quantas regras de formatação condicional ela tem. Clique em uma coluna, na tela ou na lista, para editá-la:

| Propriedade | Observações |
| --- | --- |
| **Campo**, **Título** | O campo do conjunto de dados e o texto do cabeçalho. Um clique duplo no cabeçalho, na tela, também o renomeia. |
| **Largura** (mm) | Deixe em branco para dividir a largura restante por igual com as outras colunas automáticas. A soma das larguras precisa caber na largura útil da página; se não couber, o relatório fica com um problema e não pode ser aberto. |
| **Alinhamento** | À esquerda, ao centro ou à direita. Números ficam à direita por padrão. |
| **Formato** | Um padrão numérico, como `#,##0.00` ou `0.0%`, ou de data, como `yyyy-MM-dd`. |
| **Ordenação** | Sem ordenação, crescente ou decrescente. As linhas são ordenadas dentro do grupo; com várias colunas ordenadas, vale a ordem das colunas. |
| **Agregação** | Como a coluna é totalizada nos subtotais e no total geral; veja [Totais](#totals). |
| **Fonte e cor** | Fonte, tamanho, negrito, itálico, sublinhado, cor do texto e fundo das células de detalhe. |
| **Formatação condicional** | Regras que colorem as células desta coluna; veja [Formatação condicional](#conditional-formats). |

As setas no cabeçalho do painel movem a coluna, a lixeira a remove, e **Agrupar por esta coluna** a transforma em grupo. Na tela, arraste o cabeçalho para reordenar, arraste a borda direita dele para mudar a largura e clique na marca de ordenação para mudar a ordem. Uma coluna cujo campo não existe mais no conjunto de dados aparece em vermelho; veja [Quando um campo deixa de existir](/documentation/Paginated-Reports/Datasets-and-Parameters/#when-fields-disappear).

### Grupos

Um grupo divide as linhas pelos valores de um campo. A ordem dos grupos é a da barra **Grupos**, acima da tabela, e da lista **Grupos** do painel. Para adicionar um, solte um campo em qualquer uma das duas ou use **+**. As marcas da lista mostram que opções estão ativas (**Cabeçalho**, **Subtotal**, **Quebra de página**), e **Mudar para coluna** faz o grupo voltar a ser coluna. Cada grupo tem:

<img src="./images/designer-group-props.png" alt="Grupo Region: Campo, Título, Cabeçalho do grupo, Mostrar também no cabeçalho do grupo, Linha de subtotal, Rótulo do subtotal, Quebra de página após o grupo, Espaço após o grupo de 4 mm" width="300" align="right" />

| Propriedade | Observações |
| --- | --- |
| **Cabeçalho do grupo** | Uma linha `Region: East China` antes das linhas do grupo. Os dois-pontos seguem o idioma do relatório. |
| **Mostrar também no cabeçalho do grupo** | Outros campos na mesma linha, tirados da primeira linha do grupo: `Customer: Ann Lee • Account: 1042 • Address: …`. Serve para campos que têm o mesmo valor no grupo inteiro. |
| **Linha de subtotal**, **Rótulo do subtotal** | Uma linha depois do grupo com os totais das colunas que têm **Agregação**. Rótulo padrão: *Subtotal*. |
| **Quebra de página após o grupo** | Cada grupo começa em uma página nova; na exportação formatada para Excel, cada grupo vira uma planilha com o nome do valor do grupo. |
| **Reiniciar a numeração em cada grupo** | Com quebra de página: os números de página (e o total) recomeçam em 1 a cada grupo. Não está disponível quando o relatório tem várias tabelas. |
| **Espaço após o grupo** | Espaço em branco, em milímetros, depois da linha de subtotal. O grupo mais externo começa com 4 mm. |

<br clear="all" />

Uma tabela de detalhes sem grupos é só uma tabela com a barra **Grupos** vazia.

### Total geral e mensagem sem dados

- **Linha de total geral** acrescenta no fim uma linha com os totais da tabela inteira; **Rótulo do total geral** muda o texto (por padrão, *Total*). Se a primeira coluna também tem total, o rótulo e o valor dividem a primeira célula.
- **Mostrar um aviso quando não houver dados** imprime um texto no lugar de uma tabela vazia quando o conjunto não devolve linhas; o texto padrão segue o idioma do relatório.
- **Repetir o cabeçalho em cada página**, na aba **Estilo**, vem ativado por padrão: os cabeçalhos das colunas são impressos no alto de cada página em que a tabela continua.

### Totais

A **Agregação** de uma coluna, ou de uma medida da tabela cruzada, decide como são calculados os subtotais e o total geral:

| Opção | Cálculo |
| --- | --- |
| **Sem total** | Nenhum valor nas linhas de total. |
| **Soma**, **Contagem**, **Média**, **Mín.**, **Máx.** | O mecanismo de relatórios calcula sobre as linhas de detalhe do grupo ou da tabela inteira. Colunas de texto só aceitam contagem. Um campo usado em duas colunas pode ser totalizado de um jeito em cada uma, por exemplo com a soma em uma e o máximo na outra. |
| **Calculado pelo modelo** | Só para conjuntos de dados de modelo. O relatório pede ao modelo de análise o valor no nível do grupo, e vale a agregação do próprio modelo. Em um conjunto SQL, fica em branco. |

Use **Calculado pelo modelo** nas medidas que não podem ser somadas: médias, contagens distintas, proporções e outras medidas calculadas. Somar uma coluna *Average Order Value* daria um número sem sentido; **Calculado pelo modelo** devolve a média de todos os pedidos da região, o mesmo número que aparece na tabela dinâmica de um painel. Quando você adiciona um campo do modelo, o designer já escolhe o padrão (Soma para somas e contagens, Mín. e Máx. como no modelo, Calculado pelo modelo para o resto) e avisa se você escolher Soma, Contagem ou Média para uma medida dessas. A tela mostra **Σ** nas linhas de total; os números aparecem na visualização.

### Formatação condicional

A formatação condicional é da coluna: selecione-a e clique em **+** ao lado de **Formatação condicional**. Uma regra tem uma condição e uma aparência: cor do texto, fundo, negrito, itálico, com opções prontas como *Texto vermelho* ou *Fundo verde claro*. As regras valem para as células de detalhe, e só a primeira que se aplica tem efeito.

| Condição | Compara com |
| --- | --- |
| **Menor que**, **Menor ou igual**, **Maior que**, **Maior ou igual**, **Igual a**, **Diferente de**, **Entre** | Um valor digitado ou **outra coluna da mesma linha**, que você escolhe em *Valor, ou escolha uma coluna*. *Net Sales* menor que *Target* marca as linhas abaixo da meta sem precisar de mais uma coluna. |
| **Acima da média**, **Abaixo da média** | A média da coluna |
| **N maiores**, **N menores** | Os N valores mais altos ou mais baixos, em número de itens ou em porcentagem |
| **Em**, **Contém** (colunas de texto), **Está vazio** | Uma lista separada por vírgulas, uma parte do texto, nada |

Para a média e para os maiores e menores, escolha **Na tabela inteira** ou **Em cada grupo**: a melhor loja da empresa ou a melhor loja de cada região.

![Gross Margin % com a regra Abaixo da média e texto vermelho: as margens baixas aparecem em vermelho na tela, e a regra está aberta no painel de propriedades, à direita](./images/conditional-format-below-average.png)

## Tabela pai-filho

Em vez de grupos, uma tabela pode organizar as linhas como uma árvore: cada linha tem o próprio ID e o ID do pai, fica recuada abaixo dele, e os pais são totalizados a partir das linhas que têm abaixo. É assim que se apresentam balanços patrimoniais, demonstrações do fluxo de caixa, demonstrações de resultado com totais intermediários, estruturas organizacionais e listas de materiais, com ramos de profundidades diferentes em uma única coluna recuada.

![Balance Sheet no designer: Assets, com Current Assets e Non-current Assets recuados e as linhas Total Current Assets e Total Assets; à direita, a aba Dados da tabela com a seção Hierarquia pai-filho](./images/designer-tree-table.png)

### Configurar

O caminho mais rápido é o layout **Hierarquia** do assistente (veja [Criar um relatório paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/#build-the-first-table-with-the-wizard)). Em uma tabela que já existe, selecione-a, marque **Dados › Hierarquia pai-filho › Organizar as linhas como hierarquia pai-filho** e escolha os campos do nó e do pai, que começam vazios. Grupos e hierarquia pai-filho não podem ser combinados; remova os grupos antes.

<img src="./images/designer-tree-panel.png" alt="Configurações da hierarquia pai-filho: conjunto de dados de estrutura ds2, campos do nó e do pai na estrutura, ordem dentro de um nível Line No, campo do número no conjunto de dados da tabela, totais Em uma linha separada depois dos filhos, rótulo da linha de total Total {name}, recuo por nível de 5 mm, Mostrar níveis até Todos e Lado a lado (forma de conta)" width="300" align="right" />

| Configuração | Observações |
| --- | --- |
| **Campo do nó** | O ID de cada linha, por exemplo o código da conta. |
| **Campo do pai** | O ID da linha pai, na mesma numeração do campo do nó. Uma linha sem pai, ou cujo pai não está nos dados, vai para o primeiro nível. |
| **Ordem dentro de um nível** | O campo que ordena os filhos do mesmo pai, como um número de linha, ou **Ordem do conjunto de dados**. |
| **Totais** | **Em uma linha separada depois dos filhos** (padrão), **Na linha do pai** ou **Sem totais**. |
| **Rótulo da linha de total**, **Rótulo da linha de total do primeiro nível** | O texto das linhas de total; `{name}` é o nome do pai, e `Total {name}` imprime *Total Current Assets*. O padrão segue o idioma do relatório. |
| **Recuo por nível** | Milímetros por nível na primeira coluna; o padrão é 5. |
| **Mostrar níveis até** | Imprime só os níveis de cima, para uma versão resumida. As linhas mais profundas não são impressas, mas continuam entrando nos totais. |
| **Conjunto de dados de estrutura** | De onde vem a árvore quando os pais não têm linhas de dados próprias; veja abaixo. |

Os dois campos de ID são comparados pelo valor. Em um modelo, use para eles níveis sem um nome de exibição separado e acrescente o nome como outra coluna: um nível que mostra nomes de exibição devolve os nomes, não os códigos. Se há linhas que não podem ser postas abaixo do pai, uma nota acima da tela e abaixo do campo do pai avisa, por exemplo *17 linhas têm pais (A1, A2, L1…) que não estão nos dados e foram colocadas no primeiro nível*.

Cada ID de nó só pode aparecer uma vez. Se o conjunto tem várias linhas com o mesmo ID, só a primeira é usada, e a nota avisa: *3 linhas repetem um número de nó já usado (1001, 1002, 2001). Só a primeira linha é mantida; as repetidas não são exibidas nem somadas nos totais*. Em geral, isso acontece porque o conjunto tem granularidade mais fina que a árvore, por exemplo saldos por conta e mês. Agrupe o conjunto até ter uma linha por ID ou acrescente um filtro que deixe uma linha por ID, como um parâmetro de período.

<br clear="all" />

### Colunas e totais

A primeira coluna é recuada conforme o nível; as outras, não. A **Agregação** de uma coluna decide o que aparece nas linhas pai e de total:

| Agregação | O que a linha pai ou de total mostra |
| --- | --- |
| **Soma**, **Contagem**, **Média**, **Mín.**, **Máx.** | A agregação de todas as linhas do **último nível** que estão abaixo dela. Um valor gravado na própria linha pai é ignorado. |
| **Sem total** | O valor da própria linha pai. Use quando os dados já trazem os totais nos itens pai. |
| **Calculado pelo modelo** | Fica vazio. |

Por isso, uma coluna de proporção, como uma variação percentual, precisa de **Sem total** e de um valor para cada linha nos dados. Um marcador de texto como `{=Sum(amount)}` soma todas as linhas do conjunto de dados; não o use para um número que a tabela já totaliza.

As linhas pai usam o estilo **Cabeçalho do grupo** do [estilo da tabela](#table-style); as linhas de total, o estilo **Subtotal**; e o total do primeiro nível, o estilo **Total**. Os modelos e as cores de destaque funcionam, portanto, como nas outras tabelas.

### Quando os pais não têm dados: o conjunto de dados de estrutura

![Um conjunto de dados de estrutura lista todas as contas com ID, pai e nome; o conjunto da tabela só tem saldos das contas de último nível; a tabela impressa tira a árvore da estrutura, casa os saldos pelo ID e acrescenta Total Current Assets 1.490, Total Non-current Assets 800 e Total Assets 2.290](./images/parent-child-structure.svg)

Em um razão contábil, só as contas de último nível têm saldo. Como um conjunto de modelo só devolve linhas com dados, *Current Assets* e *Assets* nunca aparecem, e todos os saldos ficam no primeiro nível. A solução é acrescentar um **conjunto de dados de estrutura**: um segundo conjunto, que lista todos os nós com ID, pai e nome. A árvore vem dele, e as linhas da tabela são associadas a ela pelo ID.

- Em **Conjunto de dados de estrutura**, escolha **Novo a partir do mesmo modelo** ou clique em **Novo conjunto de estrutura a partir do mesmo modelo**, abaixo da nota. O designer acrescenta um conjunto sobre o mesmo modelo, só com os níveis da hierarquia e sem medidas, e preenche **Campo do nó na estrutura**, **Campo do pai na estrutura** e **Campo do número no conjunto de dados da tabela**. Se a tabela usa um conjunto SQL, adicione antes, com o **+** ao lado de **Conjuntos de dados**, um conjunto SQL que devolva IDs, pais e nomes, e depois escolha-o aqui.
- No modelo, ponha ID, ID do pai, nome e número da linha em **uma** hierarquia de vários níveis. Hierarquias de atributo separadas são unidas pela tabela fato, e isso faria sumir de novo os pais sem dados.
- As colunas também podem usar campos do conjunto de estrutura, como o nome: **+** ao lado de **Colunas** › **Adicionar um campo do conjunto de dados de estrutura**.
- As linhas do conjunto da tabela cujo ID não está na estrutura não são impressas, e uma nota diz quantas são.

### Balanço em duas colunas: lado a lado

**Lado a lado (forma de conta)** põe alguns nós do primeiro nível à esquerda e os outros à direita. É a forma legal de um balanço patrimonial: ativo à esquerda, passivo e patrimônio líquido à direita. As metades são alinhadas para que os dois totais fiquem na mesma última linha.

![Balanço patrimonial em duas colunas no visualizador: Assets à esquerda, Liabilities and Equity à direita, com Total Assets e Total Liabilities and Equity na última linha, ambos com 3.010.284](./images/tree-account-form-viewer.png)

- **Números do primeiro nível à direita**: os IDs dos nós de primeiro nível que vão para a metade direita, separados por vírgulas. Vazio, vai para lá a segunda metade dos nós do primeiro nível.
- **Espaço entre as metades**, em milímetros; o padrão é 6.
- As colunas são impressas duas vezes, e as larguras contam em dobro na largura útil da página. Use o papel em paisagem; o assistente já faz essa mudança quando você marca a opção nele.
- Este layout não tem linha de total geral.

### O que a tela e as exportações mostram

A tela desenha a árvore real com as primeiras 60 linhas e os valores padrão dos parâmetros, e a redesenha meio segundo depois de cada mudança de configuração. Em uma tabela pai-filho, os cabeçalhos das colunas podem ser selecionados na tela, mas não arrastados, redimensionados nem renomeados; use o painel de propriedades. O PDF, o HTML e a exportação formatada para Excel mantêm o recuo (no Excel, como nível de recuo da célula). As exportações para CSV e Excel plano gravam as linhas na ordem da árvore, com uma coluna **Nível** a mais e sem recuo nos nomes.

Os exemplos *Halden Group - Balance Sheet*, em **Público › Samples › Paginated Reports**, mostram os dois layouts com um conjunto de dados de estrutura.

## Tabela cruzada

![Tabela cruzada no visualizador: regiões nas linhas, trimestres nas colunas, Net Sales e GM % em cada célula, colunas de subtotal e total e uma linha de total](./images/viewer-crosstab.png)

Uma tabela cruzada tem **Dimensões de linha**, **Dimensões de coluna** e **Medidas**. Adicione uma com **Inserir › Tabela** e o layout **Tabela cruzada**. Solte os campos nas três áreas da tela ou nas listas da aba **Dados**, ou use o **+** ao lado de cada lista. A seta de uma dimensão (**Mover para dimensões de coluna** / **Mover para dimensões de linha**) a passa para o outro eixo; **Mostrar linha de total** e **Mostrar coluna de total** ligam e desligam os totais.

| Configuração | Observações |
| --- | --- |
| **Total** em uma dimensão de linha ou de coluna | Acrescenta uma linha ou coluna *Total* para esse nível; os níveis internos ganham *Subtotal*. Com várias dimensões de linha, o rótulo do total ocupa todas as colunas internas de cabeçalho de linha. Como nas tabelas, as linhas de total da dimensão mais externa usam o estilo **Total**, e as dos níveis internos, o estilo **Subtotal**. |
| **Agregação** de uma medida | Soma, Contagem, Média, Mín., Máx. ou **Calculado pelo modelo**, com o mesmo significado das colunas de tabela. **Contagem** conta as linhas que têm valor; por isso, uma combinação de linha e coluna sem dados fica vazia. Para totais de proporções, use **Calculado pelo modelo**. |
| **Formato** de uma medida | Padrão numérico. |
| **Largura do cabeçalho de linha** (mm), **Largura da célula** (mm) | Na aba **Estilo**. Em branco, as colunas têm a largura que o conteúdo pede. Cabeçalhos de linha longos quebram em até três linhas. |
| **Ajustar à largura da página** | Desativado nas tabelas cruzadas novas: as colunas de valor mantêm a largura da célula, e o layout é previsível. Ativado: elas encolhem até 8 mm quando há muitas colunas. Se a tabela é mais estreita que o papel, as colunas de valor se alargam para preenchê-lo nos dois casos. |

O que convém saber:

- Uma tabela cruzada nunca se divide na horizontal entre páginas. Se com os dados de exemplo ela fica mais larga que a página, a tela avisa (*a tabela cruzada tem cerca de N mm de largura, mais que a largura útil*) e oferece **Alargar o papel para N mm**, que muda para um papel personalizado em que ela cabe. Como o número de colunas depende dos dados, pense também em filtrar a dimensão de coluna ou trocar linhas e colunas de lugar. As colunas que passam do papel são cortadas no PDF e na impressão.
- Os valores da dimensão no eixo das colunas se repetem no alto de todas as páginas; o título dessa dimensão é impresso uma vez só.
- Com uma medida, o título dela não se repete abaixo de cada membro das colunas. Com várias, cada membro ganha uma subcoluna por medida.
- Os membros das dimensões seguem a ordem natural: `2`, `10`, `11`, e não `10`, `11`, `2`. As datas de uma hierarquia de datas ficam em ordem cronológica.
- A exportação formatada para Excel mantém todas as células; a plana grava uma linha para cada combinação de membro de linha, membro de coluna e medida.

## Estilo da tabela

A aba **Estilo** dá às tabelas e tabelas cruzadas o mesmo sistema de aparência da tabela dinâmica dos painéis: um **modelo**, uma cor de **destaque** e uma **densidade**, seguidos dos itens de estilo um a um.

![Aba Estilo com a lista de modelos aberta: Clássico, Minimalista, Com faixas, Cabeçalho destacado, Cabeçalho destacado com faixas, Faixas de contraste, Grade, Três linhas e Sem estilo](./images/designer-table-style-templates.png)

- **Modelos:** Clássico, Minimalista, Com faixas, Cabeçalho destacado, Cabeçalho destacado com faixas, Faixas de contraste, Grade, Três linhas, Sem estilo. Os relatórios novos começam com **Minimalista**.
- **Cor de destaque:** oito cores prontas (azul-marinho, azul, verde-azulado, verde, âmbar, vermelho, violeta, grafite) ou uma cor personalizada. Clássico, Três linhas e Sem estilo a ignoram.
- **Densidade:** Compacta, Padrão ou Espaçosa, que definem a altura da linha (5, 6 ou 7,5 mm).
- As seções de baixo (**Grade**, **Cabeçalho**, **Conteúdo**, **Cabeçalho do grupo** ou **Cabeçalhos de linha**, **Subtotal**, **Total**) mostram os valores que o modelo produz. Você pode mudar qualquer um: espessura e cor das linhas de grade, a direção delas (todas, só horizontais, só verticais, nenhuma), linhas superior e inferior, fundo das linhas ímpares e pares, fundo do cabeçalho, tamanho da fonte, cor, negrito, itálico e alinhamento, a linha abaixo do cabeçalho e a linha acima do total, e o espaçamento interno. A altura da linha segue a densidade. Um item alterado mostra ↺, que volta ao valor do modelo; **Restaurar estilo do modelo** desfaz todas as mudanças.

Os modelos só afetam cores, linhas e altura da linha. Larguras de coluna, alinhamento, formatos numéricos, fontes e formatação condicional continuam iguais quando você troca de modelo. A mesma aparência vai para a exportação formatada para Excel.

## Veja também

- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Layout de página, cabeçalho e rodapé](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Estilos de tabela](/documentation/Visualization/Table-Styles/) nos painéis
