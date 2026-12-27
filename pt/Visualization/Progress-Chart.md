---
source: 8953bca085
title: Indicador circular
description: Mostre em um anel o progresso de uma medida até a meta. Trata da medida de meta e da meta fixa, das configurações do anel, dos rótulos e das cores condicionais.
---

# Indicador circular

O indicador circular mostra em um anel quanto uma medida já avançou em direção à meta. Use-o quando a pergunta é de conclusão ou de cumprimento e o denominador faz sentido. Se os leitores também precisam de uma escala com marcas, use um [medidor](/documentation/Visualization/Gauge/).

## Definir o real e a meta

1. Adicione **Componentes › Gráficos › Cartões e KPI › Indicador circular** (o indicador novo mede 260 × 240 px, com um anel e uma linha para o nome) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha o valor real em **Métrica de progresso** e a meta em **Métrica alvo**.
3. Se usar uma meta fixa em vez de uma medida de meta, informe-a em **Estilo › Área do gráfico › Valor alvo**.
4. Em **Filtros**, faça o real e a meta cobrirem o mesmo período e a mesma população.

Por exemplo, 75 itens concluídos contra uma meta de 100 dão 75% de cumprimento. Uma taxa decimal de 0,75 tem de ser comparada com uma meta de 1, não de 100. Evite uma meta zero: sem um denominador válido, a porcentagem de progresso não quer dizer nada.

Sem meta, uma medida formatada como porcentagem é comparada com 100%. Qualquer outra medida fica sem termo de comparação: o anel aparece pela metade, e o rótulo mostra o próprio valor. Antes da versão 11.00, um anel assim mostrava sempre *50.00%*.

O título automático cita só a medida de progresso, não a meta.

![Indicador circular no modo de visualização: Net Sales de 2025 em 86.94% de um Valor alvo fixo de 3.500.000, com a linha do nome embaixo da porcentagem](../images/current/ring-progress-target.jpg)

## Deixar claro o significado

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Área do gráfico › Diâmetro** | Tamanho do anel, 10–100%. | 95% |
| **Área do gráfico › Espessura do anel** | Espessura do anel, 1–30%. | 10% |
| **Área do gráfico › Espaço interno** | Espaço interno do anel, em porcentagem da largura dele (−50 a 100%). | 0% |
| **Área do gráfico › Pontas arredondadas** | Arredonda as pontas do anel de progresso. | Desativado |
| **Área do gráfico › Fundo do anel** | Cor da parte do anel que falta completar. | #E0E0E0 |
| **Área do gráfico › Valor alvo** | Meta fixa, usada quando não há medida de meta. | Vazio |
| **Área do gráfico › Direção do progresso** | **Sentido horário** ou **Sentido anti-horário**. | Sentido horário |
| **Cores dos dados › Cor condicional** | Cor do anel por condição; veja abaixo. | |
| **Rótulos de dados › Conteúdo do rótulo** | No centro: **Ocultar**, **Valor** ou **Percentual**. | Percentual |
| **Rótulos de dados › Casas decimais** | Casas decimais da porcentagem. | 2 |
| **Rótulos de dados › Mostrar nome**, **Nome**, **Fonte do nome** | Uma linha com o nome, embaixo do valor. Se **Nome** estiver vazio, aparece o nome da medida de progresso. | Mostrar nome ativado nos indicadores novos; desativado nos relatórios de versões anteriores |
| **Rótulos de dados › Subtítulo**, **Fonte do subtítulo** | Acrescenta o valor da medida de progresso, o da medida de meta ou os dois, para que os leitores vejam os valores por trás da porcentagem. | Nenhum |

Use um nome curto, como Conclusão dos pedidos. O indicador não tem a chave **Mostrar dica de ferramenta**.

**Cor condicional** abre uma janela em que você escolhe o **Tipo de configuração**, **Valor** ou **Percentual**, e acrescenta intervalos com um **Valor inicial**, um **Valor final** (vazio quer dizer −∞ ou +∞) e uma **Cor**. Uma condição por percentual e outra por valor são coisas diferentes: confira o tipo escolhido e teste os valores de fronteira. Só use cores condicionais quando os limites tiverem um significado claro.

## Acima da meta, valores vazios e cliques

Acima de 100%, o anel fica apenas cheio e não mostra quanto o resultado passou da meta. Leia o número no rótulo e, quando isso importar, mostre os valores com **Subtítulo**.

Se a porcentagem parecer estranha, verifique as unidades, se a meta é zero ou está ausente e se a medida de meta se repete em uma granularidade mais fina.

Quando o valor real está vazio, o anel dá lugar à mensagem de falta de dados, em vez de 0.00%, mesmo com uma meta fixa. **Estilo › Dados vazios** só muda o texto; veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/).

Clicar no anel não filtra, não detalha nem destaca nada, mas um script em **Ações › Eventos › Clique na área de plotagem** é executado.

::: details Ao abrir relatórios feitos antes da versão 10.00
- **Fundo do anel** agora tem efeito. As versões anteriores desenhavam a parte que falta na segunda cor da paleta (muitas vezes vermelho), e por isso esses anéis mudam de aparência.
- Um anel sem valor real mostra a mensagem de falta de dados, em vez de 0.00%.
- O título automático não inclui mais a medida de meta.
:::
