---
source: 4cd06fb75b
title: Segurança em nível de linha nas análises
description: Entenda o que a segurança em nível de linha do Datafor faz por padrão, como as políticas se combinam, as exceções que liberam todas as linhas e os limites de identidade, e valide o acesso com um exemplo completo.
---

# Segurança em nível de linha nas análises

A segurança em nível de linha (RLS) limita quais registros um usuário pode consultar. Gerentes regionais, por exemplo, abrem o mesmo relatório de vendas e recebem linhas diferentes, conforme as funções de cada um.

Este guia explica as regras das políticas do Datafor e como verificar o acesso que resulta delas. Para o passo a passo e as telas, veja [Segurança de dados](/documentation/Datasource/Data-Security/).

> **Ficar sem política não é ficar sem acesso.** Se um usuário pode consultar uma tabela e nenhuma política de linha ativa se aplica a ele nessa tabela, a RLS não acrescenta restrição alguma às linhas. Confira a cobertura das políticas antes de liberar dados sensíveis.

## Escolher o controle certo

| Necessidade | Controle |
| --- | --- |
| Decidir quem pode abrir ou gerenciar um relatório, um modelo ou uma fonte de dados | [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/) |
| Limitar os registros que uma tabela ou view retorna | **Acesso a linhas** (RLS) |
| Ocultar uma tabela, uma view ou uma coluna | **Acesso a tabelas e colunas** (OLS) |

Um filtro de relatório que o usuário pode mudar não é uma barreira de segurança. A RLS não dá permissão para abrir um relatório, e a permissão para abrir um relatório não cria restrições de linha.

As políticas de RLS pertencem a uma conexão de fonte de dados. Cada política de linha trata de um esquema e de uma tabela ou view, e se aplica aos **usuários, funções ou tipos de usuário** selecionados. Uma política em uma fonte de dados não protege uma segunda conexão com o mesmo banco. Revise todas as fontes de dados e todos os objetos que a análise usa.

## Entender as regras antes de criar políticas

### Dentro de uma política: AND ou OR

**Retornar linhas correspondentes** usa condições formadas por campo, operador e valor. **Todas (AND)** exige que todas as condições do grupo sejam atendidas; **Qualquer (OR)**, pelo menos uma. Os grupos podem ser aninhados.

Para exigir, por exemplo, que o registro seja da região North e também de determinado departamento, coloque as duas condições no mesmo grupo **Todas (AND)**. Confira a **Condição efetiva** e use **Validar expressão** antes de ativar a política.

### Entre políticas: OR, não AND

As políticas de linha ativas que se aplicam ao mesmo usuário na mesma tabela física são combinadas com **OR**, inclusive quando chegam a ele por funções ou tipos de usuário diferentes. Um usuário com uma política North e uma política South vê as linhas de North **ou** de South.

Criar uma política restritiva não reduz as linhas que outra política já libera para o mesmo usuário. Revise todas as funções efetivas e todas as políticas, não só a que está sendo editada.

### Exceções que liberam tudo e usuários sem política

Uma política **Retornar todas as linhas** que se aplique ao usuário retira o filtro da RLS na tabela dela, mesmo que outras políticas de linha dele sejam restritivas. Ela não retira filtros de relatório, não dá acesso pela ACL e não torna visíveis os objetos ocultos pela OLS.

Quando nenhuma política de linha ativa se aplica, a RLS também deixa as linhas sem restrição. São situações diferentes: uma é uma exceção explícita; a outra pode ser uma falha de cobertura. Não suponha que criar uma política North impede quem não é de North de ver os dados de North.

### Uma política para muitos usuários: variáveis do sistema

O valor de uma condição pode ser uma variável do sistema, que assume o valor do usuário conectado quando a consulta é executada. Uma política em `sales` para a função `Sales`, com a condição `owner_login` / é igual a / **Nome do usuário atual**, retorna a cada usuário de vendas só os próprios registros. Uma condição `region_code` / é um de / **Funções do usuário atual** retorna as linhas cujo código de região é igual ao nome de uma das funções de negócio do usuário. Uma única política cobre a função inteira, e quem recebe a função passa a ser coberto na mesma hora.

