---
source: 87ddcde228
title: Unidades e escala de exibição
description: Defina a unidade e a escala de exibição padrão das medidas, entenda quando o formato do relatório prevalece e use definições coerentes em vários idiomas.
---

A **Unidade** diz o que a medida representa; a **Escala de exibição** torna os valores grandes mais fáceis de ler. Defina as duas na medida, no modelador, e veja depois como um relatório a exibe.

Um valor de vendas, por exemplo, pode ter a unidade **USD** e a escala **mi** (**M** em inglês). Ele continua medido em dólares americanos; o relatório é que o mostra em milhões.

## Entender as três configurações

| Configuração | O que controla | Exemplo |
| --- | --- | --- |
| **Unidade** | O significado de negócio do valor. | USD, pedidos, dias ou quilogramas. |
| **Escala de exibição** | A ordem de grandeza padrão do modelo para os relatórios. | **mi** (**M**) mostra o valor dividido por 1.000.000, com o sufixo M nos relatórios em inglês. |
| **Formato de dados** | O formato numérico da medida. | `#,##0.00` para um número com duas casas decimais ou `0.0%` para uma porcentagem. |

Nenhuma delas converte os dados de origem nem muda a fórmula ou a agregação. Trocar **USD** por **EUR** não converte dólares em euros. Se a origem já armazena os valores em milhares, escolher **mil** (**K**) reduziria os números outra vez. Antes de escolher a escala, defina a medida na unidade base pretendida.

### Números negativos e zero

Um **Formato de dados** pode ter até quatro seções separadas por ponto e vírgula: positivo; negativo; zero; vazio. O formato contábil `#,##0;(#,##0);-` mostra -1234 como **(1,234)** e 0 como **-**.

- A seção do zero pode ser um formato numérico ou um texto simples como `-`. Um valor negativo que se arredonda para zero também a usa.
- A quarta seção (vazio) é ignorada; as células vazias seguem a opção **Valores vazios como** do componente.
- Se a seção do negativo ou a do zero está vazia, vale a do positivo.

Antes da versão 10.03, um formato com três ou quatro seções fazia falhar, com erro de carregamento, todos os componentes que usavam a medida.

## Definir a unidade e a escala de uma medida

Você precisa de permissão para editar e salvar o modelo de análise.

1. Abra **Modelos** no console e abra o modelo.
2. Em **Modelo de análise › Métricas**, expanda o grupo de medidas e selecione uma medida, como **Net Sales**. Também é possível configurar uma medida calculada.
3. Em **Semântica de negócio › Unidade**, pesquise a unidade e selecione a opção correspondente. Para um valor já expresso em dólares americanos, pesquise **USD** e selecione **Dólar americano**.
4. Em **Configuração principal**, confira o **Formato de dados** e escolha a **Escala de exibição**, logo abaixo.
5. Clique em **Salvar**. Abra ou recarregue um relatório que use o modelo para ver o resultado.

Os exemplos deste guia usam um modelo à parte, chamado *Units and Scale Example*. No seu modelo, use uma medida equivalente. Os valores exibidos estão escritos como na interface em inglês das imagens.

### Escolher uma unidade

A lista aceita códigos e nomes comuns. O rótulo selecionado pode ser diferente do código armazenado: **USD**, por exemplo, aparece como **$** na interface em inglês.

![Net Sales selecionada, com USD digitado no campo Unidade e US Dollar oferecido como opção correspondente](./images/units-picker-en.png)

| Pesquise | Unidade padrão | Medida típica |
| --- | --- | --- |
| USD ou dólar | Dólar americano (`USD`) | Net Sales |
| EUR ou euro | Euro (`EUR`) | Operating Cost |
| pedidos | Pedidos (`{order}`) | Order Count |
| dias | Dias (`day`) | Delivery Time |
| kg ou quilograma | Quilogramas (`kilogram`) | Shipment Weight |
| MB ou megabyte | Megabytes (`megabyte`) | Data Volume |
| porcentagem ou % | Porcentagem (`%`) | Gross Margin Rate |

As unidades que já foram usadas aparecem em **Já usadas**. As demais estão agrupadas em **Moeda**, **Proporção**, **Contagem**, **Tempo**, **Quantidade** e **Dados**. Se uma moeda não está na lista inicial, pesquise pelo código dela.

