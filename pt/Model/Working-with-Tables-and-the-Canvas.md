---
source: a6b194ee31
title: Trabalhar com tabelas e com a tela do modelo
description: Adicione e localize tabelas de origem no modelador, veja uma prévia dos dados, use o menu das tabelas, pesquise na árvore do modelo e navegue pela tela do modelo.
---

# Trabalhar com tabelas e com a tela do modelo

É no painel de dados que você escolhe quais objetos de origem entram no modelo. A tela do modelo mostra esses objetos e os relacionamentos entre eles.

## Adicionar e localizar tabelas

1. Selecione a **Fonte de dados** e o **Esquema**.
2. Busque a tabela.
3. Clique no controle de adicionar, clique duas vezes na tabela ou arraste-a para a tela do modelo.

Quando você adiciona uma tabela cujas colunas têm comentários no banco de dados, cada comentário vai para a **Descrição** do atributo ou da medida criada a partir da coluna, onde o Agente de IA o lê (veja [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)). O mesmo acontece quando você transforma uma coluna em atributo ou medida na tela do modelo. Para ver o comentário de um campo, passe o mouse sobre ele na tela do modelo. Comentários que só repetem o nome da coluna são ignorados, os longos são cortados em 500 caracteres, e os atributos e medidas que já existem não mudam.

A lista **Esquema** mostra como o modelo usa cada esquema. Primeiro, em **Usados neste modelo**, vêm os esquemas de onde o modelo já tira tabelas, cada um com o número de tabelas em uso (*3 em uso*; uma tabela adicionada duas vezes, com dois aliases, conta uma vez). Os demais ficam em **Outros esquemas**. O esquema selecionado mostra a mesma contagem na caixa. Uma tabela montada no [Editor de consultas](/documentation/Model/Query-Editor/) conta para o esquema da tabela de origem. A última linha traz o resumo, por exemplo *Este modelo: 2 esquema(s), 5 tabela(s)*, com linhas separadas para as views SQL escritas em SQL, que não pertencem a nenhum esquema, e para as tabelas que não estão nesta fonte de dados. Assim você vê de relance se um modelo mistura esquemas.

![Lista Esquema de um modelo sobre SampleData: em Usados neste modelo, public com 1 em uso; em Outros esquemas, information_schema e pg_catalog; e a linha Este modelo: 1 esquema(s), 1 tabela(s)](./images/modeler-schema-list.png)

### Trocar a fonte de dados

Um modelo lê uma única fonte de dados. Se a tela do modelo já tem tabelas e você escolhe outra **Fonte de dados**, o Datafor primeiro procura cada tabela na nova fonte, pelo mesmo esquema e nome, e pergunta **Alterar a fonte de dados do modelo?** A janela informa se todas foram encontradas ou quais faltam, como em *2 de 5 tabela(s) não foram encontradas:*, seguido dos nomes, e quantas views SQL passarão a ser executadas na nova fonte. **Alterar fonte de dados** faz a troca; **Cancelar** mantém a atual.

![Alterar a fonte de dados do modelo? de foodmart para SampleData: 4 de 4 tabela(s) não foram encontradas, com a lista foodmart.sales_fact, product, product_class e time_by_day, o botão Cancelar e o botão vermelho Alterar fonte de dados](./images/modeler-change-data-source.png)

Nada é gravado até você salvar; por isso, voltar à fonte anterior desfaz a troca. Com a tela vazia, a fonte de dados muda sem pergunta.

As tabelas que não existem na nova fonte continuam na tela e aparecem como erros no [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/). Para apontar um modelo já salvo para uma conexão com outro nome e as mesmas tabelas, você também pode usar **Alterar fonte de dados** na lista **Modelos**.

<div align="left"><img src="./images/analysis-model-data-panel-canvas.png" alt="Painel de dados com as tabelas já adicionadas ao lado da tela do modelo, ampliada em fact_sales_line e fact_store_month" width="80%" /></div>

A marca de seleção indica que a tabela já está no modelo. Um número como **×2** indica que a mesma tabela de origem foi adicionada com vários aliases. Selecione a entrada da tabela para localizar um alias na tela do modelo.

## Ver uma prévia dos dados de origem

