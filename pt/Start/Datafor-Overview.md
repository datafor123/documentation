---
source: 8980140794
title: Visão geral do Datafor
description: O que é o Datafor, onde fica cada parte dele no console e por qual página começar, conforme a sua tarefa.
---

# Visão geral do Datafor

O Datafor é uma plataforma de business intelligence e análise incorporada. Você conecta bancos de dados ou arquivos e descreve os dados uma única vez, em um modelo de análise: relacionamentos, hierarquias, medidas e cálculos. A partir desse modelo, monta painéis e relatórios, faz perguntas com as suas palavras ao Agente de IA ou incorpora relatórios à sua própria aplicação. As permissões são definidas por usuário e por função: quem pode abrir cada conteúdo e quais linhas e colunas cada pessoa pode consultar.

## Onde fica cada coisa

Estas são as áreas do menu lateral do console:

| Área | O que se faz ali | Comece por |
| --- | --- | --- |
| **Início**, **Pessoal**, **Público**, **Favoritos**, **Recentes** | Abrir, organizar e compartilhar relatórios e outros conteúdos. | [Conhecer o console](/documentation/Console/Quick-Tour-of-the-Console/) |
| **Agente de IA** | Perguntar sobre um modelo com as suas palavras e receber gráficos, tabelas e conclusões. Não é obrigatório escolher o modelo: com **Modelo automático**, o próprio agente escolhe. Antes, um administrador precisa configurar o serviço de IA. | [Agente de IA](/documentation/AI-Agent/AI-Chat/), [Visão geral do Agente de IA](/documentation/AI-Agent/AI-Agent-Overview/) |
| **Fontes de dados** | Conectar bancos de dados e data warehouses ou importar arquivos Excel e CSV. | [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/), [Conjunto de dados de arquivo](/documentation/Datasource/File-Dataset/) |
| **Modelos** | Criar modelos de análise: tabelas, relacionamentos, hierarquias, medidas e medidas calculadas. | [Visão geral do modelo de análise](/documentation/Model/Analysis-Model-Overview/) |
| **Biblioteca de métricas** | Guardar a definição oficial de cada métrica de negócio, com responsável, sinônimos e certificação, e vinculá-la à medida que a calcula em cada modelo. | [Entender a biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/) |
| **Relatórios** | Montar painéis com gráficos, tabelas e filtros em uma tela livre, com filtro cruzado, detalhamento e drill-through. | [Conhecer o editor de relatórios](/documentation/Start/Basic-Operations-for-Report-Design/), [Escolher um gráfico](/documentation/Visualization/Choose-a-Chart/) |
| **Relatórios paginados** | Diagramar um relatório em páginas de papel, para imprimir, exportar para PDF e Excel e enviar por e-mail com agendamento: demonstrativos mensais, listagens longas, documentos assinados. São criados dentro de uma pasta, em **Novo › Relatório paginado** (plugin opcional). | [Entender os relatórios paginados](/documentation/Paginated-Reports/Understanding-Paginated-Reports/) |
| **Linhagem** | Ver quais relatórios usam quais modelos e fontes de dados, e o que deixaria de funcionar antes de alterar ou excluir um modelo, uma medida ou uma fonte de dados. | [Entender a linhagem](/documentation/Lineage/Understanding-Lineage/), [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/) |
| **Configurações** | Só para administradores: licença, e-mail, identidade visual, logon único, tokens de incorporação, drivers de banco de dados, mecanismo de consulta, **Agente de IA** (serviço de IA e índices de conhecimento) e backup. | [Visão geral das configurações](/documentation/System/Settings-Overview/) |

O acesso aos dados precisa ser configurado. Um usuário a quem nenhuma política de linha ativa se aplica não fica automaticamente sem acesso. Modelos com regras de acesso precisam estar com **Aplicar segurança de dados** ativado. E um parâmetro de relatório que seleciona um cliente ou uma região é um filtro, não uma barreira de segurança. Consulte [Segurança de dados](/documentation/Datasource/Data-Security/).

## Por onde começar

| Sua situação | Próximo passo |
| --- | --- |
| Já existe um modelo e você quer explorá-lo | Abra o [Agente de IA](/documentation/AI-Agent/AI-Chat/), se a IA estiver configurada, ou crie um relatório a partir do modelo |
| Você quer montar seu primeiro painel | Siga [Criar o primeiro relatório de análise](/documentation/Start/Create-Your-First-Analysis-Report/) |
| Você precisa preparar os dados para a sua equipe | Comece por [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/) |
| Você vai levar as análises para dentro de um produto | Comece por [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/) |
