---
source: 6c2e28f2d4
title: Como as permissões são avaliadas
description: Entenda como se combinam os tipos de usuário, as funções de negócio, as permissões dos recursos e a segurança de dados, como resolver regras em conflito, investigar problemas de acesso e registrar mudanças de permissão.
---

# Como as permissões são avaliadas

Um usuário pode ter permissão para abrir um relatório e ver só algumas linhas, não encontrar uma coluna ou não conseguir editá-lo. Não há contradição nisso: são decisões de permissão diferentes.

Este guia mostra como as permissões do console e as regras de segurança de dados do banco funcionam juntas. Use-o para planejar o acesso, explicar um resultado inesperado e revisar uma mudança de permissão. As telas de cada configuração estão em [Usuários e tipos de usuário](/documentation/System/Users/), [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/) e [Segurança de dados](/documentation/Datasource/Data-Security/).

> **Não existe uma regra única do tipo “a negação sempre vence”.** As ACLs de arquivos somam as concessões, as políticas de RLS que se aplicam à mesma pessoa se combinam com OR, e as exclusões da OLS se acumulam depois que cada política de objeto é avaliada. Quem não é alcançado por nenhuma política de RLS não fica bloqueado por padrão.

## 1. O que cada camada decide

| Camada | Pergunta que ela responde | O que ela não faz |
| --- | --- | --- |
| **Tipo de usuário** | Esta conta pode usar os recursos de leitor, de autor ou de administrador? | Tornar alguém Criador não dá acesso a todos os recursos compartilhados. |
| **Função de negócio** | A que grupos de negócio este usuário pertence, como `North Sales` ou `Finance`? | Ser membro, sozinho, não define acesso. A função precisa ser citada em uma permissão de recurso ou em uma política de dados. |
| **ACL de arquivos e pastas** | Este usuário pode ver, editar ou excluir este recurso, ou gerenciar as permissões dele? | Poder abrir um relatório não cria restrições de linhas nem de colunas. |
| **RLS — Acesso a linhas** | Que registros desta fonte de dados, esquema e tabela uma consulta governada pode retornar? | A RLS não dá acesso a um relatório nem revela um objeto oculto pela OLS. |
| **OLS — Acesso a tabelas e colunas** | Que tabelas, views ou colunas ficam fora do acesso governado? | A OLS não dá direito de edição nem substitui o filtro de linhas. |

Ao investigar o acesso de uma conta comum, siga o raciocínio abaixo. É uma lista de verificação; os endpoints não fazem necessariamente as verificações nesta ordem exata:

1. Identifique o usuário autenticado, o tipo de usuário e **todas** as funções resolvidas.
2. Verifique se a conta tem a capacidade necessária para a ação.
3. Verifique as ACLs de recursos que a operação exige, inclusive as das pastas envolvidas e as dos recursos de que ela depende.
4. No acesso governado a dados, avalie a visibilidade pela OLS e a condição efetiva da RLS na fonte de dados e nos objetos físicos realmente usados.
5. Aplique os filtros comuns do relatório aos dados permitidos.

![Ordem do diagnóstico: identidade (usuário, tipo de usuário, todas as funções); capacidade; ACL do arquivo e da pasta (somam-se as concessões do usuário, das funções e do tipo de usuário; Herdar do pai usa o ancestral mais próximo que não herda; excluir exige Excluir ou Controle total); OLS (as exclusões de todas as políticas se acumulam, e qualquer exclusão oculta o objeto); RLS (as políticas que se aplicam se combinam com OR, uma política Retornar todas as linhas retira o limite, e sem política aplicável aparecem todas as linhas); por fim, os filtros do relatório. As funções nativas Administrator e SuperUser não estão sujeitas à OLS nem à RLS](./images/permission-evaluation-order.svg)

Se falta permissão em uma camada, concedê-la em outra não resolve. Uma exceção de RLS que libera todas as linhas não abre um relatório inacessível, e o **Controle total** sobre um relatório não torna visível uma coluna oculta.