Passe o mouse sobre uma tabela no painel de dados e clique no botão **Pré-visualizar dados**, ou escolha **Pré-visualizar dados** no menu **⋯** da tabela na tela do modelo. A prévia abre em um painel encaixado abaixo da tela, e o modelo continua à vista. Ela traz as primeiras 50 linhas que o usuário atual pode ver. O cabeçalho mostra o nome da tabela, *Primeiras 50 linhas* (ou o total de linhas, se a tabela for menor) e o número de colunas.

<div align="left"><img src="./images/modeler-data-preview-pane.png" alt="Pré-visualizar dados de PRODUCTS no painel abaixo da tela do modelo: cabeçalho PRODUCTS, Primeiras 50 linhas, 9 colunas, e as colunas BUYPRICE, MSRP, PRODUCTCODE, PRODUCTDESCRIPTION, PRODUCTLINE e PRODUCTNAME com os ícones de tipo; no painel de dados, o botão de prévia de PRODUCTS está pressionado" width="100%" /></div>

- A prévia de outra tabela substitui a que está no painel. Para fechar o painel, clique de novo no botão da mesma tabela no painel de dados, clique em **×** ou pressione Esc.
- Para mudar a altura, arraste a barra da borda superior (**Arraste para redimensionar**). O modelador guarda a altura neste navegador.
- Os cabeçalhos das colunas, com o ícone de tipo de cada uma, continuam visíveis durante a rolagem. Valores vazios no banco aparecem como `null`, o que os distingue de um texto vazio.
- Se a tabela foi montada no editor de consultas, o painel mostra o resultado das etapas, e **Editar consulta**, no cabeçalho, abre o [Editor de consultas](/documentation/Model/Query-Editor/).

Aproveite a prévia para verificar se:

- As chaves de junção têm os valores esperados.
- As colunas de data e de número têm os tipos esperados na origem.
- As chaves candidatas a únicas não têm duplicatas nem nulos evidentes.

## Usar o menu da tabela

<div align="left"><img src="./images/analysis-model-table-menu.png" alt="Menu da tabela vllm_traffic_log_v1 na tela do modelo: Gerenciar agregações, Editar consulta, Pré-visualizar dados, Clonar, Renomear alias, Alterar esquema e Excluir" width="395px" /></div>

Conforme a tabela, o menu pode ter:

| Ação | Resultado |
| --- | --- |
| **Adicionar como dimensão** | Gera uma dimensão a partir da tabela, se ainda não houver uma. |
| **Adicionar como grupo de medidas** | Gera medidas a partir dos campos numéricos adequados e adiciona Fact Count. |
| **Gerenciar agregações** | Configura tabelas de agregação para a tabela. Veja [Usar tabelas de agregação](/documentation/Model/Use-Aggregation-Tables/). |
| **Editar consulta** | Abre a tabela no [Editor de consultas](/documentation/Model/Query-Editor/) para filtrar, reorganizar, combinar ou adicionar colunas. Não aparece para quem não pode executar SQL na conexão. |
| **Pré-visualizar dados** | Abre as primeiras 50 linhas no painel de prévia. |
| **Editar** | Em uma tabela com o selo **SQL**: abre o editor de consultas, se ela foi montada com etapas, ou a janela **Editar visualização SQL**, se é uma view SQL escrita em SQL. |
| **Clonar** | Adiciona ao modelo outra instância da mesma tabela de origem, com outro alias. |
| **Renomear alias** | Muda o alias no modelo sem renomear a tabela de origem. Um alias vazio ou já usado por outra tabela é recusado, com um aviso abaixo do campo (*Informe um alias*, *O alias já existe*); os espaços no início e no fim são retirados. |
| **Associar a** | Inicia um relacionamento com outra tabela. |
| **Alterar esquema** | Muda o esquema registrado para uma tabela física; o atual aparece marcado. Confira se a mesma tabela e os campos necessários existem no esquema de destino. |
| **Excluir** | Remove a tabela e os objetos do modelo que dependem dela. |

A troca de esquema vale na hora, sem pedir confirmação, e não verifica se a tabela e os campos são compatíveis.

