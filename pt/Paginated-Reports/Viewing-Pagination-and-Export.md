---
source: a933246b69
title: Visualização, paginação e exportação
description: Como o leitor executa um relatório paginado no visualizador, como as páginas são cortadas e por que surgem páginas em branco ou colunas cortadas, o que cada formato de exportação mantém, os limites de visualização e exportação e os parâmetros de URL para links e incorporação.
---

# Visualização, paginação e exportação

## O visualizador

Um clique em um relatório paginado no console o abre no visualizador. Defina os parâmetros à esquerda, clique em **Exibir** e percorra as páginas do resultado.

![Visualizador com Region e um intervalo de datas no painel de parâmetros, a barra de ferramentas com exportar, imprimir, downloads, assinaturas e compartilhar, e a primeira página filtrada de 2026-01-01 a 2026-03-31](./images/viewer-overview.png)

| Controle | O que faz |
| --- | --- |
| **Parâmetros › Exibir** | Executa o relatório com os valores informados e lê os dados de novo, mesmo que nenhum valor tenha mudado. A navegação entre páginas, a exportação, a impressão, **Abrir em nova guia** e uma nova assinatura usam os valores do último **Exibir**; o que você mudar no painel depois disso só conta quando clicar em **Exibir** de novo. Os parâmetros obrigatórios têm uma marca; enquanto não tiverem valor, o relatório não é executado, e a exportação e a impressão ficam esmaecidas. Um parâmetro de seleção múltipla oferece **Selecionar tudo** e **Limpar**; vazio, mostra **Todos** e não filtra. Um intervalo de datas tem um só seletor, com **Este mês**, **Trimestre passado** e outros intervalos prontos. Limpar um parâmetro o deixa em **Todos**, e não no valor padrão. As regras completas estão em [Como os valores se comportam no visualizador](/documentation/Paginated-Reports/Datasets-and-Parameters/#how-values-behave-in-the-viewer). |
| **Primeira página / Página anterior / Próxima página / Última página** | Navega entre as páginas. Cada página se abre no topo. As páginas são geradas uma vez e ficam em cache, e por isso a navegação não refaz a consulta. |
| **Zoom** | Ajustar à largura, ajustar à página, tamanho real ou uma porcentagem; também na barra flutuante do canto inferior direito. |
| **Tela cheia** | Ocupa toda a janela do navegador, mesmo com o visualizador aberto dentro do console. |
| **Exportar** | Baixa o relatório. Veja [Formatos de exportação](#export-formats). |
| **Imprimir (PDF)** | Gera um PDF e o abre em uma nova aba para impressão. |
| **Downloads de relatórios** | Os arquivos deste relatório gerados em segundo plano. Veja [Downloads de relatórios](/documentation/Paginated-Reports/Report-Downloads/). |
| **Assinaturas** | Envio agendado a pessoas, funções e canais, para quem tem a permissão *gerenciar agendamentos*. Só aparece quando o plugin de assinaturas e alertas está instalado. Veja [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/). |
| **Compartilhar** | Cria links que abrem o relatório sem login e lista os que você criou. Veja [Links de compartilhamento](#share-links). |
| **Abrir em nova guia**, **Editar** | Sai da moldura do console ou abre o designer (exige permissão de gravação). |

O painel de parâmetros fica à esquerda ou acima das páginas, conforme o autor do relatório escolheu em **Propriedades do relatório › Painel de parâmetros**. O leitor pode recolhê-lo, mas não mudá-lo de lugar.

Em uma janela com menos de 640 pixels de largura, a barra de ferramentas mantém **Editar**, os botões de página e o ícone de exportação; impressão, downloads de relatórios, assinaturas, compartilhamento, nova guia e tela cheia passam para **Mais**.

## Links de compartilhamento

**Compartilhar** abre **Links de compartilhamento**. Escolha quando o link expira (**Sem validade** ou **Até** uma data e hora) e clique em **Novo link**: ele é criado e copiado. Quem tiver o link pode abrir o relatório sem login, mudar os parâmetros, navegar pelas páginas e exportar, mas não editar. O relatório é executado com as suas permissões. Para desligar um link, use **Ativo**; para excluí-lo, o ícone da lixeira.

![Caixa de diálogo Links de compartilhamento de um relatório paginado, com a dica, Expira em com Sem validade ou Até, Novo link e uma lista vazia](./images/paginated-share-dialog.png)

Os links de compartilhamento funcionam como nos painéis; o que os visitantes podem ou não acessar está em [Link de compartilhamento](/documentation/Embedded/Share-link/#what-visitors-can-do). Eles precisam do plugin do Datafor e do plugin de relatórios paginados na versão 10.03 ou posterior.

Para mandar um link a quem pode entrar no Datafor, copie em vez disso o endereço do visualizador, em **Abrir em nova guia**; veja [Parâmetros de URL do visualizador](#viewer-url-parameters).

## Como as páginas são cortadas

O relatório é montado no tamanho de papel, na orientação e nas margens definidos nas propriedades. As linhas continuam de uma página para a outra; as faixas do cabeçalho e do rodapé se repetem em todas as páginas, e os cabeçalhos das colunas de uma tabela também, quando **Repetir o cabeçalho em cada página** está ativado. Um grupo com **Quebra de página após o grupo** começa cada grupo em uma página nova.

Quando algo parece errado, quase sempre é um destes casos:

| Sintoma | Causa | Solução |
| --- | --- | --- |
| *As larguras das colunas excedem a largura útil* ao salvar | A soma das larguras das colunas passa da largura da página menos as margens. A largura útil aparece abaixo de **Colunas**. | Estreite as colunas, remova uma, reduza as margens ou mude para paisagem. |
| Colunas da tabela cruzada cortadas na borda direita | Uma tabela cruzada nunca se divide na horizontal. Com **Ajustar à largura da página** ativado, as colunas de valor encolhem até 8 mm; o que passa disso é cortado. | Use paisagem ou um papel maior, filtre a dimensão de coluna para ter menos membros, desligue os totais de que não precisa ou troque as dimensões de linha e de coluna de lugar. |
| Elemento do cabeçalho ou do rodapé empurrado para a página seguinte ou cortado | O elemento é mais largo que a largura útil ou está fora da faixa. | Deixe **Largura** em branco para o elemento preencher a coluna ou reduza a largura dele. |
| Muitas páginas curtas | **Quebra de página após o grupo** está ativada e os grupos são pequenos. | Desative a opção ou mantenha-a e aceite o número de páginas. |
| Uma linha em branco depois de cada grupo | **Espaço após o grupo** está definido; o grupo mais externo começa com 4 mm. | Se não quiser o espaço, defina 0. |
| *Este relatório tem n problema(s) não resolvido(s) e não pode ser aberto até que sejam corrigidos no designer* | O relatório foi salvo com problemas, ou uma mudança no modelo removeu um campo que ele usa. | Abra-o com **Editar**, corrija os problemas da lista e salve. |

## Limites de visualização e dados truncados

- O visualizador mostra no máximo **5.000 linhas**. Se os dados têm mais, o relatório avisa logo no começo, *Os dados excedem o limite da visualização; apenas as primeiras N linhas são exibidas*, e os subtotais e totais contam só essas linhas. As exportações não têm esse limite.
- De um relatório com [seções](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/), o visualizador mostra as **50** primeiras; as exportações trazem até **1.000**.
- As exportações param em **200.000 linhas** nos conjuntos de dados SQL e em **100.000 linhas** nos conjuntos de modelo. Acima disso, a exportação falha com uma mensagem que pede para restringir o intervalo com parâmetros. Os conjuntos de modelo usam o mesmo mecanismo de análise dos painéis; por isso, listas longas de detalhes devem ficar em um conjunto SQL.
- Uma consulta que passa de **120 segundos** é cancelada.
- Uma exportação formatada para Excel com mais de **20.000 linhas** usa um gravador mais rápido, que gasta menos memória; o arquivo resultante é o mesmo.
- Uma exportação feita logo depois de uma visualização com os mesmos parâmetros reaproveita os dados e não refaz a consulta, a menos que a visualização tenha sido truncada.

Um administrador muda esses limites no `settings.xml` do plugin: `preview-max-rows`, `export-max-rows`, `model-export-max-rows`, `query-timeout-seconds`, `xlsx-fast-threshold-rows`, `list-max-sections`.

## Formatos de exportação

O menu **Exportar** tem dois grupos.

![Menu Exportar com o grupo Formatado (PDF, Excel, Word) e o grupo Somente dados (Excel plano, CSV)](./images/viewer-export-menu.png)

| Grupo | Formato | O que você recebe |
| --- | --- | --- |
| **Formatado** | **PDF** | As páginas exatamente como no visualizador. É também o que **Imprimir** usa. |
| | **Excel** | O relatório como uma tabela contínua por planilha, com os estilos da página: fundos, fontes, linhas de grade, larguras de coluna, linhas de cabeçalho congeladas. Não é cortado em páginas. |
| | **Word (RTF)** | O mesmo layout de tabela em um documento que o Word abre e edita. Os números de página ficam de fora. |
| **Somente dados** | **Excel (plano)** | Uma linha por registro, com os valores de grupo repetidos em todas as linhas, sem subtotais, totais nem células mescladas e com os títulos das colunas como cabeçalho. Feito para tabelas dinâmicas. |
| | **CSV** | As mesmas linhas em texto simples, em UTF-8 com BOM, para o Excel abrir direto; números sem separador de milhar, datas como `2026-10-27`. Não é oferecido para relatórios com várias tabelas ou com seções. |

Regras da exportação formatada para Excel:

- A faixa do cabeçalho é gravada no alto de cada planilha e fica congelada. Uma tabela sem grupos também congela a linha de cabeçalho das colunas; uma tabela cruzada, todas as linhas dos cabeçalhos de coluna. Na impressão, a tabela cruzada repete essas linhas em todas as páginas e é ajustada à largura de uma página.
- A faixa do rodapé vai para o rodapé de página do Excel e, assim, é impressa em todas as páginas; os números de página viram números de página do Excel.
- Um grupo com **Quebra de página após o grupo** gera uma planilha por grupo, com o nome do valor do grupo. O total geral fica na última planilha. Com **Reiniciar a numeração em cada grupo**, o PDF e a impressão recomeçam na página 1 a cada grupo.
- Sem um grupo assim, a planilha leva o nome do relatório; em **Excel (plano)**, também. Valem as regras do Excel para nomes de planilha: `: \ / ? * [ ]` e um `'` no começo ou no fim viram `_`, e o nome é cortado em 31 caracteres. *Q1/Q2 Review*, por exemplo, vira *Q1_Q2 Review*.
- Um relatório com várias tabelas gera uma planilha por tabela, com o nome do texto que está acima dela; um relatório com seções, uma planilha por seção.
- Nas saídas em forma de tabela (Excel, Word), há um corte de coluna onde começa cada elemento: em cada borda de coluna da tabela e na borda esquerda de cada elemento do cabeçalho ou do rodapé. Um elemento que começa no meio de uma coluna cria uma coluna estreita a mais, com células mescladas em todas as linhas. O designer já posiciona os elementos do cabeçalho e do rodapé nas bordas das colunas; se você posicionar um à mão, a validação avisa.

Que formato escolher:

| Você quer | Use |
| --- | --- |
| Imprimir, enviar, arquivar | PDF |
| Continuar trabalhando com os números, montar uma tabela dinâmica | Excel (plano); CSV quando os dados são muitos |
| Editar o texto no Word | Word (RTF) |
| Entregar uma pasta de trabalho formatada | Excel |

As exportações de dados são as mais rápidas e as que gastam menos memória, porque não montam o layout. O PDF é o mais demorado; o Excel formatado é o que usa mais memória.

Exportações e impressões são executadas como tarefas em segundo plano. O que termina em poucos segundos é baixado na hora; os arquivos maiores continuam em segundo plano, e você é avisado quando ficam prontos. Veja [Downloads de relatórios](/documentation/Paginated-Reports/Report-Downloads/).

## Relatórios grandes

- **Resumos pelo modelo, detalhes pelo SQL.** O mecanismo de análise calcula um conjunto de dados de modelo e mantém o resultado inteiro na memória. Ele é limitado a 100.000 linhas exportadas e roda um de cada vez em segundo plano. Uma listagem com dezenas de milhares de linhas deve ser um conjunto SQL.
- **Restrinja com parâmetros.** Um intervalo de datas ou uma região limita cada execução às linhas necessárias; em uma assinatura, dá um arquivo por valor em vez de um só, enorme.
- **Escolha uma exportação de dados** quando houver muitas linhas.

## Parâmetros de URL do visualizador

O endereço do visualizador é `…/datafor/api/repos/<path with ":" instead of "/">/viewer`, por exemplo `/datafor/api/repos/:public:Docs:Regional Sales Statement.pagereport/viewer`: o caminho do relatório com “:” no lugar de “/”. **Abrir em nova guia** o mostra na barra de endereços. Você pode acrescentar estes parâmetros de consulta:

| Parâmetro | Valores | Efeito |
| --- | --- | --- |
| `p_<name>` | Um valor; para uma lista com vários, repita a chave: `p_region=East&p_region=North` | Define um parâmetro do relatório. Datas como `yyyy-MM-dd` ou uma palavra-chave de data relativa, como `firstDayOfLastMonth`; datas com hora como `yyyy-MM-dd HH:mm:ss`; booleanos como `true`/`false`. Um valor que não serve para o tipo é descartado com uma mensagem. |
| `paramPanel` | `left`, `top`, `collapsed`, `hidden`; podem ser combinados, como em `top,collapsed` | Muda a posição do painel. `hidden` executa o relatório na hora com os valores da URL e os padrões. Se um parâmetro obrigatório continuar vazio, o painel se abre mesmo assim, para o leitor preenchê-lo. |
| `toolbar` | `false` | Oculta a barra de ferramentas; a navegação entre páginas passa para a barra flutuante do canto inferior direito. |
| `locale` | `en-US`, `zh-CN`, … | Impõe o idioma da interface do visualizador. Sem ele, vale o idioma do usuário conectado, como no console. |

Uma URL de incorporação completa fica, portanto, assim: `…/viewer?toolbar=false&paramPanel=hidden&p_region=East%20China`. Só a página do visualizador obedece a `paramPanel` e `toolbar`; a visualização no designer segue sempre as propriedades do relatório. Para o login dentro de um iframe, veja [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/).

## Veja também

- [Downloads de relatórios](/documentation/Paginated-Reports/Report-Downloads/)
- [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Layout de página, cabeçalho e rodapé](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/)
