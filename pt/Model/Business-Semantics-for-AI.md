---
source: b602946ddb
title: Semântica de negócio para a IA
description: Descreva dimensões, atributos e medidas na linguagem do negócio, defina papéis semânticos, unidades, datas padrão, registros excluídos por padrão e fórmulas de proporção e vincule medidas à biblioteca de métricas, para que o Agente de IA associe cada pergunta aos campos certos.
---

# Semântica de negócio para a IA

A semântica de negócio torna os objetos técnicos do modelo compreensíveis para quem monta relatórios e para as análises com IA. Ela não muda o tipo dos dados de origem nem os cálculos. Acrescente metadados onde o nome no banco, sozinho, não expressa o significado de negócio.

Selecione um objeto na árvore **Modelo de análise** ou na tela do modelo e edite-o no painel **Atributos**, à direita. O painel se divide em **Configuração principal**, **Semântica de negócio**, **Avançado** (só em atributos) e **Governança de métricas** (só em medidas). Além da legenda, o Agente de IA lê **Papel semântico** e **Formato de dados**, em **Configuração principal**, e os grupos **Semântica de negócio** e **Governança de métricas**.

Os metadados não precisam ser perfeitos, mas precisam ser legíveis e escritos na linguagem do negócio. Quando uma forma de perguntar não funciona, corrija primeiro a descrição ou os aliases; raramente é preciso reestruturar o modelo.

Para descobrir o que falta, deixe a IA perguntar: o [Questionário de negócio](/documentation/Model/Business-Questionnaire/) lê o modelo, pergunta sobre as convenções que não consegue ver nos dados e preenche a maior parte dos campos abaixo com as suas respostas.

## Configurar o modelo

Sem nenhum objeto selecionado na árvore, use **Propriedades do modelo** para definir:

- **Nome**: o nome do modelo que os usuários veem.
- **Descrição**: a área de negócio, os dados que o modelo abrange e para que ele serve.
- **Dimensão de tempo padrão**: a dimensão de tempo designada para o modelo, armazenada nos metadados dele.

A Dimensão de tempo padrão é uma escolha única, no nível do modelo. O agente a lê como indicação da data de referência do modelo inteiro: quando uma medida não declara um **Campo de tempo padrão** próprio, “este ano” é interpretado por um campo de data dessa dimensão. O campo da própria medida sempre tem prioridade, e uma data que o usuário cita vale mais que os dois. Um modelo sem dimensão de tempo também é válido.

## Escrever legendas e descrições

Legendas e descrições são a matéria-prima do agente: as palavras da pergunta precisam corresponder a uma legenda, a um alias ou a uma descrição.

| Objeto | O que escrever |
| --- | --- |
| Dimensão | A entidade de negócio que ela representa: “Cadastro de produtos, com marca e categoria” |
| Atributo | O significado de negócio: “Código único do produto, igual ao código do item no ERP” |
| Hierarquia | O caminho de detalhamento: “País → Estado → Cidade” |
| Medida | A definição de negócio: “Vendas das lojas com impostos, sem as devoluções” |
| Medida calculada | O que mede e como: “Taxa de margem bruta = margem bruta / vendas” |

- **Use palavras do negócio nas legendas**: “Vendas”, e não `AMT_1`.
- **Diferencie campos de mesmo nome com significados diferentes.** É comum e legítimo um modelo ter “Vendas (brutas)” e “Vendas líquidas”, mas cada descrição precisa dizer o que inclui e o que exclui. Essa é a causa mais frequente de respostas erradas.
- **Não ponha SQL nem nomes de tabelas nas descrições.** O agente não precisa deles, e os usuários não conseguem lê-los.

Uma boa descrição responde às perguntas que o nome da coluna não responde:

- Que registros entram ou ficam de fora?
- O valor é bruto, líquido, reservado, pago, estimado ou reconhecido?
- Que campo de tempo define o período do relatório?
- Que unidade e que escala valem?

O **Diagnóstico do modelo** lista, na categoria **Completude semântica**, todos os objetos que “não tem uma descrição que a IA possa ler”. Use essa lista para conferir o que falta; veja [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/).

## Descrever dimensões e atributos

Em uma dimensão, configure uma legenda clara, a descrição, os aliases e uma **Categoria da dimensão**, como Entidade de negócio, Tempo, Geografia ou Categoria.

Em um atributo, configure:

