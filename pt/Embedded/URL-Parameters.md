---
source: 54e41f424a
title: Passar parâmetros pela URL
---

# Passar parâmetros pela URL

Acrescente valores com nome à URL de abertura ou de incorporação de um relatório para que os parâmetros do relatório e os globais já comecem com eles.

Esta página trata dos parâmetros do relatório e dos globais, na forma `?<ParameterName>=<value>`. Para definir diretamente a seleção inicial de um componente de filtro, use `default_<component title or id>=value1;value2` (veja [Filtros](/documentation/Visualization/Filters/)); a opção `initialFilterValues` do SDK faz o mesmo (veja [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/)).

Os valores da URL só restringem os dados dentro do que o usuário conectado já pode ver. Qualquer pessoa pode mudar uma URL; por isso, não conte com esses valores para limitar o acesso aos dados. Use a [segurança em nível de linha](/documentation/Datasource/Row-Level-Security-in-Analytics/).

## Pré-requisito: vincular o valor padrão de um filtro a um parâmetro

1. [Crie um parâmetro](/documentation/Analysis/Creating-Parameters/) com o tipo e o valor padrão necessários.
2. Selecione um componente de filtro no relatório.
3. Na opção **Valor padrão** do componente, escolha **Parâmetro** e selecione o parâmetro.
4. Salve o relatório.

Pelo menos um componente de filtro da página precisa ter um parâmetro como valor padrão. Na versão atual, a leitura dos parâmetros da URL só é iniciada quando existe um componente assim. Um parâmetro usado apenas em um título, uma medida calculada, uma ação de aba ou um filtro avançado não é suficiente por si só.

## Montar a URL

Parta da URL de abertura ou de incorporação gerada pelo Datafor. Acrescente o nome exato do parâmetro, com as mesmas maiúsculas e minúsculas, e o valor:

```text
<report-url>?<encoded-parameter-name>=<encoded-value>
```

Use `&` para acrescentar outros parâmetros. Se a URL gerada já tem uma query string, o seu primeiro parâmetro também entra com `&`, não com outro `?`.

Monte os nomes e valores com um construtor de URLs padrão ou com `encodeURIComponent`. Prefira `%20` para os espaços; `+` também é lido como espaço. Neste exemplo, os dois espaços do parâmetro estão codificados:

```text
?Business%20Region=North%20America
```

Evite valores que contenham um sinal de porcentagem literal (`%`). A versão atual decodifica o valor mais uma vez depois de ler a query string, e uma sequência com porcentagem que sobre pode fazer a inicialização falhar.

Não ponha um operador de comparação na chave da URL. Configure no filtro operadores como **é maior ou igual a** e passe só o valor do parâmetro:

```text
?Minimum%20Sales=1000
```

## Valores por tipo de parâmetro

| Entrada | Valor na URL | Requisitos |
| --- | --- | --- |
| **Texto** | `North%20America` | Use exatamente o valor exibido da opção que o filtro vinculado espera. Maiúsculas e minúsculas fazem diferença. |
| **Numérico** | `1000` ou `-2.5` | Use um número simples, sem separador de milhar. Configure o operador de comparação no relatório. |
| **Data** | `2026-08-31` | Use uma data ISO sem ambiguidade (`YYYY-MM-DD`). |
| **Intervalo de datas** | `2026-08-01,2026-08-31` | Separe o início e o fim com uma vírgula. Um filtro de data usa os dois primeiros valores. |
| **Vários valores** | `East,West` | Em um filtro de seleção múltipla, separe os valores com vírgulas. Não repita a mesma chave na URL. |

A vírgula separa os valores e não pode ser mantida com segurança como parte de um deles.

## Exemplos de URL completas

URL de abertura:

```text
https://analytics.example.com/datafor/plugin/datafor/api/open/<pageId>?Business%20Region=North%20America&Minimum%20Sales=1000
```

URL de incorporação que já tem uma opção do sistema:

```text
https://analytics.example.com/datafor/plugin/datafor/api/integrate/<pageId>?__compact=true&Business%20Region=North%20America&Reporting%20Period=2026-08-01,2026-08-31
```

`<pageId>` é o caminho codificado do relatório, gerado pelo Datafor. Copie a URL de abertura ou de incorporação gerada; não monte esse identificador a partir do título do relatório.

## Valores ausentes e inválidos

| Entrada | O que acontece |
| --- | --- |
| Parâmetro omitido | O parâmetro fica com o valor atual já fornecido ou com o padrão salvo. |
| Nome desconhecido ou com maiúsculas e minúsculas erradas | A entrada da URL é ignorada. |
| Mesmo nome repetido | A última ocorrência passa a ser o valor atual. Para uma seleção múltipla, use valores separados por vírgula. |
| Valor vazio | O comportamento depende do componente que usa o parâmetro e pode não coincidir com o padrão salvo. Não envie valores vazios. |
| Valor de texto que não está entre as opções do filtro | Ele pode não aparecer selecionado e gerar uma consulta que você não queria. Compare-o com as opções exibidas no relatório. |
| Número ou data inválidos | Podem gerar uma consulta inválida ou com falha. Valide os valores antes de montar a URL. |

## Conferir o resultado

1. Salve o relatório antes de testar a URL.
2. Abra a URL em uma nova aba do navegador, para que o relatório comece a partir da query string.
3. Confira a seleção do filtro e os dados que aparecem, não só a URL.
4. Teste todos os valores de texto permitidos e os valores-limite das entradas numéricas e de data.

## Veja também

- [Criar parâmetros](/documentation/Analysis/Creating-Parameters/)
- [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/)
- [URLs de relatórios (abrir, editar, incorporar)](/documentation/Embedded/Report-URLs/)
- [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/)
