---
source: 1f7447a86b
title: Data
description: Um só componente Data para períodos únicos e intervalos, por campo ou por eixo de tempo, com valor padrão fixo, relativo, de regra personalizada ou de parâmetro.
---

# Data

O componente **Data** filtra por um único período ou por um intervalo de datas. Ele substitui os quatro componentes de data das versões anteriores, que continuam funcionando nos relatórios antigos.

## Configurar os dados

![Configurações de Dados do componente Data: um campo Day, Intervalo e um valor padrão relativo](./images/date-data.png)

| Configuração | Opções | Observações |
| --- | --- | --- |
| **Origem dos dados** | **Campo do modelo**, **Parâmetro** | Parâmetro grava a data em um parâmetro em vez de filtrar. Só com **Filtrar por › Campo**. |
| **Filtrar por** | **Campo**, **Eixo temporal** | *Campo*: escolha um **Modelo de análise** e um **Campo de tempo**. *Eixo temporal*: escolha uma **Granularidade** (Dia, Semana, Mês, Trimestre, Ano) e filtre cada componente pelo campo de **Eixo de tempo** dele. |
| **Modo de seleção** | **Período único**, **Intervalo** | Um dia, uma semana, um mês… ou um início e um fim. |
| **Formato de exibição** | Formatos da granularidade escolhida | Aparece como um exemplo no seu idioma. Não há formatos com hora do dia. |
| **Valor padrão** | **Todas (sem filtro)**, **Relativo**, **Fixo**, **Parâmetro** | Os componentes Data novos começam com **Todas (sem filtro)**. |

Mudar **Filtrar por** ou **Modo de seleção** converte o próprio componente: ele mantém os vínculos e as referências, converte o valor padrão, e tudo se desfaz em uma só etapa.

Enquanto nenhum campo de tempo foi escolhido, o componente mostra **Escolher um campo de data** no modo de edição e nada no modo de visualização.

## Filtrar pelo eixo de tempo

Com **Filtrar por › Eixo temporal**, o componente Data não fica preso a um campo do modelo. Ele filtra cada componente pelo campo de **Eixo de tempo** desse componente (**Dados › Eixo de tempo**). Assim, um só componente Data filtra gráficos feitos com campos de data diferentes, como Sales Date e Purchase Date, ou com níveis de tempo diferentes.

O período selecionado é aplicado a cada eixo de tempo no nível dele, desde que esse nível seja tão detalhado quanto a **Granularidade** do componente Data ou mais. Por exemplo, com **Granularidade › Ano** e 1998 selecionado:

| Eixo de tempo do componente | Condição aplicada |
| --- | --- |
| Sales Month | Janeiro de 1998 a dezembro de 1998 |
| Purchase Year | 1998 |

Os níveis de hora e de minuto contam como mais detalhados que o dia: com **Granularidade › Dia** e 16 de dezembro selecionado, um gráfico cujo eixo de tempo é um nível de hora mostra as 24 horas desse dia. A condição é enviada ao banco de dados como um intervalo sobre a coluna de data e hora.

