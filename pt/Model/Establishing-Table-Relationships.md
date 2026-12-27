---
source: b5c37525c4
title: Criar relacionamentos entre tabelas
description: Una as tabelas de um modelo de análise com as chaves, o tipo de junção e a cardinalidade corretos, inclusive com chaves compostas.
---

# Criar relacionamentos entre tabelas

Os relacionamentos dizem ao Datafor como unir as tabelas quando uma consulta usa campos de mais de uma. Uma chave ou um tipo de junção errado pode eliminar linhas válidas; uma cardinalidade errada pode multiplicar linhas e inflar os totais.

## Criar um relacionamento

1. No menu de uma tabela, escolha **Associar a**.
2. Selecione a outra tabela.
3. Escolha o tipo de junção.
4. Selecione o campo que corresponde em cada lado.
5. Se a chave é composta, clique em **Campo** e adicione todos os pares de campos necessários.
6. Ative **Os valores-chave são únicos** em cada lado somente quando a combinação de chaves daquele lado for única.
7. Confirme o relacionamento e confira a linha que aparece na tela do modelo.

<div align="left"><img src="./images/analysis-model-relationship-editor.png" alt="Editor de relacionamento com o tipo de junção, as opções de valores únicos e os pares de campos" width="80%" /></div>

## Escolher o tipo de junção

Os tipos disponíveis dependem da fonte de dados. Se a conexão aceitar, o modelador pode oferecer:

| Junção | Quando usar |
| --- | --- |
| **Junção interna** | Só devem voltar as linhas com correspondência dos dois lados. |
| **Junção à esquerda** | Todas as linhas da tabela esquerda devem permanecer, mesmo sem correspondência à direita. |
| **Junção à direita** | Todas as linhas da tabela direita devem permanecer, mesmo sem correspondência à esquerda. |
| **Junção completa** | As linhas dos dois lados devem permanecer, mesmo quando um deles não tem correspondência. |

Escolha a ordem das tabelas e o tipo de junção pelo resultado que a consulta precisa dar, e não só pela direção da chave estrangeira no banco.

Quando você escolhe as chaves, o Datafor conta as linhas sem par e avisa na própria janela se a junção vai perdê-las, por exemplo *128 linhas de "sales" não têm correspondência em "customer" e não aparecerão nos relatórios com esta junção. Mudar para Junção à esquerda*. Clique na junção sugerida para manter as linhas. Só ignore o aviso se essas linhas realmente não devem entrar nos relatórios, como pedidos de teste.

## Definir a cardinalidade correta

A linha do relacionamento recebe os rótulos **1** e **N** a partir das duas opções de valores únicos:

- Com **Os valores-chave são únicos** ativado, o lado é marcado com **1**.
- Com **Os valores-chave são únicos** desativado, o lado é marcado com **N**.

Uma chave de cliente única, por exemplo, unida a uma tabela de vendas em que ela se repete, forma um relacionamento 1:N.

O modelador pode verificar se a combinação de campos é única nos dados de origem atuais. Trate um aviso ou um resultado inconclusivo como sinal de que é preciso investigar; ele nem sempre impede você de confirmar o relacionamento.

## Chaves compostas

Use vários pares de campos quando a chave de negócio só é única como combinação. Mantenha os campos na mesma ordem lógica dos dois lados. Não deixe de fora campos de locatário, organização, data ou versão que façam parte da chave real.

Entre dois aliases de tabela existe um único registro de relacionamento. Coloque nele todos os pares de campos necessários, em vez de criar vários relacionamentos para o mesmo par de aliases, e verifique se a combinação completa é única. Cada par aparece como uma linha na tela do modelo: excluir uma linha remove aquele par de campos, e excluir a última remove o relacionamento. Um par preenchido pela metade não é mantido; por isso, revise todos os pares depois de editar.

## Editar ou excluir um relacionamento

Selecione um relacionamento para mudar o tipo de junção, as chaves ou as opções de valores únicos. Para excluí-lo, use o menu de contexto.

A exclusão vale na hora e não pede confirmação.

Depois de qualquer mudança em um relacionamento, abra **Diagnóstico do modelo** e procure:

- Tabelas ou campos ausentes.
- Dimensões ou grupos de medidas desconectados.
- Ciclos inesperados. Em modelos com várias tabelas fato, examine você mesmo os caminhos de junção concorrentes, ainda que nenhum aviso de ciclo apareça.
- Grupos de medidas que ficaram sem caminho até as dimensões.
- Medidas calculadas que fazem referência a medidas inexistentes.

## Verificações práticas

- Os campos de junção precisam representar o mesmo valor de negócio e ter tipos compatíveis na origem.
- Com uma junção externa, valide tanto os registros com correspondência quanto os sem.
- Evite relacionamentos N:N diretos, a menos que sejam intencionais e testados. Se a associação precisa de granularidade ou de atributos próprios, use uma tabela ponte.
- Antes de publicar o modelo, compare totais representativos com uma consulta confiável.

## Veja também

- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
