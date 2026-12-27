---
source: ff0f989e6f
title: Semântica de tempo e configurações de tempo padrão
---

# Semântica de tempo e configurações de tempo padrão

O Datafor tem três configurações de tempo, cada uma com uma finalidade. Configure aquela que o recurso em questão usa: uma não substitui a outra.

| Configuração | Onde se configura | O que controla |
| --- | --- | --- |
| **Papel semântico** de tempo | Em um atributo | Identifica os níveis de ano, trimestre, mês, semana ou data, para que relatórios e MDX tratem o campo como tempo. |
| **Campo de tempo padrão** | Em uma medida ou medida calculada | Diz ao agente qual data usar como referência para aquela medida. |
| **Dimensão de tempo padrão** | Nas propriedades do modelo | A data de referência do modelo inteiro. O agente a usa nas medidas sem **Campo de tempo padrão**. Não substitui os papéis de tempo dos atributos. |

## Configurar uma dimensão de tempo

1. Selecione a dimensão na árvore do modelo.
2. Em **Categoria da dimensão**, escolha **Tempo**.
3. Inclua os atributos de que a estrutura de tempo precisa, civil ou fiscal.
4. Crie uma hierarquia do mais amplo para o mais detalhado, como **Ano → Trimestre → Mês → Dia**, com **Tempo: data** atribuído ao atributo de dia.

<div align="left"><img src="./images/analysis-model-time-dimension.png" alt="Dimensão Date configurada com a categoria Tempo e uma hierarquia de datas expandida" width="60%" /></div>

Em cada atributo de tempo, selecione o **Papel semântico** que corresponde:

| O atributo representa | Papel semântico |
| --- | --- |
| Ano | **Tempo: ano** |
| Trimestre | **Tempo: trimestre** |
| Mês | **Tempo: mês** |
| Semana | **Tempo: semana** |
| Data do calendário ou dia | **Tempo: data** |

<div align="left"><img src="./images/analysis-model-time-semantic-roles.png" alt="Atributo Year configurado com o papel semântico Tempo: ano" width="60%" /></div>

Uma legenda como “Ano” não faz do atributo um campo de tempo; é preciso atribuir o papel semântico.

O nível de tempo também pode ser definido na árvore do modelo: clique com o botão direito no atributo, ou abra o menu **⋯** dele, e escolha **Converter tipo › Data › Ano**, **Trimestre**, **Mês**, **Semana**, **Dia**, **Hora**, **Minuto** ou **Data e hora**. **Converter tipo › Texto** ou **Número** faz um atributo de tempo deixar de ser um.

<div align="left"><img src="./images/time-convert-type-hour-minute.png" alt="Menu do atributo de data e hora call_time na árvore do modelo: Converter tipo › Data aberto com Ano, Trimestre, Mês, Semana, Dia, Hora, Minuto e Data e hora, este último marcado" width="505px" /></div>

### Níveis de hora e minuto

Nos relatórios, um atributo de data e hora (uma única coluna do tipo timestamp) ganha uma hierarquia de datas; com **Data e hora**, ela é **Ano → Mês → Dia → valor**. Para analisar por hora ou por minuto, converta o atributo para:

- **Hora**: a hierarquia passa a ser **Ano → Mês → Dia → Hora → valor**.
- **Minuto**: a hierarquia passa a ser **Ano → Mês → Dia → Hora → Minuto → valor**.

Os níveis adicionais levam o nome do atributo, por exemplo *call_time(Hour)*, e agrupam os valores com `yyyy-MM-dd HH` e `yyyy-MM-dd HH:mm`. Eles não aparecem na árvore do modelo como campos separados. **Hora** e **Minuto** só são oferecidos para atributos de data e hora sobre uma única coluna; colunas de data e de texto não os têm. Se a coluna guarda um texto como `2026-09-01 08:01:23.510`, converta-a antes em data e hora, por exemplo com uma coluna personalizada `CAST([job_time] AS TIMESTAMP)` no [Editor de consultas](/documentation/Model/Query-Editor/).

