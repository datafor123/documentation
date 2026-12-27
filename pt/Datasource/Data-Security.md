---
source: 0d376a6c0f
title: Segurança de dados
description: Configure o acesso a linhas, tabelas e colunas de uma fonte de dados e verifique o acesso efetivo de cada usuário, função ou tipo de usuário.
---

# Segurança de dados

A segurança de dados é configurada em cada fonte de dados e define o que um usuário com acesso a ela pode consultar.

Para entender como essas políticas se combinam com os tipos de usuário, as funções de negócio e as permissões de arquivos e pastas, leia [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/). Ali estão as regras para conflitos, modelos de acesso, a solução de problemas e orientações para auditar mudanças de permissão.

| Necessidade | O que usar |
| --- | --- |
| Retornar só os registros permitidos | **Acesso a linhas** (segurança em nível de linha, ou RLS) |
| Ocultar tabelas, views ou colunas | **Acesso a tabelas e colunas** (segurança em nível de objeto, ou OLS) |
| Conferir o resultado combinado para um usuário, uma função ou um tipo de usuário | **Testar acesso** |
| Definir quem pode abrir ou gerenciar uma fonte de dados, um modelo ou um relatório | [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), não a segurança de dados |

Uma política vale só para a fonte de dados em que foi criada e não protege nenhuma outra. Ela também não dá acesso a conteúdo.

> **Acesso padrão:** se nenhuma política ativa restringe o usuário, a função ou o tipo de usuário naquele objeto, a segurança de dados não acrescenta restrição alguma: o acesso a linhas é **Todas as linhas**, e os campos que nenhuma política exclui continuam visíveis. Crie políticas que cubram todos os casos; não conte com o bloqueio de quem ficou de fora.

## Antes de começar

- Para gerenciar as políticas, você precisa de **Controle total** na fonte de dados.
- Crie ou identifique os usuários, as funções ou os tipos de usuário a que as políticas vão se aplicar. Para regras de negócio comuns a várias pessoas, prefira funções.
- Valide com um usuário comum. As funções nativas **SuperUser** e **Administrator** não estão sujeitas à segurança de dados.

## Abrir a segurança de dados

1. Abra **Fontes de dados** no menu lateral, na aba **Fontes de banco de dados** ou **Conjuntos de dados de arquivo**.
2. Clique em **⋮** no fim da linha da conexão, ou no canto superior direito da página dela, e escolha **Segurança de dados**.
3. Use **Acesso a linhas**, **Acesso a tabelas e colunas** ou **Testar acesso**.

<div align="left"><img src="./images/data-security-overview.png" alt="Página de segurança de dados com as abas Acesso a linhas, Acesso a tabelas e colunas e Testar acesso" width="100%" /></div>

## Configurar o acesso a linhas

Uma política de linha se aplica a exatamente um esquema e uma tabela ou view.

1. Em **Acesso a linhas**, clique em **Nova política**.
2. Informe um **Nome da política** que diga a quem ela se destina e o que abrange, como `US customers - sales team`.
3. Em **Aplica-se a**, selecione um ou mais usuários, funções ou tipos de usuário.
4. Selecione o **Esquema** e a **Tabela ou visualização**.
5. Escolha a regra de acesso:
   - **Retornar linhas correspondentes**: monte uma ou mais condições.
   - **Retornar todas as linhas**: cria uma exceção explícita, que libera todas as linhas daquela tabela para quem foi selecionado.
