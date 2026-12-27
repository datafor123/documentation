---
source: ac9ff57406
title: Organizar o modelo como esquema estrela
description: Use Organizar o modelo como esquema estrela para remover papéis semânticos que contrariam o papel inferido de cada tabela no esquema estrela e valide o resultado antes de salvar.
---

# Organizar o modelo como esquema estrela

**Organizar o modelo como esquema estrela** examina as cardinalidades dos relacionamentos e os objetos semânticos do modelo e propõe remover os papéis semânticos que contrariam o papel inferido para cada tabela no esquema estrela.

O alcance da operação é limitado de propósito:

- De uma tabela com perfil de fato, ela pode remover a dimensão.
- De uma tabela com perfil de dimensão, ela pode remover o grupo de medidas.
- As tabelas sem remoção proposta não mudam.

Ela não cria nem edita relacionamentos, não altera chaves de junção, não adiciona tabelas, não reorganiza a tela do modelo e não modifica os dados de origem.

## Antes de executar

Confira primeiro todos os relacionamentos envolvidos. A operação usa as opções **Os valores-chave são únicos** e as cardinalidades **1** e **N** que resultam delas; não testa de novo, na fonte de dados, se as chaves são únicas.

Revise também:

- Quais tabelas devem fornecer dimensões.
- Quais tabelas devem fornecer grupos de medidas.
- As medidas vinculadas a métricas corporativas.
- As medidas calculadas que dependem de medidas que podem ser removidas.
- As configurações de tempo atuais, no modelo e nas medidas.

## Revisar e aplicar a prévia

1. No modelador, clique em **Organizar o modelo como esquema estrela**.
2. Revise na prévia cada remoção proposta. A operação pode remover o último grupo de medidas ou a última dimensão de uma tabela.
3. Revise **Mantidas como estão**. Aqui ficam as tabelas sem remoção proposta: tanto as que já estão certas quanto aquelas cujo papel não pôde ser inferido.
4. Se um papel proposto está errado, clique em **Cancelar**. Corrija a cardinalidade do relacionamento ou o desenho semântico e execute de novo.
5. Confirme só quando todas as remoções listadas forem intencionais.

<div align="left"><img src="./images/analysis-model-star-schema-preview.png" alt="Prévia de Organizar o modelo como esquema estrela, com as remoções de papéis semânticos propostas e as tabelas sem mudança" width="60%" /></div>

## Validar o resultado antes de salvar

Depois de aplicar a limpeza:

1. Confira as dimensões, os grupos de medidas, as medidas e as medidas calculadas que restaram.
2. Revise a **Dimensão de tempo padrão** do modelo e o **Campo de tempo padrão** de cada medida.
3. Abra **Vinculações de métricas** e confira as métricas corporativas associadas às medidas removidas.
4. Resolva os problemas relevantes do **Diagnóstico do modelo**.
5. Valide totais e caminhos de detalhamento representativos e salve o modelo.

Quando uma medida removida está vinculada à biblioteca de métricas, o modelador pede a desvinculação. Esse pedido pode falhar independentemente da alteração no editor. Trate o registro à parte do histórico do editor: **Ctrl+Z** pode recuperar o rascunho no editor, mas não uma vinculação no registro externo da biblioteca de métricas. Confira sempre **Vinculações de métricas** depois de aplicar ou desfazer a operação.

## Quando não usar

Não use esta operação como etapa automática de desenho do modelo em um esquema que ainda não foi verificado. Ela não sabe dizer se as chaves de junção estão certas, não resolve um desenho muitos para muitos intencional e não decide de quais medidas e dimensões os usuários precisam. Modele esses casos explicitamente e apoie-se no diagnóstico e na validação dos resultados.

## Veja também

- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
