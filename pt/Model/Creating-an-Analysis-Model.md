---
source: fabc81256f
title: Criar um modelo de análise
description: Crie um modelo de análise passo a passo, da escolha da fonte de dados e das tabelas até os relacionamentos, o modelo semântico e o salvamento.
---

# Criar um modelo de análise

Antes de começar, confira se você tem permissão para criar modelos de análise e a permissão **Leitura** na fonte de dados que vai usar. Sem ela, não é possível salvar um modelo novo nem trocar a fonte de dados de um modelo (os administradores não estão sujeitos a essa regra).

## 1. Iniciar o modelo

Abra **Dados > Modelos** e clique em **Novo**. As outras ações dessa página, como carregar, copiar e compartilhar modelos, estão em [Gerenciar modelos de análise](/documentation/Model/Managing-Analysis-Models/).

<div align="left"><img src="./images/analysis-model-list.png" alt="Cabeçalho da página Modelos com os botões Novo e Carregar" width="545px" /></div>

O modelo novo abre sem tabelas. Selecione **Fonte de dados** e **Esquema** no painel de dados ou clique em **Escolher fonte de dados** na tela do modelo.

<div align="left"><img src="./images/analysis-model-empty-designer.png" alt="Modelador vazio: Fonte de dados e Esquema sem seleção, a mensagem Este modelo ainda não tem tabelas na tela, com o botão Escolher fonte de dados, e Dimensões e Métricas vazias" width="100%" /></div>

## 2. Adicionar tabelas

Localize a tabela no painel de dados e adicione-a de uma destas formas:

- Clique no controle de adicionar ao lado da tabela.
- Clique duas vezes na tabela.
- Arraste a tabela para a tela do modelo.

Cada tabela adicionada gera, de início:

- Uma **dimensão** com os campos da tabela como atributos.
- Um **grupo de medidas** com os campos numéricos adequados como medidas de soma e a medida **Fact Count**.

Chaves primárias, chaves estrangeiras e campos numéricos que parecem identificadores não viram medidas de soma automaticamente. Os objetos gerados são um ponto de partida: remova os que não combinam com o papel da tabela no negócio.

Às vezes a tabela precisa de preparo antes de entrar no modelo: retirar pedidos cancelados, mudar o tipo de uma coluna, trazer uma coluna de outra tabela ou resumir tudo a uma linha por dia. Nesse caso, clique em **Nova consulta** na barra de ferramentas. O [Editor de consultas](/documentation/Model/Query-Editor/) adiciona o resultado como tabela do modelo, com a dimensão e o grupo de medidas gerados da mesma forma.

## 3. Criar os relacionamentos

Ligue as tabelas pelas chaves de negócio de fato. Marque **Os valores-chave são únicos** só quando a combinação de campos selecionada for única naquele lado do relacionamento.

Os detalhes estão em [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/).

## 4. Definir o modelo semântico

Na árvore **Modelo de análise** e no painel **Atributos**:

- Deixe os campos descritivos nas dimensões.
- Defina a agregação correta de cada medida.
- Adicione hierarquias só onde a ordem dos níveis tem um sentido claro para a análise.
- Acrescente descrições, aliases, papéis semânticos, unidades e configurações de tempo.
- Crie medidas calculadas quando o cálculo precisar ser reutilizado em vários relatórios.

## 5. Revisar e salvar

Se a barra na parte de baixo da tela do modelo estiver visível, abra a aba **Diagnóstico do modelo** e revise os resultados antes de salvar. A barra tem as abas **Diagnóstico do modelo** e **Vinculações de métricas** e também **Questionário de negócio**, se você tem **Editar** no modelo e acesso à IA. Sem o questionário, a barra fica oculta quando o modelo não tem problemas de diagnóstico, nem medidas vinculadas, nem medidas visíveis sem vinculação.

- Avisos e dicas não impedem o salvamento.
- Com erros, você precisa escolher entre voltar ao modelo e continuar salvando.
- Depois do diagnóstico no navegador, o servidor também verifica o modelo.
- Um modelo sem tabelas não pode ser salvo.

Continuar apesar de um erro de diagnóstico pode salvar um modelo incompleto ou inconsistente. Sempre que possível, resolva os erros de estrutura e de referência.

Clique em **Salvar**. Na primeira vez, informe o **Nome do modelo de análise**. O nome digitado também preenche o **ID do modelo de análise**, e a caixa de diálogo avisa: “ID do modelo de análise: … Este ID não pode ser alterado posteriormente”. Para usar outro ID, clique em **Modificar** nesse aviso. O ID precisa ser único; **Salvar** fica indisponível enquanto o ID estiver vazio, em verificação ou já em uso.

<div align="left"><img src="./images/analysis-model-first-save-id-notice.png" alt="Caixa de diálogo do primeiro salvamento com o Nome do modelo de análise preenchido e o aviso de que o ID do modelo de análise não pode ser alterado depois de salvar, com o link Modificar" width="520px" /></div>

Para criar um modelo separado em vez de alterar o atual, use **Salvar como**.

Se o seu acesso ao modelo é só de leitura, **Salvar** fica indisponível, com a dica “Você tem apenas acesso de leitura a este modelo; não é possível salvar as alterações.” **Salvar como** continua funcionando e cria uma cópia sua.

## 6. Segurança de dados e cache

Depois do primeiro salvamento, o botão de engrenagem na barra de ferramentas abre **Configuração de segurança de dados**. As alterações são salvas assim que você clica em **OK**.

| Configuração | O que faz |
| --- | --- |
| **Aplicar segurança de dados** | Aplica às consultas deste modelo a segurança configurada na fonte de dados (políticas de linha e de objeto). Vem ativada. Veja [Segurança de dados](/documentation/Datasource/Data-Security/). |
| **Expiração do cache** | Por quanto tempo, em segundos, os resultados das consultas deste modelo ficam em cache. Os modelos novos começam com o valor de **Configurações › Geral › Configuração do sistema › Expiração de cache padrão dos modelos**; `0` desliga o cache, e toda consulta vai ao banco de dados. |

## Veja também

- [Visão geral do modelo de análise](/documentation/Model/Analysis-Model-Overview/)
- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
