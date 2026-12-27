---
source: e924c5a821
title: Usar tabelas de agregação
---

# Usar tabelas de agregação

Uma tabela de agregação guarda resultados já calculados, em uma granularidade mais ampla que a da tabela fato de detalhes. Depois que você mapeia as colunas dela para o modelo de detalhes, o Datafor pode usá-la automaticamente nas consultas de relatório compatíveis. As consultas que precisam de dados fora da granularidade mapeada podem continuar usando as tabelas de detalhes.

As tabelas de agregação podem reduzir a quantidade de dados lida para obter totais consultados com frequência. O Datafor mapeia e consulta uma tabela física que já existe; ele não a cria, não a carrega e não a atualiza na fonte de dados.

## Quando usar uma tabela de agregação

Considere uma tabela de agregação quando:

- Uma tabela fato tem um número grande de linhas.
- Os usuários analisam repetidamente as mesmas dimensões ou a mesma granularidade de tempo.
- As medidas necessárias podem ser armazenadas com agregações bem definidas, como soma, contagem, mínimo ou máximo.
- A agregação física pode ser atualizada sempre que os dados de detalhe mudam.

Uma tabela fato de vendas, por exemplo, pode ser resumida por cliente e dia, com colunas já calculadas de vendas, custo, unidades e contagem de linhas.

## Antes de começar

### Ativar as tabelas de agregação no servidor

O mecanismo de consulta vem com as tabelas de agregação desativadas. Enquanto **UseAggregates** (`mondrian.rolap.aggregates.Use`) ou **ReadAggregates** (`mondrian.rolap.aggregates.Read`) estiver desativado, ele ignora todos os mapeamentos de agregação e consulta sempre as tabelas de detalhes.

1. Como administrador, abra **Configurações › Dados › Mecanismo de consulta** (veja [Mecanismo de consulta](/documentation/System/Query-Engine/)), ative **UseAggregates** e **ReadAggregates** e clique em **Salvar**.
2. Limpe o cache dos modelos ou reinicie o servidor do Datafor. Até lá, os modelos já carregados continuam ignorando as tabelas de agregação.

Outra opção é editar os arquivos no servidor: em `bi-server/pentaho-solutions/system/datafor/mondrian.properties` e também em `bi-server/pentaho-solutions/system/mondrian/mondrian.properties`, defina as linhas abaixo e reinicie o servidor do Datafor. Os dois arquivos só são lidos na inicialização.

```properties
mondrian.rolap.aggregates.Use=true
mondrian.rolap.aggregates.Read=true
```

A configuração vale para todos os modelos de análise do servidor.

### Preparar a tabela de agregação

Prepare a tabela física na fonte de dados e confirme que:

- A granularidade é clara. Cada linha precisa representar uma combinação única das colunas de agrupamento.
- As colunas de medida seguem as mesmas definições das medidas do modelo de detalhes.
- A coluna de contagem de linhas, se existir, contém o número de linhas de detalhe que formaram o resultado.
- As tabelas de detalhes e a tabela de agregação estão no mesmo modelo de análise.
- A tabela de agregação não tem relacionamentos comuns na tela do modelo. **Gerenciar agregações** fica indisponível enquanto a tabela selecionada tiver um relacionamento.

As colunas de agrupamento podem ser mapeadas para chaves de qualquer tabela do modelo que não seja de agregação. As colunas resumidas precisam ser mapeadas para uma medida de detalhe com a mesma coluna de origem e o mesmo tipo de agregação.

## Configurar a tabela de agregação

1. Abra o modelo de análise e adicione a tabela física de agregação à tela do modelo.
2. Abra o menu **Mais** da tabela e escolha **Gerenciar agregações**.

<div align="left"><img src="./images/analysis-model-aggregation-menu.png" alt="Menu da tabela com Gerenciar agregações selecionado" width="100%" /></div>

3. Configure as colunas necessárias na janela de mapeamento.

| Campo | O que selecionar |
| --- | --- |
| **Coluna de agregação** | A coluna armazenada na tabela de agregação. |
| **Agregação** | Como o valor foi obtido a partir dos dados de detalhe. |
| **Tabela de detalhe** | A tabela, que não seja de agregação, de onde vem a chave ou a medida correspondente. |
| **Coluna de detalhe** | A coluna de detalhe correspondente. Não é necessária para **Contar linhas da tabela**. |

Em **Agregação**, use estas opções:

| Opção | Para que serve |
| --- | --- |
| **Agrupar (Group by)** | Uma coluna que define a granularidade da tabela de agregação, como a chave do cliente, do produto ou da data. |
| **Soma** | A soma armazenada de uma medida de detalhe. |
| **Contagem** | Uma contagem armazenada que corresponde a uma medida de contagem. |
| **Mínimo** / **Máximo** | Um mínimo ou máximo armazenado que corresponde à medida de detalhe. |
| **Média** | Uma média armazenada, calculada com a mesma definição da medida de detalhe. |
| **Contagem distinta** | Uma contagem distinta armazenada, calculada com a mesma definição e a mesma granularidade da medida de detalhe. |
| **Contar linhas da tabela** | A contagem armazenada das linhas de detalhe que formaram o resultado. Selecione a tabela de detalhe e deixe **Coluna de detalhe** vazia. |

Uma coluna que não importa para escolher a tabela de agregação pode ficar sem mapeamento. Uma linha preenchida pela metade precisa ser completada ou limpa antes de continuar.

### Exemplo de mapeamento

O exemplo a seguir mapeia `agg_l_03_sales_fact_1997` para `sales_fact_1997`:

