---
source: 0029ab81de
title: Gerenciar modelos de análise
description: Agrupe, carregue, baixe, copie, renomeie, aponte para outra fonte, compartilhe e exclua modelos de análise na lista Modelos, e veja a permissão que cada ação exige.
---

# Gerenciar modelos de análise

Abra **Dados > Modelos**. A lista mostra, de cada modelo, **Nome**, **ID**, **Fonte de dados**, **Última modificação**, **Modificado por**, **Criado** e **Criado por**. Um ícone de erro na coluna **Fonte de dados** indica um problema na conexão do modelo; passe o mouse sobre ele para ver o motivo.

- **Novo** cria um modelo (veja [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)).
- **Carregar** importa modelos de um arquivo ZIP criado por **Baixar**.
- Selecione um ou mais modelos para **Baixar** todos em um só arquivo ZIP, **Excluir** em conjunto ou **Mover para um grupo**.
- O menu de ações de cada modelo, ao lado do nome, tem as opções da próxima seção. Aparecem só as que as suas permissões nesse modelo liberam.

Assim que há pelo menos um modelo em um grupo, a lista se divide em seções, uma por grupo, mais **Sem grupo**; veja [Grupos de modelos](#model-groups).

## Ações de um modelo

| Ação | O que faz | Você precisa de |
| --- | --- | --- |
| **Novo relatório** | Abre um relatório novo sobre este modelo. | Permissão para criar relatórios. Sem uma licença válida, o Datafor mostra “A licença é inválida, expirada ou excede os limites permitidos”. |
| **Renomear** | Abre **Editar**, onde você muda o **Nome do modelo**. O ID do modelo continua o mesmo. | Editar |
| **Mover para um grupo** | Põe o modelo em um grupo, em outro grupo ou de volta em **Sem grupo**. Veja [Grupos de modelos](#model-groups). | Editar |
| **Abrir em uma nova janela** | Abre o modelo no modelador, em uma nova aba do navegador. | Leitura |
| **Excluir** | Move o modelo para a Lixeira depois que você confirma. Veja [Excluir um modelo](#deleting-a-model). | Excluir ou Controle total |
| **Criar cópia** | Abre **Salvar como** com o nome `<name>_copy_<time stamp>`. Informe o **Nome do modelo de análise**; o **ID do modelo de análise** é tirado dele, e **Modificar** permite digitar outro. A cópia mantém a fonte de dados e o grupo e dá Controle total só a você. | Permissão para criar conteúdo e Leitura na fonte de dados |
| **Baixar** | Baixa o modelo como arquivo ZIP, que **Carregar** pode importar aqui ou em outro servidor. | Leitura |
| **Alterar fonte de dados** | Abre **Editar conexão**, onde você escolhe outra **Fonte de dados** para o modelo. A caixa de diálogo lista os relatórios que usam o modelo. | Excluir ou Controle total no modelo e Leitura na nova fonte de dados |
| **Permissões** | Abre **Configuração de acesso**, onde você concede a usuários e funções **Leitura**, **Editar**, **Excluir** ou **Controle total**. Veja [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/). | Controle total |
| **Copiar permissões para...** | Copia as permissões deste modelo para os modelos que você marcar na coluna **Copiar**. | Controle total |
| **Ver linhagem do item** | Mostra o modelo, a fonte de dados dele e os relatórios que o usam. Veja [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/). | Leitura |
| **Histórico de versões** | Lista as versões salvas do modelo, para comparar, restaurar, nomear ou copiar uma delas. Veja [Histórico de versões](/documentation/Console/Version-History/). | Editar |
| **Preparar dados para IA** | Cria ou atualiza em segundo plano o índice de conhecimento do modelo e abre **Configurações › Agente de IA › Índices de conhecimento**. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/). | Administrador |

**Aplicar segurança de dados** e **Expiração do cache** são definidas no modelador, no botão de engrenagem da barra de ferramentas: veja [Segurança de dados e cache](/documentation/Model/Creating-an-Analysis-Model/#_6-data-security-and-cache-settings).

## Grupos de modelos

Os grupos dividem uma lista longa de modelos em seções, por exemplo uma por departamento ou por assunto. Um grupo é só um rótulo no modelo: não carrega permissões nem muda o ID do modelo, a fonte de dados ou os relatórios que o usam. Um modelo fica em um grupo, no máximo. O grupo existe enquanto houver um modelo nele; por isso, não há uma etapa à parte para criá-lo ou excluí-lo.

### Pôr modelos em um grupo

1. Marque os modelos e clique em **Mover para um grupo** na barra de ferramentas, ou escolha **Mover para um grupo** no menu de ações de um modelo.
2. Em **Mover N modelo(s) para:**, escolha um grupo existente ou **Sem grupo**, ou digite um nome em **Nome do novo grupo**.
3. Clique em **Mover**.

<div align="left"><img src="./images/model-groups-move-dialog.png" alt="Caixa de diálogo Mover para um grupo: Mover 1 modelo(s) para:, com as opções Sem grupo e um novo grupo, em que foi digitado Docs Examples, e os botões Cancelar e Mover" width="420px" /></div>

- O nome de um grupo pode ter até 30 caracteres e não pode conter `/`. Se ele só difere do de um grupo existente em maiúsculas e minúsculas, os modelos entram nesse grupo, com a grafia que ele já tem.
- Você precisa de Editar em cada modelo. Os que você não pode editar ficam onde estão, e o resultado diz quantos foram: “N modelo(s) não foram movidos porque você não pode editá-los.”
- Quando todos os modelos marcados já estão em um mesmo grupo, ele vem pré-selecionado.

### Trabalhar com a lista agrupada

- Os grupos aparecem em ordem alfabética, com **Sem grupo** no fim. Cada cabeçalho mostra o nome do grupo e o número de modelos, por exemplo **Docs Examples (1)**. Clique nele para recolher ou expandir o grupo; este navegador lembra quais você recolheu. O cabeçalho fica no alto da lista enquanto você rola os modelos do grupo.
- O campo de busca também procura no nome dos grupos: digite o nome de um para listar todos os modelos dele. Durante a busca, todos os grupos ficam expandidos.
- Ordenar por uma coluna ordena os modelos dentro de cada grupo.
- Recolher um grupo desmarca os modelos dele. Assim, nenhuma ação atinge modelos que você não está vendo.

### Renomear ou desfazer um grupo

Os administradores veem **⋯** (**Ações do grupo**) ao lado do cabeçalho de cada grupo, com:

- **Renomear grupo**: digite o novo **Nome do grupo**. Se for o nome de outro grupo, os dois se juntam.
- **Desfazer grupo**: depois da confirmação “Os N modelo(s) de “*group*” passarão para “Sem grupo”. Os modelos, as permissões e os relatórios que os usam não são alterados.”, os modelos vão para **Sem grupo** e o grupo desaparece.

<div align="left"><img src="./images/model-groups-group-actions.png" alt="Lista Modelos filtrada por Docs Examples: o cabeçalho do grupo Docs Examples (1) com o menu Ações do grupo aberto, mostrando Renomear grupo e Desfazer grupo, acima do modelo Docs Query Editor Example" width="100%" /></div>

Só administradores podem renomear ou desfazer grupos, porque as duas ações alteram todos os modelos do grupo, inclusive os que outros usuários não podem editar.

### Grupos em outros lugares

- **Criar cópia** põe a cópia no mesmo grupo do original.
- **Baixar** grava o grupo de cada modelo no arquivo ZIP. **Carregar** põe um modelo novo no grupo indicado no arquivo e, se já houver um grupo com esse nome, usa a grafia dele. Um modelo que substitui outro fica no grupo que tem neste servidor.
- Nas permissões de modelos de um usuário ou de uma função, em **Usuários**, os modelos aparecem nos mesmos grupos. Marcar a linha de um grupo marca, uma única vez, todos os modelos dele que você pode alterar: os que entrarem no grupo mais tarde não recebem a permissão.

## Excluir um modelo

**Excluir** move o modelo para a Lixeira. Você pode excluir um modelo pelo menu de ações, vários pela lista ou em **Modelos que nenhum relatório usa**, na [verificação de linhagem](/documentation/Lineage/Lineage-Check/). Os relatórios que usam o modelo param de funcionar até que ele seja restaurado ou que eles passem a apontar para outro modelo.

1. **O Datafor verifica o que depende do modelo.** A confirmação lista os relatórios, os relatórios paginados e as métricas que o usam, para você saber o que vai parar de funcionar. Veja [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/).
2. **Relatórios que você não pode ver bloqueiam a exclusão.** Se um relatório a que você não tem acesso, por exemplo um que está na pasta **Pessoal** de outro usuário, ainda usa o modelo, o Datafor não o exclui e mostra **Este modelo não pode ser excluído**: “Relatórios aos quais você não tem acesso ainda usam *model*, por isso não pode ser excluído. Entre em contato com um administrador.” Se você selecionou vários modelos, a mensagem diz quais foram bloqueados.
3. **Administradores veem todos os relatórios**; por isso, a verificação nunca os bloqueia. No lugar do bloqueio, a confirmação lista todos os relatórios afetados.

A regra existe porque a Lixeira lista só os itens que a própria pessoa excluiu: o dono de um relatório oculto não conseguiria restaurar o modelo, e ninguém veria que o relatório deixou de funcionar. Um administrador pode excluir o modelo depois de revisar a lista completa ou pedir antes aos donos dos relatórios que os mudem para outro modelo.

Se um modelo foi excluído por engano, restaure-o na **Lixeira** com a conta que o excluiu. Para achar os relatórios que ainda apontam para um modelo excluído, use **Relatórios com problemas** na [verificação de linhagem](/documentation/Lineage/Lineage-Check/), que informa o modelo excluído de cada relatório.

## Carregar e baixar

**Baixar** cria um só arquivo ZIP com os modelos selecionados. Ele contém cada modelo com a ligação à fonte de dados e as configurações de segurança de dados e de cache.

Para importar, clique em **Carregar**, escolha o arquivo ZIP em **Selecione o arquivo para upload** e clique em **Salvar**.

- Você precisa de permissão para enviar conteúdo; sem ela, a operação falha com “User is not authorized to perform this operation”.
- Um modelo cujo ID já existe é substituído e mantém as permissões atuais.
- Cada modelo mantém o nome da fonte de dados gravado no arquivo. Se a conexão tem outro nome neste servidor, use depois **Alterar fonte de dados**.
- Modelos novos entram no grupo gravado no arquivo; os substituídos ficam no grupo atual. Veja [Grupos em outros lugares](#groups-in-other-places).
- Um modelo do arquivo com **Aplicar segurança de dados** desativada é recusado com “Connection MANAGE permission is required to disable data policies”, a menos que você possa gerenciar aquela fonte de dados.
- Desde a versão 10.03, é recusado um modelo em que uma mesma tabela tem várias dimensões, e a mensagem cita a tabela e as dimensões. O modelador nunca cria um modelo assim; ele vem de um XML escrito à mão ou gerado. Antes da versão 10.03, só a última dessas dimensões ficava ligada às medidas: as outras listavam os membros, mas mostravam medidas vazias, sem nenhum erro. Dê a cada dimensão uma tabela própria, ou a mesma tabela adicionada de novo com outro alias, e carregue o modelo outra vez.
- Confira em **Permissões** as permissões dos modelos carregados.

## Regras de permissão desde a versão 10.00

- **Leitura na fonte de dados.** Salvar um modelo novo, copiar um modelo e trocar a fonte de dados de um modelo exigem Leitura nessa fonte. Sem ela, o Datafor recusa com “Connection READ permission is required: *data source*”. Os administradores não estão sujeitos a essa regra.
- **Excluir exige Excluir.** A permissão Editar, sozinha, não permite mais excluir um modelo. Quando um modelo não pode ser excluído, o erro diz qual é, por exemplo `Delete Denied: <model ID>`, e ele continua na lista.
- **Modelos criados pela API.** Um modelo criado pela API sem permissões na requisição só é visível para quem o criou, com Controle total. Ele não herda mais as permissões da pasta de modelos.
- **Conceder acesso ao modelo não basta.** Depois que você salva as permissões, **Permissões salvas** lista os usuários e as funções que também precisam de Leitura na fonte de dados do modelo: “Os usuários e funções a seguir também precisam de permissão de leitura nestas fontes de dados; caso contrário, não poderão usar os modelos concedidos”. Conceda-a na lista **Fontes de dados**.
- **Índice de conhecimento.** Com **Construir automaticamente o índice de conhecimento** ativo (em **Configurações › Agente de IA › Índices de conhecimento**) e a IA ativada, o Datafor cria ou atualiza em segundo plano o índice de um modelo quando ele é salvo, copiado ou carregado.
- **O ID do modelo é permanente.** Ele é definido no primeiro salvamento (“Este ID não pode ser alterado posteriormente”). **Renomear** e **Criar cópia** não o mudam; uma cópia recebe um ID próprio.

## Veja também

- [Visão geral do modelo de análise](/documentation/Model/Analysis-Model-Overview/)
- [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
- [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/)
- [Segurança de dados](/documentation/Datasource/Data-Security/)