Para uma unidade de negócio fora das opções padrão, digite um termo descritivo, como **paletes**, e selecione **Unidade personalizada: “paletes”**. Um texto personalizado não é traduzido. Escreva-o sempre da mesma forma e explique as unidades pouco conhecidas na **Descrição** da medida.

### Escolher uma escala de exibição

![Propriedades de Net Sales com Formato de dados e as opções de Escala de exibição na interface em inglês: None, Auto, K, M e B](./images/units-display-scale-en.png)

| Opção | O que acontece no relatório | Quando usar |
| --- | --- | --- |
| **Nenhuma** (None) | O modelo não acrescenta escala padrão. Os outros formatos do relatório continuam valendo. | Preços unitários, valores detalhados e números que devem manter a grandeza completa. |
| **Automática** (Auto) | O relatório não recebe uma escala fixa. O formato numérico existente e a escala automática dos eixos dos gráficos continuam valendo. | Para deixar que cada relatório controle a apresentação. |
| **mil** (K) | Divide por 1.000. | Volume de pedidos ou valores em milhares. |
| **mi** (M) | Divide por 1.000.000. | Receita ou custo em milhões. |
| **bi** (B) | Divide por 1.000.000.000. | Totais muito grandes, em bilhões. |

A lista inclui amostras, como **mi (1,23 mi)**, ou **M (1.23M)** em inglês. A amostra ao lado de **Automática** não garante que todo cartão ou tabela vá usar a notação compacta.

Com uma escala fixa no modelo, os relatórios usam pelo menos duas casas decimais; se o formato numérico do modelo tem mais casas, essa precisão é mantida. Por exemplo, 1.234.567,89 com a escala **M** e um formato de duas casas aparece como **1.23M**.

## Entender o resultado em um relatório

A escala do modelo serve de padrão para as medidas que não têm formato numérico explícito no componente do relatório. Um formato explícito no relatório tem prioridade.

No exemplo abaixo, os dois cartões usam **Net Sales = 5.094.084,39**, do mesmo modelo:

- O cartão da esquerda herda **M** e mostra **5.09M**.
- O da direita tem no relatório um formato explícito, sem escala, e mostra **5,094,084.39**.

![Dois cartões com o mesmo valor de Net Sales: 5.09M com o padrão do modelo e 5,094,084.39 com o formato definido no relatório](./images/units-report-comparison-en.png)

O texto **USD** nos títulos dos cartões foi acrescentado para identificar a moeda. Definir a **Unidade** no modelo não põe automaticamente um símbolo de moeda em todos os valores dos gráficos. Quando o valor exibido precisa desse contexto, use um título claro ou o **Prefixo** ou **Sufixo** do formato no relatório.

### Mudar a escala em um componente

Para mostrar o valor completo em um cartão de medida:

1. Selecione o cartão e abra **Dados**.
2. Na medida atribuída, clique em **Mais (⋮) › Formato**.
3. Selecione **Número**.
4. Defina **Unidade** como **Nenhum** e **Casas decimais** como **2**. Ative **Separador de milhar** para facilitar a leitura.
5. Clique em **OK** e salve o relatório.

![Janela Formato de Net Sales em um cartão de medida: Número, Unidade Automático, 1 casa decimal, prefixo $, prévia $11.1M](../Visualization/images/data-format-dialog.png)

**Nesta janela, Unidade é a ordem de grandeza exibida.** Não é a unidade de negócio do modelo, como USD ou pedidos.

A janela abre com o formato em vigor; por isso, mostra a escala do modelo até você mudá-la. Clicar em **OK** sem alterar nada não salva nada. Para retirar o formato do relatório, abra **Formato** de novo, clique em **Restaurar padrão** e depois em **OK**; o padrão do modelo volta a valer.

### Conferir gráficos com eixo compartilhado

Em gráficos de barras, de linhas, de área e de dispersão, a escala padrão do modelo só é aplicada quando todas as medidas sem formato explícito no relatório têm a mesma escala. **Revenue = M** e **Order Count = K**, por exemplo, não formam um padrão coerente para um eixo compartilhado.

Use componentes separados para medidas com significados diferentes ou defina de propósito o formato delas no relatório. Tabelas e cartões de medida aplicam o padrão a cada medida separadamente.

### Unidades de exibição do componente

Rótulos de dados, eixos, rótulos de linhas de referência, marcas dos medidores e faixas de cor dos mapas têm **Unidades de exibição** na aba Estilo. Elas atuam sobre a escala do modelo:

