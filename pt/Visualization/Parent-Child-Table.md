---
source: b4cb2bba20
title: Tabela pai-filho
description: Monte uma árvore que se expande a partir de uma coluna de ID e de uma coluna de ID do pai, como funcionários e gestores ou contas e contas superiores.
---

# Tabela pai-filho

A **Tabela Pai-Filho** monta uma árvore com registros que apontam para o pai: um funcionário e o gestor dele, uma conta e a conta superior, um departamento e o departamento acima. A profundidade vem dos dados; por isso, não é preciso conhecê-la de antemão, e cada ramo pode ter a sua.

## Tabela hierárquica ou tabela pai-filho

Se a sua hierarquia está em colunas de nível separadas (categoria, subcategoria, produto), use a [Tabela hierárquica](/documentation/Visualization/Hierarchy-Table/).

![As colunas de nível Category L1, Category L2 e Product alimentam uma Tabela hierárquica, cujas linhas pai mostram a medida daquele membro (Tea = 50); as linhas com employee_id e manager_id alimentam uma Tabela Pai-Filho, cujas linhas pai mostram o próprio registro (Ann = 90, não os 245 da equipe dela)](./images/tree-vs-parent-child-data.svg)

## Montar uma tabela pai-filho

1. Em **Componentes › Gráficos › Tabelas**, clique em **Tabela Pai-Filho** e depois na tela.
2. Escolha um modelo no alto do painel **Modelo de análise** e preencha as caixas da aba **Dados**. **Pai**, **Filho** e **Rótulo** recebem uma dimensão cada; a tabela fica vazia até as três estarem preenchidas.

   | Caixa | O que colocar | Exemplo |
   | --- | --- | --- |
   | **Pai** | O ID do pai | `manager_id` |
   | **Filho** | O ID do próprio registro | `emp_id` |
   | **Rótulo** | O texto mostrado na coluna da árvore | `emp_name` |
   | **Campos** | As medidas e os outros atributos mostrados como colunas | `title`, `sales_amount` |

3. Opcional: em **Estilo › Conteúdo › Níveis de expansão**, defina quanto da árvore já aparece aberto quando o relatório carrega.

Quem lê abre e fecha os ramos com a seta que fica antes de cada nome.

## Exemplo: uma equipe de vendas

O modelo *org-sales* tem uma linha por funcionário e por mês de 2025: `emp_id`, `manager_id` (vazio para a CEO), `emp_name`, `title`, `department`, `city`, `month` e as medidas `sales_amount`, `target_amount` e `orders`. São 80 funcionários em cinco níveis, da CEO aos representantes de vendas.

Coloque `manager_id` em **Pai**, `emp_id` em **Filho** e `emp_name` em **Rótulo**; em **Campos**, coloque `title`, `city`, `sales_amount`, `target_amount` e `orders`:

![Aba Dados de uma tabela pai-filho: modelo de análise org-sales, Pai manager_id, Filho emp_id, Rótulo emp_name e Campos title, city, sales_amount, target_amount, orders](./images/parent-child-data-panel.png)

A CEO, Emily Clark, não tem gestor e vira a única linha de primeiro nível. Com **Níveis de expansão** em 2 e mais dois ramos abertos à mão, a tabela fica assim:

![Tabela pai-filho do modelo org-sales: Emily Clark no alto, os seis subordinados diretos dela abaixo, o ramo de Gary Johnson aberto até os representantes de vendas de Jacob Clark e uma linha de total geral com 61.165.015,87 em vendas](./images/parent-child-org-sales-tree.png)

