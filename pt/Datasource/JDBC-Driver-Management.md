---
source: 5e6985fc17
title: Gerenciar drivers JDBC
description: Como adicionar, atualizar e excluir os arquivos JAR dos drivers JDBC que o Datafor usa para se conectar aos bancos, em Configurações › Dados › Drivers de banco de dados.
---

# Gerenciar drivers JDBC

O Datafor mantém uma lista de drivers JDBC para que cada conexão use a versão compatível com o servidor de banco de dados dela. Adicione um driver quando o banco exigir uma versão diferente das que estão na lista ou não tiver nenhum: os do **KingbaseES** e do **Dameng** não vêm com o Datafor. Os do Snowflake, BigQuery, Databricks e Azure SQL vêm, desde a versão 11.00.

Só administradores podem adicionar, atualizar ou excluir drivers. Os demais usuários escolhem entre os que estão na lista, em **Avançado › Driver** de cada conexão. Quando um tipo de banco não tem driver, o formulário da conexão avisa ao se abrir, e os administradores podem enviar um dali mesmo, com **Enviar um driver**.

## 1. Abrir a lista de drivers

Vá a **Configurações › Dados › Drivers de banco de dados**. A lista mostra:

| Coluna | Significado |
| --- | --- |
| **Nome** | Nome do driver na lista, por exemplo `mysql8`. Clique nele para editar o driver. |
| **Tipo de banco de dados** | O banco a que o driver se destina, pelo nome oficial, por exemplo **MySQL**, **PostgreSQL**, **SAP HANA**. |
| **Classe do driver** | Classe Java do driver JDBC, por exemplo `com.mysql.cj.jdbc.Driver`. |
| **Versão** | Versão do driver, lida do arquivo enviado. |
| **Arquivos JAR** | Os arquivos JAR do driver. |
| **Ações** | **Editar** e **Excluir**. |

O campo de busca acima da lista filtra por nome, tipo de banco, classe do driver, versão ou nome do arquivo. As colunas podem ser ordenadas.

![Lista de drivers de banco de dados](./images/settings-drivers.png)

## 2. Adicionar um driver

1. Clique em **Novo driver**.
2. Preencha a caixa de diálogo:

   | Campo | O que informar | Observações |
   | --- | --- | --- |
   | **Nome** | Um nome único para o driver na lista. | Se já estiver em uso, aparece “O nome do driver já existe”. |
   | **Tipo de banco de dados** | O banco a que o driver se destina. | Ao escolher o tipo, **Classe do driver** é preenchida com o valor padrão. |
   | **Classe do driver** | A classe Java do driver. | Altere se o seu JAR usar outra classe. |
   | **Arquivos JAR** | Clique em **escolher** e selecione um arquivo `.jar`. | Repita para cada JAR de que o driver precisa. |

3. Clique em **OK**. Aparece “Salvo”, e o driver entra na lista.

## 3. Atualizar um driver

1. Clique no **Nome** do driver ou escolha **Editar** no menu **Ações** dele.
2. Altere os campos, remova os arquivos JAR de que não precisa mais ou escolha novos.
3. Clique em **OK**.

## 4. Excluir um driver

O Datafor não verifica se alguma conexão ainda usa o driver. Antes de excluí-lo, abra cada conexão com aquele tipo de banco, confira **Avançado › Driver** e escolha outro driver nas que ainda o usam.

Depois, escolha **Excluir** no menu **Ações** do driver e confirme. O driver sai da lista e os arquivos JAR dele são removidos; não é possível desfazer.
