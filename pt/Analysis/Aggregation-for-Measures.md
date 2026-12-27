---
source: c71a51710e
title: Agregação das medidas
description: Mude a forma como uma medida é resumida em um componente, veja quais agregações existem para cada medida e banco de dados e como os totais acompanham a escolha.
---

# Agregação das medidas

A agregação define como os valores de origem são resumidos. Cada medida tem um padrão no modelo, e um componente pode usar outra agregação em um campo.

1. Selecione o componente e abra **Dados**.
2. Passe o mouse sobre a medida e escolha **⋮ › Agregação**.
3. Escolha um método. O item marcado é o que está em uso.

![Opções de agregação no menu do campo](../Visualization/images/current/measure-aggregation.jpg)

A mudança vale só para este campo, neste componente. Para desfazê-la, escolha de novo a agregação do modelo. Quando a definição de negócio deve ser a mesma para todos, use o padrão do modelo; veja [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).

## Métodos disponíveis

O menu traz **Média**, **Soma**, **Máx**, **Mín**, **Contagem**, **Contagem distinta**, **Mediana**, **Desvio padrão populacional**, **Desvio padrão amostral**, **Variância populacional** e **Variância amostral**. Os itens que não podem ser usados ficam esmaecidos:

| Medida ou fonte de dados | Disponível |
| --- | --- |
| Medida do modelo sobre uma coluna de tabela | **Média**, **Soma**, **Máx**, **Mín**, **Contagem** e **Contagem distinta** em todos os bancos de dados |
| A mesma, em um banco que ofereça esses cálculos | Também **Mediana** e os itens de desvio padrão e variância. **Mediana** está disponível no PostgreSQL e nos bancos baseados nele, Oracle, ClickHouse, Snowflake, BigQuery, Databricks, MariaDB, SAP HANA, DB2, KingbaseES, Dameng, MonetDB e DuckDB. Não está disponível no MySQL, SQL Server, Apache Doris, Vertica, Hive e Impala. O DuckDB tem **Mediana**, mas não desvio padrão nem variância. |
| Medida calculada criada no relatório | Nenhum: **Agregação** fica esmaecida. Quem decide o resultado é a fórmula. |
| Medida no grupo de campos **Cor** | Nenhum |

A lista não verifica o tipo de dados da coluna. Em uma coluna de texto, use **Contagem** ou **Contagem distinta**; **Soma** e **Média** falham ou dão resultados sem sentido, conforme o banco de dados.

**Mediana** funciona no PostgreSQL desde a versão 10.00 (antes falhava com *function median(numeric) does not exist*). Ela precisa do mecanismo de consulta da 10.00; veja [Antes de atualizar](/release/10.00/#upgrade-notes). Desde a versão 11.00, não é mais oferecida no SQL Server, Doris, Vertica e Hive, onde retornava erros ou valores errados.

A **Média** de uma coluna de números inteiros mantém as casas decimais em todos os bancos de dados. Antes da versão 11.00, o SQL Server e o Redshift as cortavam (a média de 1 e 2 dava 1).

## Totais e subtotais

Os totais, os subtotais e o item **Outros** de um limite de linhas são recalculados a partir dos dados de origem, com a agregação escolhida. Eles não são a soma das linhas que aparecem:

- **Média**: o total é a média de todas as linhas de origem, não a média das médias de cada linha.
- **Contagem distinta**: um valor que ocorre em várias linhas é contado uma vez no total. Por isso, o total costuma ser menor que a soma das linhas.
- **Máx**, **Mín**, **Mediana**: o total é o máximo, o mínimo ou a mediana de todas as linhas de origem.

Para uma razão ou um resultado ponderado, não tire a média de uma taxa: use uma [medida calculada](/documentation/Analysis/Calculated-Measures/) com numerador e denominador explícitos.

Se os totais parecem altos demais, examine também os relacionamentos do modelo, que podem estar duplicando linhas, e não só a agregação.
