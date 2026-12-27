---
source: b95ce2f87e
title: Mostrar itens sem dados
description: Mantenha em um gráfico ou uma tabela os membros de dimensão que não têm valor de medida, entenda o que a opção faz com o eixo inteiro e conheça as configurações para valores vazios.
---

# Mostrar itens sem dados

Mantenha visíveis os membros de dimensão que não têm resultado de medida na consulta atual, por exemplo meses sem vendas ou produtos que não venderam.

1. Selecione o gráfico ou a tabela e abra **Dados**.
2. Passe o mouse sobre um campo de dimensão e escolha **⋮ › Mostrar itens sem dados**.

O campo em **Dados** passa a ter um ícone cuja dica diz *Configurações de dados alteradas: Mostrar itens sem dados*. O item fica no menu ⋮ dos campos de categoria, de linha e de coluna de gráficos e tabelas; nos grupos de campos que não o aceitam, aparece esmaecido.

## A opção vale para o eixo inteiro

Normalmente, a consulta descarta as linhas e colunas vazias. **Mostrar itens sem dados** desliga isso no eixo inteiro em que o campo está, e não só nesse campo: ao ativá-la em um campo de linha, aparecem também os membros vazios dos outros campos de linha, e o item fica marcado em todos eles.

Com dois ou mais campos no eixo, a consulta retorna todas as combinações dos membros, inclusive as que nunca ocorrem juntas. Region × Product com 8 regiões e 3.000 produtos, por exemplo, dá 24.000 linhas, mesmo que a maioria dos produtos só venda em uma região. Uma consulta assim pode parar no **Máx. registros de consulta** da página (Página → **Configurações** › **Desempenho**, padrão: 20.000) e mostrar *Mostrando apenas as primeiras … de … linhas*. Use a opção com um só campo no eixo ou restrinja os outros campos com filtros. Veja [Configurações da página](/documentation/Visualization/Size-Display/).

Um filtro sobre o próprio campo continua valendo: um membro excluído não volta. Um filtro sobre outro campo, como Year = 2025, só esvazia os valores; por isso, os membros sem dados de 2025 aparecem. A opção também não acrescenta membros que não existem no modelo, como um mês que falta na tabela de datas.

Neste gráfico, um filtro do componente mantém Region = East China, e **Mostrar itens sem dados** está ativo em City: as cidades das outras regiões continuam no eixo, sem colunas.

![Net Sales por City filtrado por East China, com as outras cidades mostradas sem dados](./images/show-items-no-data.jpg)

## Como aparecem os membros vazios

- Em um gráfico, o membro aparece no eixo ou na legenda sem coluna, barra nem ponto. O valor é vazio, não zero.
- Em uma tabela ou tabela dinâmica, a linha ou coluna aparece com as células vazias.

| Configuração | A que se aplica |
| --- | --- |
| **Mostrar itens sem dados** (dimensão) | Os membros sem resultado continuam no gráfico ou na tabela. |
| **Valores vazios como** (medida; Tabela, Tabela dinâmica e Cartão de medida) | As células vazias mostram um texto como `-`. |
| **Texto de dados vazios** (Estilo → Dados vazios) | O resultado inteiro está vazio. Veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). |
| **Valor vazio como** (Cartão de medida) | O cartão não tem valor. |

Em um eixo de datas contínuo, os períodos que faltam já aparecem como lacunas; veja [Tipo do eixo X](/documentation/Visualization/X-Axis-Type-Settings/).