Use `month` como filtro, não em **Campos**. Veja [Campos com vários valores por registro](#fields-with-several-values-per-record).

## Que valores aparecem

- **A linha pai mostra o próprio registro.** A tabela não soma os valores das linhas de baixo. Gary Johnson, diretor regional, mostra 91.226,95: as vendas dele, não as das 24 pessoas do ramo dele. A CEO mostra 0,00 porque as linhas dela contêm 0.
- O **Total geral** (**Estilo › Total geral**, desativado por padrão) é o total de todos os dados que passam pelos filtros atuais, calculado pelo servidor. No exemplo, é 61.165.015,87, embora a linha de primeiro nível mostre 0,00.
- As medidas são agregadas por registro, conforme os filtros atuais: sem filtro, a linha de cada funcionário é a soma dos 12 meses dele.
- As linhas de um mesmo pai aparecem na ordem do ID em **Filho** (E1016, E1026, E1029 … abaixo da CEO). Não há opção de ordenação, e clicar no cabeçalho de uma coluna não ordena.
- O mesmo nome pode aparecer em várias linhas. O que distingue os registros é o ID em **Filho**; os dois funcionários chamados John Smith, por exemplo, são duas linhas separadas.

### Que linhas ficam no primeiro nível

O valor de **Pai** de cada linha é comparado, como texto, com os valores de **Filho** das outras linhas. Uma linha vai para o primeiro nível quando o pai está vazio, é igual ao próprio ID ou não está entre as linhas que a consulta retornou.

- **Os filtros**, portanto, podem levar linhas ao primeiro nível. Filtre `department` por *East Region*: a linha da CEO sai, e Gary Johnson passa a ser a linha de primeiro nível da árvore de East Region.
- **Um registro com duas linhas de pai** aparece abaixo de cada pai, sempre com os valores da linha correspondente.
- **Um ciclo** (A é pai de B, e B é pai de A) não esvazia a tabela: um registro do ciclo vira linha de primeiro nível, e os outros aparecem abaixo dele. Qual deles depende da ordem em que a consulta retorna as linhas.
- Se nenhuma linha tem outra abaixo dela, a tabela mostra *Nenhuma linha tem nó pai: verifique se os campos ID pai e ID filho usam o mesmo conjunto de IDs. Para uma hierarquia de níveis comum use a Tabela hierárquica*. Confira se **Pai** e **Filho** contêm o mesmo tipo de ID, por exemplo o número do funcionário nos dois, e não um número e um nome.

### Campos com vários valores por registro

Cada campo de **Campos** precisa ter um só valor por registro, como `title` e `city`. Um campo com vários valores por registro, como `month`, divide o registro em várias linhas da consulta, e a árvore só fica com a primeira. Com `month` em **Campos**, todos os funcionários mostram só janeiro, enquanto o **Total geral** continua mostrando o ano inteiro. Para ver um único mês, coloque `month` em **Filtros** ou use um componente de filtro na página.

## Níveis de expansão

**Estilo › Conteúdo › Níveis de expansão** é o número de níveis, abaixo das linhas de primeiro nível, que já estão abertos quando o relatório carrega:

![Estilo → grupo Conteúdo de uma tabela pai-filho, com Níveis de expansão em 2 e Recuo em 25](./images/parent-child-expand-levels.png)

| Níveis de expansão | O que aparece no exemplo org-sales |
| --- | --- |
| 0 | Só a linha de primeiro nível, fechada (1 linha) |
| 1 (padrão) | A CEO e os seis subordinados diretos (7 linhas) |
| 2 | Três níveis (19 linhas) |
| 3 | Quatro níveis (35 linhas) |
| 4 ou mais | A árvore inteira (80 linhas) |
| Vazio | A árvore inteira. Limpar a caixa só tem efeito na próxima vez que a tabela carregar. |

**Recuo**, no mesmo grupo, define quantos pixels cada nível é recuado (5–50, padrão 25).

## Clicar em uma linha

Clicar em um nome ou em uma célula de medida filtra por aquele único registro os componentes definidos em **Ações › Interações › Componentes vinculados**. Um clique nas vendas de Gary Johnson filtra uma tabela de vendas mensais pelas vendas dele, não pelas do ramo dele. Clique de novo na célula para limpar o filtro. Clicar em uma coluna de dimensão de **Campos**, como `title`, não filtra. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Opções de estilo e dos campos

- A aba **Estilo** tem os grupos da Tabela **Estilo da tabela** (veja [Estilos de tabela](/documentation/Visualization/Table-Styles/)), **Grade** (com **Altura da linha** e **Ajustar colunas à largura**), **Cabeçalho** e **Total geral**. **Conteúdo** tem **Quebra de texto**, **Fonte**, **Alinhamento**, **Fundo da linha ao passar o mouse**, **Níveis de expansão** e **Recuo**. Não há largura padrão da coluna, números de linha nem colunas congeladas.
- Os menus dos campos (**⋮** no campo) oferecem menos que em uma Tabela:

| Caixa | Itens do menu |
| --- | --- |
| **Pai**, **Filho** | **Mostrar itens sem dados** |
| **Rótulo**, dimensões em **Campos** | **Renomear**, **Top/Bottom N** |
| Medidas em **Campos** | **Renomear**, **Top/Bottom N**, **Formato**, **Cor da fonte**, **Cor de fundo**, **Barras de dados**, **Ícones** |

Ordenação, agregação, **Valores vazios como** e drill-through não estão disponíveis.

## Cores, barras de dados e ícones

Desde a versão 10.03, as medidas em **Campos** aceitam os mesmos elementos de célula que em uma Tabela: **Cor da fonte**, **Cor de fundo**, **Barras de dados** e **Ícones**, configurados nas mesmas janelas. Veja [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

- Cada linha é comparada com todas as outras da coluna, em qualquer nível, abertas ou fechadas. Como a linha pai mostra o próprio registro, e não o total do ramo, a barra de um diretor regional está na mesma escala que a de um representante de vendas, e a barra mais longa é a do registro com o maior valor, esteja onde estiver na árvore.
- O intervalo (o menor e o maior valor) considera todas as linhas que a tabela carregou; por isso, um filtro que reduz a árvore também muda a escala das barras e dos gradientes.
- As regras com **Âmbito › Linha inteira** colorem toda a linha do registro que atende à regra, inclusive a coluna da árvore.
- A linha **Total geral** só segue as regras cujo **Aplicar a** inclui totais (**Valores e totais** ou **Somente totais**).
- Passar o mouse sobre uma linha não encobre o fundo condicional, e uma linha selecionada mantém a cor de seleção.

## Dados, exportação e limites

- A tabela carrega todas as linhas de uma vez, sem paginação, e monta a árvore no navegador. Em uma hierarquia grande, acrescente filtros para carregar só a parte de que você precisa.
- **Prévia dos dados** (**⋮** do componente) lista as linhas da consulta sem a árvore: uma linha por registro, com os campos de **Pai**, **Filho** e **Rótulo** nas primeiras colunas.
- **Exportar como Excel** e **Exportar como CSV** (**⋮ › Exportar** do componente) também gravam as linhas da consulta, não a árvore com recuos. Veja [Exportação](/documentation/Visualization/Export/).

Veja também: [Tabela hierárquica](/documentation/Visualization/Hierarchy-Table/) · [Tabela](/documentation/Visualization/Table/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/)
