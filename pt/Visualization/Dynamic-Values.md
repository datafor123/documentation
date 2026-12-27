---
source: 53535df2a4
title: Valores dinâmicos
description: Insira valores de parâmetros, seleções de filtros, a data de hoje, o usuário e o nome do relatório em textos, formas, URLs de imagens e endereços de páginas web.
---

# Valores dinâmicos

Um valor dinâmico é um marcador entre chaves duplas que o relatório substitui ao abrir e sempre que os filtros ou parâmetros mudam: `Sales report for {{filter.Region}}, {{date:YYYY-MM-DD}}`.

## Inserir um valor

Em Texto e em Forma, use **Estilo › Conteúdo (ou Texto) › Inserir valor dinâmico**; no Texto formatado, **Inserir valor dinâmico** na barra de ferramentas. Você também pode digitar o marcador.

![Inserir valor dinâmico em um componente Texto](./images/text-dynamic-values.png)

| Marcador | O que aparece no lugar | Item do menu |
| --- | --- | --- |
| `{{param.NAME}}` | O valor de um parâmetro do relatório ou global, ou de uma variável do sistema como `{{param.system.username}}` | **Valor de um parâmetro do relatório** |
| `{{filter.NAME}}` | A seleção do componente de filtro cujo título ou campo é NAME; se esse filtro está em *Todos* ou não existe, os membros do campo NAME selecionados em um gráfico da página (filtro cruzado); *Todos* se nada está selecionado | **Seleção atual do filtro** e o grupo **Campos de gráficos (vinculação)** |
| `{{date}}`, `{{date:FORMAT}}` | A data e a hora em que o relatório foi aberto ou atualizado; o formato padrão é `YYYY-MM-DD` | **Data de hoje** |
| `{{user.name}}` | O usuário conectado | **Usuário atual** |
| `{{page.title}}` | O nome do relatório | **Nome do relatório** |

Códigos do formato de data: `YYYY`, `YY`, `MM`, `M`, `DD`, `D`, `HH`, `H`, `mm`, `ss`. Exemplo: `{{date:DD/MM/YYYY HH:mm}}`.

Se o relatório tem parâmetros ou filtros, o menu lista cada um pelo nome. Se não tem, o marcador é inserido sem nome (`{{param.}}`); digite o nome depois do ponto.

## Como os valores aparecem

- No editor, você vê os marcadores; no relatório, os valores.
- Um nome de parâmetro ou de filtro que não existe continua visível no editor e fica em branco no relatório.
- Quando um filtro tem vários valores selecionados, eles são reunidos em um só texto.
- O valor de um parâmetro vem, nesta ordem, de um filtro vinculado a ele, da URL (`?NAME=value`) ou do valor padrão.
- Nas URLs de Imagem e nos endereços de Página web, os valores recebem codificação de URL.

## Onde funcionam

Em Texto, no texto da Forma, em Texto formatado, na URL da Imagem, no endereço da Página web e nas regras de [Visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/). Os títulos dos componentes usam outra sintaxe, `${NAME}`; veja [Parâmetros nos títulos dos componentes](/documentation/Analysis/Creating-Parameters/#component-titles).

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/) · [Texto](/documentation/Visualization/Text/)