### Tipos de usuário e funções de negócio são coisas diferentes

- **Leitor:** vê o conteúdo a que recebeu acesso. Uma função com a permissão Editar não transforma um Leitor em Criador.
- **Criador:** cria conteúdo e edita os recursos em que o acesso permite. No conteúdo compartilhado, verifique a ACL.
- **Administrador:** gerencia o sistema e tem acesso privilegiado. Não use essa conta para testar as restrições dos usuários de negócio.

Use funções de negócio para representar públicos e responsabilidades. Um usuário pode ter várias, e todas as que se aplicam ao caso entram na avaliação. Não há uma “função principal” cujas permissões substituam as das outras.

Uma permissão concedida a um **tipo de usuário** alcança muitas contas. Conceder Leitura ao tipo Leitor, por exemplo, pode incluir pessoas de fora da função de negócio que você queria autorizar. Ao revisar as concessões de usuários e funções, revise também as dos tipos de usuário.

## 2. ACLs de arquivos e pastas: concessões e herança

### Concessões somam acesso; uma caixa desmarcada não nega

O editor de ACL do console oferece **Leitura**, **Editar**, **Excluir** e **Controle total**. Os níveis são cumulativos: cada um inclui os níveis inferiores mostrados no editor. O Controle total inclui o gerenciamento de permissões; reserve-o para quem é responsável pelo recurso.

Para uma pessoa comum, que não é a proprietária, somam-se as concessões feitas ao usuário, às funções de negócio e ao tipo de usuário. Uma concessão menor não limita uma maior que venha de outra origem.

Suponha que Alice tenha o tipo Criador:

- Alice recebeu **Leitura** diretamente em um relatório.
- A função `Report Authors`, que ela tem, recebeu **Editar** no mesmo relatório.
- Alice pode editá-lo. A Leitura direta não nega a edição.

Mesmo que a entrada direta de Alice seja removida, resta a concessão da função. Para revogar o acesso, examine na ACL efetiva todas as concessões que alcançam a pessoa. Uma permissão desmarcada quer dizer apenas que aquela entrada não a concede; o console não cria uma entrada de negação que cancele as outras.

### A herança define qual ACL vale

Com **Herdar do pai** ativado, o recurso segue a ACL efetiva da pasta superior. Se essa pasta também herda, continue subindo até a ACL mais próxima que não herda.

Com a herança desativada, configure as entradas do próprio recurso. Isso não equivale a acrescentar uma negação local por cima da Leitura ou da edição concedidas na pasta superior. Reativar a herança apaga as entradas próprias do recurso e devolve a autorização à pasta superior; anote essas entradas e leia a confirmação antes de salvar.

Na prática, isso tem duas consequências:

- Uma mudança de permissão na pasta afeta os itens que continuam herdando, mas não os que têm ACL própria.
- Criar, mover ou excluir conteúdo pode depender das permissões da pasta, além das do item. Quando uma dessas operações falhar, verifique as pastas de origem e de destino, e não só as permissões do relatório.

Use **Público** para os relatórios e pastas que precisam de autorização compartilhada por ACL. **Público** é um local de conteúdo, não a garantia de que todos podem abrir tudo o que está ali. O conteúdo pessoal não é o lugar de configurar ACLs compartilhadas de arquivos e pastas.

### Exceções para proprietários e administradores

O proprietário do recurso recebe acesso de proprietário, e os administradores têm acesso privilegiado ao repositório. Remover uma entrada comum da ACL não bloqueia o proprietário nem um administrador. Para excluir, porém, ser proprietário não basta: a verificação procura uma entrada com Excluir ou Controle total (veja a seguir). Faça os testes de ACL com uma conta comum que **não seja a proprietária**.

O acesso de proprietário ou o Controle total sobre uma fonte de dados, sozinhos, não livram ninguém da segurança de dados. Quem não está sujeito à RLS nem à OLS são as funções nativas **Administrator** e **SuperUser**. Não atribua uma função de administrador só para que um gestor veja todas as linhas.