| Unidades de exibição do componente | Resultado com a escala **M** no modelo |
| --- | --- |
| **Seguir formato da medida** | Mostra o texto já na escala do modelo, como *5.09M*. |
| **Automático** | Mantém o **M** do modelo. Se o modelo não tem escala, escolhe K, M ou B conforme o tamanho dos valores. |
| **Milhares (K)**, **Milhões (M)**, **Bilhões (B)**, **Nenhum** | Substitui a escala do modelo neste componente. |

Os valores dos cartões de medida e dos medidores não têm unidades de exibição na aba Estilo: defina a unidade em **Formato**, como acima. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/).

## Formatar porcentagens corretamente

Use **Unidade = %** para identificar uma proporção e um **Formato de dados** de porcentagem para exibi-la. Por exemplo, uma margem de **0,185** com o formato `0.0%` aparece como **18.5%**.

O formato de porcentagem já multiplica por 100 o valor exibido. Um valor de origem **18,5** não é convertido automaticamente em **0,185** quando você escolhe a unidade de porcentagem. Confira a fórmula da medida e como o valor está armazenado na origem.

Nas porcentagens, deixe a **Escala de exibição** em **Nenhuma**. A escala do modelo não se aplica aos formatos de porcentagem.

## Usar o modelo em vários idiomas

As unidades padrão são armazenadas como códigos comuns, e os rótulos seguem o idioma da interface de cada usuário. Um rótulo diferente não quer dizer que a unidade ou os dados mudaram. Unidades personalizadas ficam como foram digitadas.

As escalas disponíveis também dependem do idioma. As interfaces em chinês e japonês oferecem também dez mil (**万**) e cem milhões (**亿**, em japonês **億**), além de milhares, milhões e bilhões. Os relatórios em inglês não aplicam esses dois padrões fixos do modelo; neles continuam valendo o formato do relatório e o comportamento dos eixos.

Em relatórios usados em vários idiomas, prefira **mil** (K), **mi** (M) ou **bi** (B) e confira o resultado no idioma em que serão lidos. Evite pôr uma expressão como “milhões de dólares” na definição de uma unidade nova quando você pode escolher **USD** e **mi** separadamente.

Modelos mais antigos podem conter textos combinados, como **million USD**. O modelador interpreta as combinações que reconhece como uma unidade mais uma escala. Confira os dois campos antes de salvar uma alteração, sobretudo quando a própria origem já guarda valores em escala.

## Usar unidades na biblioteca de métricas e na IA

**Biblioteca de métricas › Nova métrica** e o editor de métricas usam a mesma lista de unidades. A biblioteca tem um campo **Unidade**, mas não um campo **Escala de exibição** separado; configure o padrão dos relatórios na medida do modelo.

Nas unidades padrão, as exportações em JSON mantêm o código. As exportações em CSV trazem **Unidade**, com o código, e **Unidade (exibição)**, com o rótulo no idioma do usuário. Na importação, um código informado tem prioridade sobre um rótulo. Unidades personalizadas e combinações antigas podem continuar como texto; revise-as ao trocar definições entre sistemas.

A comparação de unidades entre o modelo e uma métrica corporativa vinculada usa o código normalizado. Uma diferença só na escala de exibição não é uma divergência de unidade.

Unidades corretas também dão contexto ao Agente de IA para interpretar as medidas. Explique na **Descrição** qual é a unidade base e como as proporções são armazenadas, principalmente em unidades personalizadas. Os demais metadados do modelo estão em [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).

## Resolver uma exibição inesperada

| Sintoma | O que verificar |
| --- | --- |
| O relatório ignora a escala do modelo. | Veja se há um formato explícito em **Formato**, na medida do componente, salve o modelo e recarregue o relatório. |
| Um cartão mostra o total arredondado. | Use uma escala menor ou um formato explícito com mais casas decimais. O valor em si não muda. |
| Um gráfico com várias medidas não usa a escala. | Veja se há escalas misturadas no eixo compartilhado, inclusive uma medida sem escala. |
| Automática não gera o sufixo M ou K. | Ela não impõe um formato compacto a todos os componentes do relatório. Escolha uma escala fixa ou defina um formato no relatório. |
| Uma porcentagem aparece 100 vezes maior. | Veja se a origem armazena uma proporção, como 0,185, ou um valor percentual, como 18,5. |
| Uma unidade não aparece traduzida para um colega. | Pode ser um texto personalizado. Se houver uma unidade padrão com o mesmo significado de negócio, selecione-a. |

## Veja também

- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
