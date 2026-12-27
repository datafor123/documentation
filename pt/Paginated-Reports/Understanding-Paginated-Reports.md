---
source: fc55ceaa29
title: Entender os relatórios paginados
description: O que é um relatório paginado, em que ele difere de um painel, como conjuntos de dados, parâmetros e faixas da página se combinam e quais saídas ele gera.
---

# Entender os relatórios paginados

Um **relatório paginado** é diagramado em páginas de papel: o tamanho da folha é fixo, o cabeçalho e o rodapé se repetem em todas as páginas, e as tabelas e tabelas cruzadas ocupam quantas páginas as linhas pedirem. Ele é feito para imprimir, exportar para PDF ou Excel e enviar por agendamento. Já um painel é feito para olhar e filtrar na tela.

Os relatórios paginados são um tipo de conteúdo próprio, `.pagereport`, com designer e visualizador próprios. Ficam nas mesmas pastas e listas que os painéis (`.datafor`).

::: tip Em resumo
Use um painel quando as pessoas vão explorar os números na tela. Use um relatório paginado quando elas precisam dos mesmos números em forma de documento: um demonstrativo mensal, uma listagem loja a loja, um PDF aprovado, uma planilha para montar tabelas dinâmicas.
:::

## Painel ou relatório paginado?

| | Painel | Relatório paginado |
| --- | --- | --- |
| **Layout** | Tela livre, vista de uma só vez, com componentes de qualquer tamanho | Páginas de papel com cabeçalho, corpo e rodapé; o conteúdo continua de uma página para a outra |
| **Conteúdo** | Gráficos, tabelas, cartões, mapas, filtros, abas | Texto, imagens, números de página, tabelas e tabelas cruzadas; um conjunto deles pode se repetir por loja, cliente ou pedido |
| **Dados** | Modelos de análise | Modelos de análise ou o seu próprio SQL em uma conexão |
| **Filtragem** | Componentes de filtro, filtro cruzado, detalhamento | Parâmetros definidos antes da execução |
| **Saída** | Tela; PDF da página; Excel ou CSV de um componente | Páginas no visualizador; PDF, Excel, Word; Excel plano e CSV; impressão |
| **Entrega** | Links de compartilhamento, incorporação | Também envio agendado a pessoas, funções e canais, com uma cópia por destinatário ou por valor de parâmetro |
| **Melhor para** | Análise interativa, acompanhamento | Documentos, listagens longas, demonstrativos, envio em lote |

Os dois trabalham juntos: um relatório paginado pode ser o destino do drill-through de um painel. O painel mostra a tendência, e um clique abre o demonstrativo detalhado da região ou do mês clicado. Veja [Drill-through e incorporação](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).

## Como um relatório é montado

![Um relatório paginado tem três partes: os dados, que vêm de um conjunto de dados de modelo ou SQL filtrado por parâmetros; a página, com a faixa do cabeçalho, o corpo com textos, tabelas e tabelas cruzadas e a faixa do rodapé; e as saídas, como o visualizador, as exportações formatadas, as exportações de dados, as assinaturas e o drill-through a partir de painéis](./images/paginated-report-anatomy.svg)

Os **conjuntos de dados** devolvem as linhas. Um **conjunto de dados de modelo** usa campos de um modelo de análise, como um gráfico de painel: a consulta é gerada a partir dos campos que você põe no relatório, e a segurança em nível de linha vale normalmente. Um **conjunto de dados SQL** executa o SQL que você escreve sobre uma conexão com o banco de dados, com marcadores `#{parameter}` vinculados como parâmetros da consulta; para escrever SQL é preciso ter permissão de SQL nativo na conexão. Os conjuntos de modelo servem para resumos; os conjuntos SQL, para listas longas de detalhes.

Os **parâmetros** são os valores que o leitor define antes de o relatório ser executado: um período, uma região, um cliente. O parâmetro filtra um conjunto de modelo por um nível ou entra no SQL. O valor pode ser digitado, escolhido em uma lista que vem de um conjunto de dados, obtido de um parâmetro global (**Ferramentas › Parâmetros**) ou tirado do usuário conectado. O parâmetro pode ter como padrão uma data relativa, como *Primeiro dia do mês passado*, depender de outro em cascata ou ficar oculto e ser definido só pela URL ou por uma assinatura.

