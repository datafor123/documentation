---
source: bf28496ee0
title: Bullet
description: "Compare valores reais com uma meta e com faixas de avaliação em barras compactas: limites por medida ou por porcentagem, comportamento da escala e cores."
---

# Bullet

O gráfico bullet compara, em pouco espaço, o resultado real com uma meta e com faixas de avaliação. A barra de valor mostra o resultado, um marcador indica a meta e as faixas ao fundo dão o contexto.

## Montar a comparação entre o real e a meta por região

1. Adicione **Componentes › Gráficos › Cartões e KPI › Bullet** (o bullet novo mede 400 × 240 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Region em **Categoria**, Net Sales em **Valor** e Sales Target em **Valor-alvo**.
3. Se o modelo tiver os limites das faixas, preencha **Mínimo**, **Normal**, **Satisfatório**, **Bom**, **Excelente** e **Máximo** conforme a necessidade.
4. Defina **Filtros** com o mesmo período para o real, a meta e os limites.

Os limites são fronteiras entre faixas, não barras de desempenho a mais. Mantenha-os em ordem crescente e na mesma unidade do real e da meta. Uma meta que o modelo repete em cada transação pode ser agregada de forma errada: confira o valor que volta para cada categoria.

As linhas seguem a ordem dos dados, de cima para baixo; para mudá-la, ordene o campo de **Categoria**. O título automático cita só a medida de **Valor**.

## Usar metas fixas e limites relativos

Se não houver uma medida de meta que sirva, defina uma meta fixa em **Estilo › Valores de dados › Valor-alvo**. Ela também é usada nas categorias em que a medida de Valor-alvo está vazia ou é 0.

Em **Porcentagem da meta**, informe as porcentagens como números inteiros: **80** quer dizer 80% da meta. Cada campo (**Normal %**, **Satisfatório %**, **Bom %**, **Excelente %**, **Mínimo %**, **Máximo %**) só é usado quando a medida equivalente não está preenchida em **Dados** ou quando o valor dela na linha está vazio ou não é maior que 0. Sem meta, os limites em porcentagem não têm efeito.

Para uma meta de 100, os limites 0, 50, 70, 90, 105 e 120 abaixo formam uma sequência crescente de faixas. Escolha limites que façam sentido no seu negócio: os nomes Normal, Bom e Excelente não definem os números por você.

![Uma linha de bullet com meta 100: os limites Mínimo 0, Normal 50, Satisfatório 70, Bom 90, Excelente 105 e Máximo 120 formam cinco faixas coloridas atrás da barra de valor (82) e do marcador da meta. Cada limite vem da medida, se ela for maior que 0; se não, da meta × %; se não, não é desenhado. A escala termina no maior valor quando há um Máximo definido; sem ele, 5% acima, com arredondamento para cima](./images/bullet-anatomy.svg)

![Bullet no modo de visualização: Net Sales por Region contra um Valor-alvo fixo de 600.000, com limites de 60, 80, 100 e 110 por cento; cada linha tem a própria escala](../images/current/bullet-region-target.jpg)

## A escala

- Por padrão, **cada linha tem a própria escala**. O comprimento das barras não é comparável de uma linha para outra: compare cada barra com a meta e as faixas dela.
- **Escala › Escala compartilhada** (desativada por padrão) dá a todas as linhas o mesmo intervalo, do menor ao maior limite ou valor do conjunto, e desenha a escala uma só vez, embaixo. Ative-a quando os leitores precisarem comparar as barras entre as linhas, por exemplo as vendas de regiões de tamanhos muito diferentes contra uma única meta nacional.
- Sem um **Máximo** (medida ou porcentagem), a escala de uma linha termina pelo menos 5% acima do maior valor dela, arredondada para cima com dois algarismos significativos (por exemplo, 1.052.565 → 1.200.000). Assim, o marcador da meta nunca fica encostado na borda direita. A última faixa vai até o fim da escala.
- Os rótulos da escala usam K, M ou B, conforme o intervalo entre as marcas, com uma só unidade para o gráfico inteiro, definida pela maior marca. Medidas com formato de porcentagem têm marcas em porcentagem. Na interface em chinês, são usados `万` e `亿`.
- O número de marcas acompanha a largura do componente. Se elas ficarem apertadas, alargue o componente ou oculte a escala.

## Formatar a comparação

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Direção** | Barras na **Horizontal** ou na **Vertical**. | Horizontal |
| **Cores › Cor do valor**, **Cor do valor-alvo** | A barra do real e o marcador da meta. | Azul (#4285F4) |
| **Cores › Cor mínima** … **Cor excelente** | Uma cor por faixa. | Tons de cinza, do escuro ao claro, nos bullets novos; cinza, vermelho, laranja, verde e verde-escuro nos relatórios de versões anteriores |
| **Escala › Mostrar escala** | Marcas e valores da escala. | Ativado |
| **Escala › Escala compartilhada** | O mesmo intervalo para todas as linhas, com a escala desenhada uma só vez, embaixo. | Desativado |
| **Escala › Cor da escala** | Tamanho, cor e família da fonte da escala. | 10 px, cinza |
| **Rótulos de categoria** | **Mostrar rótulos**, fonte e **Largura do rótulo** (largura máxima do nome da categoria). | Ativado, 12 px, 70 |
| **Rótulos do tooltip** | Os nomes que a dica usa para cada limite, para a meta e para o valor, em termos do negócio. | |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

A barra do real e o marcador da meta devem se destacar das faixas. Nos bullets horizontais, a margem direita cresce para que o último rótulo da escala, como *100%*, não seja cortado, a menos que você mesmo defina o espaçamento à direita.

## Quando as faixas ou a meta parecem erradas

Confira se, na métrica escolhida, um valor maior é mesmo melhor: os nomes das faixas não devem sugerir sucesso quando o que cresce é o número de defeitos.

Se as faixas parecerem erradas, examine primeiro o limite que vem dos dados e depois a porcentagem que o substitui. Se faltar o marcador, veja se a meta está ausente ou é zero.

::: details Ao abrir relatórios feitos antes da versão 10.00
- As linhas são desenhadas na ordem dos dados; as versões anteriores punham a primeira linha embaixo.
- Sem um Máximo, a escala agora termina pouco acima do maior valor, e por isso as barras e o marcador da meta mudam de lugar.
- Os rótulos da escala usam K, M ou B e uma única unidade para o gráfico, em vez de números longos.
:::