| Propriedade | Orientação |
| --- | --- |
| **Legenda** | Use o termo que os usuários dos relatórios esperam. |
| **Papel semântico** | Indique se o campo é um ID, nome, categoria, status, indicador, tempo, geografia, valor numérico ou campo de ordenação. |
| **Descrição** | Diga o que um valor representa. Inclua o escopo e as exclusões importantes. |
| **Aliases** | Acrescente termos de negócio que sejam alternativas de fato, e não variações de grafia sem utilidade para o usuário. |
| **Valores de exemplo** | Acrescente alguns valores representativos quando ajudarem a identificar o significado do campo. |

<div align="left"><img src="./images/analysis-model-attribute-semantics.png" alt="Propriedades de um atributo com Legenda, Papel semântico, Descrição, Aliases, Valores de exemplo e as configurações de Avançado" width="100%" /></div>

### Aliases e valores de exemplo

Os **Aliases** (de dimensões, atributos e medidas) são separados por vírgulas. Registre as palavras que os usuários realmente usam: termos coloquiais, abreviações, nomes de colunas em inglês e os nomes que cada departamento dá à mesma coisa. Toda formulação que alguém tentou e que não levou a nenhum campo deve entrar aqui.

- Dimensão: `goods, items, SKUs`
- Atributo: `product code, SKU, item number`
- Medida: `revenue, sales, turnover`

Os **Valores de exemplo** (só em atributos, abaixo de **Aliases**) resolvem outro tipo de falha: o usuário cita um valor, e não um campo. “Vendas da East Region no mês passado” não menciona “região”, e o agente precisa saber a que campo pertence “East Region”. Um campo de região pode ter `East, North, South`; um de status, `Completed, Cancelled`.

- Bastam de três a cinco valores representativos. Em campos com algumas dezenas de membros, o próprio agente lê todos; por isso, os valores de exemplo importam mais em campos com muitos membros: cidades, lojas, produtos, clientes.
- Escreva os valores como aparecem nos dados. O agente só os usa para escolher o campo; o filtro continua sendo comparado com os membros reais, e um valor de exemplo nunca vira filtro sozinho.
- Eles passam a valer alguns minutos depois que você salva o modelo; não é preciso reindexar.

### Papéis semânticos

O **Papel semântico** de um atributo (em **Configuração principal**) muda como o agente entende o campo:

- **Tempo: ano**, **Tempo: trimestre**, **Tempo: mês**, **Tempo: semana** e **Tempo: data** definem a granularidade de tempo do campo, para que “tendência por mês”, “mesmo período do ano passado” e “mês a mês” tenham a que se referir. Monte a hierarquia de datas completa (Ano → Trimestre → Mês e, se quiser, → Dia) e dê a cada nível o papel correspondente. Veja [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/).
- **Geografia: país**, **Geografia: estado / província**, **Geografia: cidade**, **Identificador / Código**, **Nome / Nome de exibição**, **Categoria**, **Tipo**, **Segmento / Faixa**, **Status**, **Indicador**, **Atributo numérico** e **Campo de ordenação** ajudam o agente a avaliar como o campo é usado: um código não é um bom rótulo de agrupamento, e um status costuma ser um filtro.

As configurações avançadas de um atributo podem incluir **Campo de legenda**, **Formato da coluna de origem**, **Campo de ordenação** e **Formatador de membro**. Confira se o formato de origem corresponde ao valor armazenado.

O **Formatador de membro** oferece **Sem formatador de membro** e **Dicionário**. **JavaScript** só aparece quando o administrador ativou os scripts de modelo ao iniciar o servidor; como o script é executado no servidor, deixe-o para autores de modelos de confiança. Em um servidor sem scripts:

- Um modelo que já usa um formatador de membro JavaScript mostra **Sem formatador de membro**.
- Um modelo que contém qualquer script não pode ser salvo nem publicado; o salvamento falha com `SCHEMA_SCRIPT_FORBIDDEN: model scripting is disabled on this server`.

Classes de formatador personalizadas nunca são aceitas (`SCHEMA_SCRIPT_FORBIDDEN: custom formatter classes are not allowed`); a exceção é o formatador integrado **Dicionário**.

## Descrever medidas

Em cada medida ou medida calculada visível para os usuários, defina uma legenda e uma descrição precisas, os aliases de negócio mais comuns e estes campos:

