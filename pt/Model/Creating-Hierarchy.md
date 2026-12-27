---
source: f7a1ce4fb8
title: Criar hierarquias
description: Crie um caminho de detalhamento dentro de uma dimensão, adicione e reordene os níveis e confira a ordem antes de salvar.
---

# Criar hierarquias

Com uma hierarquia, quem monta relatórios tem um caminho de detalhamento definido dentro de uma dimensão, como **Category L1 → Category L2 → Product**. Ordene os níveis do mais amplo para o mais detalhado e use atributos que descrevam a mesma entidade de negócio.

## Criar uma hierarquia

1. Abra o modelo de análise e expanda a dimensão.
2. No menu **Ações** de um atributo, escolha **Criar hierarquia**.
3. Selecione a nova hierarquia e troque a **Legenda** gerada por um nome que o negócio reconheça.
4. Se quiser, preencha a **Descrição** e marque **Ocultar** enquanto a hierarquia não estiver pronta para quem monta relatórios.

O atributo selecionado vira o primeiro nível. Até você renomeá-la, a hierarquia se chama `<attribute>_hierarchy`.

<div align="left"><img src="./images/analysis-model-create-hierarchy.png" alt="Ação Criar hierarquia no atributo Category L1" width="70%" /></div>

## Adicionar e ordenar níveis

Para acrescentar outro atributo no fim, abra o menu **Ações** dele, escolha **Adicionar à hierarquia** e indique a hierarquia de destino. Essa opção só aparece quando a dimensão já tem pelo menos uma hierarquia; para a primeira, use **Criar hierarquia**.

<div align="left"><img src="./images/analysis-model-add-to-hierarchy-menu.png" alt="Menu Ações do atributo category_l2 com Excluir, Criar hierarquia, Converter tipo e Adicionar à hierarquia, que lista a hierarquia de destino category_l1_hierarchy" width="378px" /></div>

Você também pode arrastar atributos e níveis na árvore de dimensões:

- Arraste um atributo para uma hierarquia para inseri-lo como primeiro nível.
- Arraste um atributo para um nível para inseri-lo logo depois dele.
- Arraste um nível dentro da própria hierarquia para mudar a ordem.

Um atributo só pode aparecer uma vez na mesma hierarquia. Atributos e níveis não podem ser movidos de uma dimensão para outra, e um nível existente não pode ser movido diretamente para outra hierarquia.

Confira a ordem final, do mais amplo para o mais detalhado. Neste exemplo, **Product Hierarchy** detalha de Category L1 para Category L2 e depois para Product.

<div align="left"><img src="./images/analysis-model-hierarchy.png" alt="Product Hierarchy com os níveis Category L1, Category L2 e Product" width="70%" /></div>

## Manter uma hierarquia

- Selecione a hierarquia para editar **Legenda**, **Descrição** ou **Ocultar**.
- Selecione um nível para editar a legenda e a descrição dele. O atributo de origem é só de leitura.
- Use **Excluir** em um nível ou em uma hierarquia para removê-los. A exclusão vale na hora no editor e não apaga os atributos de origem.
- Depois de validar a hierarquia, clique em **Salvar**.

Se você renomear, reordenar ou excluir níveis, teste um relatório que use a hierarquia. Os controles no relatório e a volta ao nível inicial estão em [Detalhamento](/documentation/Analysis/Drill-down/).

## Hierarquias de tempo

Em uma hierarquia de tempo como **Ano → Trimestre → Mês → Dia**, cada atributo de origem precisa de um nível de tempo. Defina-o no **Papel semântico** do atributo ou, no mesmo menu **Ações**, em **Converter tipo → Data → Ano**, **Trimestre**, **Mês**, **Semana**, **Dia** ou **Data e hora**, e escolha um **Formato da coluna de origem** que combine. Veja [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).

## Veja também

- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Detalhamento](/documentation/Analysis/Drill-down/)
