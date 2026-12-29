---
source: dd080e6587
title: Criar um relatório paginado
description: Crie um relatório paginado no console, monte a primeira tabela com o assistente e conheça o painel de dados, a estrutura, a tela e o painel de propriedades do designer; depois salve, valide, visualize e abra no visualizador.
---

# Criar um relatório paginado

## Criar o arquivo

Abra a pasta em que o relatório vai ficar (**Pessoal** ou **Público**) e escolha **Novo › Relatório paginado**. O designer se abre em uma nova aba do navegador, já com a pasta selecionada. O arquivo só é criado quando você salva pela primeira vez.

![Menu Novo de uma pasta, com Pasta, Relatório e Relatório paginado](./images/console-new-paginated-report.png)

É preciso ter permissão de gravação na pasta. Para editar depois um relatório que já existe, use o menu da linha › **Editar** ou o botão **Editar** do visualizador.

## Montar a primeira tabela com o assistente

Um relatório novo se abre com o assistente, que monta uma tabela ou tabela cruzada completa em duas etapas. Tudo o que ele gera pode ser alterado depois.

![Etapa 1 do assistente, Dados: Conjunto de dados de modelo selecionado, com Larkwood Retail Sales como modelo de análise](./images/wizard-step1-data.png)

1. **Dados.** Escolha **Conjunto de dados de modelo** (um modelo de análise) ou **Conjunto de dados SQL** (uma conexão e uma consulta); veja [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/). Se o relatório já tem conjuntos de dados, você também pode **Usar um conjunto de dados deste relatório**. Em um conjunto SQL que você ainda não executou, **Avançar** executa primeiro a consulta; se houver erro, você continua nesta etapa.
2. **Layout.** Escolha o formato na parte de cima: **Tabela de detalhes** (uma linha por registro, com total opcional), **Relatório agrupado** (grupos com subtotais e quebras de página opcionais), **Tabela cruzada** (linhas por colunas, com totais; esmaecida quando o conjunto não tem campo numérico) ou **Hierarquia** (recuada por pai e filho, com os pais totalizados; veja abaixo). Depois escolha os campos.

![Etapa 2 do assistente, Layout: Relatório agrupado, com Region em Grupo e City, Net Sales, Units Sold e Average Order Value em Coluna; subtotal e total geral marcados](./images/wizard-step2-layout.png)

Os campos vão para as áreas da direita: **Grupo** e **Coluna** no relatório agrupado; **Linha**, **Coluna** e **Valor** na tabela cruzada; **Coluna** na tabela de detalhes; **Número do nó**, **Número do pai**, **Nome** e **Outras colunas** na tabela pai-filho.

- Marque um campo à esquerda para adicioná-lo na posição padrão: a primeira dimensão vira o grupo (ou a linha), a seguinte vira a coluna, e as medidas viram colunas (ou valores). Você também pode arrastar os campos para uma área, para o espaço entre dois campos ou de uma área para outra. Para retirar um campo, arraste-o de volta para a esquerda.
- As áreas que não aceitam o campo arrastado ficam esmaecidas e dizem por quê: **Valor** só aceita medidas (medidas do modelo, campos numéricos do SQL), e uma medida do modelo só pode ser coluna ou valor. A lista de posições de cada campo esmaece as mesmas opções.
- As áreas vazias dizem o que falta, e **Gerar** só fica disponível quando todas as áreas obrigatórias têm um campo.
- As opções de baixo acrescentam **Subtotal por grupo**, **Linha de total geral**, **Quebra de página após cada grupo** ou, na tabela cruzada, **Totais de linhas e colunas**.
- Com uma tabela cruzada, ou com uma tabela cujas colunas devem passar da largura do papel em retrato, aparece *Será usada a orientação paisagem*, e a página muda para paisagem.

### Layout pai-filho

![Etapa 2 do assistente com Hierarquia selecionada: Item ID em Número do nó, Parent Item ID em Número do pai, Item em Nome, Closing Balance e Opening Balance em Outras colunas, e a opção Completar os pais sem dados próprios marcada](./images/wizard-parent-child.png)

Serve para um balanço patrimonial, um plano de contas ou uma estrutura organizacional. As três áreas começam vazias. Clique nos campos na ordem nó, pai, nome: o primeiro clique preenche **Número do nó**; o segundo, **Número do pai**; o terceiro, **Nome**. (Antes da versão 10.03, o assistente deduzia os três pelo nome dos campos e muitas vezes escolhia o par errado.) Cada uma das três áreas recebe um campo de dimensão (qualquer campo, em um conjunto SQL); soltar outro campo substitui o anterior. Em **Outras colunas** entram os números que os pais somam dos filhos, como saldos, e as demais colunas. **Gerar** só fica disponível com as três primeiras áreas preenchidas; passe o mouse sobre o botão para ver qual falta.