| Campo | Grupo | Efeito no agente |
| --- | --- | --- |
| **Formato de dados** | Configuração principal | Com um formato de porcentagem como `0.00%`, o agente apresenta uma proporção como 41%, e não 0,41. Obrigatório para proporções. |
| **Escala de exibição** | Configuração principal | O agente e os relatórios apresentam o número nesta ordem de grandeza (mil, mi, bi; K, M, B em inglês). Use-a em valores e contagens lidos como tendência; deixe os valores detalhados sem escala. |
| **Unidade** | Semântica de negócio | O agente cita a unidade no idioma do leitor (dólares, dias, pedidos). Escolha uma unidade padrão ou digite a sua; as já usadas no modelo aparecem primeiro. Veja [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/). |
| **Direção** | Semântica de negócio | **Quanto maior, melhor**, **Quanto menor, melhor** ou **Neutro**: define se uma variação é descrita como boa ou ruim. Use **Quanto menor, melhor** em custos e taxas de devolução. |
| **Campo de tempo padrão** | Semântica de negócio | A data pela qual “este ano” é interpretado nesta medida; veja abaixo. |
| **Dimensões recomendadas** | Semântica de negócio | De uma a três dimensões pelas quais os usuários mais dividem esta medida. Quando uma pergunta pede uma divisão sem dizer por qual eixo, o agente agrupa primeiro por elas. Também as usa para decompor uma variação (“por que as vendas caíram?”), e as perguntas sugeridas na página inicial do modelo recorrem a elas. Uma dimensão citada pelo usuário sempre prevalece, e nenhum agrupamento é acrescentado a uma pergunta que não pediu um. |
| **Excluído por padrão** | Semântica de negócio | Registros que o agente deixa fora desta medida, a menos que a pergunta seja sobre eles, como *Store Sales / Status é Cancelled, Test*. Só é definido pelo [Questionário de negócio](/documentation/Model/Business-Questionnaire/); o × ao lado de uma entrada a remove. As medidas calculadas não têm este campo. |

<div align="left"><img src="./images/analysis-model-net-sales-business-semantics.png" alt="Semântica de negócio de uma medida com descrição, aliases, unidade, direção, campo de tempo padrão, dimensões recomendadas e o grupo Governança de métricas recolhido" width="250px" /></div>

Com várias medidas selecionadas, campos como **Unidade** e **Direção** podem ser definidos de uma vez. Legenda, descrição, aliases e a vinculação à métrica corporativa identificam uma única medida e são definidos um a um.

### Campo de tempo padrão

Uma tabela fato de pedidos costuma ter data do pedido, data de envio e data de entrega. Quando o usuário diz “este ano”, o agente precisa decidir qual delas vale. Sem uma declaração, ele pergunta ou deduz pelas descrições, e nenhuma das duas saídas é estável.

