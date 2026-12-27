---
source: 3dd411b19f
title: Tabela dinâmica
description: Cruze medidas por campos de linha e de coluna, acrescente subtotais e um total geral e controle cabeçalhos, mesclagem e congelamento.
---

# Tabela dinâmica

Uma **Tabela dinâmica** mostra as medidas no cruzamento dos campos de linha com os de coluna, por exemplo Net Sales com Region na lateral e Year no alto.

![Tabela dinâmica com Region e Channel Type nas linhas, um subtotal por Region e um total geral](./images/pivot-subtotals.png)

## Montar uma tabela dinâmica

1. Em **Componentes › Gráficos › Tabelas**, clique em **Tabela dinâmica** e depois na tela.
2. Escolha um modelo no alto do painel **Modelo de análise**.
3. Coloque campos em **Linhas**, **Colunas** e **Medidas**. Exemplo: *Region* e *Channel Type* em Linhas, *Net Sales* e *Order Count* em Medidas.
4. Para inverter um campo, arraste-o entre **Linhas** e **Colunas**.

Comece com um campo de linha e um de coluna, confira os números e só depois acrescente detalhes. Sem campos de coluna, a tabela dinâmica se parece com uma [Tabela](/documentation/Visualization/Table/), mas mantém recursos próprios, como subtotais e cabeçalhos de linha mesclados.

## Subtotais e total geral

Os subtotais e os totais gerais são chaves da aba **Estilo**, separadas para linhas e colunas:

<img src="./images/pivot-totals-style.png" alt="Aba Estilo de uma tabela dinâmica: em Subtotal, Subtotais de linha ativado, Subtotais de coluna desativado, Posição do subtotal em Inferior, Nome do subtotal, Fundo e Fonte; em Total geral, Total geral de linhas ativado, Total geral de colunas desativado e Nome do total geral" width="270" align="right" />

| Configuração | Efeito |
| --- | --- |
| **Subtotal › Subtotais de linha** | Com dois ou mais campos de linha, uma linha de subtotal em cada grupo superior: com *Region* e *Channel Type*, uma por região. |
| **Subtotal › Subtotais de coluna** | O mesmo para os campos de coluna, em colunas de subtotal. |
| **Subtotal › Posição do subtotal** | **Superior** ou **Inferior**, em cada grupo. |
| **Subtotal › Nome do subtotal** | Substitui o padrão *Subtotal*. |
| **Total geral › Total geral de linhas** | Uma linha com o total de todas as linhas. |
| **Total geral › Total geral de colunas** | Uma coluna com o total de todas as colunas. |
| **Total geral › Nome do total geral** | Substitui o padrão *Total geral*. |

<br clear="all" />

Com três ou mais campos em um eixo, talvez você não queira um subtotal em cada nível. Ative ou desative cada um no menu do campo interno: **⋮ › Mostrar subtotal**. A marca de seleção indica que ele aparece. Com *Region*, *Channel Type* e *Channel*, o item em *Channel Type* controla o subtotal por região, e o item em *Channel*, o subtotal por tipo de canal.

<img src="./images/pivot-show-subtotal-menu.png" alt="Menu do campo de linha Channel Type com Mostrar subtotal marcado" width="440" />

As tabelas dinâmicas salvas antes da versão 11.00 mantêm os subtotais que tinham; as chaves mostram o que está ativo.

Clicar em uma célula de subtotal ou de total não filtra outros componentes. Os números de linha pulam as linhas de subtotal e de total.

Para deixar uma medida em branco em todas as linhas de subtotal e de total, escolha **⋮ › Mostrar total › Oculto** nessa medida.

## Layout

| Configuração | Onde | Observações |
| --- | --- | --- |
| **Mesclar linhas** | Estilo → Conteúdo | Mostra uma só vez por grupo o valor externo que se repete nas linhas. |
| **Fonte dos cabeçalhos de linha**, **Fundo dos cabeçalhos de linha** | Estilo → Conteúdo | Fonte e preenchimento das colunas dos campos de linha. O fundo pode ser transparente. |
| **Números de linha** | Estilo → Conteúdo | Acrescenta uma coluna de numeração (60 px de largura). |
| **Largura padrão da coluna**, **Altura da linha** | Estilo → Grade | Larguras padrão; para redimensionar uma coluna, arraste a borda do cabeçalho. |
| **Alinhamento da coluna** | Estilo → Conteúdo | Por coluna, listada com o caminho completo do cabeçalho, como *2025 › Net Sales*. |

As colunas dos campos de linha ficam congeladas na rolagem lateral, desde que caibam no componente. **Ajustar colunas à largura** não existe na tabela dinâmica.

Com **Ações › Reprodução › Rolagem automática**, uma tabela dinâmica longa rola sozinha em um monitor de parede; veja [Rolagem automática](/documentation/Visualization/Table/#auto-scroll).

Modelos de estilo, formatação condicional, barras de dados e ícones funcionam como na Tabela. Veja [Estilos de tabela](/documentation/Visualization/Table-Styles/) e [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

## Totais e problemas conhecidos

- Em um subtotal, uma razão ou uma contagem distinta é recalculada, não somada.
- Problema conhecido: com um subtotal em um campo de **coluna** interno e duas ou mais medidas, as colunas de subtotal não mostram todas as medidas. Passe esse campo para Linhas ou use uma só medida.

Veja também: [Tabela](/documentation/Visualization/Table/) · [Tabela hierárquica](/documentation/Visualization/Hierarchy-Table/) · [Exportação](/documentation/Visualization/Export/)
