---
source: 7f0e8ab346
title: Barras contrapostas
description: Compare dois valores por categoria com barras que crescem para a esquerda e para a direita a partir de uma linha central, como homens e mulheres por faixa etária ou este ano e o anterior. Trata das duas formas de preencher o gráfico, da posição dos rótulos de categoria e da escala comum.
---

# Barras contrapostas

Cada categoria tem duas barras horizontais que partem de uma linha central, uma para a esquerda e outra para a direita, com o nome da categoria entre elas. Quem lê compara os dois lados linha a linha e percebe de uma vez o perfil de cada um. Usos típicos:

- Pirâmide populacional: a população por faixa etária, com os homens à esquerda e as mulheres à direita.
- Este ano e o ano passado, por categoria de produto.
- Vendas online e em lojas físicas, por região.

Para comparar mais de duas séries, use um [gráfico de barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/); quando os dois valores formam um total que interessa, um de [barras empilhadas](/documentation/Visualization/Stacked-Column-Chart/).

O gráfico está em **Componentes › Gráficos › Colunas e barras**.

![Gráfico de barras contrapostas com a população do Japão por faixa etária de cinco anos em 2024: barras de Male à esquerda, barras de Female à direita e as faixas etárias no meio, de 100+ em cima a 0–4 embaixo; a dica de 30–34 mostra Male 3,196,480 e Female 3,052,432](./images/back-to-back-population.png)

O exemplo tem Age Group em **Eixo Y**, as medidas Male e Female em **Medidas** e Year = 2024 em **Filtros**. No menu de Age Group, a ordenação é **Descendente**, para que o grupo mais velho fique em cima, como em uma pirâmide populacional.

## Preencher os campos

Há duas formas de preencher o gráfico, e ele reconhece as duas:

| | Duas medidas | Uma medida e uma legenda |
| --- | --- | --- |
| **Eixo Y** | Product Category | Age Group |
| **Legenda** | vazia | Sex |
| **Medidas** | Net Sales 2025, Net Sales 2024 | Population |
| Lado esquerdo | A primeira medida | O primeiro membro do campo de legenda |
| Lado direito | A segunda medida | O segundo membro |

- **Medidas** aceita no máximo duas medidas, e **Legenda**, um campo. Com duas medidas, as caixas **Legenda** e **Cor** ficam ocultas.
- Para trocar os lados, inverta a ordem das medidas arrastando-as ou mude a ordenação do campo de legenda: no menu dele, **Ordenar › Personalizado…** permite arrastar os membros para a ordem desejada.
- Se o campo de legenda tiver mais de dois membros, só os dois primeiros são desenhados, e um aviso aparece acima das barras. Filtre o campo para ficar com os dois membros que interessam.
- Se um lado estiver vazio, o gráfico escreve no lugar dele o que falta: outra medida ou um campo de legenda, ou um campo de categoria. Se o campo de legenda tiver um só membro com os filtros atuais, o texto explica que é por isso que o lado está vazio.
- **Dicas** acrescenta valores à dica. **Filtros** limita os dados do gráfico.

Os valores são desenhados como números positivos nos dois lados: nem o eixo de valores, nem os rótulos de dados, nem a dica mostram sinal de menos. Em vez de uma legenda, o nome de cada série fica escrito acima da sua metade. Cada lado tem uma cor só, que se muda em **Cor**, no menu da medida ou do campo de legenda.

## Configurações

Em **Estilo › Barra**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Posição dos rótulos de categoria** | **Centro**: os nomes ficam em uma coluna entre as duas metades. **Esquerda**: os nomes ficam na borda esquerda, e as duas metades se encontram na linha central, o que é bom para nomes longos. | **Centro** |
| **Mesma escala nos dois lados** | Ativado: as duas metades usam a mesma escala, e barras de mesmo comprimento têm o mesmo valor nos dois lados. Desativado: cada metade tem a própria escala e as próprias unidades automáticas. | Ativado |
| **Espaçamento das barras (%)** | Espaço entre as linhas, em proporção à altura da linha (5–90). | 50 |
| **Cantos arredondados** | Cantos da extremidade externa de cada barra. | **Nenhum** |

Desative **Mesma escala nos dois lados** só quando as duas medidas têm grandezas muito diferentes, como vendas e número de pedidos; nesse caso, uma barra curta de um lado não diz nada sobre o outro. Mantenha a opção ativa em uma pirâmide populacional ou na comparação de um ano com outro, em que o que se quer é comparar comprimentos.

Os nomes das categorias ocupam no máximo 30% da largura do gráfico; os mais longos são cortados com reticências. Use **Esquerda**, alargue o gráfico ou encurte os nomes no modelo.

Os **Rótulos de dados** funcionam como no [gráfico de barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/#settings-specific-to-bars). Na metade esquerda, a **Posição** é espelhada, de modo que cada opção tem o mesmo sentido nos dois lados: **Direita** põe o rótulo logo depois da extremidade externa da barra; **Interno à esquerda**, dentro da barra, junto à linha central; **Interno à direita**, dentro da barra, na extremidade externa.

## Interação

- Passe o mouse sobre uma linha para ver os dois valores em uma única dica.
- Clique em uma barra para aplicar o [filtro cruzado](/documentation/Analysis/Cross-Filtering/) aos outros componentes pela categoria dela (e pelo membro da legenda).
- **Alternar gráfico** o transforma em um gráfico de barras agrupadas e de volta; os campos ficam onde estão.

Este gráfico não tem a caixa **Múltiplos pequenos** nem controle deslizante de zoom. A aba **Análise** existe, mas as linhas dela são medidas só na metade direita: a média da medida da esquerda é desenhada, com esse valor, no lado direito.

Veja também: [Barra agrupada](/documentation/Visualization/Clustered-Bar-Chart/) · [Escolher um gráfico](/documentation/Visualization/Choose-a-Chart/) · [Legendas](/documentation/Visualization/Legends/)