Se relatórios já usam o atributo, a troca entre **Data e hora**, **Hora** e **Minuto** pergunta antes *Alterar a granularidade temporal de "…"?* e lista esses relatórios: os gráficos que usam um nível de hora ou minuto removido passam a indicar um campo ausente, e os filtros salvos em instantes específicos precisam ser escolhidos de novo. Anos, meses e dias não são afetados. **OK** aplica a mudança, e Ctrl+Z a desfaz. Se nenhum relatório usa o atributo, a mudança é aplicada sem pergunta.

### Colunas só com a hora

Quando você adiciona a tabela, uma coluna do tipo hora do dia (um `TIME` do banco, sem data) vira um atributo no nível de hora do dia, com o **Formato da coluna de origem** `HH:mm:ss`. Ele não tem níveis de ano, mês ou dia.

### Formato da coluna de origem

Todo atributo de tempo precisa de um **Formato da coluna de origem** (nas configurações **Avançado** do atributo) que corresponda à forma como o valor está armazenado na origem. A lista oferece os formatos do nível de tempo do atributo; você também pode digitar um padrão. Exemplos:

| Valor armazenado | Nível de tempo | Formato da coluna de origem |
| --- | --- | --- |
| `2005` | Ano | `yyyy` |
| `20051` | Trimestre | `yyyyq` |
| `Q1` | Trimestre | `'Q'q` |
| `200506` | Mês | `yyyyMM` |
| `2005-06` | Mês | `yyyy-MM` |
| `2005-27` (semana 27) | Semana | `yyyy-ww` |
| `20050615` | Dia | `yyyyMMdd` |
| `2005-06-15` | Dia | `yyyy-MM-dd` |
| `2005-06-15 14:30:05.250` | Data e hora, hora ou minuto | `yyyy-MM-dd HH:mm:ss.SSS` |
| `14:30:05` | Hora do dia | `HH:mm:ss` |

Se um atributo de tempo está sem formato na hora de salvar, o modelo mostra “O atributo … na dimensão … não possui formato de data”. Você ainda pode escolher **Continuar e salvar**, mas defina o formato para que as funções de tempo e as datas relativas sejam resolvidas corretamente.

Uma coluna de data e hora precisa de um formato que inclua a hora. Se o formato do atributo não tem horas, como `yyyy-MM-dd`, o **Diagnóstico do modelo** avisa: “O formato de data "yyyy-MM-dd" do atributo "…" não inclui a hora, mas o campo contém data e hora, por isso os formatos de hora definidos nos relatórios não serão aplicados. Altere o formato de data para …”, com o formato a usar. Ao converter um atributo de data e hora com **Converter tipo**, o formato definido preserva a hora.

Os níveis de semana precisam usar o mesmo primeiro dia de **Configurações › Geral › Configuração do sistema › Primeiro dia da semana**; caso contrário, “esta semana” pode apontar para o membro errado.

## Definir a dimensão de tempo padrão do modelo

Sem nenhum objeto selecionado na árvore do modelo, use **Propriedades do modelo > Dimensão de tempo padrão** para indicar, nos metadados do modelo, a dimensão de tempo principal.

<div align="left"><img src="./images/analysis-model-default-time-dimension.png" alt="Propriedades do modelo com Date selecionada em Dimensão de tempo padrão" width="60%" /></div>

O agente usa essa dimensão como referência de data nas medidas que não têm **Campo de tempo padrão** próprio: uma pergunta como “vendas deste ano” é interpretada por um campo de data dela. Se a dimensão for removida mais tarde, o valor pode aparecer com **não existe mais**; limpe-o ou selecione de novo uma dimensão e revise o **Diagnóstico do modelo**.

