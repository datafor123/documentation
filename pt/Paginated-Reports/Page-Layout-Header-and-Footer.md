---
source: daf52575b1
title: Layout de página, cabeçalho e rodapé
description: Tamanho do papel, orientação e margens; faixas de cabeçalho e rodapé com textos, imagens, números de página e valores de campos em uma grade de nove posições; blocos de texto e imagem no corpo; fontes e o que o PDF exige.
---

# Layout de página, cabeçalho e rodapé

## Papel, orientação e margens

Em **Propriedades do relatório › Página**, você define o papel do relatório inteiro: **A3, A4, A5, B5, Letter, Legal** ou **Personalizado** (largura e altura em milímetros, de 50 a 2000), **Retrato** ou **Paisagem** e as quatro **Margens**. A **Largura útil**, mostrada abaixo das margens, é o espaço que as colunas da tabela têm. Os relatórios novos começam em Letter com a interface em inglês e em A4 com as demais.

Para tabelas cruzadas largas e tabelas com muitas colunas, prefira a orientação paisagem ou um papel maior a espremer as colunas. Uma página personalizada é impressa no tamanho real; se ela for maior que o papel da impressora, escolha *ajustar à página* na janela de impressão.

## Faixas de cabeçalho e rodapé

As faixas **Cabeçalho** e **Rodapé** se repetem em todas as páginas. Cada uma tem uma **Altura da faixa**, em milímetros, que é um mínimo: a faixa cresce quando os elementos precisam de mais espaço. Clique no rótulo de uma faixa na tela para selecioná-la e use **Inserir**, na barra de ferramentas, para acrescentar um elemento; para editar um elemento, selecione-o.

![Elemento de texto do cabeçalho selecionado, com o menu Inserir aberto abaixo do texto: Hora atual, Usuário atual e Parâmetros; mais abaixo, a grade Posição de nove células, Deslocamento à esquerda, Largura e Altura, e Fonte e cor](./images/designer-header-element.png)

| Elemento | Conteúdo |
| --- | --- |
| **Texto** | Texto fixo, valores de `{parameter}`, `{_filters}`, `{_user}` e expressões `{=…}` como `{=Now()}` ou `{=Sum(amount)}`. **Inserir**, abaixo do texto, os acrescenta para você: **Hora atual**, **Usuário atual**, um parâmetro ou `{_filters}` em **Parâmetros** e, nos relatórios com uma tabela só, uma soma ou o número de linhas do conjunto principal em **Total**. Na tela, o marcador de um parâmetro aparece como uma etiqueta azul, por exemplo *Resumo dos filtros*. |
| **Imagem** | Uma imagem do repositório (`repo:/public/logo.png`) ou um arquivo enviado; **Ajuste** em conter, cobrir ou esticar. |
| **Número da página** | Um formato com `{page}` e `{total}`, por exemplo `Page {page} of {total}`. |
| **Campo** | Um valor de um conjunto de dados. Com o conjunto da tabela ou tabela cruzada, mostra a linha que está no alto da página; assim, o cabeçalho pode imprimir o grupo com que a página começa. Com qualquer outro conjunto, mostra a primeira linha do resultado, o que serve para o nome da empresa ou um período tirado de uma consulta auxiliar. **Formato** aplica padrões de número ou de data. |

### Posição: a grade de nove células

Os elementos são posicionados em uma grade de três colunas (esquerda, centro, direita) e três linhas (topo, meio, base). Clique em uma célula em **Posição**. Elementos na mesma célula ficam empilhados de cima para baixo, na ordem da faixa, e a faixa cresce se eles não couberem.

- Se só uma coluna é usada, ela ocupa a largura toda; esquerda e direita juntas dividem o espaço em 55% / 45%; com o centro em uso, a divisão é 25% / 50% / 25%. Os limites das colunas se ajustam à borda de coluna mais próxima da tabela de baixo, e isso mantém limpas as exportações para Excel (veja abaixo).
- **Largura** e **Altura** são opcionais. Sem largura, o elemento preenche a coluna da grade; um elemento mais estreito é alinhado dentro dela conforme a célula. A altura do texto segue o tamanho da fonte.
- **Deslocamento à esquerda** põe o elemento em uma posição horizontal exata, no lugar da coluna da grade; a célula vertical continua valendo. Use só quando a grade não der conta.

Os elementos não podem se sobrepor. A validação aponta as sobreposições como erros e os elementos desalinhados como avisos:

::: tip Por que o alinhamento importa
Nas exportações em forma de tabela (Excel, Word), cada borda de elemento vira um limite de coluna. Um elemento do cabeçalho cuja borda esquerda cai no meio de uma coluna da tabela cria uma coluna fina a mais, com células mescladas em todas as linhas da planilha. A grade já se ajusta às bordas das colunas; quando você digitar um **Deslocamento à esquerda** ou uma **Largura**, mantenha o elemento sobre uma borda de coluna.
:::

## Blocos do corpo