### Excluir exige a permissão Excluir ou Controle total

Para excluir um relatório, um arquivo ou uma pasta (enviá-los para a Lixeira) ou um modelo de análise, é preciso ter **Excluir** ou **Controle total** na ACL efetiva do item. A permissão pode ter sido concedida ao usuário, a uma das funções dele, ao tipo de usuário ou a Authenticated, e pode vir por herança da pasta. **Editar** não permite excluir, nem quando é concedido na pasta em que o item está. Antes da versão 10.00, com Editar em uma pasta um usuário podia excluir relatórios de outros usuários que estivessem nela.

- **A exclusão em lote de arquivos e pastas é tudo ou nada.** Se faltar a permissão Excluir em um dos itens selecionados, nada é excluído, e o erro indica o item (`no delete permission: <path>`).
- **Modelos:** o modelo que o usuário não pode excluir continua no lugar, e a exclusão é informada como falha (`Delete Denied: <model>`), também em um lote. Um modelo que não existe mais conta como excluído.
- **Autores:** os relatórios criados no editor de relatórios, ou salvos com **Salvar como**, dão **Controle total** a quem os criou, e por isso o autor pode excluí-los. A verificação lê só as entradas da ACL. Em conteúdo mais antigo, que apenas herda a ACL da pasta, conceda Excluir explicitamente a quem precisa remover os itens.
- Os administradores não são afetados.

### Modelos de análise: ACL padrão e Leitura na fonte de dados

- Um modelo criado pela API sem ACL fica disponível só para quem o criou (**Controle total**, sem herança). Antes da versão 10.00, ele herdava Controle total para todos os usuários conectados. Os modelos criados, salvos com **Salvar como**, clonados ou carregados no console continuam levando a própria ACL.
- Para publicar um modelo novo, ou trocar a fonte de dados de um existente, é preciso ter **Leitura** na fonte de dados. Sem ela, o salvamento falha com `Connection READ permission is required: <data source>`. Salvar de novo ou renomear um modelo sem trocar a fonte de dados não passa por essa verificação. Os administradores estão isentos.
- O usuário que cria um modelo sem ter a capacidade **Criar conteúdo** recebe `Create Denied`.

### Verificar o que ainda falta a quem recebeu acesso

Ter acesso a um modelo não adianta sem Leitura na fonte de dados dele, e ter acesso a um relatório não adianta sem Leitura nos modelos e nas fontes de dados que ele usa. Quando você salva uma concessão, o Datafor verifica essas dependências para os usuários e funções que acabaram de recebê-la. Se faltar Leitura a algum deles, o aviso **Permissões salvas** mostra quem são.

| Onde você concedeu | O aviso lista quem não tem Leitura em |
| --- | --- |
| **Configuração de acesso** de um modelo, na lista **Modelos**, ou **Usuários** / **Funções** › **Permissões de modelo** | A fonte de dados do modelo |
| **Permissões** de um relatório ou de uma pasta, na lista de conteúdo, ou **Usuários** / **Funções** › **Permissões de arquivo** | Os modelos e as fontes de dados que esses relatórios usam |

Cada entrada começa com **Modelo** ou **Fonte de dados** e o nome do item, seguido dos usuários e funções em questão. Conceda a Leitura a eles nas listas **Modelos** e **Fontes de dados** e clique em **Entendi**. O aviso é só uma indicação e não altera nenhuma permissão.

- Em uma pasta, só são verificados os relatórios que herdam esta concessão, no máximo 200 (“A pasta contém muitos relatórios; apenas os primeiros 200 foram verificados.”).
- Considera-se que um usuário tem Leitura quando ela foi concedida a ele, a uma das funções dele, ao tipo de usuário ou a Authenticated. Para as funções e os tipos de usuário autorizados, só se verificam as concessões diretas; se os membros têm acesso por outra função, ignore a entrada.
- Relatórios salvos antes de o Datafor registrar os modelos que eles usam e recursos que você não pode ler aparecem como não verificados. No caso dos relatórios, salvá-los de novo resolve.