Se a dimensão que você quer não está na lista, confirme que ela é visível e tem pelo menos um atributo e defina a **Categoria da dimensão** como **Tempo**. Atribuir os papéis semânticos de tempo é uma etapa à parte, necessária para que os atributos funcionem nas consultas que envolvem tempo.

## Definir o campo de tempo de cada medida para o agente

Selecione uma medida ou medida calculada, expanda **Semântica de negócio** e escolha o **Campo de tempo padrão**: o atributo ou nível de hierarquia que representa quando aquilo que a medida mede acontece.

<div align="left"><img src="./images/analysis-model-measure-default-time-field.png" alt="Semântica de negócio de uma medida com a lista Campo de tempo padrão aberta" width="60%" /></div>

Exemplos:

- Vendas líquidas normalmente usam a data do pedido ou da transação.
- Medidas de reembolso podem usar a data da devolução, e não a do pedido.
- Saldos de estoque usam a data da apuração.

Defina o campo separadamente nas medidas cujas datas têm significados diferentes. A configuração da própria medida tem prioridade sobre a **Dimensão de tempo padrão** do modelo, e uma data que o usuário cita na pergunta vale mais que as duas. As medidas sem configuração usam a Dimensão de tempo padrão do modelo. Se nenhuma das duas existe, o agente avalia que data a medida descreve, e a resposta declara essa suposição.

![O agente usa a primeira que existir: uma data citada na pergunta, o Campo de tempo padrão da medida, a Dimensão de tempo padrão do modelo e, sem nenhuma configuração, a própria avaliação, que a resposta declara. O Papel semântico ou Converter tipo define o tipo de nível de cada atributo para os modelos de tempo das medidas rápidas e para as datas relativas, e não escolhe a data do agente](./images/agent-date-precedence.svg)

## Modelos com vários papéis de data

Quando uma mesma origem de datas cumpre vários papéis:

1. Clone a tabela de datas e dê a cada alias um nome que identifique o papel, como **Order Date** ou **Ship Date**.
2. Crie um relacionamento separado de cada alias com a chave correta da tabela fato.
3. Exponha dimensões e hierarquias próprias de cada papel.
4. Atribua ao **Campo de tempo padrão** de cada medida o papel correto.

Os aliases para tabelas com vários papéis estão em [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/).

## Verificações de inteligência de tempo

- Mantenha os níveis da hierarquia em ordem, do período mais amplo até a data.
- Atribua um papel semântico de tempo explícito a cada nível de tempo usado em cálculos.
- Confira o Formato da coluna de origem quando a origem não usa um valor de data nativo.
- Teste os cálculos de acumulado no ano, acumulado no trimestre e comparação entre períodos em mais de um nível da hierarquia.
- Se há várias hierarquias de tempo, selecione campos de tempo explícitos nas medidas e nos modelos de cálculo. As funções YTD e QTD sem argumentos usam a primeira hierarquia de tempo apta; a **Dimensão de tempo padrão** do modelo não influi nessa escolha.
- Revise o **Diagnóstico do modelo** depois de renomear ou remover uma dimensão, um atributo, uma hierarquia ou um nível de tempo.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Uma dimensão de tempo não aparece em **Dimensão de tempo padrão** | Se ela é visível, tem pelo menos um atributo e está na categoria **Tempo**; depois, os papéis semânticos de tempo dela. |
| O agente usa a data errada | O **Campo de tempo padrão** da medida em questão, e não só a configuração do modelo. |
| Os cálculos de tempo usam a hierarquia errada | Os papéis semânticos de tempo, a ordem da hierarquia e a seleção explícita de campos de tempo. |
| Uma configuração mostra **não existe mais** | Selecione o valor de novo ou limpe a referência antiga e abra o diagnóstico de novo. |

## Veja também

- [Criar hierarquias](/documentation/Model/Creating-Hierarchy/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/)
- [Funções MDX](/documentation/Advanced/MDX-Functions/)