A **página** tem tamanho de papel, orientação e margens fixos. As faixas do **cabeçalho** e do **rodapé** se repetem em todas as páginas e contêm textos, imagens, números de página e valores de campos. O **corpo** tem blocos de texto e quantos blocos de dados você quiser: **tabelas** (colunas, grupos com subtotais, total geral) e **tabelas cruzadas** (dimensões de linha e de coluna, com medidas e totais). As **seções** repetem um conjunto de blocos para cada valor de um campo, por exemplo uma página por loja; veja [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/). A aparência das tabelas e tabelas cruzadas vem de um modelo de estilo, os mesmos da tabela dinâmica dos painéis.

Todas as **saídas** partem da mesma definição. O leitor percorre as páginas no visualizador, exporta ou imprime. As exportações são de dois grupos: as *formatadas* (PDF, Excel, Word) mantêm o layout da página; as de *somente dados* (Excel plano, CSV) trazem uma linha por registro, para continuar o trabalho em uma planilha. Uma **assinatura** gera o relatório por agendamento e o envia a pessoas, funções e canais.

## Onde ficam os relatórios paginados

- **Criar:** **Novo › Relatório paginado** em uma pasta do console (Pessoal ou Público). O designer se abre em uma nova aba do navegador, com um assistente.
- **Abrir:** clique no relatório em uma pasta, em **Recentes**, em **Favoritos** ou nos resultados da pesquisa. O visualizador se abre dentro do console; com **Abrir em nova guia**, ele ocupa a janela inteira.
- **Editar:** menu da linha do relatório › **Editar**, ou **Editar** na barra de ferramentas do visualizador.
- **Gerenciar:** renomeie, mova, copie, compartilhe, defina permissões e exclua como qualquer outro arquivo. Os relatórios excluídos vão para a **Lixeira** e podem ser restaurados. Os relatórios paginados aparecem na [linhagem](/documentation/Lineage/Understanding-Lineage/) com os modelos que usam e as conexões dos conjuntos de dados SQL.
- **Baixar:** os arquivos gerados em segundo plano ficam em **Minha conta › Downloads de relatórios**.

As permissões seguem a pasta: para salvar um relatório nela, é preciso ter permissão de gravação na pasta; para ver ou exportar um relatório, permissão de leitura nele. O leitor também precisa de permissão de leitura no modelo usado por um conjunto de dados de modelo e de permissão para ver a conexão usada por um conjunto SQL; sem isso, o relatório falha ao ser executado por ele. Escrever ou alterar o SQL de um conjunto exige permissão de SQL nativo na conexão (veja [Conjunto de dados SQL](/documentation/Paginated-Reports/Datasets-and-Parameters/#sql-dataset)). Para criar assinaturas, é preciso ter a permissão *gerenciar agendamentos* da plataforma.

## Limites desta versão

- Tabelas e tabelas cruzadas ficam uma abaixo da outra, nunca lado a lado. Um balanço patrimonial em duas colunas (ativo à esquerda, passivo à direita) é uma única [tabela pai-filho](/documentation/Paginated-Reports/Tables-and-Crosstabs/#parent-child-table) dividida lado a lado.
- Cada relatório tem um só conjunto de seções, e uma seção não pode conter outras seções nem tabelas pai-filho.
- Não há gráficos nem códigos de barras.
- As hierarquias pai-filho funcionam em tabelas, não em tabelas cruzadas, e não podem ser combinadas com grupos.
- Uma tabela cruzada não se divide na horizontal entre páginas. Se for larga demais, é cortada na borda da página, a menos que você alargue o papel ou deixe as colunas encolherem (veja [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)).
- A exportação para Word gera um arquivo RTF.
- A visualização mostra no máximo 5.000 linhas; as exportações param em 200.000 linhas nos conjuntos SQL, 100.000 linhas nos conjuntos de modelo e 1.000 seções. Um administrador pode mudar esses limites no `settings.xml` do plugin.
- Os relatórios paginados são um plugin opcional (`datafor-pagereport`). Se ele não estiver instalado, a opção **Novo › Relatório paginado** e os arquivos `.pagereport` não aparecem. Os conjuntos de dados de modelo também precisam do plugin de painéis instalado.

## Veja também

- [Criar um relatório paginado](/documentation/Paginated-Reports/Creating-a-Paginated-Report/)
- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Tabelas e tabelas cruzadas](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Seções e várias tabelas](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/)
