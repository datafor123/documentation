---
source: 909cf33a11
title: Criar parâmetros
description: Crie parâmetros do relatório e globais, escolha de onde vêm os valores e use-os em fórmulas, títulos, textos, SQL do modelo e URLs.
---

# Criar parâmetros

Um parâmetro é um valor com nome, como `GrowthRate = 0.1` ou `Scenario = Base`, que fórmulas, títulos, textos e consultas leem. Quem lê o relatório muda o valor por um filtro vinculado ao parâmetro ou pela URL do relatório.

| Tipo | Alcance | Onde gerenciar |
| --- | --- | --- |
| **Parâmetro do relatório** | Um relatório | Barra de ferramentas do editor de relatórios → **Gerenciar parâmetros** (ícone de controles deslizantes) |
| **Parâmetro global** | Todos os relatórios e modelos de análise | Console → **Ferramentas › Parâmetros** (só administradores podem alterá-los) |
| **Variável do sistema** | O usuário conectado e a sessão, somente leitura | Listadas em **Ferramentas › Parâmetros › Variáveis do sistema** |

Se um parâmetro do relatório e um global têm o mesmo nome, o relatório usa o dele, e o editor avisa.

## Criar um parâmetro do relatório

1. No editor de relatórios, clique em **Gerenciar parâmetros** na barra de ferramentas.
2. Clique em **+**.
3. Preencha a janela e clique em **Salvar**. Depois, salve o relatório.

![Janela Parâmetros com dois parâmetros do relatório](./images/manage-parameters.png)

| Campo | Regras |
| --- | --- |
| **Nome** | De 1 a 32 caracteres: letras, dígitos, sublinhados, pontos e caracteres chineses; não pode começar com `system.`. Maiúsculas e minúsculas fazem diferença. |
| **Descrição** | Opcional; visível para os autores. |
| **Tipo** | **Texto**, **Numérico** ou **Data**. Mudar o tipo apaga a origem dos valores e o valor padrão. |
| **Valores sugeridos** | **Qualquer valor**, **SQL**, **Lista de valores** ou, nos parâmetros do relatório, **Campo** (veja [Trocar dimensões com parâmetros de campo](/documentation/Analysis/Field-Parameters/)). |
| **Valor padrão** | Uma caixa numérica, um seletor de data (gravada como `YYYY-MM-DD`) ou uma opção da lista, conforme o tipo. |

![Parâmetro de texto com uma lista de valores](./images/parameter-dialog-list.png) ![Parâmetro numérico com Qualquer valor](./images/parameter-dialog-numeric.png)

A origem dos valores decide quais filtros podem controlar o parâmetro:

| Valores sugeridos | A que vincular |
| --- | --- |
| **Lista de valores** ou **SQL** (qualquer tipo) | Menu suspenso, Caixa de lista, Grupo de botões, Rádio / Caixa de seleção |
| **Qualquer valor**, numérico | Controle deslizante numérico |
| **Qualquer valor**, data | Componente Data |
| **Campo** | Menu suspenso, Grupo de botões; o parâmetro também entra em um eixo do gráfico ou nas linhas ou colunas da tabela dinâmica, para trocar o campo que agrupa o componente |

### Valores vindos de SQL

Com **SQL**, escreva uma única instrução `SELECT` (ou `WITH … SELECT`) em uma conexão que você pode ler. A primeira coluna fornece os valores, e a prévia informa *12 linhas retornadas; a primeira coluna “region” é usada como valores*. São usadas no máximo 1.000 linhas; instruções que gravam dados são recusadas.

### Excluir um parâmetro

Ao excluir um parâmetro, você vê onde ele é usado (*Usado em 3 lugares: …*). A exclusão de um parâmetro do relatório pode ser desfeita até você salvar o relatório.

## Parâmetros globais

Os administradores criam os parâmetros globais em **Ferramentas › Parâmetros**, na mesma janela. Os outros usuários veem uma lista somente leitura. Só exclua um parâmetro global depois de verificar que nenhum relatório ou modelo ainda o usa.

## Variáveis do sistema

As variáveis do sistema descrevem o usuário atual e a sessão. Use-as em medidas calculadas (`ParamRef("system.username")`), texto dinâmico (`{{param.system.username}}`), SQL do modelo (`#{system.username}`, com `#` no lugar do `$` dos parâmetros do relatório e globais) e regras da aba padrão. Uma condição de acesso a linhas aceita apenas **Nome do usuário atual** (`system.username`) e **Funções do usuário atual** (`system.business-roles-array`). As variáveis do sistema não podem ser vinculadas a um filtro.

![Variáveis do sistema do usuário conectado](./images/system-variables.png)

