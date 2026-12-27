---
source: 465c2643ae
title: Nuvem de palavras
description: Dimensione palavras pelo valor para dar uma ideia rápida do peso das categorias. Trata dos campos Palavra e Medida, do intervalo de fontes, da orientação do texto, das formas e dos motivos para faltarem palavras.
---

# Nuvem de palavras

A nuvem de palavras usa o tamanho das palavras para dar uma ideia rápida do peso de cada categoria, como os assuntos mais mencionados ou os produtos de maior volume. Quando os leitores precisam de um ranking exato, use um gráfico de barras. Nas versões anteriores, o componente se chamava *WordArt*.

## Definir as palavras e os pesos

1. Em **Componentes › Gráficos › Outros**, adicione **Nuvem de palavras** e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha uma categoria de texto curto em **Palavra** e um peso não negativo em **Medida**, por exemplo Topic e Mention Count.
3. Em **Filtros**, delimite o período ou a população que interessa.
4. Antes de cuidar do estilo, confira os valores de algumas palavras, com o mouse sobre elas ou em uma tabela ao lado.

O campo de Palavra já precisa conter as categorias que você quer mostrar. Um campo com parágrafos não tem os assuntos extraídos nem as palavras contadas: prepare esse agrupamento na origem ou no modelo. Para mostrar só as principais, defina um [limite de linhas](/documentation/Analysis/Top-Bottom-N/) em **Palavra**; se o resto for agrupado, a palavra “Outros” aparece em cinza neutro.

![Nuvem de palavras no modo de visualização: City em Palavra e Net Sales de 2025 em Medida, forma Círculo, fonte máxima de 54 px](../images/current/word-cloud-city.jpg)

## Ajustar a nuvem

Tudo em **Estilo › Nuvem de palavras**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Forma** | Contorno da nuvem: **Círculo**, **Cardioide**, **Diamante**, **Triângulo**, **Estrela** ou **Pentágono**. As formas mantêm as proporções e ficam centralizadas; as palavras só ocupam o interior da forma, e por isso cabem menos em uma estrela ou em um diamante do que em um círculo. | Círculo |
| **Orientação do texto** | **Horizontal e vertical**: palavras na horizontal ou na vertical (0° ou 90°), cerca de um terço na vertical. **Horizontal**: mais fácil de ler. | Horizontal e vertical |
| **Tamanho mín. da fonte** | Tamanho da fonte da palavra de menor valor: 6, 8, 10, 12, 14 ou 16 px. As palavras que não cabem encolhem até este tamanho. | 10 px |
| **Tamanho máx. da fonte** | Tamanho da fonte da palavra de maior valor: de 18 a 106 px. | 24 px |

O tamanho das palavras varia entre **Tamanho mín. da fonte** e **Tamanho máx. da fonte**, conforme os valores positivos. Nomes longos ocupam mais espaço que os curtos: use rótulos concisos e dê espaço ao componente. A área que se vê não é uma escala numérica precisa.

## Como as palavras são distribuídas

- As palavras mais bem colocadas entram primeiro. A que não cabe em lugar nenhum é testada de novo com três quartos do tamanho, até chegar ao **Tamanho mín. da fonte**. Se ainda assim não couber, fica de fora. Só as de colocação mais baixa são descartadas, e nenhum aviso diz quantas foram.
- Os mesmos dados dão sempre o mesmo resultado, e cada palavra mantém a orientação quando o gráfico é redesenhado ou os filtros mudam.
- Um clique em uma palavra para aplicar o filtro cruzado só esmaece as outras; a nuvem não é redistribuída.
- Ao redimensionar o componente, as palavras são redistribuídas e centralizadas no novo tamanho.
- As cores são por membro. Com **Cores de membros consistentes** ativado, a palavra tem a mesma cor que aquele membro nos outros gráficos; sem a opção, cada membro ainda mantém uma cor estável. Veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).
- A dica não tem a chave **Mostrar dica de ferramenta** nem campos em **Dicas**, e os valores usam o formato da medida (sem unidades de exibição).

## Palavras ausentes ou ilegíveis

As palavras sem valor, com zero ou com valor negativo não aparecem. Se faltar uma palavra esperada, verifique primeiro o peso dela e os filtros do componente; depois, o espaço disponível e o intervalo de fontes.

Se palavras importantes não puderem ser lidas no tamanho em que o relatório será visto, dê mais espaço à nuvem ou reduza o número de palavras. Aumentar o **Tamanho mín. da fonte** deixa maiores as palavras pequenas, mas cabem menos. Se os leitores precisarem de valores exatos, ofereça também uma tabela ou um gráfico de barras ordenado.

::: details Ao abrir relatórios feitos antes da versão 10.00
- As palavras não são mais giradas em ângulos aleatórios: **Horizontal e vertical** usa só 0° e 90°, e por isso as nuvens existentes mudam de aparência.
:::

Veja também: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Adicionar componentes](/documentation/Visualization/Adding-Charts/)
