---
source: 35ab11713a
title: Carregar os dados de exemplo
description: Baixe a pasta de trabalho e o modelo Retail Chain Operations, carregue os dois no Datafor e confira os números antes de seguir os tutoriais.
---

# Carregar os dados de exemplo

Os tutoriais e a maioria dos exemplos desta documentação usam o **Retail Chain Operations**, uma rede de varejo fictícia com 20 lojas em cinco regiões da China, 54 produtos e cerca de 31.700 linhas de pedido, de janeiro de 2025 a agosto de 2026. Carregue os dados uma vez e você poderá repetir todos os exemplos no seu próprio servidor.

Você precisa de permissão para enviar conjuntos de dados de arquivo e modelos de análise (uma conta de administrador serve).

## Baixar os arquivos

| Arquivo | Conteúdo |
| --- | --- |
| [retail-chain-operations.xlsx](/downloads/retail-chain-operations.xlsx) (3,7 MB) | Uma planilha por tabela: `dim_date`, `dim_store`, `dim_product`, `dim_customer`, `dim_channel`, `dim_employee`, `fact_sales_line`, `fact_store_month`, `fact_service_ticket`. Há também uma planilha `_README`, com um dicionário dos campos e os totais para conferência. |
| [retail-chain-operations-model.zip](/downloads/retail-chain-operations-model.zip) | O modelo de análise **Retail Chain Operations** (tabelas, relacionamentos, hierarquias e 23 medidas, como Net Sales e Gross Margin Rate), já vinculado à fonte de dados **retail_chain_operations**. |

Os valores estão em yuans (CNY). Todos os nomes foram gerados; os dados não descrevem nenhuma empresa nem pessoa real.

## 1. Enviar a pasta de trabalho como conjunto de dados de arquivo

1. Abra **Dados › Fontes de dados** e selecione a aba **Conjuntos de dados de arquivo**.
2. Clique em **Enviar arquivo** e escolha `retail-chain-operations.xlsx`.
3. Na caixa de diálogo **Enviar arquivo**:
   - **Nome do conjunto de dados**: troque o nome sugerido por `retail_chain_operations`, com sublinhados. É por esse nome que o modelo encontra as tabelas.
   - **Planilhas**: desmarque `_README` e deixe as outras nove marcadas. Cada planilha vira uma tabela com o mesmo nome.
4. Clique em **Criar**. Terminada a importação, o novo conjunto de dados se abre com as nove tabelas e o número de linhas de cada uma; `fact_sales_line` tem 31.673 linhas.

As outras opções da caixa de diálogo estão em [Conjunto de dados de arquivo](/documentation/Datasource/File-Dataset/).

## 2. Enviar o modelo

1. Abra **Modelos** e clique em **Carregar**.
2. Em **Selecione o arquivo para upload**, escolha `retail-chain-operations-model.zip` e clique em **Salvar**.

O modelo aparece na lista como **Retail Chain Operations** e usa a fonte de dados **retail_chain_operations**. Por isso o conjunto de dados da etapa 1 precisa ter exatamente esse nome: o modelo também se refere às tabelas como `retail_chain_operations.<table>`. Se você usou outro nome, exclua aquele conjunto de dados e envie a pasta de trabalho de novo com o nome certo. Se já existir um modelo com o mesmo ID, ele será substituído; veja [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/#upload-and-download).

## 3. Conferir os números

Crie um relatório rápido com o modelo, por exemplo um **Cartão de medida** ou uma **Tabela**, sem filtros, e compare estes totais, que abrangem todas as datas (a planilha `_README` traz outros):

| Medida | Total esperado |
| --- | --- |
| **Net Sales** | 5.094.084,39 |
| **Sales** | 5.797.364,69 |
| **Order Count** | 13.596 |
| **Paid Order Count** | 12.388 |

Se algum total não bater, a causa mais comum é uma planilha que ficou desmarcada: veja se o conjunto de dados tem as nove tabelas.

## Opcional: registrar as métricas

O modelo traz medidas, mas nenhuma vinculação com a biblioteca de métricas. Para experimentar as métricas governadas e as respostas do Agente de IA com base nelas, abra o modelo no modelador, vá até a aba **Vinculações de métricas**, na parte de baixo, e clique em **Gerar métricas a partir deste modelo**. Veja [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## A seguir

Em [Criar o primeiro relatório de análise](/documentation/Start/Create-Your-First-Analysis-Report/), você monta um gráfico com este modelo.