Além de tabelas e tabelas cruzadas, o corpo pode ter quantos blocos de **Texto** e **Imagem** você quiser (**Inserir**, na barra de ferramentas). Eles seguem de cima para baixo junto com os blocos de dados. Para imprimir várias tabelas ou repetir blocos por loja ou cliente, veja [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). Um bloco de texto tem altura, tamanho da fonte e negrito e aceita os mesmos marcadores do texto do cabeçalho. Usos comuns:

- `{_filters}` abaixo do título (**Inserir › Resumo dos filtros**), para que a primeira página diga como o relatório foi filtrado. O designer insere esse bloco quando você adiciona o primeiro parâmetro; exclua-o se o cabeçalho já mostra os parâmetros.
- Um total acima da tabela: `Total net sales: {=Format(Sum(Net Sales), "#,##0")}`.
- Observações ou uma linha de assinatura depois da tabela.

Todo bloco tem **Espaço acima**, **Quebra de página antes** e **Quebra de página depois**.

## Fontes

**Propriedades do relatório › Fonte padrão** vale para todos os elementos que não têm fonte própria em **Fonte e cor**. Deixe em branco para usar o padrão do servidor, uma fonte CJK (Noto Sans CJK SC, a menos que um administrador tenha mudado `font-cjk` nas configurações do plugin) que também cobre textos em alfabeto latino.

PDF e HTML se comportam de formas diferentes:

- **No visualizador e em HTML**, o navegador substitui os caracteres que faltam na fonte escolhida, e qualquer fonte parece certa.
- **No PDF**, cada elemento é desenhado com uma única fonte incorporada. Uma fonte latina como Arial não tem caracteres chineses, e um texto em chinês em um elemento com Arial se perderia. Por isso, sempre que a fonte escolhida não está instalada no servidor, ele recorre a uma fonte CJK instalada (PingFang, Microsoft YaHei, Hiragino, Noto Sans CJK, SimHei, WenQuanYi, SimSun, nessa ordem) e mantém como estão as fontes básicas do PDF: Helvetica, Times e Courier. Se o servidor não tem nenhuma fonte CJK, o texto em chinês é gravado na fonte padrão de PDF STSong-Light, que não é incorporada: os leitores de PDF (Acrobat, Chrome, Edge, Pré-Visualização do macOS) o mostram com a própria fonte Song, e o texto latino desses elementos sai em caracteres de meia largura e espaçamento fixo. Para PDFs iguais em qualquer lugar, um administrador pode instalar no servidor uma fonte CJK como Noto Sans CJK ou pôr o arquivo TTF dela em `pentaho-solutions/system/datafor-pagereport/fonts` e reiniciar. Em relatórios com texto em chinês ou japonês, mantenha a fonte padrão ou escolha uma fonte CJK.

A partir da versão 10.02, quando uma fonte latina como Arial é escolhida e está instalada:

- **O texto fixo muda de fonte sozinho.** São verificados um a um os rótulos, os blocos de texto (já com os parâmetros preenchidos), os textos do cabeçalho e do rodapé, os títulos de grupo, os rótulos de subtotal e total e a mensagem sem dados. Um elemento com caracteres que a fonte não consegue desenhar passa para uma fonte chinesa instalada do mesmo tipo (no estilo Song para fontes com serifa, sem serifa nos outros casos); todos os outros continuam com a sua fonte. Assim, um título em chinês, ou um resumo de filtros com nomes de membros em chinês, não perde mais caracteres no PDF.
- **Os dados não mudam.** As células de tabelas e tabelas cruzadas e os resultados das expressões `{=…}` só são conhecidos na execução. Dados em chinês em uma coluna com Arial continuam se perdendo no PDF; nessas colunas, escolha uma fonte com caracteres chineses.
- As listas de fontes do designer marcam com *sem glifos chineses* as que não têm caracteres chineses, e escolher uma delas mostra um lembrete.

As palavras que o próprio mecanismo acrescenta (resumo dos filtros, *Todos*, *Subtotal*, *Total*) seguem **Propriedades do relatório › Idioma do relatório**. Com o idioma definido como inglês, um relatório em inglês continua em inglês mesmo quando alguém com a interface em chinês o exporta; veja [Propriedades do relatório](/documentation/Paginated-Reports/Creating-a-Paginated-Report/#report-properties).

A lista de fontes do designer é a mesma do editor de relatórios e inclui fontes chinesas e japonesas quando a interface está nesses idiomas.

## Posição do painel de parâmetros

**Propriedades do relatório › Painel de parâmetros** decide onde o visualizador mostra os parâmetros: com **Esquerda**, ao lado das páginas, para relatórios com muitos parâmetros; com **Topo**, em uma única linha acima das páginas, boa para poucos parâmetros e para incorporar em um iframe largo. O leitor pode recolher o painel; uma URL de incorporação pode mudar a posição dele ou ocultá-lo, veja [Parâmetros de URL do visualizador](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#viewer-url-parameters).

## Veja também

- [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
