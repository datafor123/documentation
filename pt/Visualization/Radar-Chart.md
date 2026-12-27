---
source: 7f949f77f2
title: Radar
description: Compare perfis em poucos critérios dispostos em círculo. Trata da posição, do diâmetro, da escala de valores e do que o radar não faz.
---

# Radar

O gráfico de radar compara perfis em poucas dimensões dispostas em círculo. Use escalas comparáveis, como notas de 0 a 100. Um polígono grande não quer dizer, por si só, um resultado melhor.

## Montar um perfil de comparação

1. Adicione **Componentes › Gráficos › Outros › Radar** (o radar novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha em **Eixos radiais** a dimensão que dá nome aos critérios. Cada membro vira um raio.
3. Ponha a nota ou outro valor comparável em **Medidas**.
4. Use **Legenda** para separar o que você quer comparar, como Store ou Team. Outra opção é comparar medidas compatíveis; depois de acrescentá-las, veja quais caixas continuam disponíveis.
5. Em **Filtros**, faça todos os perfis usarem o mesmo período e os mesmos critérios. Se precisar, acrescente informações de apoio em **Dicas**.

Não ponha valores em dinheiro, número de pessoas e porcentagens no mesmo perfil sem uma normalização que faça sentido. Prepare as notas normalizadas no modelo e explique o que quer dizer uma nota alta.

![Radar no modo de visualização: Category L2 nos Eixos radiais, Net Sales de 2025 e Region em Legenda, filtrada para três regiões](../images/current/radar-category-region.jpg)

## Formatar os perfis

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Posição › Horizontal**, **Vertical** | Posição do centro do radar no componente, em porcentagem. | 50%, 50% |
| **Área de plotagem › Diâmetro** | Diâmetro, em porcentagem (10–100) do lado menor do componente. Deixe espaço para os rótulos dos eixos. | 75% nos radares novos; 60% nos relatórios de versões anteriores |
| **Área de plotagem › Cor de preenchimento** | Preenche os polígonos. | Desativado |
| **Rótulos dos eixos › Mostrar** | Mostra o nome da categoria na ponta de cada raio. | Ativado |
| **Rótulos dos eixos › Escala de valores** | Mostra as marcas de valor no eixo de cima. | Ativado nos radares novos; desativado nos relatórios de versões anteriores |
| **Rótulos dos eixos › Fonte** | Fonte dos nomes das categorias. | 12 px |
| **Legenda** | Mostrar, fonte, paginação e posição; veja [Legendas](/documentation/Visualization/Legends/). Os marcadores da legenda são pontos. | |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse, no mesmo estilo dos outros gráficos; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

A **Escala de valores** só põe rótulos no eixo de cima, que é o da primeira categoria dos dados. Todos os eixos usam o mesmo intervalo, dividido em 4 partes com números inteiros, e por isso os rótulos valem para todos os raios. A unidade (K, M ou B) é escolhida pelo intervalo entre as marcas e pelo máximo. O mínimo, no centro, não tem rótulo.

Em um radar pequeno, em que o lado menor do componente tem menos de 220 px, os nomes das categorias não são desenhados, e o radar aproveita o espaço. Passe o mouse sobre um ponto para ver a categoria dele. A configuração **Mostrar** não muda, e os nomes voltam quando você aumenta o componente.

Quando os perfis se sobrepõem, use poucas séries, para que se possa seguir cada contorno. A ordem das categorias afeta a forma do polígono: mantenha a mesma ordem dos critérios e a mesma escala nos gráficos que os leitores vão comparar.

## Interação

Clicar em um radar não filtra os outros componentes, não detalha nem abre um menu do ponto de dados. Por isso, em **Ações** não há **Componentes vinculados** nem **Ver detalhes**; continuam lá **Atualização de dados** e **Eventos** (como **Clique na área de plotagem**). O radar ainda responde aos filtros e aos cliques em outros componentes; veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

## Ler os perfis

Passe o mouse sobre cada critério, em vez de se fiar só na área do polígono. Confirme que uma nota ausente não está sendo lida como mau desempenho e verifique se todos os critérios têm o mesmo sentido desejável.

Se os rótulos se sobrepuserem, encurte os nomes, reduza o número de critérios ou aumente o componente. Para muitas entidades, valores muito próximos ou unidades misturadas, use uma tabela ou um [gráfico de barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os marcadores da legenda são pontos, em vez de alfinetes de mapa, e a dica tem o estilo comum dos gráficos e respeita **Mostrar dica de ferramenta**.
:::
