---
source: 9190338d53
title: Cartão de medida
description: Mostre um número importante com até duas comparações, cor favorável ou desfavorável conforme a direção da medida, um formato para cada valor e um texto para os valores vazios.
---

# Cartão de medida

O cartão de medida põe em destaque um único resultado agregado, com até duas comparações. Use-o para um total, uma taxa ou uma média cujo escopo esteja claro, como as vendas líquidas do ano selecionado. Se os leitores também precisam ver a tendência no tempo, use um [cartão de tendência de KPI](/documentation/Visualization/KPI-Trend-Card/).

## Montar um cartão de real contra meta

1. Adicione **Componentes › Gráficos › Cartões e KPI › Cartão de medida** (o cartão novo mede 260 × 160 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Net Sales em **Medida**.
3. Se quiser, ponha Sales Target em **Comparação #1** e uma medida de vendas do ano anterior em **Comparação #2**.
4. Em **Filtros**, defina o período e a população desejados.
5. Confira cada medida isoladamente antes de formatar a comparação.

| Caixa | O que contém |
| --- | --- |
| **Medida** | O valor principal. O título automático cita só esta medida. |
| **Comparação #1**, **Comparação #2** | Medidas de referência. Cada uma é comparada com o valor principal. |
| **Eixo de tempo** | Campo de data, opcional. Um filtro **Data** da página configurado para filtrar por **Eixo temporal** filtra o cartão por este campo; veja [Data](/documentation/Visualization/Datepicker/). Ele não cria uma comparação. |
| **Filtros** | Filtros do componente. |

As comparações vêm só das medidas postas nas caixas de comparação. A medida em Comparação #2 só é “ano passado” se a medida do modelo calcular o ano passado. O real e a referência precisam ter unidades e escopos compatíveis.

![Aba Dados do cartão de medida: Net Sales em Medida e uma medida calculada Previous Month em Comparação #1](../images/current/measure-card-data.png)

## Escolher o que cada comparação mostra

Abra **Estilo › Comparação #1** ou **Comparação #2**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Mostrar nome** | Mostra, depois do valor, o nome da medida de comparação. | Ativado |
| **Tipo de valor** | **Valor**: o valor de referência. **Variação**: valor principal − referência. **Crescimento %**: (valor principal − referência) ÷ \|referência\|. | **Crescimento %** |
| **Fonte**, **Alinhamento** | Estilo do texto e alinhamento horizontal. | – |

**Crescimento %** divide pelo valor absoluto da referência, e com isso o sinal continua fazendo sentido quando a referência é negativa: −50 contra −100 é +50%. Quando a referência é 0, não aparece taxa de crescimento.

![Cartão de medida no modo de visualização: Net Sales de novembro de 2025 com um Crescimento % de +28.27%, em verde, em relação à comparação Previous Month](../images/current/measure-card-growth.jpg)

## Formatar os números

A unidade, as casas decimais, o prefixo e o sufixo são definidos na janela de formato de dados, não na aba Estilo. Em **Dados**, clique em ⋮ na medida de **Medida** e escolha **Formato**. O cartão novo começa com a unidade em **Automático** e 2 casas decimais; assim, 11.086.000 aparece como *$11.09M* quando o formato do modelo tem o prefixo $.

![Janela de formato de Net Sales: Número, unidade Automático, 1 casa decimal, prefixo $, prévia $11.1M](../images/data-format-dialog.png)

Cada comparação tem o próprio **Formato**, no campo em **Comparação #1** ou **Comparação #2**. Uma comparação sem formato próprio é escrita como o valor principal, e por isso um valor principal de 5.09M não vem seguido de −1,193,942.21. A **Variação** usa o formato da comparação, quando ela tem um. O **Crescimento %** usa sempre um formato de porcentagem. A dica mostra o valor completo. Veja [Formato de dados](/documentation/Visualization/Display-Units/#data-format).

Em **Estilo › Medida** só se definem a **Fonte** (28 px por padrão) e o **Alinhamento** (à esquerda) do valor principal.

Um cartão de uma versão anterior mantém as unidades de exibição e as casas decimais que tinha na aba Estilo; a janela **Formato** já abre com elas preenchidas.

## Definir a direção favorável

Em **Estilo › Cor de comparação**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Direção de comparação** | **Maior é melhor** (vendas), **Menor é melhor** (custo, tempo de resposta, taxa de defeitos), **Seguir a medida**, **Neutro** (sem julgamento). | **Seguir a medida** nos cartões novos, **Maior é melhor** nos relatórios mais antigos |
| **Cor de variação favorável** | Cor de uma variação favorável. | Verde |
| **Cor de variação desfavorável** | Cor de uma variação desfavorável. | Vermelho |

- A seta mostra o sentido do número; a cor diz se a variação é favorável. Em um indicador para o qual menor é melhor, a seta para baixo é verde.
- **Seguir a medida** usa a **Direção** da medida no modelo (veja [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)). Uma medida sem direção é tratada como **Maior é melhor**.
- Valores iguais ficam em cinza, sem seta. Com **Neutro**, cinza com seta.
- Se a cor parecer errada, verifique a **Direção de comparação** e a **Direção** da medida no modelo antes de trocar as cores.

## Layout, regras de cor e valores vazios

| Configuração | Efeito |
| --- | --- |
| **Layout › Layout** | **Padrão**, **Direita** (comparações ao lado do valor principal) ou **Inferior** (comparações lado a lado, embaixo dele). Em **Direita** e **Inferior**, um nome de comparação que não cabe passa para a linha seguinte; os números ficam em uma linha só. |
| **Cores dos dados › Valor principal** | Regras de cor do valor principal, inclusive quando ele é 0. As regras não têm a escolha entre valor e porcentagem, porque o cartão tem um único valor. Veja [Formatação condicional](/documentation/Visualization/Conditional-Colors/). |
| **Dados vazios › Valor vazio como** | Texto exibido quando o valor principal está vazio, como — ou 0, inclusive quando a consulta não devolve linhas. O cartão é então desenhado com esse texto e com as comparações em branco, em vez da mensagem de falta de dados. Deixe a opção vazia para mostrar a mensagem. É a mesma configuração que **Valores vazios como**, no menu do campo da medida. |

As outras opções de **Dados vazios** estão em [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- O **Crescimento %** contra uma referência negativa agora mostra o sinal correto, e valores iguais ficam em cinza, em vez de favoráveis.
- Um título automático que nunca foi editado agora cita só a medida principal.
:::