Ao excluir uma tabela, pelo menu ou com a tecla Delete na tela do modelo, a confirmação **Excluir tabela?** lista o que será removido: a tabela e a quantidade de relacionamentos, dimensões e grupos de medidas criados sobre ela. Logo abaixo, assim que a verificação termina, aparecem os relatórios e as métricas que usam a tabela (veja [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/#impact-lists-before-you-delete-or-change-something)). Para desfazer a exclusão, pressione Ctrl+Z. Depois de excluir, revise as medidas calculadas e as vinculações a métricas corporativas: desfazer recupera o estado do editor, mas não o que já foi gravado no registro da biblioteca de métricas, que é externo ao modelo.

## Preparar os dados com o editor de consultas

**Nova consulta**, na barra de ferramentas, abre o editor de consultas em uma tabela de origem; **Editar consulta**, no menu de uma tabela, abre-o em uma tabela que já está no modelo. Etapas como filtrar linhas, mudar tipos, mesclar outra tabela ou agrupar viram uma única consulta SQL, e **Fechar e aplicar** coloca o resultado na tela do modelo, com o selo **SQL**. Editar a consulta mais tarde preserva os relacionamentos e as medidas da tabela. Veja [Editor de consultas](/documentation/Model/Query-Editor/).

## Selecionar tabelas e campos na tela do modelo

Um clique na tela do modelo seleciona os objetos criados sobre o item clicado, e o painel de propriedades os mostra:

| Você clica em | O que fica selecionado |
| --- | --- |
| Um cartão de tabela | As dimensões e o grupo de medidas criados sobre a tabela. |
| Um campo | O atributo que usa o campo como chave, legenda ou coluna de ordenação, ou a medida criada sobre ele. Se o campo é as duas coisas, aparece a medida, com o aviso de papel duplo. |
| Uma tabela ou um campo que não foi modelado | Um painel só de leitura, **Propriedades da tabela** ou **Propriedades do campo**, com o **Alias da tabela** e o **Campo** e o aviso “Esta tabela não está modelada como dimensão nem como grupo de medidas.” ou “Este campo não está modelado como atributo de dimensão nem como medida.” Um campo não modelado também destaca na árvore do modelo os objetos da tabela dele. |

As colunas de chave têm um selo cinza **PK** depois do nome do campo (“Chave primária (definida no banco de dados)”). Uma linha mais escura marca o fim de uma chave composta.

## Pesquisar na árvore do modelo

O campo **Pesquisar**, acima de **Dimensões** e **Métricas**, filtra a árvore do modelo. Ele procura no nome de exibição, no nome interno, no nome da coluna de origem e no nome da tabela. Assim, você acha um atributo pela coluna mesmo depois de mudar o nome de exibição dele, e o nome de uma tabela lista todas as dimensões e grupos de medidas criados sobre ela. Os trechos encontrados ficam destacados, e os ramos correspondentes se abrem.

<div align="left"><img src="./images/modeler-model-tree-search.png" alt="Árvore Modelo de análise com a busca productline: a dimensão daily_product_line_sales aberta no atributo PRODUCTLINE destacado, e a lista Métricas vazia" width="255px" /></div>

## Navegar em um modelo grande

Com os controles no canto inferior direito, você pode:

- Ampliar ou reduzir.
- Voltar ao tamanho real.
- Ajustar o modelo inteiro ao espaço disponível.
- Mostrar ou ocultar o minimapa.

Use o minimapa para ir rapidamente de um ponto a outro de um modelo grande.

## Organizar os papéis semânticos

**Organizar o modelo como esquema estrela** parte das cardinalidades configuradas nos relacionamentos e dos objetos semânticos atuais e mostra a prévia de uma limpeza:

- Uma tabela com perfil de fato pode perder a dimensão.
- Uma tabela com perfil de dimensão pode perder o grupo de medidas.
- As tabelas ambíguas não mudam.

A operação não testa de novo se as chaves são únicas, não cria relacionamentos, não escolhe campos de junção e não reorganiza a tela do modelo. Ela pode remover medidas vinculadas ou deixar medidas calculadas com referências quebradas. Por isso, revise cada remoção proposta e valide o resultado antes de salvar.

Se a limpeza remove medidas vinculadas, o modelador pede a desvinculação das métricas corporativas delas. Confira **Vinculações de métricas** depois de aplicar ou desfazer a limpeza: desfazer pode recuperar o modelo no editor, mas não as alterações no registro externo da biblioteca de métricas.

As verificações prévias e a validação posterior estão em [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/).

## Veja também

- [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Colunas calculadas](/documentation/Model/Calculated-Field/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
