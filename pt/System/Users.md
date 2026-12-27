---
source: a086c82ba6
title: Usuários e tipos de usuário
description: Crie e importe usuários, escolha o tipo de usuário e as funções de negócio, desative contas, redefina senhas, exclua usuários e transfira os arquivos privados deles, e veja o que acontece depois de várias senhas erradas.
---

Os administradores criam os usuários e definem o **Tipo de usuário** de cada um. O tipo define as capacidades básicas da conta, não todo o acesso dela a recursos e dados.

Como os tipos de usuário, as funções de negócio, as ACLs de arquivos e pastas, a RLS e a OLS se combinam, inclusive em caso de conflito e para fins de auditoria, está em [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/).

---

## 1. Abrir o formulário de usuário

1. No menu lateral, clique em **Usuários**.
2. Na aba **Usuários**, clique em **+** (**Novo**) para criar um usuário. Para editar um existente, clique no nome de login dele na lista.

---

## 2. Preencher o formulário

O formulário tem três seções.

**Informações da conta**

- **Nome de login**: o nome único com que a pessoa entra. Não pode ser mudado depois que o usuário é criado.
- **Senha**: obrigatória ao criar um usuário. Na edição, o texto de ajuda abaixo do campo diz “Deixe em branco para manter a senha atual”; só digite algo para redefini-la.
- **Tipo de usuário**: obrigatório. Veja [Escolher o tipo de usuário](#_3-selecting-a-user-type).
- **E-mail**: obrigatório; usado nas notificações do sistema.
- **Ativado**: ligado por padrão. Desligue para desativar a conta sem excluí-la.

**Permissões**

- **Funções comerciais**: opcional. Veja [Atribuir funções de negócio](#_4-assigning-business-roles-optional).
- **Ativar AI Agent**: dá ao usuário acesso ao Agente de IA. O número de usuários ativos com esta chave ligada é limitado pela capacidade de **Usuários de IA** da licença; ao ligar para um usuário além do limite, aparece o erro “Limite de usuários de IA atingido”.

**Perfil**

- **Nome**, **Celular**, **Empresa**, **Departamento**, **Título**: opcionais.

---

## 3. Escolher o tipo de usuário

Escolha na lista **Tipo de usuário**:

<div align="left"><img src="./images/user-new-user-type-dropdown.png" alt="Lista Tipo de usuário no formulário de novo usuário, com Leitor, Criador e Administrador" width="70%" /></div>

| Tipo de usuário | O que pode fazer | Quem costuma ter |
|---|---|---|
| **Leitor** | Vê o conteúdo a que recebeu acesso: relatórios, painéis, arquivos e modelos compartilhados com ele. Não cria nem edita conteúdo. | Usuários de negócio, executivos |
| **Criador** | Cria conteúdo e edita o que é seu ou o que recebeu permissão para editar; as ACLs dos recursos compartilhados e a segurança de dados continuam valendo. | Analistas de dados, quem monta relatórios |
| **Administrador** | Tem todas as permissões de administração do sistema, inclusive usuários, permissões e configurações. | Administradores de TI, operadores do sistema |

A aba **Tipo de usuário**, na página **Usuários**, lista os mesmos tipos e o que cada um pode fazer. Um administrador pode mudar o tipo de um usuário a qualquer momento, editando o usuário.

---

## 4. Atribuir funções de negócio (opcional)

- As **funções de negócio** reúnem usuários em públicos do negócio. Para definir o acesso, cite essas funções nas ACLs dos recursos e nas políticas de segurança de dados.
- Todas as funções que se aplicam ao caso entram na avaliação. Acrescentar uma função pode ampliar o acesso, e uma função restritiva não nega automaticamente o que outra concede. Veja a [referência de conflitos](/documentation/System/Permission-Evaluation-Overview/#_5-conflict-reference).

---

## 5. Salvar

Clique em **Enviar** para salvar.

---

## 6. Redefinir uma senha

Os administradores redefinem a senha de outro usuário no formulário dele. Para mudar a sua própria senha, use **Alterar senha** na página [Minha conta](/documentation/Console/My-Account/).

1. No menu lateral, clique em **Usuários**.

   <div align="left"><img src="./images/users-nav-entry.png" alt="Item Usuários na seção Sistema do menu lateral" width="200px" /></div>

2. Na aba **Usuários**, clique no nome de login do usuário cuja senha você quer redefinir.

   <div align="left"><img src="./images/users-list-login-name.png" alt="Lista de usuários com o nome de login admin como link" width="692px" /></div>

3. No formulário **Editar usuário**, digite a nova senha em **Senha**. O campo aparece vazio, com o texto de ajuda “Deixe em branco para manter a senha atual”; se você só vai mudar outros campos, deixe-o assim.

   <div align="left"><img src="./images/user-edit-password-field.png" alt="Formulário de edição de usuário com o campo Senha vazio e o texto Deixe em branco para manter a senha atual" width="70%" /></div>

4. Clique em **Enviar**.

---

## 7. Importar e exportar usuários

**Exportar usuários**, na aba **Usuários**, baixa o arquivo `user.xlsx` com uma linha por usuário: os marcados ou, se nenhum estiver marcado, os que a lista mostra no momento, conforme o termo pesquisado e **Somente ativos**. As colunas são `username`, `password`, `company`, `dept`, `title`, `name`, `dob`, `mobile`, `email`, `enabled`, `ai_enabled`, `description`, `usertype`, `roles`, `create_time` e `update_time`. A coluna `password` sempre vem vazia na exportação.

Para importar, clique em **Importar usuários**. **Baixar modelo**, na janela, traz um arquivo vazio com as colunas que a importação lê; um arquivo exportado também serve. Escolha o **Modo de importação**, solte um arquivo `.xls` ou `.xlsx` e clique em **Importar usuários**.

<div align="left"><img src="./images/user-import-dialog.png" alt="Janela Importar usuários com os modos Adicionar novos usuários e ignorar os existentes e Adicionar novos usuários e atualizar os existentes, o link Baixar modelo e a área de envio" width="70%" /></div>

| Modo de importação | Nomes de login novos | Nomes de login que já existem |
| --- | --- | --- |
| **Adicionar novos usuários e ignorar os existentes** (padrão) | São criados | Ficam como estão (*Ignorado, nome de usuário já existente*) |
| **Adicionar novos usuários e atualizar os existentes** | São criados | São atualizados os campos de perfil preenchidos no arquivo que diferem da conta: nome, e-mail, empresa, departamento, título, data de nascimento, celular, descrição |

- Os nomes de login são comparados sem diferenciar maiúsculas de minúsculas.
- Um usuário novo precisa ter senha no arquivo. O arquivo inteiro é verificado antes: se algum usuário novo não tem senha, se falta o nome de login em alguma linha ou se duas linhas têm o mesmo nome de login, **nada** é importado, e a mensagem lista as linhas ou os usuários a corrigir.
- Uma atualização nunca muda senhas, tipos de usuário, funções, **Ativado** nem **Ativar AI Agent**. Mude esses dados no formulário do usuário ou com as ações em lote da lista.
- Cada usuário novo ocupa uma licença. Uma linha que ultrapasse o limite falha sozinha; as anteriores continuam importadas.
- Se o e-mail já pertence a outra conta, aquela linha falha (*O e-mail já pertence a outra conta*).

Depois da importação, a janela mostra um resumo, *Criados: 12, atualizados: 3, ignorados: 40, falhas: 1*, e o resultado de cada linha com o número dela: **Criado**, **Atualizado:** com os campos alterados, **Ignorado** ou o motivo da falha. A importação fica no [registro de auditoria](/documentation/System/Audit-Log/) como **Importar usuários**, com os quatro totais.

---

## 8. Desativar contas

Desligue **Ativado** no formulário do usuário, ou selecione vários usuários e use a ação em lote na barra de ferramentas da lista. **Somente ativos**, acima da lista, esconde as contas desativadas.

- Uma conta desativada perde a sessão na requisição seguinte: uma aba aberta no navegador, um relatório incorporado ou um cliente da API para de funcionar na hora, sem esperar que a sessão expire. O mesmo acontece com uma conta excluída.
- Contas desativadas não ocupam licença; desativar é, portanto, o jeito de liberar uma. Ativar a conta volta a ocupar uma licença. Quando não há nenhuma livre, a lista diz o motivo: *Não há vagas de criador disponíveis*, *Não há vagas de leitor nem vagas de criador disponíveis* (os leitores podem usar as de Criador que estejam livres) ou *Não é possível adicionar vagas durante o período de tolerância da licença*. Uma ação em lote informa *8 com sucesso, 2 com falha*. Veja [Licenças de usuário e recursos](/documentation/System/License/#_5-seats-and-features).
- Uma conta desativada conserva os arquivos privados. Para passá-los a um colega, veja [Transferir o conteúdo de um usuário desativado](#handing-over-content-of-a-disabled-user).

---

## 9. Excluir usuários e transferir o conteúdo privado

Os administradores não podem abrir as pastas em **Pessoal** de outros usuários. O destino do que um usuário guardou ali é decidido quando a conta é excluída ou, em uma conta desativada, com **Transferir conteúdo privado**.

### Excluir um usuário

Clique em **Excluir** no menu da linha do usuário, ou selecione vários e use **Exclusão em lote**. A conta `admin` não pode ser excluída. A exclusão de uma conta não pode ser desfeita.

Se houver arquivos na pasta privada do usuário, a confirmação pergunta o que fazer com eles (*… tem n arquivos na pasta privada. O que fazer com eles?*):

<div align="left"><img src="./images/users-delete-private-files.png" alt="Confirmação de exclusão definitiva de demo, que tem 15 arquivos na pasta privada: transferir para admin, movendo-os para uma pasta chamada De demo na pasta privada dele, com as permissões, ou excluir também, enviando-os para a sua lixeira, de onde podem ser restaurados" width="520px" /></div>

| Opção | O que acontece |
| --- | --- |
| **Transferir para** um usuário (padrão: você) | Tudo o que está na pasta privada, exceto a Lixeira do próprio usuário, vai para uma pasta nova na pasta privada do destinatário, chamada *De demo* (o nome é escrito no idioma da sua interface). O destinatário passa a ser o proprietário e assume as permissões do usuário excluído nesses arquivos. As permissões dadas a outras pessoas continuam, de modo que os relatórios que o usuário tinha compartilhado seguem abrindo para quem os lê. Com vários usuários, cada um ganha a sua pasta. |
| **Excluir também** | Os arquivos vão para a **sua** Lixeira, de onde você pode restaurá-los. |

O destinatário precisa ser um usuário ativo que não esteja sendo excluído no mesmo lote. Uma pasta privada sem arquivos é removida sem pergunta. Depois da exclusão, a pasta privada e a Lixeira do usuário são removidas definitivamente; uma conta criada mais tarde com o mesmo nome de login começa vazia.

### Transferir o conteúdo de um usuário desativado

Uma conta desativada conserva a pasta privada. Às vezes é preciso passar esse conteúdo a alguém, por exemplo quando a pessoa sai da empresa, mas a conta precisa ficar para fins de auditoria. Nesse caso, abra o menu da linha do usuário › **Transferir conteúdo privado**, escolha o **Destinatário** e clique em **Transferir**. Os arquivos são movidos como descrito acima, e a conta fica como está. A ação só é oferecida para usuários desativados, porque um usuário ativo cuida da própria pasta. Se a pasta estiver vazia, o Datafor avisa em vez de abrir a janela.

As exclusões e transferências ficam no [registro de auditoria](/documentation/System/Audit-Log/), como **Excluir usuário** e **Transferir conteúdo privado**, com o destinatário, o número de arquivos e a pasta nova.

---

## 10. Senhas erradas

Depois de 10 senhas erradas para a mesma conta em 15 minutos, a página de login recusa essa conta por 15 minutos, mesmo com a senha certa: *Too many failed sign-in attempts. The account is locked for now; try again in … minutes*. As outras contas não são afetadas, e tentar de novo durante o bloqueio não o prolonga. Um login bem-sucedido zera a contagem; reiniciar o servidor retira todos os bloqueios.

As tentativas ficam no registro de auditoria como logins com falha; as feitas durante o bloqueio trazem o motivo **Conta bloqueada**. Redefinir a senha não retira o bloqueio: é preciso esperar ou reiniciar o servidor. O bloqueio vale para a página de login, não para a autenticação Basic nas chamadas à API.
