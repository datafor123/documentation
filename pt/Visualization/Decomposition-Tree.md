---
source: 364bd99976
title: Árvore de decomposição
description: Divida uma medida por várias dimensões, nível a nível, à mão ou com a Divisão inteligente, e use o caminho selecionado para aplicar o filtro cruzado a outros componentes.
---

# Árvore de decomposição

A árvore de decomposição explora uma medida dividindo-a por várias dimensões. Use-a para investigar onde um resultado se concentra, por exemplo quais regiões, lojas ou categorias de produto formam as vendas. Uma divisão mostra a composição do número, não a causa dele.

## Configurar a análise

1. Adicione **Componentes › Gráficos › Fluxo e decomposição › Árvore de decomposição** (a árvore nova mede 600 × 320 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Net Sales em **Analisar**.
3. Acrescente Region, Store e Product Category a **Explicar por**. São as dimensões que as pessoas poderão escolher ao expandir os nós.
4. Em **Filtros**, delimite a população e o período a investigar. Só acrescente **Cor**, **Dicas** ou **Ícone** se ajudarem a entender os nós.
5. Compare o valor da raiz com o de uma tabela que tenha a mesma medida e os mesmos filtros.

| Caixa | O que recebe |
| --- | --- |
| **Analisar** | Uma medida. O nó raiz mostra o total dela. |
| **Explicar por** | As dimensões oferecidas ao dividir um nó, na ordem da lista. Cada nível consulta uma delas. |
| **Cor**, **Dicas**, **Ícone** | Campos extras, opcionais, para os nós. |
| **Eixo de tempo** | Campo de data opcional, para um filtro **Data** da página que filtre pelo eixo de tempo. |
| **Filtros** | Filtros do componente. |

Comece com poucas dimensões, as mais úteis. Campos com um número muito alto de membros podem criar mais ramos do que alguém consegue examinar, e a Divisão inteligente ignora um campo com membros demais (a árvore mostra então *{field} foi ignorado: mais de {limit} membros.*).

## Seguir um caminho

1. Clique no **+** do nó raiz e escolha Region.
2. Clique em uma região para selecioná-la, depois no **+** desse nó, e escolha Store.
3. Acrescente outra dimensão disponível para examinar o subconjunto selecionado.
4. Para seguir outro caminho, clique no **×** no cabeçalho de um nível (**Remover nível**). Isso remove o nível e todos os que vêm depois dele.

![O menu + do nó East China, selecionado, lista os campos de Explicar por ainda não usados e, depois, Valor alto e Valor baixo](./images/decomposition-tree-add-split-menu.jpg)

Se faltar uma dimensão no menu **+**, verifique **Explicar por**, as dimensões já usadas no caminho e os dados atuais.

Cada nível herda as seleções dos que estão acima. Um valor de Store abaixo de East China não é o total da loja em todas as regiões. Depois de mudar um filtro do relatório, confira o caminho de novo.

O caminho que você monta no editor é salvo com o relatório, e é ele que os leitores veem primeiro. Na visualização, eles podem montar o próprio caminho, que não é salvo: ao reabrir o relatório, volta o caminho salvo. Uma árvore pode ter até 50 níveis e 5.000 pontos de dados.

![Árvore de decomposição no modo de visualização, com um caminho salvo: Net Sales dividido por Region e, depois, o nó East China dividido por Category L1](./images/decomposition-tree-region-category.jpg)

## Seleção e filtro cruzado

| Ação | Resultado |
| --- | --- |
| Clicar em um nó | Seleciona o caminho até ele e aplica o filtro cruzado aos componentes vinculados. |
| Clicar de novo no nó selecionado | Desfaz a seleção e retira o filtro que ela aplicava. |
| Clicar no nó raiz (dica **Limpar seleção**) | Limpa a seleção e todos os filtros que a árvore aplicava a outros componentes. |

Os componentes que são filtrados se definem em **Ações**; veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Usar a Divisão inteligente com critério

Com **Estilo › Configurações de análise › Divisão inteligente** ativada (é o padrão), o menu **+** oferece também **Valor alto** e **Valor baixo**: a árvore avalia as dimensões de **Explicar por** ainda não usadas, divide pela que tiver o membro com a maior (ou a menor) pontuação e seleciona esse membro. A recomendação é determinística; nenhum LLM é usado. **Modo de comparação** define como os membros são pontuados e só aparece com a Divisão inteligente ativada.

| **Modo de comparação** | Como compara os candidatos |
| --- | --- |
| **Absoluto** (padrão) | Compara diretamente os valores dos membros. Serve para achar o maior ou o menor resultado. |
| **Relativo** | Compara o valor de um membro com a média absoluta da dimensão dele. Serve para achar um valor que se destaca dentro da própria dimensão. |

![Abaixo de East China, Valor alto compara o melhor membro de cada campo não usado. O modo Absoluto pontua pelo valor: Beverages (300) vence, e a árvore se divide por Category L1. O Relativo divide pela média do campo: S01 (240 ÷ 120 = 2.0) supera Beverages (300 ÷ 200 = 1.5), e a árvore se divide por Store. Remover nível em Store remove também todos os níveis seguintes](./images/decomposition-smart-split.svg)

Em caso de empate, vence o campo que vem primeiro em **Explicar por**. No modo **Relativo**, um campo cuja média é 0 é ignorado.

![Aba Estilo com Configurações de análise (Divisão inteligente ativada, Modo de comparação Absoluto) e Layout da árvore (Densidade, Responsivo, Largura do nó, Espaçamento entre níveis)](./images/decomposition-tree-style-settings.png)

O que o modo relativo recomenda não tem, necessariamente, as maiores vendas absolutas. E uma recomendação de valor alto ou baixo não quer dizer desempenho bom ou ruim. Divida à mão quando a pergunta de negócio já indica a dimensão ou quando um candidato não está disponível com os filtros atuais. Se você acrescentar um nível manual abaixo de níveis de Valor alto ou Valor baixo, esses níveis ficam fixos na dimensão que escolheram.

## Dar às barras uma escala que faça sentido

Em **Estilo › Barras de dados › Dimensionar para**:

- **Máximo do nível** compara os nós de um mesmo nível entre si.
- **Valor do nó pai** compara os filhos com o pai.
- **Máximo da árvore visível** usa uma referência comum a toda a árvore visível.

A escolha muda o comprimento das barras, não os valores da medida. Em razões, médias e contagens distintas, os valores dos filhos podem não somar o do pai: não leia toda barra como uma parcela do total. **Barras de dados** também tem **Cor positiva**, **Cor negativa** e **Cor condicional**, que prevalece sobre as duas; veja [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

Use **Layout da árvore**, **Nós**, **Conectores**, **Rótulos de categoria**, **Valores** e **Cabeçalhos de nível** para manter o caminho legível. Deixe largura suficiente para os nomes das categorias; um nível com mais nós do que cabem rola dentro do componente.