Defina o **Campo de tempo padrão** da medida com um atributo de tempo ou um nível de hierarquia. “Vendas deste ano” passa a ser interpretado por essa data, e os **Detalhes técnicos** da resposta a mostram como data de referência. Cada medida pode ter a sua: “Valor reembolsado” pode usar a data da devolução, e “Vendas”, a data do pedido. Uma medida sem esse campo usa a **Dimensão de tempo padrão** do modelo (veja [Configurar o modelo](#configure-the-model)).

### Escrever proporções como numerador e denominador

Quando o agente vê o numerador e o denominador de uma proporção, ele consulta os dois e a calcula por conta própria. As comparações da proporção entre períodos (com o ano anterior, com o mês passado) ficam exatas, e uma pergunta como “por que mudou?” pode separar a contribuição de cada membro em duas partes: a do peso dele no denominador e a da proporção dele. Uma proporção sem componentes visíveis é opaca: a comparação pode faltar, e a resposta pode ser parcial.

O agente só lê os componentes da fórmula de uma medida calculada nestas formas:

| Forma | Exemplo |
| --- | --- |
| `N / D` ou `(N) / (D)` | `[Measures].[Gross Profit] / [Measures].[Net Sales]` |
| `IIf(D = 0, NULL, N / D)` | `IIf([Measures].[Paid Orders] = 0, NULL, [Measures].[Net Sales] / [Measures].[Paid Orders])` |
| `N - D` (uma diferença) | `[Measures].[Net Sales] - [Measures].[Cost]` |

- N e D precisam ser, cada um, uma medida que os usuários possam ver ou uma expressão entre parênteses igual à de outra medida calculada visível. Por exemplo, `([Measures].[Net Sales] - [Measures].[Cost]) / [Measures].[Net Sales]` funciona se o modelo também tem uma medida calculada visível Gross Profit = Net Sales − Cost.
- `*100`, qualquer outra função ou três ou mais operandos tornam a proporção opaca. Para mostrar uma porcentagem, use um **Formato de dados** de porcentagem em vez de multiplicar por 100.
- Se a fórmula não cabe em nenhuma dessas formas, vincule a medida a uma métrica da biblioteca de métricas cujo **Método de cálculo** seja **Razão**, **Diferença** ou **Taxa de atingimento**, com as métricas que servem de operandos vinculadas no mesmo modelo. Os componentes declarados na fórmula do modelo têm prioridade.
- As relações declaradas também respondem a perguntas do tipo “é A ou B?”. Com Average Order Value = Net Sales / Paid Orders declarado, uma variação nas vendas líquidas pode ser dividida entre a contribuição dos pedidos pagos e a do valor médio do pedido.

## Vincular uma métrica corporativa governada

Uma definição da biblioteca de métricas só passa a reger o cálculo do agente depois de vinculada a uma medida do modelo. Para vincular uma medida ou medida calculada que já existe:

1. Selecione a medida.
2. Expanda **Governança de métricas**.
3. Selecione uma **Métrica corporativa**.
4. Revise as diferenças de unidade, direção, aliases e versão da métrica. Os aliases que a biblioteca não tem aparecem em **Sinônimos ausentes na biblioteca de métricas**; **Adicionar à biblioteca de métricas** os acrescenta.
5. Defina a **Granularidade válida** só quando a métrica deixa de fazer sentido em outras granularidades (vendas por metro quadrado, por exemplo, só valem por loja e mês).
6. Salve o modelo.

Para criar uma medida calculada nova a partir de uma métrica, escolha **Referenciar da biblioteca de métricas** ao criá-la, selecione a métrica e clique em **Próximo: escrever fórmula**.

Deixar a **Granularidade válida** vazia não restringe a métrica a dimensões específicas. Mantenha uma medida por métrica em cada modelo: se você vincula uma métrica que outra medida do modelo já usa, abre-se **Métrica já vinculada**, com o aviso de que o Agente de IA não sabe com qual delas calcular. Se você a vincular mesmo assim, o diagnóstico do modelo aponta as duas medidas como Erro.

Ao salvar o modelo, são gravados na biblioteca de métricas a vinculação e um instantâneo da implementação da medida (agregação ou fórmula); só depois disso a definição pode ser comparada. Se você renomear a medida ou mudar a fórmula, salve de novo: o instantâneo é atualizado e a vinculação passa a **Requer comparação**. Veja [Revisar a consistência das definições](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

As vinculações também definem o modelo: quando um usuário pergunta sem escolher um, o agente responde a partir do modelo ao qual a métrica citada está vinculada. Vincule cada métrica no modelo que deve responder por ela.

Trocar ou limpar a métrica corporativa selecionada apaga o mapeamento de dimensões existente. Limpá-la também apaga a Granularidade válida. Para levar à biblioteca aliases que só a medida tem, é preciso permissão de gravação na biblioteca de métricas. O comando Desfazer do editor do modelo não reverte o que já foi gravado no registro externo.

Se uma vinculação mostra **Não registrada**, salve o modelo e tente de novo ou atualize o status dela.

O fluxo completo de governança está em [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## Lista mínima de verificação

Antes que os usuários comecem a fazer perguntas ao Agente de IA sobre um modelo:

1. Descreva todas as dimensões, medidas e medidas calculadas visíveis para os usuários.
2. Atribua papéis semânticos aos IDs, nomes, campos de tempo e campos de geografia importantes.
3. Defina a unidade e a direção das medidas.
4. Se a maioria das medidas segue a mesma data, defina a Dimensão de tempo padrão do modelo e dê um Campo de tempo padrão próprio a cada medida que segue outra data. O agente lê primeiro o campo da medida e recorre à dimensão do modelo quando a medida não declara nenhum.
5. Resolva no diagnóstico as dicas de completude semântica.
6. Responda ao [Questionário de negócio](/documentation/Model/Business-Questionnaire/), pelo menos às perguntas de **Convenções de negócio**.

Ao salvar o modelo, o índice de conhecimento dele para a IA é criado ou atualizado em segundo plano, desde que **Construir automaticamente o índice de conhecimento** esteja ativo (é o padrão; fica no alto de **Configurações › Agente de IA › Índices de conhecimento**). Os administradores também podem iniciar essa criação com a ação **Preparar dados para IA** do modelo, na página Modelos, e acompanhar o andamento em **Configurações › Agente de IA › Índices de conhecimento**.

## Veja também

- [Questionário de negócio](/documentation/Model/Business-Questionnaire/)
- [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
