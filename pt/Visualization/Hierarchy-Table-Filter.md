---
source: a61ce4b32c
title: Filtro de tabela hierárquica
description: Deixe quem lê selecionar membros em qualquer nível de uma hierarquia, com colunas de medidas, Mostrar mais nos níveis longos e Ajustar colunas à largura.
---

# Filtro de tabela hierárquica

O **Filtro de tabela hierárquica** mostra uma hierarquia como uma árvore que se expande, com colunas de medidas se você quiser, e filtra os componentes vinculados pelo nó selecionado, por exemplo *Food & Beverage › Snacks*.

![Um Filtro de tabela hierárquica em Category L1 › Category L2 › Product com uma coluna Net Sales](./images/hierarchy-filter.png)

## Configurar

1. Adicione **Componentes › Filtros › Filtro de tabela hierárquica**.
2. Em **Dados**, ponha os níveis em **Campos hierárquicos**, de cima para baixo, por exemplo **Category L1**, **Category L2**, **Product**.
3. Se quiser, adicione medidas a **Campos**; elas aparecem como colunas ao lado da árvore.
4. Escolha o **Valor padrão**, a **Seleção múltipla** e **Mostrar 'Todos'**.
5. Em **Ações › Interações**, marque os **Componentes vinculados**.

![Configurações de Dados do Filtro de tabela hierárquica](./images/hierarchy-filter-data.png)

O cabeçalho da coluna da árvore lista todos os níveis, separados por " / ": *Category L1 / Category L2 / Product*.

## Níveis longos: Mostrar mais

Quando **Estilo › Níveis expandidos por padrão** está em **Nenhum**, o primeiro nível e cada nó expandido carregam **1.000 membros por vez**. No fim, uma linha **Mostrar mais (1.000 de 3.452 exibidos)** carrega o próximo lote. Um pai cujos filhos não estão todos carregados não aparece como totalmente selecionado. As exportações não têm esse limite.

## Lista ou menu suspenso

**Estilo › Exibição** define como o filtro ocupa espaço na página:

- **Lista** (padrão): a árvore fica sempre à vista, como na imagem acima. Use quando a hierarquia é um dos caminhos principais de leitura da página.
- **Suspenso**: o componente é um único campo de seleção, como um Menu suspenso, e a árvore se abre em uma janela abaixo dele (ou acima, quando não há espaço embaixo). Marcar, expandir, **Mostrar mais** e as colunas de medidas funcionam como na lista. Com **Seleção múltipla** desativada, a janela se fecha depois da escolha; com ela ativada, quando quem lê clica em outro lugar ou pressiona Esc. Use em uma barra de filtros, ao lado de outros menus suspensos.

![Um Filtro de tabela hierárquica em Category / Subcategory com Exibição em Suspenso: Storage, em Furniture, está marcado, o campo de seleção mostra Storage e a árvore está aberta abaixo dele](./images/hierarchy-filter-dropdown.png)

## Estilo

| Configuração | Onde | Observações |
| --- | --- | --- |
| **Mostrar** | Estilo › Cabeçalho | Mostra ou oculta a linha de cabeçalho. |
| **Ajustar colunas à largura** | Estilo › Grade | Ativado nos filtros novos: as colunas se alargam até preencher o componente; as que você redimensionou mantêm a largura. |
| **Níveis expandidos por padrão** | Estilo | Quantos níveis ficam expandidos quando o relatório abre. |
| Altura das linhas, fontes, cores | Estilo › Grade, Conteúdo | Como na [Tabela hierárquica](/documentation/Visualization/Hierarchy-Table/). |

## O que os leitores podem fazer

- Clicar em um nó para selecioná-lo e em **Todos** para limpar. **Limpar seleções**, na barra de ferramentas do filtro, faz o mesmo.
- **Redefinir filtros**, em um [Botão de filtros](/documentation/Visualization/Filter-Button/), e **Atualizar** voltam ao valor padrão.
- O Filtro de tabela hierárquica não recebe valores da URL e não tem a chave **Filtrar em cascata outros filtros**.

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Criar hierarquias](/documentation/Model/Creating-Hierarchy/)
