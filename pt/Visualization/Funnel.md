---
source: ac6565beaf
title: Funil
description: Mostre volumes e conversão nas etapas ordenadas de um processo. Trata da ordem das etapas, da disposição, dos percentuais e do conteúdo dos rótulos.
---

# Funil

O gráfico de funil mostra os valores de cada etapa de um processo, como leads, leads qualificados, propostas e vendas fechadas. Para isso, as etapas precisam ter uma ordem com sentido, e os valores precisam ser comparáveis. Pôr em forma de funil um ranking de categorias sem relação entre si não faz dele um processo de conversão: nesse caso, use um [gráfico de barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/).

## Definir as etapas

1. Adicione **Componentes › Gráficos › Fluxo e decomposição › Funil** (o funil novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha a dimensão das etapas em **Campo** e a contagem ou o valor de cada etapa em **Medidas**, por exemplo Opportunity Count.
3. Aplique **Filtros** para que todas as etapas tratem do mesmo grupo e do mesmo período. Confirme que todas as etapas representam a mesma população avançando no processo.
4. Ponha as etapas na ordem do negócio em **Ordem das etapas › Ajustar**: arraste uma linha ou use as setas e confirme.

| De onde vêm as etapas | O que preencher | Observações |
| --- | --- | --- |
| Membros de uma dimensão | Um campo em **Campo**, uma medida em **Medidas** | Com **Campo** preenchido, **Medidas** aceita uma só medida. |
| Medidas separadas | Várias medidas em **Medidas** | **Campo** fica oculto; cada medida é uma etapa. Confira se as medidas têm a mesma unidade. |

Não misture uma contagem, uma taxa e um valor em dinheiro para depois ler as razões entre eles como conversão.

![Aba Dados do funil com medidas separadas como etapas: List Sales, Sales e Net Sales em Medidas; Campo está oculto](../images/current/funnel-measures-data.png)

![Funil no modo de visualização com as três medidas como etapas, em Ordem das etapas, e rótulos com nome, valor e vs. primeira](../images/current/funnel-stage-measures.jpg)

A caixa de diálogo **Ordem das etapas** lista as etapas na ordem atual. **Não está nos dados atuais** marca as que os filtros atuais não devolvem; elas não são etapas visíveis com zero. **Restaurar ordem padrão** volta à ordem da consulta. Se o funil estiver ordenado por valor, o texto do botão é **Usar ordem das etapas**, e a chave **Mudar para ordem das etapas ao confirmar** (ativada por padrão), na caixa de diálogo, muda a disposição quando você confirma. Se as etapas forem medidas separadas, a caixa de diálogo lista as medidas, e confirmar reordena a caixa **Medidas**.

## Escolher a disposição antes de ler os percentuais

Em **Estilo › Formato do funil › Disposição**:

| Disposição | Resultado |
| --- | --- |
| **Ordem das etapas** | Mantém a ordem dos membros ou das medidas e calcula os percentuais nessa ordem. É a indicada para analisar conversão. Padrão nos funis novos. |
| **Funil (por valor, decrescente)** | Ordena as etapas pelo valor. A ordem que se vê pode não ser a do processo. Padrão nos relatórios de versões anteriores. |
| **Pirâmide (por valor, crescente)** | Ordena as etapas pelo valor e as desenha de baixo para cima. Atenção ao sentido da leitura. |

Uma disposição por valor prevalece sobre a ordem das etapas que você ajustou. Com Ordem das etapas e sem ajuste, as etapas vêm na ordem da consulta (muitas vezes, a alfabética), e a forma pode parecer mais um losango do que um funil. Nesse caso, ajuste a ordem em vez de passar para uma ordenação por valor.

Cada etapa mantém a cor quando você muda a disposição: a cor segue a posição da etapa na ordem da consulta, não a posição em que ela é desenhada. Por isso, um membro tem a mesma cor que nos outros gráficos da página. Veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).

![Controles de disposição do funil, com um ranking de valores por região](../images/current/funnel-arrangement.jpg)

Este exemplo de configuração ordena as vendas por região e usa **Sem percentuais**. Regiões não são etapas de um processo, e portanto o exemplo não é um funil de conversão.

## Configurar os percentuais das etapas

**Estilo › Formato do funil › Percentuais das etapas** define se as razões são calculadas:

| Opção | Efeito |
| --- | --- |
| **Automático** (padrão) | Sem percentuais quando a medida é uma porcentagem ou uma estatística do tipo média, ou quando as etapas usam moedas ou unidades diferentes. Nos outros casos, os percentuais são calculados, mas a base não é verificada. |
| **Sempre calcular** | Dispensa a verificação. Use só depois de confirmar que as etapas são comparáveis. |
| **Sem percentuais** | Para etapas que não se comparam, como em um ranking de valores. |

Os percentuais sempre aparecem na dica. Para mostrá-los no gráfico, marque **vs. anterior** ou **vs. primeira** em **Estilo › Rótulos de dados › Conteúdo do rótulo**. **vs. anterior** compara com a etapa que vem antes; **vs. primeira**, com a etapa inicial. Etapas de 1.000, 600 e 300 dão 50% da segunda para a terceira, mas 30% da primeira para a terceira: os denominadores são diferentes. A primeira etapa não tem a linha “vs anterior”.

Quando não dá para calcular um percentual, a dica mostra “—” com o motivo, por exemplo *A etapa de referência é 0*, *Com valores negativos não é possível calcular um percentual* ou *Os percentuais estão desativados*. Não leia um percentual indisponível como 0%. Se a conversão passar de 100%, verifique a definição do grupo, as entidades repetidas, a ordem das etapas e os filtros de data antes de supor um erro do produto.

## Rótulos de dados

| Opção (Estilo → Rótulos de dados) | Efeito | Padrão |
| --- | --- | --- |
| **Mostrar** | Mostra os rótulos. | Ativado |
| **Fonte** | Tamanho, cor e estilo. | Cinza-escuro |
| **Posição** | **Esquerda**, **Centro** ou **Direita** da etapa. | Esquerda |
| **Conteúdo do rótulo** | Qualquer combinação de **Nome**, **Valor**, **vs. anterior** e **vs. primeira**; pelo menos um. | Nome + Valor nos funis novos; Nome, Valor e vs. primeira nos relatórios de versões anteriores |
| **Unidades de exibição**, **Casas decimais** | Unidade e casas decimais dos valores; veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos funis novos; Seguir formato da medida nos relatórios de versões anteriores |

Os rótulos recebem o espaço de que precisam do seu lado, e o funil fica com pelo menos 40% da largura. Um rótulo que mesmo assim não cabe é cortado, com o texto completo na dica; os que se sobrepõem ficam ocultos. Com **Posição › Centro** e a cor de fonte padrão, os rótulos passam a texto branco com contorno, para dar contraste.

**Estilo › Dica de ferramenta › Mostrar dica de ferramenta** (ativado por padrão) permite desativar a dica; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os rótulos são cinza-escuros, em vez de ter a cor da etapa. Para voltar a uma cor, defina a cor em **Fonte**.
- **Percentuais das etapas › Automático** oculta as razões quando as etapas são médias ou porcentagens ou usam moedas ou unidades diferentes. Para mostrá-las assim mesmo, escolha **Sempre calcular**.
- As cores das etapas não mudam mais quando você troca a disposição.
- A primeira etapa não mostra mais “vs anterior: —”.
:::

Veja também: [Sankey](/documentation/Visualization/Sankey-Chart/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Adicionar componentes](/documentation/Visualization/Adding-Charts/)