As regras de combinação são as mesmas: a condição resolvida é unida com OR às das outras políticas que se aplicam, e uma política **Retornar todas as linhas** entre elas continua retirando o filtro. **Testar acesso** mostra a condição já resolvida para um usuário simulado. As variáveis disponíveis e os limites delas estão em [Usar variáveis do sistema em uma condição](/documentation/Datasource/Data-Security/#use-system-variables-in-a-condition).

### Rascunhos e funções de administrador

- **Salvar rascunho** mantém uma política nova inativa. **Salvar e ativar** a ativa. Políticas desativadas não afetam o acesso; por isso, desativar a única política de linha que se aplica a um usuário pode expor mais linhas a ele.
- As funções nativas **SuperUser** e **Administrator** não estão sujeitas à segurança de dados, nem à RLS nem à OLS. Valide as restrições com usuários comuns. Uma função administrativa também não substitui uma função de negócio que precisa de acesso a todas as linhas, mas deve continuar respeitando a OLS.

### Modelos com várias tabelas fato

Uma política de linha só restringe um grupo de medidas pelas tabelas com que a consulta desse grupo tem junção. Em um modelo de análise com várias tabelas fato, uma tabela de dimensão que o grupo de medidas só alcança passando por outra tabela fato não fica ligada a ele, e uma política nessa tabela não o restringe.

Um exemplo: as tabelas fato de estoque e de vendas compartilham `product`, e só `sales_fact` tem junção com `customer`. Uma política de linha em `customer` restringe as medidas de vendas, mas não as de estoque, porque do estoque só se chega a `customer` por `sales_fact` (um produto tem muitas linhas de venda). Antes da versão 10.00, o mecanismo seguia esse caminho: aplicava o filtro de cliente ao estoque, mas também repetia cada linha de estoque uma vez para cada linha de venda correspondente.

- Para restringir um grupo de medidas assim, crie uma política de linha em uma tabela com que ele próprio tenha junção, como a tabela fato dele ou uma dimensão ligada diretamente a ele.
- Confira as medidas de cada tabela fato no relatório real, conectado como o usuário restrito. **Testar acesso** avalia tabelas, não grupos de medidas, e um resultado certo para uma tabela fato não prova nada sobre a outra.
- Para saber como os grupos de medidas se ligam às dimensões, veja [Compartilhar dimensões entre tabelas fato](/documentation/Model/Advanced-Relationship-Modeling/#share-dimensions-across-fact-tables).

## Exemplo completo: vendas por região

Use uma fonte de dados descartável e contas de teste comuns. Os dados abaixo são só um exemplo, não um conjunto que venha com o Datafor. No esquema que você escolher, crie ou identifique uma tabela chamada `sales` com estes registros:

| sale_id | region_code |
| --- | --- |
| 1 | NORTH |
| 2 | NORTH |
| 3 | SOUTH |
| 4 | WEST |

Crie as funções de negócio `North`, `South` e `Executive` e atribua-as aos usuários de teste comuns conforme a tabela de resultados esperados, mais abaixo. Dê a esses usuários acesso, pela ACL, ao mesmo relatório de teste e aos recursos de que ele precisa. Ative **Aplicar segurança de dados** nas configurações do modelo. Neste exemplo, suponha que nenhuma outra política de linha, exclusão de OLS ou filtro de relatório afeta a tabela.

Para gerenciar as políticas, você precisa de **Controle total** na fonte de dados. Abra **Fontes de dados → Fontes de banco de dados**, clique em **⋮** no fim da linha da fonte de dados, escolha **Segurança de dados** e abra a aba **Acesso a linhas**. Com **Nova política**, crie as políticas abaixo, sempre com o mesmo esquema e a tabela `sales`:

| Nome da política | Aplica-se a: função | Regra de acesso | Campo / operador / valor |
| --- | --- | --- | --- |
| North sales | North | Retornar linhas correspondentes | `region_code` / é igual a / `NORTH` |
| South sales | South | Retornar linhas correspondentes | `region_code` / é igual a / `SOUTH` |
| Executive sales | Executive | Retornar todas as linhas | Sem condição |

Informe os valores das condições no editor; não cole um comando SQL. Valide as expressões das duas políticas com condição e use **Salvar e ativar** nas três políticas.

### Resultados esperados

Use estes resultados como critério de aceitação do exemplo. Os nomes de função abaixo são funções de negócio, a menos que estejam indicados como função nativa; neste exemplo, nenhuma política se aplica por outra atribuição.

| Usuário de teste | Funções relevantes | sale_id esperados | Motivo |
| --- | --- | --- | --- |
| north_reader | North | 1, 2 | Condição North |
| south_reader | South | 3 | Condição South |
| regional_reader | North, South | 1, 2, 3 | As políticas que se aplicam são combinadas com OR |
| executive_reader | North, Executive | 1, 2, 3, 4 | A exceção que libera todas as linhas prevalece sobre o filtro |
| unassigned_reader | Nenhuma função de negócio com política | 1, 2, 3, 4 | Nenhuma política de linha se aplica: falha de cobertura |
| administrator_test | Administrator (nativa) | 1, 2, 3, 4 | Administradores não estão sujeitos às políticas |

Os dois últimos resultados são alertas, não uma prova de que as regiões estão isoladas. Não dê a usuários sem função atribuída acesso à análise de produção antes de definir e verificar o que eles devem ver.

No ambiente descartável, desative também **North sales** e teste `north_reader` de novo. Como nenhuma outra política de linha se aplica a esse usuário, a RLS deixa as quatro linhas sem restrição. Reative a política e confirme que o resultado volta às linhas 1 e 2.

## Validar o usuário efetivo e depois o uso real

1. Abra **Testar acesso**, selecione um usuário como **Sujeito simulado** e escolha o esquema e a tabela `sales`. Prefira testar um usuário a testar só uma função, para que todas as funções e o tipo de usuário dele sejam resolvidos.
2. Clique em **Executar teste**. Compare **Sujeito resolvido**, **Acesso a linhas**, **Condição efetiva**, **Visibilidade dos campos** e **Políticas em vigor** com os resultados esperados.
3. Use **Pré-visualizar dados** para examinar uma amostra. A pré-visualização retorna até 50 linhas e não equivale a entrar como aquela pessoa; uma amostra, sozinha, não prova que as linhas indesejadas ficaram de fora.
4. Entre com a conta desse usuário comum e abra o relatório real. Confira tanto as regiões permitidas quanto as proibidas, inclusive depois de limpar ou mudar os filtros do relatório.
5. Repita sempre que mudarem as funções atribuídas, o estado das políticas, as configurações do modelo ou a fonte de dados escolhida.

**Testar acesso** avalia só as políticas ativas, não os rascunhos nem as alterações não salvas. Um resultado **Todas as linhas**, ou a mensagem de que nenhuma política ativa afeta a tabela, precisa ser comparado com o acesso pretendido; não confirma que a tabela está protegida.

## Conferir a identidade e o alcance nos outros caminhos de acesso

- **Modelos e o Agente de IA:** mantenha **Aplicar segurança de dados** ativado nos modelos com regras de acesso. Compare os resultados com o mesmo usuário autenticado, o mesmo modelo, a mesma fonte de dados e as mesmas políticas ativas. Um teste de política bem-sucedido na fonte de dados não valida, por si só, o uso pelo modelo nem pelo agente. Veja [A segurança de dados e o Agente de IA](/documentation/Datasource/Data-Security/#data-security-and-the-ai-agent). Quando uma política de objeto oculta uma tabela com que o modelo tem junção, a junção é mantida e uma política de linha nessa tabela continua restringindo, mas os campos dela ficam indisponíveis; veja [Tabelas ocultas no caminho de junção do modelo](/documentation/Datasource/Data-Security/#hidden-tables-in-a-model-join-path). Para modelos com várias tabelas fato, veja também [Modelos com várias tabelas fato](#models-with-several-fact-tables).
- **Links de compartilhamento:** o guia [Link de compartilhamento](/documentation/Embedded/Share-link/) descreve o acesso com as permissões de dados de quem compartilhou. Não trate um link desses como uma RLS por destinatário nem suponha que um visitante anônimo tenha uma função própria. Verifique o modo de compartilhamento e a identidade efetiva antes de distribuir o link.
- **Aplicações incorporadas, SSO e APIs:** confirme com que identidade a requisição se autentica, que funções ela recebe e que fonte de dados e caminho de consulta ela usa. Uma conta técnica compartilhada não representa cada leitor. Teste cada integração com as credenciais e as requisições reais; não deduza a cobertura do teste de um relatório nem de um filtro de região ou de locatário enviado pelo cliente.

Para editar políticas em detalhe, configurar a OLS e resolver problemas, continue em [Segurança de dados](/documentation/Datasource/Data-Security/).