6. Em **Retornar linhas correspondentes**, escolha um campo, um operador e um valor. Os operadores disponíveis dependem do tipo do campo. Digite o valor, escolha na lista um dos que já existem no campo ou use uma **variável do sistema** (veja [Usar variáveis do sistema em uma condição](#use-system-variables-in-a-condition)). Use **Todas (AND)** ou **Qualquer (OR)** e adicione grupos quando a regra precisar de lógica aninhada.
7. Confira a **Condição efetiva** e clique em **Validar expressão**.
8. Clique em **Salvar rascunho** para manter a política inativa ou em **Salvar e ativar** para aplicá-la.

Escolha o esquema e a tabela antes de montar as condições: trocar qualquer um dos dois apaga as condições atuais.

<div align="left"><img src="./images/data-security-row-policy.png" alt="Editor de política de acesso a linhas com a condição COUNTRY igual a USA" width="100%" /></div>

### Usar variáveis do sistema em uma condição

No lugar de um valor fixo, a condição pode usar uma **variável do sistema**, que assume o valor do usuário que executa a consulta. Assim, uma única política, como `OWNER = Current user name`, atende a todos os usuários a que se aplica e continua funcionando quando alguém entra em uma função ou sai dela.

| Variável | Token gravado na condição | Valor quando a consulta é executada | Operadores |
| --- | --- | --- | --- |
| Nome do usuário atual | `#{system.username}` | O nome de login do usuário conectado | `=`, `!=`, `in`, `not in` |
| Funções do usuário atual | `#{system.business-roles-array}` | As funções de negócio do usuário. Não entram os tipos de usuário (Administrator, SYS_Reader, SYS_Creator) nem as funções de plataforma Authenticated e Anonymous | `in`, `not in` |

Para usar uma delas, abra a lista de valores da condição e escolha um item em **Variáveis do sistema**. A lista oferece só as variáveis compatíveis com o operador escolhido; os valores que já existem no campo vêm depois, em **Valores do campo**. Também é possível digitar o token; a grafia antiga `${system.…}` é convertida em `#{system.…}`.

<div align="left"><img src="./images/data-security-variable-picker.png" alt="Lista de valores de uma condição sobre store_manager, com Nome do usuário atual em Variáveis do sistema e nomes de gerentes de loja em Valores do campo" width="100%" /></div>

A variável escolhida aparece com o sinal *ƒ*, para não ser confundida com um texto fixo. A **Condição efetiva** mostra o token gravado, aqui `("store_manager" = #{system.username})`, com a observação de que ele é vinculado ao usuário conectado quando a consulta é executada.

<div align="left"><img src="./images/data-security-variable-condition.png" alt="Condição store_manager igual a Nome do usuário atual, com o token gravado em Condição efetiva" width="100%" /></div>

Regras e limites:

- As variáveis funcionam em campos de texto e com os operadores indicados acima. O editor só as oferece onde se aplicam e aponta qualquer outra combinação antes que a política possa ser salva.
- Um valor fixo não pode conter as sequências `#{`, `${`, `$?{` nem `@{`. O mecanismo de consulta troca os tokens por substituição de texto, e um valor assim seria reescrito durante a consulta.
- **Validar expressão** executa a condição com a sua própria conta no lugar da variável. O servidor recusa variáveis desconhecidas, tokens entre aspas e a grafia `${…}`.
- **Testar acesso** mostra a condição já resolvida para quem está sendo simulado e, abaixo, a expressão gravada. Se você simular uma função ou um tipo de usuário, a variável do nome de usuário fica sem valor e **Pré-visualizar dados** não está disponível; para ver as linhas, simule um usuário.
- Os valores são definidos quando a consulta é executada, não quando a política é salva. Se um usuário é renomeado ou muda de função, mudam as linhas que a política retorna.

### Como as políticas de linha se combinam

- As condições dentro de uma política seguem a estrutura **AND/OR** escolhida.
- As políticas de linha ativas que se aplicam à mesma pessoa na mesma tabela física são combinadas com **OR**. O resultado é a união mais permissiva.
- Uma política **Retornar todas as linhas** que se aplique à pessoa retira o filtro de linhas daquela tabela. Ela não torna visível um objeto oculto por uma política de tabelas e colunas.
- Quando nenhuma política de linha ativa se aplica, o resultado é **Todas as linhas**.

Antes de criar uma exceção que libera todas as linhas, verifique todas as funções que os usuários em questão têm. Uma única política permissiva pode se sobrepor a políticas mais restritivas na mesma tabela.

## Configurar o acesso a tabelas e colunas

Uma política de tabelas e colunas se aplica a um esquema e pode conter várias tabelas, views ou colunas.

1. Em **Acesso a tabelas e colunas**, clique em **Nova política**.
2. Informe um **Nome da política** e, em **Aplica-se a**, selecione os usuários, as funções ou os tipos de usuário.
3. Selecione o **Esquema**.
4. Escolha a regra de acesso oferecida pelo editor:
   - **Os sujeitos selecionados não podem visualizar**: exclui os usuários selecionados explicitamente. Com funções e tipos de usuário, vale o comportamento para quem tem várias funções, descrito abaixo; não suponha que ter qualquer uma das funções selecionadas oculta o objeto.
   - **Somente os sujeitos selecionados podem visualizar**: nesta política, os usuários selecionados e os que têm uma função ou um tipo de usuário selecionado continuam podendo ver os objetos; todos os outros são excluídos. Outra política ainda pode excluir o mesmo objeto.
5. Selecione tabelas ou views inteiras, ou expanda-as e selecione colunas. Em uma mesma tabela, ou se seleciona a tabela inteira ou colunas individuais. Confira o resultado em **Objetos selecionados**.
6. Clique em **Salvar rascunho** ou em **Salvar e ativar**.
7. Antes de confiar na política, use **Testar acesso** com alguém que deve ter acesso e com alguém que não deve.

Trocar o esquema apaga a seleção atual de objetos.

<div align="left"><img src="./images/data-security-table-column-policy.png" alt="Editor de política de acesso a tabelas e colunas, com os modos de visibilidade e a árvore de objetos" width="100%" /></div>

Quando várias políticas de objeto se aplicam, as exclusões se acumulam. Não suponha que uma regra de permissão em uma política anule a exclusão feita em outra; confira em **Testar acesso** o número final de campos e a lista dos ocultos.

> **Cuidado ao excluir por função:** em uma política só de negação, com **Os sujeitos selecionados não podem visualizar**, a avaliação atual só exclui por função quando a lista de funções resolvidas do usuário não está vazia e todas elas foram selecionadas para exclusão. Essa lista inclui o tipo de usuário. Uma função ou um tipo de usuário que não foi selecionado pode deixar o objeto visível nesta política. Para liberar objetos sensíveis só a quem deve vê-los, prefira **Somente os sujeitos selecionados podem visualizar** e teste com usuários reais, não só com funções isoladas. Há um exemplo em [Avaliação da OLS](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions).

### Tabelas ocultas no caminho de junção do modelo

Em um modelo de análise, é comum chegar a uma tabela passando por outra. Em um modelo floco de neve, a tabela fato `sales_fact` tem junção com `product`, e `product`, com `product_class`. Quando uma política oculta de alguém a tabela inteira do meio:

- Os campos da tabela oculta são retirados, e a dimensão dela deixa de aparecer no modelo que essa pessoa consulta. Um gráfico criado com esses campos mostra o erro **Nível ou medida necessária não encontrada!**
- O caminho de junção é mantido, e as tabelas alcançadas por meio da tabela oculta continuam disponíveis. Um gráfico agrupado por `product_class` ainda retorna dados, e a consulta ainda passa por `product`.
- A tabela oculta serve só para a junção. Os campos dela não são listados no modelo, e uma política de linha sobre ela continua restringindo as linhas que a junção traz. As colunas que são chave da junção ainda podem ser citadas em MDX escrito à mão; por isso, não conte com a ocultação de uma tabela para proteger os valores das chaves.
- Uma tabela oculta que não está em nenhum caminho, como `store`, que só tem junção com `sales_fact`, também é mantida como junção oculta quando há uma política de linha sobre ela para essa pessoa. A condição de linha continua restringindo os dados da tabela fato, enquanto a dimensão e os atributos da tabela são retirados, como acima. Antes da versão 10.00, ocultar uma tabela assim eliminava a junção e, com ela, o filtro de linhas, e a pessoa via todas as linhas.

![Com product e store ocultas, um gráfico com um campo de product falha com o erro de nível ou medida não encontrada, um gráfico agrupado por product_class ainda retorna dados passando por product, uma política de linha em product ainda restringe as linhas da junção, e uma política de linha em store ainda filtra sales_fact. Um modelo em formato antigo recusa o caso de store com DATA_POLICY_CONFLICT](./images/hidden-table-join-path.svg)

Portanto, ocultar uma tabela do caminho não oculta as tabelas que vêm depois dela. Para retirar uma dimensão do modelo para alguém, oculte a tabela da própria dimensão.

Isso vale para modelos de análise salvos pelo modelador atual. Um modelo em formato antigo não consegue manter uma tabela oculta por causa da política de linha dela. Em vez de retornar dados sem filtro, ele recusa a consulta com:

```text
DATA_POLICY_CONFLICT: tables … are hidden by an object policy but also carry a row policy for the current user; this model format cannot apply both. Remove one of the policies or resave the model in the current format.
```

Abra o modelo no modelador e salve-o, ou remova uma das duas políticas. Se um modelo antigo falhar de outra forma depois que uma tabela for ocultada, também o abra no modelador e salve de novo.

## Testar o acesso efetivo

Use **Testar acesso** depois de cada alteração em uma política ativa. O teste avalia as políticas ativas sem modificá-las; alterações não salvas e rascunhos ficam de fora.

1. Selecione um **Sujeito simulado**. Se for um usuário, o teste também resolve as funções efetivas e o tipo de usuário dele.
2. Selecione um **Esquema** e pelo menos uma **Tabela ou visualização**.
3. Clique em **Executar teste**.
4. Confira:
   - **Sujeito resolvido**, as funções efetivas e o tipo de usuário.
   - **Acesso a linhas** e a **Condição efetiva** gerada.
   - **Visibilidade dos campos**, com o número de campos visíveis, o total e os ocultos.
   - **Políticas em vigor**.
5. Use **Pré-visualizar dados** para examinar uma amostra de até 50 linhas. A pré-visualização aplica a decisão de acesso simulada, mas não equivale a entrar como aquela pessoa; valide o resultado final com o usuário real. Ela não está disponível quando a própria tabela está bloqueada.

<div align="left"><img src="./images/data-security-test-result.png" alt="Resultado do teste de acesso com as funções resolvidas, Todas as linhas, a visibilidade dos campos e nenhuma política em vigor" width="100%" /></div>

A mensagem **As tabelas selecionadas não são afetadas por nenhuma política ativa** quer dizer que a segurança de dados não está restringindo essas tabelas. Não é uma confirmação de que elas estão protegidas.

## Rascunhos e políticas existentes

- **Salvar rascunho** grava uma política inativa. Rascunhos não afetam as consultas.
- **Salvar e ativar** grava e ativa uma política nova. As expressões de linha são validadas antes de serem salvas ou ativadas.
- A chave **Ativar**, na lista, ativa ou desativa uma política existente. A política desativada continua na lista, mas deixa de contar no acesso efetivo.
- Clique no nome da política para editá-la. Para excluí-la, use o menu de ações da linha; depois da confirmação, a exclusão é definitiva.
- Para auditar uma lista grande, pesquise e filtre por estado da política, por esquema ou por usuário, função ou tipo de usuário.

## A segurança de dados e o Agente de IA

Nos modelos de análise atuais, quando o Agente de IA executa uma consulta, a segurança de dados é aplicada pelo contexto autenticado de consulta e de metadados do usuário, desde que **Aplicar segurança de dados** esteja ativado nas configurações do modelo.

- Mantenha **Aplicar segurança de dados** ativado nos modelos com regras de acesso.
- Teste com o mesmo usuário, não administrador, que vai usar o agente.
- O perfil de LLM escolhido não dá acesso a dados e não pode afrouxar a RLS nem a OLS.
- Se o resultado do agente for diferente do de um relatório, confirme se os dois usam o mesmo modelo, a mesma fonte de dados, o mesmo usuário e as mesmas políticas ativas.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Um usuário vê linhas demais | Se a política está ativa, a quem se aplica, todas as funções efetivas, a tabela que ela abrange e se há alguma política **Retornar todas as linhas** que se aplique a ele |
| Um usuário não vê nenhuma linha | O campo, o operador, o tipo do valor, a condição gerada e a validação da expressão |
| Uma condição com variável do sistema não retorna linhas | Compare os valores da coluna com o nome de login ou com os nomes das funções, exatamente (maiúsculas, minúsculas e grafia). Execute **Testar acesso** com um usuário para ver a condição resolvida |
| **Validar expressão** recusa uma variável | Escolha a variável na lista **Variáveis do sistema**, para que o token `#{system.…}` seja escrito sem aspas; não o coloque dentro de um texto maior nem use a grafia `${…}` |
| Falta uma tabela ou uma coluna | Todas as políticas ativas de tabelas e colunas; as exclusões de políticas diferentes se acumulam |
| Um gráfico mostra **Nível ou medida necessária não encontrada!** para alguns usuários | O gráfico usa um campo de uma tabela ou coluna oculta por uma política de objeto. Execute **Testar acesso** para esse usuário e compare a **Visibilidade dos campos** com os campos de que o gráfico precisa |
| Uma consulta falha com `DATA_POLICY_CONFLICT` | O modelo está em formato antigo, e uma tabela oculta para o usuário também tem uma política de linha para ele. Salve o modelo no modelador ou remova uma das políticas. Veja [Tabelas ocultas no caminho de junção do modelo](#hidden-tables-in-a-model-join-path) |
| Uma política salva não tem efeito | Confirme se ela está ativa e se aparece em **Políticas em vigor**, em **Testar acesso** |
| Um administrador continua vendo tudo | Valide com uma conta que não seja de administrador; as funções de administrador e SuperUser não estão sujeitas à segurança de dados |
| O acesso pelo agente é diferente do teste | Verifique **Aplicar segurança de dados**, o modelo e a fonte de dados escolhidos, a identidade do usuário e quais políticas estão ativas |

## Veja também

- [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/)
- [Segurança em nível de linha nas análises](/documentation/Datasource/Row-Level-Security-in-Analytics/)
- [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/)
- [Usuários e tipos de usuário](/documentation/System/Users/)
- [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/)
