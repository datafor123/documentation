---
source: 61dd2b21ce
title: Lista de controle de acesso (ACL)
description: Conceda Leitura, Editar, Excluir ou Controle total em fontes de dados, modelos, relatórios e pastas a usuários, funções e tipos de usuário, e veja que acesso ainda falta a quem recebeu a permissão.
---
# Lista de controle de acesso (ACL)

A **ACL (lista de controle de acesso)** define quais usuários, funções e tipos de usuário podem ler, editar ou excluir relatórios, fontes de dados, modelos e pastas.

Para entender como os tipos de usuário, as funções de negócio, as ACLs, a RLS e a OLS se combinam, leia [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/). Uma permissão na ACL não substitui as políticas de dados. E uma permissão desmarcada não é uma negação: ela não anula outra concessão que se aplique à mesma pessoa.

## 1. O que é a ACL

A ACL é a lista de quem pode fazer o quê em cada recurso. No Datafor, os recursos são as fontes de dados, os modelos, os relatórios e as pastas, e quem define as permissões deles são os administradores e os usuários com **Controle total** sobre o recurso. Os níveis são:

- **Leitura**: ver o conteúdo do recurso.
- **Editar**: modificar o recurso. Não permite excluí-lo.
- **Excluir**: excluir o recurso (enviá-lo para a Lixeira), além de ler e editar.
- **Controle total**: tudo o que se pode fazer com o recurso, inclusive gerenciar as permissões de outros usuários e funções.

Para excluir um relatório, uma pasta ou um modelo de análise é preciso ter **Excluir** ou **Controle total**. A permissão pode ter sido concedida ao usuário, a uma das funções dele, ao tipo de usuário ou a Authenticated, diretamente ou por herança da pasta. Ter **Editar** em uma pasta não dá direito a excluir os relatórios que estão nela. Quando se excluem vários relatórios ou pastas de uma vez e falta a permissão Excluir em um deles, nenhum é excluído. Veja [Excluir exige a permissão Excluir ou Controle total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control).

## 2. Autorizar usuários e funções

O acesso pode ser concedido a usuários, a funções de negócio (todos os membros recebem a permissão) e a tipos de usuário.

### 2.1 Conceder permissões