| Variável | Valor |
| --- | --- |
| `system.username`, `system.userid` | Nome de login e id do usuário |
| `system.tenant-id` | Locatário do usuário |
| `system.roles`, `system.roles-array` | Todas as funções, separadas por vírgula ou como array JSON |
| `system.business-roles-array` | Só as funções de negócio (sem tipos de usuário nem funções da plataforma), como array JSON |
| `system.locale`, `system.locale-language`, `system.locale-country` | Localidade da sessão, como `zh-CN`, `zh`, `CN` |

Os campos do perfil do usuário estão disponíveis como `system.name`, `system.company`, `system.dept`, `system.title`, `system.email`, `system.mobile`, `system.dob` (data de nascimento) e `system.description`. Um campo vazio dá um texto vazio. Os valores ficam em cache durante a sessão. Uma mudança que você faz no próprio perfil vale na hora; a que um administrador faz no perfil de outra pessoa vale no próximo login dela.

Cada consulta avalia as variáveis do sistema com a identidade do usuário que a executa. Antes da versão 10.00, uma consulta podia, às vezes, ser avaliada com a identidade de outro usuário conectado; veja as [Notas da versão 10.00](/release/10.00/).

## Usar um parâmetro

| Onde | Sintaxe | Exemplo |
| --- | --- | --- |
| Medida calculada | `ParamRef("name")` ou `${name}` | `[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))` |
| Título do componente | `${name}` (veja [Títulos dos componentes](#component-titles)) | `Sales Scenario (rate: ${GrowthRate})` |
| Texto, texto de Forma, Texto formatado, URL de Imagem, endereço de Página web | `{{param.name}}` (veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/)) | `Scenario: {{param.Scenario}}` |
| SQL do modelo (views SQL, SQL personalizado) | `${name}` para parâmetros do relatório e globais; `#{system.name}` para variáveis do sistema | `WHERE sales_year = ${ReportYear} AND owner = #{system.username}` |
| URL do relatório | `?name=value` ou `?param_name=value` | `?GrowthRate=0.15` |
| [Regras da aba padrão](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules), regras de visibilidade | Escolha o parâmetro na janela | Mostrar a aba *Details* quando `Scenario` é *Optimistic* |

O valor atual de um parâmetro é, nesta ordem: o valor de um filtro vinculado a ele, o valor da URL, o **Valor padrão** do parâmetro. Quando o relatório abre com o parâmetro na URL, um filtro vinculado a ele começa com esse valor. Vários valores (de uma seleção múltipla ou separados por vírgula na URL) são passados como um array JSON, que só `${name}` no SQL do modelo expande em uma lista `IN`.

Quando o valor muda, só os componentes que usam o parâmetro refazem a consulta. Vários filtros vinculados ao mesmo parâmetro sempre mostram o mesmo valor.

![O filtro vinculado, depois a URL e depois o Valor padrão fornecem o valor atual, que medidas, títulos, textos, SQL do modelo e regras de abas leem](./images/parameter-value-flow.svg)

### Títulos dos componentes

Para mostrar o valor de um parâmetro em um título, selecione o componente, abra **Estilo › Título** (ative **Mostrar**, se preciso) e digite um texto com um ou mais marcadores `${name}`, por exemplo `Sales Scenario (rate: ${GrowthRate})`. Quando `GrowthRate` é `0.1`, o título fica **Sales Scenario (rate: 0.1)**. O valor entra como está: um sinal de porcentagem depois dele não transforma uma taxa decimal em pontos percentuais.

![Estilo → Título com o texto que contém ${GrowthRate}; o gráfico mostra o título já resolvido, Sales Scenario (rate: 0.1)](../Visualization/images/current/parameter-title-template.png)

- O nome dentro de `${...}` precisa ser idêntico ao do parâmetro, inclusive em maiúsculas, minúsculas e espaços, sem espaços junto das chaves.
- O título é resolvido pela consulta do componente; por isso, só muda depois de uma consulta concluída com sucesso.
- **Subtítulo** (desde a versão 10.03), na mesma seção, acrescenta uma segunda linha, menor, abaixo do título, com a própria **Fonte do subtítulo**. Aceita marcadores `${name}`, como o título. Deixe-o vazio para não ter a segunda linha. Use-o para o recorte ou a unidade do número, para que o título possa continuar curto.

![Gráfico com o título Net sales by region e o subtítulo Fiscal year 2025 · all channels; Estilo → Título mostra as configurações Subtítulo e Fonte do subtítulo](./images/component-subtitle.png)

- Os marcadores do título não são MDX. Em uma medida calculada, use `ParamRef("name")` ou `${name}`; veja [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).

## Deixar que quem lê mude o valor

Vincule um filtro ao parâmetro: escolha **Dados › Origem dos dados › Parâmetro** em um Menu suspenso, Caixa de lista, Grupo de botões, Rádio / Caixa de seleção, Controle deslizante numérico ou Data. Veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/).

Veja também: [Análise de cenários (what-if)](/documentation/Analysis/What-if-Analysis/) · [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) · [Regras da aba padrão](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules)