| Coluna de agregação | Agregação | Tabela de detalhe | Coluna de detalhe |
| --- | --- | --- | --- |
| `customer_id` | Agrupar (Group by) | `sales_fact_1997` | `customer_id` |
| `fact_count` | Contar linhas da tabela | `sales_fact_1997` | — |
| `store_cost` | Soma | `sales_fact_1997` | `store_cost` |
| `store_sales` | Soma | `sales_fact_1997` | `store_sales` |
| `time_id` | Agrupar (Group by) | `sales_fact_1997` | `time_id` |
| `unit_sales` | Soma | `sales_fact_1997` | `unit_sales` |

<div align="left"><img src="./images/analysis-model-aggregation-mappings.png" alt="Janela Gerenciar agregações com mapeamentos de agrupamento, de contagem de linhas e de soma" width="100%" /></div>

4. Clique em **Ok**. O cartão da tabela passa a mostrar o selo **Agregado** e um resumo ao lado de cada coluna mapeada.
5. Revise a árvore Modelo de análise e salve o modelo.

<div align="left"><img src="./images/analysis-model-aggregation-configured.png" alt="Tabela de agregação na tela do modelo com o selo Agregado e os resumos dos mapeamentos" width="100%" /></div>

Depois do mapeamento, a tabela de agregação não expõe dimensões nem grupo de medidas próprios. Os relatórios continuam usando as dimensões e as medidas do modelo de detalhes; é o mecanismo de consulta que escolhe a tabela física de agregação quando a consulta é compatível.

## Validar a configuração em um relatório

Antes de confiar em uma tabela de agregação, valide sempre duas coisas: a tabela que a consulta leu e o resultado de negócio.

1. Crie um relatório e adicione uma **Tabela dinâmica**.
2. Selecione o modelo de análise que contém o mapeamento de agregação.
3. Adicione só dimensões representadas pelas colunas mapeadas como **Agrupar (Group by)**.
4. Adicione uma ou mais medidas mapeadas.
5. Confirme que o resultado é igual a um total esperado ou ao de uma consulta sobre os dados de detalhe.

<div align="left"><img src="./images/analysis-model-aggregation-query-results.png" alt="Tabela dinâmica agrupada por cliente, com as medidas mapeadas de vendas, contagem, custo e unidades" width="100%" /></div>

Para confirmar que a consulta usou a tabela de agregação, selecione a tabela dinâmica no modo de edição, abra **Mais (…)** e escolha **Custo de execução**. Se o SQL cita a tabela física de agregação, aquela consulta usou o mapeamento. Esse menu não está disponível na visualização só de leitura.

## Entender quando a agregação é usada

O mecanismo de consulta pode usar a tabela de agregação quando a granularidade e as colunas mapeadas bastam para responder às dimensões, aos filtros e às medidas pedidos. Ele verifica as condições na ordem abaixo, e a primeira que falha manda a consulta para as tabelas de detalhes. Se várias tabelas de agregação servem, ele lê a menor.

![O mecanismo só lê uma tabela de agregação quando UseAggregates e ReadAggregates estão ativos, cada nível pedido é coberto por um mapeamento de agrupamento, cada medida está mapeada com a mesma coluna e a mesma agregação e cada filtro está dentro da granularidade; caso contrário, lê a tabela fato de detalhes. Com agg_l_03_sales_fact_1997, Store Sales por Customer lê a tabela de agregação, e Store Sales por Store lê sales_fact_1997](./images/aggregation-table-routing.svg)

Se um relatório acrescenta uma dimensão, um filtro ou uma medida que a tabela de agregação não consegue responder, o mecanismo pode voltar às tabelas de detalhes. Isso é esperado e mantém a consulta correta. Uma agregação agrupada só por cliente e tempo, por exemplo, não responde a uma consulta agrupada por loja, a menos que a loja também esteja nos mapeamentos.

Não suponha que toda consulta ao modelo de análise usará a tabela de agregação. Confira consultas de relatório representativas depois de mudar o modelo ou a agregação física.

## Manter as tabelas de agregação

O Datafor não atualiza a tabela física. Recarregue-a sempre que os dados de detalhe mudarem e atualize o mapeamento quando mudar uma coluna de origem ou o alias de uma tabela.

## Solução de problemas

### Gerenciar agregações está indisponível

A tabela selecionada tem um ou mais relacionamentos comuns. Remova os que não cabem em uma tabela de agregação e abra o menu da tabela de novo.

### A janela de mapeamento não pode ser confirmada

Complete ou limpe todas as linhas preenchidas pela metade. Todos os tipos de mapeamento exigem uma agregação e uma tabela de detalhe. Todos, menos **Contar linhas da tabela**, exigem também uma coluna de detalhe.

### Um relatório usa a tabela de detalhes

Verifique se:

- As dimensões necessárias são cobertas por mapeamentos **Agrupar (Group by)**.
- Cada coluna resumida está mapeada para a tabela, a coluna e o tipo de agregação corretos do detalhe.
- Os filtros do relatório não exigem uma coluna fora da granularidade da agregação.
- O modelo foi salvo depois da mudança no mapeamento.

Se o mapeamento parece correto, peça a um administrador que confirme se `mondrian.rolap.aggregates.Use` e `mondrian.rolap.aggregates.Read` estão ambos como `true` e se, depois disso, o cache dos modelos foi limpo ou o servidor foi reiniciado (veja [Ativar as tabelas de agregação no servidor](#enable-aggregation-tables-on-the-server)).

### Os resultados agregados diferem dos de detalhe

Confira na tabela física a hora da atualização, as chaves de agrupamento, as definições das medidas, os filtros, o tratamento de nulos, a lógica da contagem distinta e a coluna de contagem de linhas. Reconstrua ou atualize a agregação física e compare de novo com os dados de detalhe, na mesma granularidade.

## Veja também

- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