| Opção | Efeito |
| --- | --- |
| **Mostrar a coluna de números** | Desmarcada por padrão: os IDs montam a árvore, mas não são impressos. Marcada, o ID do nó vira uma coluna depois do nome. |
| **Completar os pais sem dados próprios** | Só para conjuntos de dados de modelo; marcada por padrão. Adiciona um conjunto de dados de estrutura sobre o mesmo modelo, para que as contas pai sem saldo também apareçam. Deixe marcada, a menos que todo pai tenha a própria linha nos dados. |
| **Lado a lado (forma de conta)** | Metade esquerda e metade direita, com os dois totais na mesma linha; muda o papel para paisagem. |

Como o resultado funciona e o que ajustar depois estão em [Tabela pai-filho](/documentation/Paginated-Reports/Tables-and-Crosstabs/#parent-child-table).

**Gerar** substitui o corpo pela tabela e a preenche com linhas de exemplo. As medidas numéricas que no modelo são somas ou contagens recebem totais. As médias, contagens distintas e medidas calculadas ficam como **Calculado pelo modelo**: os subtotais delas vêm do modelo, e não da soma das linhas. Se o resultado não for o que você queria, **Desfazer** (Ctrl+Z) volta ao relatório vazio, e **Usar o assistente**, no corpo vazio, abre o assistente de novo. O cabeçalho começa com o título *Novo relatório paginado*; clique nele e digite o seu.

Para uma segunda tabela ou tabela cruzada, escolha **Inserir › Tabela**: o mesmo assistente a acrescenta abaixo da primeira. Veja [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).

## O designer

![Designer com o relatório Executive Sales Summary: parâmetros e conjuntos de dados à esquerda, a tela com o cabeçalho e várias tabelas no meio, as propriedades do relatório à direita](./images/designer-overview.png)

| Área | O que contém |
| --- | --- |
| **Barra de ferramentas** | Desfazer, Refazer, **Inserir**, Excluir seleção, [**Histórico de versões**](/documentation/Console/Version-History/); à direita, **Salvar como**, **Salvar**, **Visualizar**. |
| Aba **Dados** (à esquerda) | Primeiro os **Parâmetros**, cada um com o seu tipo; depois os **Conjuntos de dados**, cada um com o nome do modelo ou da conexão, os botões de editar e excluir (nos conjuntos SQL, também **Executar**) e a árvore de campos. Clique em um conjunto para recolhê-lo. A seta no alto recolhe o painel. |
| Aba **Estrutura** (à esquerda) | A estrutura do relatório: elementos do cabeçalho, blocos do corpo com seus grupos e colunas, elementos do rodapé. Clicar em um item o seleciona na tela, o que ajuda com os blocos difíceis de acertar com o mouse. |
| **Tela** | A página nas proporções reais, com as faixas **Cabeçalho** e **Rodapé** e o corpo com os blocos. A tabela mostra linhas de exemplo reais, títulos de grupo, subtotais e o total geral. O controle de zoom fica no canto inferior direito. |
| **Painel de propriedades** | As propriedades do que está selecionado: o relatório (sem nada selecionado), um elemento de faixa, a tabela ou tabela cruzada, uma coluna, um parâmetro. |

**Inserir** oferece **Texto**, **Imagem**, **Número da página**, **Resumo dos filtros** (quando o relatório tem um parâmetro) e, quando há um conjunto de dados, **Tabela** e **Seções**. O menu age conforme a seleção: com o cabeçalho selecionado, insere no cabeçalho; dentro das seções, insere na seção.

<img src="./images/designer-insert-menu.png" alt="Menu Inserir: Texto, Imagem, Número da página, Resumo dos filtros esmaecido, Tabela e Seções" width="480" />

Dá para trabalhar direto na tela:

- **Arraste um campo** da árvore até a tabela para adicionar uma coluna, ou até a barra **Grupos**, acima da tabela, para adicionar um grupo. O menu de contexto do campo tem **Adicionar como coluna** e **Filtrar por parâmetro**.
- **Arraste a borda direita do cabeçalho de uma coluna** para mudar a largura; uma dica mostra a largura e quantos milímetros ainda restam na página. **Arraste o cabeçalho** para a esquerda ou para a direita para reordenar as colunas. **Clique duas vezes no cabeçalho** para renomeá-lo. **Clique na marca de ordenação** do cabeçalho para alternar entre sem ordenação, crescente e decrescente.
- **Clique** no cabeçalho de uma coluna para selecioná-la, na barra **Grupos** para selecionar a tabela, em um elemento do cabeçalho ou do rodapé para selecioná-lo e em uma área vazia do papel para voltar às propriedades do relatório.

### Propriedades do relatório

Sem nada selecionado, o painel de propriedades mostra as do relatório:

<img src="./images/report-properties-language.png" alt="Propriedades do relatório: Fonte padrão, Idioma do relatório em Seguir o idioma da interface, Painel de parâmetros à esquerda; em Página, papel Letter, orientação Retrato, as quatro margens e a largura útil de 196,1 mm" width="300" align="right" />

| Propriedade | Observações |
| --- | --- |
| **Fonte padrão** | Deixe em branco para usar a fonte padrão do servidor (uma fonte CJK, para que textos em chinês apareçam no PDF). Na lista, as fontes sem caracteres chineses levam a marca *sem glifos chineses*. Veja [Layout de página, cabeçalho e rodapé](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/#fonts). |
| **Idioma do relatório** | O idioma das palavras que o mecanismo de relatórios escreve no relatório: o resumo dos filtros, *Todos*, os rótulos de subtotal e total, a mensagem sem dados, Sim/Não, o *–* entre datas e a coluna **Nível** das exportações planas. **Seguir o idioma da interface** (padrão) usa o idioma de quem vê o relatório e, em uma assinatura, o idioma salvo com ela. Escolha um idioma para que o relatório saia igual para todos, por exemplo sempre em inglês. A barra de ferramentas e o painel de parâmetros do visualizador seguem sempre o idioma da interface. |
| **Painel de parâmetros** | **Esquerda** ou **Topo** no visualizador. O leitor pode recolher o painel, mas não mudá-lo de lugar. |
| **Papel**, **Orientação**, **Margens (mm)** | A3, A4, A5, B5, Letter, Legal ou **Personalizado**, com largura e altura. A **Largura útil**, abaixo das margens, é o espaço em que as colunas precisam caber. |

<br clear="all" />

## Salvar, validar, visualizar

- **Salvar** grava o arquivo no caminho dele. No primeiro salvamento de um relatório novo e em **Salvar como**, abre-se a janela em que você escolhe **Pessoal** ou **Público**, a pasta e o nome do arquivo. Salvar com um nome que já existe pede confirmação. A cada salvamento, você fica registrado como a última pessoa que editou, na coluna **Modificado por** das listas de arquivos do console, como nos painéis.
- Todo salvamento verifica o relatório. A partir da versão 11.00, um relatório com problemas (colunas mais largas que a página, um campo que falta, uma expressão errada) também é salvo, para não perder um trabalho inacabado, mas ninguém consegue abri-lo no visualizador: *Salvo, mas restam n problema(s); outras pessoas não conseguirão abrir este relatório até que sejam corrigidos*. Cada problema da lista tem **Localizar**, que seleciona o elemento em questão. Corrija e salve de novo.
- **Visualizar** gera o relatório com o mecanismo real, com parâmetros, quebras de página e totais, sem sair do designer. Funciona também antes do primeiro salvamento. **Editar** volta à tela. A exportação, a impressão e **Downloads de relatórios** ficam esmaecidos enquanto o relatório não tiver sido salvo nenhuma vez.

![Visualização de um relatório dentro do designer: à esquerda, os parâmetros Region e Date com o botão Exibir; à direita, a página 1 de 25 com uma tabela e uma tabela cruzada; Editar no alto](./images/designer-preview.png)

As alterações não salvas ficam protegidas. Fechar a aba do navegador pede confirmação; ao sair do designer para outra página do console, você escolhe entre **Salvar e sair**, **Descartar alterações** e **Continuar editando**.

## O que fazer agora

- Adicione parâmetros para o leitor restringir os dados: [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/).
- Formate colunas, grupos e totais ou mude para uma tabela cruzada: [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/).
- Acrescente mais tabelas ou repita-as por loja ou cliente: [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).
- Organize o cabeçalho e o rodapé: [Layout de página, cabeçalho e rodapé](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/).
- Veja como o relatório é exportado e impresso: [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/).