As permissões de um recurso (relatório, fonte de dados, modelo) são concedidas a usuários, funções ou tipos de usuário. Um relatório ou uma subpasta com **Herdar do pai** ativado usa as permissões da pasta acima e não precisa de permissões próprias (veja [Herança de permissões](#_4-permission-inheritance)). Siga estas etapas:

1. Em **Público**, ou em outra pasta que você gerencia, abra o menu da linha do relatório ou da pasta e clique em **Permissões**.

   <div align="left"><img src="./images/acl-row-menu-permissions.png" alt="Menu de ações de um relatório em Público, com Permissões em destaque" width="520px" /></div>

2. Em **Adicionar objetos autorizados**, pesquise usuários, funções ou tipos de usuário; para restringir os resultados, use **Usuários**, **Funções** ou **Tipo de usuário**. Marque quem vai receber o acesso, escolha a **Permissão inicial** e clique em **Adicionar**. Quem já está na lista aparece como **Adicionado**.

   <div align="left"><img src="./images/acl-add-principals-user-type.png" alt="Adicionar objetos autorizados filtrado por tipo de usuário, com a permissão inicial Leitura e o botão Adicionar; Administrador aparece como Adicionado" width="684px" /></div>

3. Em **Objetos autorizados**, defina **Leitura**, **Editar**, **Excluir** e **Controle total** em cada linha. Para mudar várias linhas de uma vez, selecione-as, escolha um nível em **Autorização em lote** e clique em **Aplicar**. Para retirar uma concessão, use **Excluir** na linha ou **Remover selecionados**. As linhas marcadas como **Bloqueado**, como a do tipo de usuário Administrador, não podem ser alteradas.

   <div align="left"><img src="./images/acl-permissions-dialog.png" alt="Janela de permissões com Herdar do pai, Adicionar objetos autorizados e a lista de objetos autorizados com Leitura, Editar, Excluir e Controle total" width="90%" /></div>

4. Clique em **Salvar**.

5. Se aparecer o aviso **Permissões salvas**, algum dos usuários ou funções que você autorizou não tem **Leitura** naquilo de que o conteúdo depende: a fonte de dados de um modelo, ou os modelos e as fontes de dados que um relatório ou os relatórios de uma pasta usam. Conceda esse acesso nas listas **Modelos** e **Fontes de dados** e clique em **Entendi**. O aviso não altera nenhuma permissão. A mesma verificação é feita em **Permissões de modelo** e **Permissões de arquivo**, nas abas **Usuários** e **Funções** da página **Usuários**. Veja [Verificar o que ainda falta a quem recebeu acesso](/documentation/System/Permission-Evaluation-Overview/#check-what-grantees-still-need).

### 2.2 Permissões por tipo de usuário

O Datafor tem três tipos de usuário (veja [Usuários e tipos de usuário](/documentation/System/Users/)):

- **Leitor**: vê o conteúdo a que recebeu acesso, mas não cria nem modifica nada.
- **Criador**: cria relatórios, modelos e outros conteúdos, e edita o que é seu ou o que lhe foi concedido.
- **Administrador**: tem controle total sobre todos os recursos, inclusive o gerenciamento de permissões.

Uma permissão concedida a um tipo de usuário vale para todos os usuários desse tipo. Por exemplo, com **Leitura** em uma pasta concedida a **Leitor**, todos os leitores podem abri-la. Ao tipo **Leitor** e aos usuários desse tipo só se pode conceder **Leitura**.


## 3. Permissões em pastas e relatórios

Nem toda pasta pode ser compartilhada:

- **Pastas privadas**: os relatórios e as pastas guardados em pastas privadas não podem ser compartilhados com outros usuários ou funções.
- **Pastas públicas**: só os relatórios e as subpastas que estão em pastas públicas podem ser liberados para outros usuários ou funções.

## 4. Herança de permissões

Relatórios e subpastas com **Herdar do pai** ativado usam a ACL efetiva da pasta superior. Se ela também herda, vale a ACL do nível superior mais próximo que não herda. Quando a herança é desativada, passam a valer as entradas do próprio recurso; isso não acrescenta uma negação local às concessões da pasta superior. Uma mudança na pasta afeta os itens que continuam herdando, e não os que têm ACL própria.

Ativar **Herdar do pai** apaga as entradas do próprio item. Antes disso, o Datafor pede confirmação na janela **Herdar permissões do pai**: “Os objetos autorizados existentes neste nó serão removidos.” Clique em **Continuar herança** e depois em **Salvar**; o item é salvo sem nenhuma entrada própria. Para voltar a ter permissões próprias, desative **Herdar do pai** e adicione as entradas de novo.

Sobre a combinação das concessões, as verificações feitas nas pastas e as exceções para proprietários e administradores, veja [ACLs de arquivos e pastas](/documentation/System/Permission-Evaluation-Overview/#_2-file-and-folder-acls-grants-and-inheritance).

<div align="left"><img src="./images/acl-inherit-parent-confirm.png" alt="Confirmação de Herdar permissões do pai, com os botões Cancelar e Continuar herança" width="440px" /></div>

## 5. Consultar as permissões

Na página **Usuários**, na aba **Usuários**, **Funções** ou **Tipo de usuário**, abra o menu de uma linha e clique em **Detalhes** para ver a que aquele usuário, função ou tipo de usuário tem acesso. **Detalhes** tem as abas **Informações pessoais**, **Permissões de arquivo**, **Permissões de modelo** e **Conexões**.

<div align="left"><img src="./images/user-type-row-menu-details.png" alt="Aba Tipo de usuário com o menu da linha Criador aberto: Permissões de arquivo, Permissões de modelo, Copiar permissões para e Detalhes" width="90%" /></div>

Cada aba de permissões lista os itens concedidos e os direitos sobre eles (Leitura, Editar, Excluir, Controle total).

<div align="left"><img src="./images/user-type-details-file-permissions.png" alt="Detalhes do tipo de usuário Criador, aba Permissões de arquivo, com Leitura em Público" width="80%" /></div>
