---
source: f1f03f9b6d
title: Dicionário de dados
description: Associe códigos gravados no banco a nomes de exibição com um dicionário baseado em SQL e aplique-o a um atributo como formatador de membro.
---


# Dicionário de dados

Um dicionário de dados associa as chaves gravadas no banco, como IDs de produto ou códigos de status, ao texto que os relatórios mostram no lugar delas. Ele é definido por uma consulta SQL: a primeira coluna é a chave, e a segunda, o valor de exibição.

Use um dicionário quando o texto de exibição não está na tabela do próprio atributo, por exemplo quando fica em outra tabela ou em outra fonte de dados. Se o texto está na mesma tabela, defina o **Campo de legenda** do atributo; nesse caso, o dicionário não é necessário.

## Criar um dicionário

Os dicionários ficam em **Ferramentas › Dicionário**, disponível para usuários com a permissão **Criar conteúdo** (não existe na edição Community).

1. Clique em **+** (**Novo**).

   <div align="left"><img src="./images/dictionary-panel.png" alt="Página Ferramentas › Dicionário com o botão Novo e uma lista vazia" width="100%" /></div>

2. Preencha a caixa de diálogo:

   | Campo | O que informar |
   | --- | --- |
   | **Nome do dicionário** | Um nome único. Não pode ser mudado depois. |
   | **Conexão ou conjunto de dados** | A fonte de dados em que o SQL roda. |
   | **SQL** | Uma consulta que retorna duas colunas: primeiro a chave, depois o valor de exibição, por exemplo `select product_id, product_name from product`. As demais colunas são ignoradas. Precisa ser uma única instrução `SELECT` somente leitura; qualquer outra coisa é recusada ao salvar. |
   | **Tempo de cache (segundos)** | Por quantos segundos os valores ficam em cache. Vazio, 0 ou um valor negativo mantém o cache por 1 dia (86.400 segundos), embora a dica do campo diga que vazio nunca expira. |
   | **Valor padrão** | O texto mostrado para os membros cuja chave não está no dicionário. |

3. Clique em **Pré-visualizar** para conferir o resultado. A prévia mostra os primeiros 1.000 registros e avisa “São necessárias duas colunas de dados” se a consulta retornar menos de duas colunas.

   <div align="left"><img src="./images/dictionary-new-dialog-preview.png" alt="Janela de novo dicionário com Nome do dicionário, Conexão ou conjunto de dados, SQL, Tempo de cache, Valor padrão e a prévia dos primeiros 1000 registros" width="80%" /></div>

4. Clique em **Salvar**.

Para mudar um dicionário, clique no nome dele ou escolha **Editar** no menu da linha. No mesmo menu, **Excluir** o remove; antes, confira se nenhum modelo o usa como formatador de membro.

## Aplicar um dicionário a um atributo

1. Abra o modelo de análise e selecione o atributo que contém as chaves, por exemplo `product_id`.
2. No painel **Atributos**, expanda **Avançado** e clique em **Formatador de membro**.
3. Em **Tipo**, selecione **Dicionário** e, em **Dicionário**, escolha o dicionário.

   <div align="left"><img src="./images/1740468229235.png" alt="Janela Formatador de membro com Tipo definido como Dicionário e um dicionário selecionado" width="72%" /></div>

4. Clique em **OK** e salve o modelo.

Os relatórios que usam o atributo passam a mostrar os valores do dicionário no lugar das chaves:

<div align="left"><img src="./images/1740468477357.png" alt="Tabela que mostra os nomes dos produtos no campo product_id" width="67%" /></div>

Para os outros tipos de formatador de membro, veja [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).