Um eixo de tempo menos detalhado não é filtrado: com **Granularidade › Mês**, um componente cujo eixo de tempo é um campo de ano aparece esmaecido em [Interações](#interactions), com a indicação *Eixo de tempo menos detalhado que a data – ainda não filtrado*.

## Valores padrão

- **Todas (sem filtro)**: nenhuma condição de data. A caixa mostra **Todas as datas** e tem um botão de limpar; **Redefinir para o padrão** volta a não filtrar.
- **Fixo**: as datas da caixa abaixo. Escolher uma data na tela durante a edição também define um padrão fixo, arredondado para a granularidade. A escolha de quem lê, no modo de visualização ou em **Visualizar**, nunca muda o padrão salvo; por isso, **Atualizar** e **Redefinir para o padrão** voltam a ele. As datas fixas são salvas como datas do calendário, e quem lê vê as mesmas datas em qualquer fuso horário.
- **Relativo**: um período calculado a partir da data de quem lê, toda vez que o relatório abre. A lista se divide em **Período atual**, **Período anterior**, **Recente** e **Personalizado**, e cada opção mostra o intervalo que representa hoje.
- **Parâmetro**: o valor do parâmetro escolhido em **Parâmetro**. Se ele não tiver valor, vale o período atual.

![Períodos relativos prontos com o intervalo que cada um representa](./images/date-relative-presets.png)

*Últimos N dias*, *Últimos N meses* e *Últimos N anos* incluem hoje: em 9 de outubro de 2026, *Últimos 7 dias* vai de 3 a 9 de outubro.

### Período mais recente

Com **Filtrar por › Campo** e **Modo de seleção › Período único**, o grupo **Período atual** também oferece **Período mais recente**: o último período que tem dados, em vez do período que contém o dia de hoje. Use essa opção quando os dados chegam com atraso, por exemplo em cargas mensais: *Este mês* fica vazio até os dados do mês serem carregados, enquanto *Período mais recente* sempre cai em um período com dados.

![Período mais recente na lista relativa de um componente Data de período único, ao lado de Hoje](./images/date-latest-period.png)

- Um período tem dados quando as tabelas fato do modelo têm pelo menos uma linha dele. Os períodos que a tabela de datas traz adiantados, como os meses até o fim do ano, são pulados. Se o modelo tem várias tabelas fato, uma linha em qualquer uma delas conta.
- A busca é feita toda vez que o relatório abre, antes de os gráficos carregarem, de modo que eles já aparecem filtrados por esse período, e de novo quando se usa **Atualizar**. A opção mostra na lista o período encontrado da última vez.
- Ela não é oferecida com **Filtrar por › Eixo temporal** nem com **Intervalo**. Ao mudar para um deles, entra no lugar o valor padrão desse modo.
- Uma data passada na URL do relatório prevalece sobre ela, como acontece com os outros valores padrão.

Os [filtros de lista](/documentation/Visualization/List-Box/#latest-period) seguem a mesma regra.

### Regras personalizadas

**Personalizado…**, no fim da lista relativa, monta uma regra com uma direção (**Anteriores**, **Seguintes** ou **Atual**; para um período único, **Atual**, **Para trás** ou **Para frente**), um número e uma unidade, **Móvel** ou **Calendário**, **Incluir hoje** ou **Excluir hoje** e **Mais › Deslocar para trás**. Cada parte está explicada, com exemplos, em [Regras personalizadas](/documentation/Analysis/Relative-Date-Filtering/#custom-rules).

## Usar o componente Data como referência

O filtro **Relativo** de um gráfico pode contar a partir do período escolhido em um componente Data, e não a partir de hoje, por exemplo *o mês anterior ao mês selecionado*. No **Tempo de referência** do filtro, escolha o componente Data; se ele for de intervalo, escolha **Todo o intervalo de** (o padrão), **Início de** ou **Fim de**. Veja [Filtros relativos de componente](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).

## Interações

![Interações do componente Data: Filtrar todos os componentes, a lista de assinantes e Gravar no parâmetro](./images/date-actions.png)

- **Filtrar todos os componentes** (ativado por padrão) filtra todos os componentes que a data consegue filtrar, inclusive os que forem adicionados depois. Para escolher você mesmo, desative a opção e marque os componentes em **Assinante**.
- Os componentes que ainda não podem ser filtrados aparecem esmaecidos, por exemplo com *Sem eixo de tempo – ainda não filtrado* ou *Eixo de tempo menos detalhado que a data – ainda não filtrado*. Mesmo assim, você pode marcá-los.
- Com **Filtrar por › Campo**, componentes de outro modelo também podem ser filtrados; eles são listados à parte.
- **Gravar no parâmetro** também grava a data selecionada em um parâmetro do relatório ou global: `YYYY-MM-DD` para uma data única, `["start","end"]` para um intervalo. A lista mostra primeiro os parâmetros de data e depois os de texto; os globais têm a indicação *(global)*. Os numéricos aparecem, mas não podem ser escolhidos, porque não comportam uma data.

## Vincular o componente Data a um parâmetro

Com **Origem dos dados › Parâmetro** e um parâmetro de **Data** com **Qualquer valor**, o componente define o parâmetro em vez de filtrar. Veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/).

## Estilo

| Grupo | O que define |
| --- | --- |
| **Título** | **Mostrar** e **Posição** (Acima ou À esquerda). |
| **Conteúdo** | **Alinhamento do conteúdo** (onde fica a caixa de entrada em um componente mais alto) e **Tamanho do controle** (espaçamento Compacto, Padrão ou Espaçoso). |
| **Moldura do componente** | Fundo, borda, raio e sombra do componente inteiro. Transparente por padrão, para deixar ver o tema da página. |
| **Caixa de entrada** | Fundo, borda, raio e sombra da própria caixa de data. As configurações feitas no grupo *Effects* antes da versão 10.00 ficam aqui. |

## Semanas

*Esta semana*, *Semana passada* e os intervalos de semanas começam no dia definido em **Configurações › Geral › Configuração do sistema › Modelagem › Primeiro dia da semana** (segunda-feira por padrão). Use o mesmo dia da definição de semana do seu modelo.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Os gráficos mostram *Sem dados com os filtros atuais*. | O período relativo pode ser posterior à última data carregada. Passe o mouse sobre o gráfico e abra **Condições** para ver o intervalo de datas. |
| Um componente não é filtrado. | No modo Eixo temporal, ele precisa de um campo de **Eixo de tempo** com a granularidade do componente Data ou mais fina; veja [Filtrar pelo eixo de tempo](#filter-by-time-axis). |
| *Últimos 7 dias* difere em um dia de um relatório antigo. | Desde a versão 10.00, os períodos *Últimos N* incluem hoje. |

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Filtros de data relativa](/documentation/Analysis/Relative-Date-Filtering/) · [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
