---
source: 2a96462746
title: Visão geral do modelo de análise
description: O que um modelo de análise contém, quais são as áreas do modelador e em que ordem convém montar um modelo.
---

# Visão geral do modelo de análise

O modelo de análise é a camada semântica entre a fonte de dados e os relatórios ou as análises com IA do Datafor. Ele transforma tabelas e colunas do banco em objetos de negócio reutilizáveis, com junções, nomes, cálculos, formatos e definições consistentes.

## O que um modelo contém

| Objeto | Para que serve |
| --- | --- |
| **Tabela** | Uma tabela ou view do banco de dados, ou uma consulta definida no modelo com o [Editor de consultas](/documentation/Model/Query-Editor/). |
| **Relacionamento** | Define como duas tabelas são unidas e a cardinalidade de cada lado. |
| **Dimensão** | Reúne os atributos descritivos usados para filtrar, agrupar e detalhar os dados. |
| **Atributo** | Um campo com significado de negócio, como loja, produto, status ou data do pedido. |
| **Hierarquia** | Ordena atributos em um caminho de detalhamento, como ano → mês → dia. |
| **Medida** | Agrega um campo de origem com um método como soma, contagem ou contagem distinta. |
| **Medida calculada** | Uma expressão reutilizável, no nível do modelo, avaliada na hora da consulta; pode fazer referência a medidas. |
| **Semântica de negócio** | Acrescenta descrições, aliases, papéis, unidades, direção e dimensões recomendadas. |
| **Vinculação a uma métrica corporativa** | Liga uma medida do modelo a uma definição governada da biblioteca de métricas. |

## As áreas do modelador

<div align="left"><img src="./images/analysis-model-designer-overview.png" alt="Modelador com o modelo Lakeview Plaza Stores: barra de ferramentas com a dica de Nova consulta, painel de dados com três tabelas, a tela com dim_date, fact_shop_month e dim_shop, a árvore Modelo de análise com Date, Store e Operations, o painel Atributos e a barra de diagnóstico" width="100%" /></div>

| Área | O que você faz nela |
| --- | --- |
| **Barra de ferramentas** | Atualizar os metadados da conexão, desfazer ou refazer edições do modelo, abrir **Configuração de segurança de dados** (engrenagem), abrir o editor de consultas com **Nova consulta** e salvar o modelo. |
| **Painel de dados** | Escolher a fonte de dados e o esquema, buscar tabelas, ver uma prévia dos dados e adicionar tabelas ao modelo. |
| **Tela do modelo** | Examinar as tabelas, organizar o modelo e criar ou editar relacionamentos. |
| **Modelo de análise** | Gerenciar dimensões, atributos, hierarquias, medidas e medidas calculadas. |
| **Atributos** | Editar as propriedades principais, a semântica de negócio, as configurações avançadas e a governança de métricas do objeto selecionado. |
| Barra na parte de baixo da tela | Abas **Diagnóstico do modelo** e **Vinculações de métricas**: revisar os problemas encontrados e as vinculações a métricas corporativas. Aba **Questionário de negócio**: responder às perguntas da IA sobre as convenções de negócio do modelo. |

## Ordem recomendada

1. Adicione só as tabelas de que a análise precisa.
2. Defina e confira todos os relacionamentos.
3. Remova os objetos semânticos que não combinam com o papel de cada tabela, à mão ou pela organização em esquema estrela, revisando antes a prévia.
4. Monte as dimensões, os atributos, as hierarquias e as medidas que serão úteis.
5. Configure os papéis de tempo e acrescente as descrições de negócio e os demais metadados semânticos.
6. Resolva o que o diagnóstico do modelo apontar.
7. Salve o modelo e valide-o com consultas ou relatórios representativos.

O diagnóstico encontra muitos problemas estruturais e semânticos, mas não prova que uma junção ou uma definição de negócio está certa. Antes de publicar o modelo, compare os totais importantes com uma fonte confiável.

## Veja também

- [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/)
- [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Criar hierarquias](/documentation/Model/Creating-Hierarchy/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Colunas calculadas](/documentation/Model/Calculated-Field/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