### Conexões de dados: destinos e SQL personalizado

Com Leitura em uma conexão de dados, um usuário pode criar modelos e relatórios sobre ela, mas não em todo tipo de conexão. Os administradores não têm essas restrições.

| Destino da conexão | Usuários comuns podem usar (Leitura) | Usuários comuns podem criar | SQL personalizado de usuários comuns |
| --- | --- | --- | --- |
| Um servidor de banco de dados que não é o do repositório do Datafor | Sim | Sim (com a capacidade de criar) | Permitido |
| O servidor de banco de dados do repositório do Datafor | Sim | Não | Bloqueado quando a conta da conexão alcança o repositório |
| Um mecanismo que roda dentro do Datafor (DuckDB, SQLite, MS Access, CSV) | Sim | Não | Bloqueado |
| Um conjunto de dados de arquivo enviado | Sim | Por **Conjuntos de dados de arquivo** | Permitido, só nas tabelas desse conjunto (o mesmo limite vale para administradores); veja [Conjuntos de dados de arquivo](/documentation/Datasource/File-Dataset/#permissions) |
| JNDI, ou um destino que o Datafor não consegue identificar | Não | Não | Bloqueado |

Uma conexão no servidor do repositório é **sensível** quando a conta dela alcança o repositório. É o caso, por exemplo, de um superusuário do PostgreSQL, de uma conta do MySQL com privilégios globais ou que enxerga o banco do repositório, de um sysadmin do SQL Server ou de um DBA do Oracle. Nas conexões usadas para relatórios, use uma conta sem esses direitos.

Em uma conexão sensível, um usuário comum não pode enviar SQL personalizado: views SQL e a prévia de SQL, condições `where`, expressões de coluna, condições de acesso a linhas ou SQL dentro de um modelo. Publicar ou validar um modelo assim falha com `SCHEMA_SQL_FORBIDDEN`; as demais operações falham com `SQL_FRAGMENT_FORBIDDEN:<connection>` ou `SQL_EXECUTE_FORBIDDEN:<connection>`. Esses usuários também não veem os esquemas do repositório do Datafor.

Em qualquer conexão, o SQL escrito por um usuário comum exige **Controle total** sobre ela. É recusado o SQL que chama funções executadas no servidor do banco ou que alcançam outros bancos, como acesso a arquivos, conexões remotas ou execução de comandos. Salvar ou excluir pela API permissões de dados e configurações de consulta do formato antigo também exige Controle total sobre a conexão, e só administradores podem copiar permissões.

## 3. RLS: as políticas que se aplicam formam uma união

Cada política de linha pertence a uma fonte de dados e se refere a um esquema e a uma tabela física ou view. Só as políticas ativas contam.

- **Dentro de uma política:** as condições seguem os grupos **Todas (AND)** / **Qualquer (OR)**.
- **Entre políticas que se aplicam à mesma tabela:** as condições se combinam com **OR**, quer a política alcance a pessoa pelo usuário, por uma função ou pelo tipo de usuário.
- **Uma política Retornar todas as linhas que se aplica à pessoa:** retira a restrição de linhas da RLS naquela tabela, mesmo que outras políticas sejam restritivas.
- **Nenhuma política de linha ativa se aplica:** a RLS não acrescenta restrição. O resultado é **Todas as linhas**, não zero linhas.

Se `region = NORTH` e `department = SALES` se aplicam a um usuário em políticas separadas, o resultado é North **ou** Sales. Para exigir as duas condições, coloque-as na mesma política, em **Todas (AND)**, e verifique se nenhuma outra política que se aplique a ele amplia o acesso.

Criar uma política de linha para North não protege a tabela de quem é de fora de North. Do mesmo modo, desativar ou excluir a única política restritiva que se aplica a alguém pode abrir para essa pessoa todas as linhas. Antes de dar acesso à análise, confira se as políticas cobrem todos os casos.

## 4. OLS: avaliar cada política e depois somar as exclusões

A OLS controla objetos inteiros ou colunas individuais. Ela não mascara um valor deixando a coluna disponível. Se você ocultar uma coluna de que uma análise depende, a análise pode ficar indisponível ou a consulta dela pode falhar.

Ocultar uma tabela inteira retira do modelo de análise os campos e a dimensão dela, mas mantém a junção que ela oferece, de modo que as tabelas alcançadas por ela continuam disponíveis. Uma tabela oculta sobre a qual o usuário tem uma política de linha também é mantida, para que a condição de linha continue valendo. Veja [Tabelas ocultas no caminho de junção do modelo](/documentation/Datasource/Data-Security/#hidden-tables-in-a-model-join-path).

### Escolher bem o modo de visibilidade

**Somente os sujeitos selecionados podem visualizar** é uma lista de permissão para os objetos selecionados. Nessa política, continuam podendo vê-los os usuários selecionados explicitamente e quem tem uma função ou um tipo de usuário selecionado; os demais são excluídos. Outras políticas ainda podem excluir o mesmo objeto.

**Os sujeitos selecionados não podem visualizar** pede cuidado quando se selecionam funções, pela forma como a avaliação funciona hoje:

- Um **usuário** selecionado explicitamente é excluído por essa política.
- Quando se selecionam **funções ou tipos de usuário**, ter só uma das funções selecionadas não basta. Em uma política só de negação, a exclusão por função acontece quando a lista de funções resolvidas da pessoa não está vazia e **todas** elas estão na lista de exclusão. A lista resolvida inclui também o tipo de usuário.
- Portanto, uma função a mais ou um tipo de usuário que não foi selecionado pode deixar o objeto visível nessa política. Testar uma função isolada não equivale a testar um usuário real com várias funções.

Por exemplo, um usuário é resolvido como `North Sales` e Leitor. Uma política só de negação que seleciona apenas `North Sales` não é um jeito confiável de ocultar dele a coluna `salary`. Prefira **Somente os sujeitos selecionados podem visualizar** com um público `Payroll` bem definido e teste com usuários reais de dentro e de fora desse público. Não troque a lista de permissão por uma lista cada vez maior com todas as outras funções.

### Permitir em uma política não desfaz a exclusão feita em outra

Depois que cada política de objeto é avaliada, as tabelas e colunas excluídas se acumulam. Se uma política ativa exclui `salary` para Alice, outra política que permite Alice não devolve a coluna. Também não se corrige a exclusão de uma tabela inteira com uma permissão em nível de coluna.

Para mudar uma exceção, revise a política que causa a exclusão. Não vá acrescentando políticas de “permitir” até que o editor pareça conceder o acesso desejado.

RLS e OLS continuam separadas: **Retornar todas as linhas** quer dizer todas as linhas de um objeto a que a pessoa já tem acesso, não todas as tabelas e colunas.

## 5. Referência de conflitos

Os resultados abaixo supõem contas comuns, exceto quando uma função privilegiada é citada pelo nome.

| Configuração | Resultado efetivo |
| --- | --- |
| Leitor + Editar concedido na ACL a uma função dele | Não ganha a capacidade de Criador; a concessão na ACL não muda o tipo de usuário. |
| Criador + Leitura direta + Editar por uma função, no mesmo recurso | Pode editar; a Leitura direta não nega a edição. |
| A entrada do usuário na ACL foi removida, mas uma função ou o tipo de usuário dele ainda concede Leitura | O acesso continua por essa concessão. |
| Editar em uma pasta ou em um relatório, sem Excluir nem Controle total | O usuário não pode excluir o relatório, nem os relatórios de outros usuários nessa pasta. |
| Exclusão em lote em que falta Excluir em um dos arquivos selecionados | Nada é excluído. |
| Acesso a um modelo sem Leitura na fonte de dados dele | A concessão é salva; **Permissões salvas** mostra quem a recebeu, e essa pessoa só poderá usar o modelo quando tiver Leitura na fonte de dados. |
| Item com a herança ativada | Vale a ACL efetiva da pasta superior, não entradas locais independentes. |
| Item com a herança desativada | Vale a ACL própria; em operações de estrutura, verifique também os direitos sobre a pasta. |
| RLS de North + RLS de South na mesma tabela | Linhas de North **OU** de South. |
| RLS restritiva + uma política Retornar todas as linhas que se aplica à pessoa | Nenhuma restrição de linhas da RLS naquela tabela. |
| Nenhuma política de RLS ativa se aplica | Todas as linhas, respeitados os outros controles e os filtros da consulta. |
| Uma política de OLS permite um objeto; outra de fato o exclui | O objeto continua excluído. |
| OLS só de negação que seleciona uma entre várias funções resolvidas | Não conte com a exclusão; vale a condição de “todas as funções” descrita acima. |
| Controle total na ACL ou Retornar todas as linhas + uma exclusão efetiva da OLS | O objeto continua excluído. |
| Política de linha em uma tabela que a OLS oculta | Os campos da tabela continuam ocultos; a tabela permanece na consulta como junção oculta, e a condição de linha dela continua restringindo os dados. Modelos em formato antigo recusam a consulta com `DATA_POLICY_CONFLICT`. |
| Funções nativas Administrator ou SuperUser | Não estão sujeitas à segurança de dados; não servem para testar restrições. |

## 6. Configurações de acesso típicas

Os nomes abaixo são exemplos, não funções nativas.

### Leitores regionais que compartilham um relatório

1. Atribua o tipo Leitor e uma função de negócio regional, como `North Sales`.
2. Conceda ao público pretendido Leitura no relatório compartilhado e o acesso aos recursos de que ele depende. Se **Permissões salvas** indicar que falta acesso a modelos ou fontes de dados, conceda-o. Verifique se não há concessões mais amplas por tipo de usuário.
3. Ative uma política de linha de North em cada tabela física envolvida. Mantenha **Aplicar segurança de dados** ativado no modelo de análise.
4. Se alguns campos forem sensíveis, use uma lista de permissão da OLS para o público que pode vê-los.
5. Teste com um usuário de North, um de South, um que esteja nas duas regiões e um sem função regional. O das duas regiões recebe a união; o que não tem função regional não pode receber, por descuido, acesso a todas as linhas.

### Autores de relatórios que não administram o sistema

Atribua o tipo Criador e uma função de autoria. Conceda Editar na pasta compartilhada e nos recursos pretendidos. Conceda Controle total só onde a pessoa precisar gerenciar permissões ou políticas da fonte de dados. Mantenha as políticas de dados do negócio e teste com uma conta que não seja a proprietária, além da conta do autor.

### Executivos com todas as linhas, mas sem os campos sensíveis

Atribua o tipo Leitor ou Criador, conforme a pessoa precise ou não criar relatórios. Dê à função dos executivos a ACL adequada nos relatórios e uma política **Retornar todas as linhas** em cada tabela pretendida. Mantenha as colunas sensíveis protegidas por uma lista de permissão da OLS. Não use Administrator nem SuperUser neste caso: essas funções também não estão sujeitas à OLS.

### Acesso incorporado ou compartilhado

Confirme qual identidade a requisição real usa. Uma conta técnica compartilhada tem as permissões dela, não as de cada pessoa que vê o relatório. Um filtro de região ou de locatário aplicado no navegador não é RLS.

Os links de compartilhamento podem usar as permissões de dados de quem compartilhou; não suponha que apliquem a RLS de cada destinatário. Valide o modo escolhido em [Link de compartilhamento](/documentation/Embedded/Share-link/) e teste à parte o fluxo real de incorporação, SSO ou API.

## 7. Investigar problemas sempre na mesma ordem

1. **Registre a ação que falha.** Anote a conta, a data e a hora, o caminho do relatório, o modelo, a fonte de dados, o resultado esperado e o obtido. Separe “não abre”, “não edita”, “falta um campo” e “linhas erradas”.
2. **Resolva a identidade.** Verifique o tipo de usuário e todas as funções de negócio em **Usuários**. Veja se há Administrator ou SuperUser, se a pessoa é proprietária do recurso e se o compartilhamento ou a incorporação usa outra identidade. Depois de mudar as funções ou o tipo de usuário, saia e entre de novo antes de testar; não confie em uma sessão antiga.
3. **Verifique as capacidades e as ACLs.** Examine as **Permissões** do recurso, a origem da herança, as entradas diretas e as concessões por função e por tipo de usuário. Em falhas ao criar ou mover, examine as pastas envolvidas. Em falhas ao excluir, procure uma entrada que conceda Excluir ou Controle total; Editar não basta. A página de detalhes de uma função, sozinha, não dá o cálculo completo de um usuário com várias funções.
4. **Verifique o caminho dos dados.** Identifique a fonte de dados, o esquema e as tabelas físicas ou views realmente usados, e a configuração **Aplicar segurança de dados** do modelo. Uma política em uma fonte de dados não protege outra conexão com o mesmo banco.
5. **Execute Segurança de dados › Testar acesso.** Selecione o usuário real como **Sujeito simulado** e depois o esquema e as tabelas. Confira **Sujeito resolvido**, **Acesso a linhas**, **Condição efetiva**, **Visibilidade dos campos** e **Políticas em vigor**. Rascunhos salvos e edições não salvas ficam de fora.
6. **Explique o acesso inesperado olhando todas as políticas.** Se há linhas demais, procure casos não cobertos, outras funções que tragam políticas ou uma política Retornar todas as linhas. Se um campo sensível está visível, verifique o modo de visibilidade da OLS e a lista completa de funções resolvidas. Se falta um campo, examine cada política que de fato o exclui.
7. **Confira no uso real.** A pré-visualização de dados é uma amostra de até 50 linhas; não equivale a entrar como a pessoa nem testa a ACL. Abra o relatório como usuário comum e tente também as linhas e os campos proibidos e os filtros que podem ser editados. Se houver integração, teste a própria integração.

## 8. Auditar mudanças de permissão

O [registro de auditoria](/documentation/System/Audit-Log/) guarda as mudanças de permissão com o valor anterior e o novo:

| Mudança | Como é registrada |
| --- | --- |
| Políticas de segurança de linhas e de objetos criadas, editadas, ativadas, desativadas ou excluídas | **Criar**, **Editar**, **Excluir segurança de linhas** / **segurança de objetos** |
| Permissões, proprietário e herança de arquivos, pastas, modelos, fontes de dados, tokens ou serviços de IA | **Alterar permissões de acesso**, uma linha por usuário ou função cuja permissão mudou |
| Funções, tipo de usuário e ativação da conta de um usuário | **Editar usuário** |
| Funções criadas ou excluídas | **Criar função**, **Excluir função** |

Para saber *quem deu acesso a esta pessoa*, abra o menu da linha do usuário em **Usuários** e escolha **Ver alterações nesta conta**, ou use **Ver atividade** no relatório ou na pasta. As funções que vêm de um provedor de identidade externo (LDAP, SSO) não são mudanças feitas no Datafor; guarde os registros de auditoria do próprio sistema externo.

## Veja também

- [Usuários e tipos de usuário](/documentation/System/Users/)
- [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/)
- [Segurança de dados](/documentation/Datasource/Data-Security/)
- [Segurança em nível de linha nas análises](/documentation/Datasource/Row-Level-Security-in-Analytics/)
- [Registro de auditoria](/documentation/System/Audit-Log/)
