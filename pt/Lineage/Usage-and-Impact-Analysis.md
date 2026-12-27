---
source: 56775dc8f0
title: Análise de uso e impacto
description: Leia a lista de impacto que o Datafor mostra antes de você excluir um modelo, tabela, campo, fonte de dados ou conjunto de dados, veja quantos campos de um modelo nenhum relatório usa e saiba o que o registro de uso em nível de campo cobre.
---

# Análise de uso e impacto

A linhagem entre objetos diz que um relatório usa um modelo. O uso desce um nível: que relatórios, e que gráficos deles, usam *esta* medida ou *este* atributo, e o que vai parar de funcionar se você remover uma tabela ou coluna. O Datafor mostra isso na confirmação de toda exclusão ou mudança que possa quebrar relatórios e, no gráfico de linhagem, como a contagem de membros não utilizados de um modelo.

As duas informações vêm do registro em nível de campo, gravado quando um relatório é salvo (na versão 10.01 e posteriores) ou por **Reconstruir dados de linhagem**. Relatórios sem esse registro não podem ser avaliados; o Datafor avisa, em vez de supor.

## Listas de impacto antes de excluir ou alterar

Quando você confirma uma ação que pode quebrar relatórios, a janela mostra primeiro o impacto. No modelador, a confirmação se abre na hora com *Verificando quais relatórios e métricas são afetados…* e preenche a lista quando a verificação termina; assim, você pode lê-la antes de clicar em **Excluir**.

![Confirmação da exclusão de "Net Sales": a medida ainda está em uso e isso afeta 43 relatórios e 1 métrica, com os cinco primeiros relatórios, a quantidade de gráficos e o proprietário de cada um, "mais 38" e a métrica vinculada](./images/modeler-delete-measure-impact.png)

| Ação | Onde | O que lista |
| --- | --- | --- |
| Excluir uma medida, um membro calculado ou um atributo | Modelador, menu de contexto da árvore | Relatórios (com a quantidade de gráficos), métricas vinculadas |
| Excluir uma tabela da tela do modelo | Modelador | Relatórios que usam qualquer campo da tabela, métricas |
| Excluir um modelo, ou vários de uma vez | Lista **Modelos** | Relatórios, métricas |
| Trocar a fonte de dados de um modelo | **Modelos › Alterar fonte de dados** | Relatórios, em forma resumida |
| Excluir uma fonte de dados | Lista **Fontes de dados** | Os modelos que a usam, os relatórios e as métricas deles, os relatórios paginados cujos conjuntos de dados SQL a usam, os conjuntos de dados carregados nela |
| Excluir um conjunto de dados de arquivo | **Fontes de dados › Conjuntos de dados de arquivo** | Os modelos que usam as tabelas dele, os relatórios e as métricas desses modelos |

Cada lista mostra até cinco relatórios, com a quantidade de gráficos, o proprietário e a última alteração, e depois *mais n*; as métricas e os modelos aparecem como etiquetas. **Ver linhagem**, quando a janela o oferece, mostra a linhagem do objeto. Duas observações podem vir depois da lista:

- *Mais n relatórios usam este modelo mas não têm registros em nível de campo, então o impacto é desconhecido.* Esses relatórios foram salvos antes da versão 10.01 e não passaram pela reconstrução; podem usar ou não o campo. Um administrador executa **Reconstruir dados de linhagem** em **Configurações › Operações › Verificação de linhagem › Mais (⋯)**; depois, abra a janela de novo.
- *Com base nos relatórios que você pode ver.* Você não é administrador; por isso, os relatórios das pastas pessoais de outros usuários não entram na contagem.

No lugar da lista, a verificação também pode terminar com *Nenhum relatório ou métrica é afetado.* ou, se o serviço de linhagem não respondeu, com *Não foi possível verificar quais relatórios e métricas são afetados. Confirme que nada depende disso antes de continuar.* Neste segundo caso, a exclusão funciona mesmo assim; confira antes o objeto com **Ver linhagem do item**. A lista de impacto informa, não bloqueia. A exceção é um modelo ainda usado por relatórios que você não pode ver: só um administrador pode excluí-lo; veja [Excluir um modelo](/documentation/Model/Managing-Analysis-Models/#deleting-a-model). No modelador, uma exclusão pode ser desfeita com **Ctrl+Z** até você salvar.

## Encontrar os campos que nenhum relatório usa

Abra **Ver linhagem do item** em um modelo, clique em **Gráfico** e passe o mouse sobre o nó do modelo. **Uso** mostra, por exemplo, *5 relatórios · 1 métricas · 7 membros não utilizados*: as medidas, os membros calculados e os atributos que nenhum dos relatórios desse gráfico de linhagem usa. Uma medida usada só dentro de um membro calculado que está em um relatório conta como em uso.

A contagem considera só os relatórios que estão no gráfico de linhagem. Os administradores devem deixar **Incluir as pastas pessoais de outros usuários** ativado; para os demais, um membro usado na pasta pessoal de outra pessoa parece sem uso. O número de membros não utilizados é omitido (*5 relatórios · 1 métricas*) enquanto algum relatório do modelo não tem registro em nível de campo, porque um relatório assim faria quase todos os membros parecerem sem uso; execute **Reconstruir dados de linhagem** para completar os registros.

O modelador não lista mais o uso campo a campo (a versão 10.02 removeu a seção **Uso** do painel de propriedades e o diagnóstico *não é usado por nenhum relatório*). Para conferir um campo antes de removê-lo, comece a exclusão: a confirmação lista os relatórios e as métricas que o usam, e **Cancelar** deixa o modelo como está. Se você o excluir mesmo assim, **Ctrl+Z** o traz de volta até você salvar.

## Limites

- Os registros de uso listam os campos que um componente consulta: medidas, níveis de hierarquia, filtros, membros calculados e medidas calculadas do relatório. Os campos usados só dentro de uma medida calculada definida no relatório são atribuídos a essa medida, não ao relatório diretamente.
- Os componentes estáticos (textos, imagens, botões) não têm uso.
- Os relatórios paginados contam com os campos dos conjuntos de dados de modelo deles. Os campos que um conjunto de dados SQL lê não são associados ao modelo; a exclusão ou a troca de uma fonte de dados lista esses relatórios paginados no impacto.
- O uso fica em cache por pouco tempo e é atualizado quando o modelo ou um relatório é salvo.

## Veja também

- [Entender a linhagem](/documentation/Lineage/Understanding-Lineage/)
- [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Verificação de linhagem](/documentation/Lineage/Lineage-Check/)
- [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
