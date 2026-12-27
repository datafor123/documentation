---
source: 112c149a5c
title: Melhorar as respostas do Agente de IA
description: O que usuários de negócio, autores de modelos, responsáveis por métricas e administradores podem fazer para que o Agente de IA responda com mais precisão, e como confirmar que uma mudança funcionou.
---

# Melhorar as respostas do Agente de IA

Este guia é para todos que trabalham com o Agente de IA: quem pergunta, os autores que mantêm os modelos de análise, os responsáveis pelas definições da biblioteca de métricas e os administradores. A qualidade das respostas depende sobretudo do que o agente recebe. Cada seção diz o que uma dessas pessoas pode fazer, com links para as páginas que descrevem as configurações por inteiro.

## 0. De onde vem o que o agente entende

O agente não adivinha a estrutura das tabelas nem inventa definições a partir de conhecimento geral. Para responder, ele lê três fontes:

| Fonte | Quem mantém | Onde | O que ela decide |
| --- | --- | --- | --- |
| **Semântica de negócio do modelo de análise** | Autores de modelos | Modelador → painel **Atributos** | Se as palavras do usuário levam a um campo; como são entendidos o tempo, as unidades, as porcentagens e o “quanto maior, melhor” |
| **Biblioteca de métricas** | Responsáveis pelas métricas | Console → **Dados › Biblioteca de métricas** | O que um termo de negócio significa, que medida o calcula, que modelo responde a uma pergunta que não indica nenhum e se o número precisa de uma ressalva |
| **Índice de conhecimento** (índice vetorial antes da versão 10.00) | Criado automaticamente quando um modelo é salvo; os administradores acompanham | **Configurações › Agente de IA › Índices de conhecimento**; **Preparar dados para IA** no modelo | Se os termos de negócio e os valores (“East Region”, “Completed”) são reconhecidos |

A isso se soma **a própria pergunta**. As seções dos autores de modelos e dos responsáveis por métricas terminam com uma forma de confirmar o resultado, para você mesmo verificar cada mudança.

---

## 1. Se você faz as perguntas

### 1.1 Pergunte com os nomes da biblioteca de métricas

Se a sua empresa registrou métricas corporativas na biblioteca (por exemplo, **Net Sales** ou **Average Order Value**), **pergunte com o nome da métrica ou com um dos sinônimos dela**. O agente calcula então a definição registrada, e não um campo do modelo com nome parecido.

- “Net Sales por Region neste ano” é calculado com a definição certificada.
- “Como a Net Sales é definida?” traz da biblioteca a definição de negócio, as ressalvas, a unidade e a direção, e diz que modelo a implementa hoje. Nenhuma consulta é executada. Se a resposta tem uma definição de negócio e um responsável, o termo está registrado.
- Quando uma palavra corresponde a duas métricas (por exemplo, **Profit Rate** como sinônimo de **Gross Margin Rate** e de **Contribution Margin Rate**), o agente lista as candidatas e pede que você escolha. Ele nunca escolhe uma sem avisar.

Com **Modelo automático**, o nome da métrica também escolhe o modelo: o cartão da resposta diz “Base: um indicador correspondente à pergunta está vinculado a este modelo.” Veja [Agente de IA](/documentation/AI-Agent/AI-Chat/).

### 1.2 Leia as notas de governança da resposta

Uma resposta que envolve uma métrica corporativa às vezes traz uma nota curta. Cada nota tem um sentido fixo e mostra quem pode resolver o caso:

| Nota na resposta | O que significa | O que fazer |
| --- | --- | --- |
| A definição não está certificada ou ainda é rascunho | O registro na biblioteca de métricas é um rascunho. O número é dado normalmente, mas a área de negócio ainda não endossou a definição. | Peça ao responsável pela métrica que a revise e clique em **Marcar como certificada**. |
| O número não foi calculado por uma vinculação certificada | A biblioteca define a métrica, mas nenhuma medida do modelo atual está vinculada a ela; por isso, o agente usou um campo do modelo. | Peça ao autor do modelo que vincule uma medida à métrica. |
| A definição não está certificada nesta granularidade | A dimensão pedida (por exemplo, por cidade) está fora da **Granularidade válida** da métrica. O número é calculado mesmo assim. | Em geral, nada. Se essa granularidade é mesmo necessária, peça ao responsável pela métrica que a inclua. |
| Possível desvio ou implementação que contradiz a definição | A comparação encontrou um conflito entre a fórmula do modelo e a definição de negócio; a resposta diz qual. | Leve o caso ao responsável pela métrica e ao autor do modelo: mudem a definição ou a fórmula e comparem de novo. |
| Nova verificação pendente ou definição alterada | A definição ou a implementação no modelo mudou e ainda não foi comparada de novo. | Peça ao autor do modelo que clique em **Comparar com a nova definição** na aba **Vinculações de métricas**. |

Essas notas aparecem **só quando a métrica está registrada na biblioteca de métricas**. Se não há nota, das três uma: o termo não está na biblioteca; a definição e a implementação já foram comparadas e coincidem; ou a métrica é um rascunho gerado a partir do modelo (marcado com **Do modelo**), cuja definição ninguém editou ainda. O primeiro caso já é um sinal; veja §3.2.

Quando o agente pergunta “qual data?” ou “qual definição?”, há dois candidatos no modelo ou na biblioteca. Escolha um. Se a mesma pergunta volta sempre, corrija na origem: o **Campo de tempo padrão** da medida ou os sinônimos da métrica.

---

## 2. Se você mantém o modelo de análise

### 2.1 Lista de verificação

Trabalhe no painel **Atributos** do modelador. Cada item leva à descrição completa em [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).

1. **Nomes de exibição e descrições na linguagem do negócio** em toda dimensão, atributo, hierarquia, medida e medida calculada que o usuário vê. Campos com nome parecido e significado diferente (“Sales (gross)” e “Net Sales”) precisam dizer o que incluem e o que excluem; é a causa mais comum de respostas erradas. [Escrever legendas e descrições](/documentation/Model/Business-Semantics-for-AI/#write-captions-and-descriptions)
2. **Aliases** com as palavras que os usuários de fato usam e **Valores de exemplo** nos atributos com muitos membros (cidades, lojas, produtos), para que uma pergunta que só cita um valor (“vendas de East Region”) chegue ao campo certo. [Aliases e valores de exemplo](/documentation/Model/Business-Semantics-for-AI/#aliases-and-sample-values)
3. **Papéis semânticos**: os de tempo em todos os níveis de uma hierarquia de datas completa, além dos de geografia, código, nome e status. [Papéis semânticos](/documentation/Model/Business-Semantics-for-AI/#semantic-roles)
4. **Datas padrão**: a **Dimensão de tempo padrão** do modelo, quando a maioria das medidas segue uma mesma data, e o **Campo de tempo padrão** da medida, para as exceções. [Campo de tempo padrão](/documentation/Model/Business-Semantics-for-AI/#default-time-field)
5. **Propriedades das medidas**: um **Formato de dados** de porcentagem nas razões, **Unidade**, **Escala de exibição**, **Direção** (**Quanto menor, melhor** para custos e taxas de devolução) e de uma a três **Dimensões recomendadas**, que definem o agrupamento quando a pergunta não diz qual e a decomposição quando se pergunta por que um valor mudou. [Descrever medidas](/documentation/Model/Business-Semantics-for-AI/#describe-measures)
6. **Razões como numerador / denominador** (`N / D`, `IIf(D = 0, NULL, N / D)` ou, para uma diferença, `N - D`), sem `*100`. De outra forma, a comparação da razão com o ano anterior pode ficar parcial, e as variações dela não podem ser decompostas. [Escrever proporções como numerador e denominador](/documentation/Model/Business-Semantics-for-AI/#write-ratios-as-numerator-and-denominator)
7. **Vinculações** às métricas corporativas, uma medida por métrica em cada modelo; depois, salve o modelo. As vinculações também escolhem o modelo nas perguntas feitas com **Modelo automático**; por isso, vincule cada métrica no modelo que deve responder por ela. [Vincular uma métrica corporativa governada](/documentation/Model/Business-Semantics-for-AI/#bind-a-governed-enterprise-metric)

Para encontrar descrições que faltam, use como lista a aba **Diagnóstico do modelo**, abaixo da tela do modelo (categoria **Completude semântica**). Veja [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/).

Ao lado dela, a aba **Questionário de negócio** trata do que só o negócio sabe responder: a que objeto uma palavra comum se refere, a data padrão, que registros ficam de fora por padrão (a propriedade **Excluído por padrão** da medida), as unidades, se maior é melhor e os detalhamentos habituais. A IA lê o modelo e pergunta; cada resposta é gravada no modelo. Responda uma vez em um modelo novo e de novo, com **Procurar novas perguntas**, depois de mudanças maiores. Veja [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).

### 2.2 Comparar as definições

Depois de vincular e salvar, clique em **Comparar definição** na linha **Consistência da definição** da medida, ou em **Comparar tudo** na aba **Vinculações de métricas**. Os estados **Possível desvio** e **Requer comparação** que ninguém resolveu aparecem como estão nas respostas dos usuários (§1.2): um aviso visível é melhor que um número talvez errado com ar de certeza. Os estados e o que fazer em cada um estão em [Revisar a consistência das definições](/documentation/Metrics-Library/Metrics-Library/#_5-review-definition-consistency).

### 2.3 Depois de mudar o modelo: o índice de conhecimento

Assim que o modelo é salvo, o agente vê os novos metadados. O **índice de conhecimento** acompanha sozinho enquanto **Construir automaticamente o índice de conhecimento** está ativado, o que é o padrão (a chave fica no alto de **Configurações › Agente de IA › Índices de conhecimento**). Salvar o modelo, inclusive com **Salvar como**, copiá-lo ou importá-lo como modelo novo cria ou atualiza o índice em segundo plano. Confira o resultado em **Configurações › Agente de IA › Índices de conhecimento**.

- Mudar só o nome de exibição não atualiza o índice.
- Com a chave desativada, use **Preparar dados para IA** no modelo depois de mudar descrições, aliases, campos ou hierarquias.
- Depois de trocar o modelo de embedding, todos os índices aparecem como **Inválido**; clique em **Reconstruir índice** em cada um.

Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

### 2.4 Como confirmar que funcionou

1. Refaça a pergunta com as mesmas palavras que falharam antes e veja se agora ela chega ao campo certo.
2. Faça uma pergunta que cite só um valor, não um campo (“vendas de East Region no mês passado”), e veja se “East Region” foi para o campo certo. Os campos com muitos membros dependem dos valores de exemplo; um valor reconhecido mostra também que o índice está em ordem.
3. Pergunte “vendas deste ano” e confira, em **Detalhes técnicos** › **Como eu li a pergunta**, se a data de referência é o campo que você definiu como padrão; em uma medida que não tem um, confira se a data vem da **Dimensão de tempo padrão** do modelo.
4. Peça uma razão (“Gross Margin Rate por Category”) e veja se ela aparece como porcentagem.
5. Peça um detalhamento sem dizer por qual dimensão (“como as vendas se dividem?”) e veja se o agrupamento é uma das dimensões recomendadas da medida.
6. Peça uma razão comparada com o ano passado (“Gross Margin Rate deste ano em relação ao ano passado”) e veja se a comparação vem sem nota de resposta parcial.

---

## 3. Se você responde pelas definições das métricas

Para o agente, a biblioteca de métricas é a autoridade sobre **o que um termo de negócio significa**, e o modelo de análise, sobre **o que existe e como é calculado**. A vinculação liga os dois. Trabalhe em **Dados › Biblioteca de métricas**; cada item leva à página [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

### 3.1 Lista de verificação

1. **Pelo menos um sinônimo por métrica**, com as palavras que as pessoas de fato usam (`AOV, average order value, basket size`). O agente compara nomes e sinônimos de forma exata; uma expressão que você não registrou recai, sem aviso, no campo bruto do modelo. [Sinônimos](/documentation/Metrics-Library/Metrics-Library/#synonyms)
2. **Uma definição de negócio que diga o que inclui e o que exclui**, específica o bastante para **Comparar definição** chegar a um veredito, e **Ressalvas / observações** para armadilhas de agregação e quebras no histórico. [Definição de negócio e ressalvas](/documentation/Metrics-Library/Metrics-Library/#business-definition-and-caveats)
3. **Método de cálculo**: com **Razão**, **Diferença** ou **Taxa de atingimento**, o agente consulta as métricas que entram no cálculo pelas vinculações delas e calcula o resultado; para isso, elas precisam estar vinculadas no mesmo modelo. Uma **Fórmula personalizada** só é lida na comparação de definições. [Perguntar ao Agente de IA sobre uma métrica corporativa](/documentation/Metrics-Library/Metrics-Library/#_6-ask-ai-agent-about-an-enterprise-metric)
4. **Unidade, direção, responsável e dimensões aplicáveis**, com os conceitos de dimensão registrados na aba **Conceitos de dimensão**. [Conceitos de dimensão](/documentation/Metrics-Library/Metrics-Library/#dimension-concepts)
5. **Marcar como certificada** quando a definição estiver confirmada. A partir daí, o agente é obrigado a usá-la. Uma métrica certificada sem vinculação é explicada por inteiro, mas os números dela vêm de campos do modelo, com uma nota. [Certificar](/documentation/Metrics-Library/Metrics-Library/#certify)
6. **Mudar uma definição certificada ou vinculada cria uma nova versão** e põe todas as vinculações em **Requer comparação**; as respostas trazem a nota de nova verificação pendente até que o autor do modelo compare de novo. [Mudar uma definição certificada ou vinculada](/documentation/Metrics-Library/Metrics-Library/#change-a-certified-or-bound-definition)
7. **Manutenção em lote**: **Exportar CSV (editável no Excel)** para preencher sinônimos e definições e depois **Importar**. As vinculações com modelos nunca vão no arquivo. [Manutenção em massa e acesso](/documentation/Metrics-Library/Metrics-Library/#_8-bulk-maintenance-and-access)

### 3.2 Como confirmar que a governança está valendo

Quando uma métrica certificada tem comparação sem conflito, o agente **não** escreve “certificada” na resposta; ele foi feito para não dizer nada nesse caso. Portanto, procurar palavras não ajuda. Faça duas verificações:

1. **Pergunte pela definição.** Pergunte “Como o Average Order Value é definido?”. A resposta deve trazer a definição de negócio e as ressalvas da biblioteca e dizer que modelo a implementa. Se ela descreve um campo do modelo ou diz que não pode confirmar a fórmula, o termo não foi encontrado; verifique primeiro os sinônimos.
2. **Observe o número.** Encontre um campo bruto com o mesmo nome e um valor claramente diferente (por exemplo, um modelo com “Sales (gross)” e “Net Sales”), pergunte “Net Sales deste ano” e veja de que lado o número cai.

Na lista de métricas, a coluna **Referências de modelo** e o filtro **Sem referências de modelo** mostram de relance que métricas certificadas ainda não têm vinculação.

As mudanças na biblioteca de métricas chegam ao agente em cerca de um minuto, sem reconstruir o índice.

---

## 4. Se você administra a plataforma: o índice de conhecimento

Sem índice, o agente ainda responde, mas bem pior: o reconhecimento de termos de negócio, expressões parecidas e valores cai muito, e a página de conversa mostra no alto **O índice de conhecimento está temporariamente indisponível**. Os índices são criados ou atualizados automaticamente quando os modelos são salvos, enquanto **Construir automaticamente o índice de conhecimento**, no alto de **Configurações › Agente de IA › Índices de conhecimento**, continua ativado (o padrão). A sua parte é acompanhar em **Configurações › Agente de IA › Índices de conhecimento** as criações que falharam, usar **Preparar dados para IA** nos modelos que ainda não têm índice e agendar a atualização onde os valores mudam com frequência. Os detalhes estão em [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

Um lembrete: **depois de trocar o modelo de embedding, clique em Reconstruir índice em todos os índices.** O índice antigo foi criado com o modelo antigo e não serve para o novo; a lista o marca como **Inválido** e diz por quê.

---

## 5. Consulta rápida: sintoma → quem → o quê

| O que o usuário vê | Quem | O que fazer |
| --- | --- | --- |
| Um termo de negócio nunca leva a um campo ou leva ao errado | Autor do modelo | Acrescentar a expressão à descrição ou aos aliases do campo e conferir se o índice de conhecimento foi atualizado (§2.1, itens 1–2, §2.3) |
| O usuário cita só um valor (“East Region”, “Completed”), e o agente pergunta a que campo ele pertence ou escolhe o errado | Autor do modelo | Acrescentar valores de exemplo a esse campo (§2.1, item 2) |
| Um nome de região ou de produto “não foi encontrado” | Administrador / autor do modelo | Ver primeiro se há o aviso **O índice de conhecimento está temporariamente indisponível**. Se há, procurar o modelo em **Índices de conhecimento** e criar o índice; se não há, conferir a grafia do valor (§4) |
| Dois departamentos recebem números diferentes para o mesmo termo | Autor do modelo + responsável pela métrica | Nome igual, significado diferente: escrever com clareza as duas descrições, registrar a definição governada na biblioteca de métricas e vinculá-la (§2.1, itens 1 e 7, §3.1, item 2) |
| A pergunta usou o nome da biblioteca, mas foi calculado um campo bruto | Responsável pela métrica | A expressão do usuário não está entre os sinônimos; acrescentá-la (§3.1, item 1). Depois, conferir se a métrica está vinculada no modelo atual (§2.1, item 7) |
| A resposta diz que a definição não está certificada | Responsável pela métrica | Revisar e **Marcar como certificada** (§3.1, item 5) |
| A resposta diz que o número não foi calculado por uma vinculação certificada | Autor do modelo | Vincular a medida à métrica e salvar o modelo (§2.1, item 7) |
| A resposta traz a nota de possível desvio | Responsável pela métrica + autor do modelo | Ler o motivo da comparação, mudar a definição ou a fórmula e comparar de novo (§2.2) |
| A resposta traz a nota de nova verificação pendente ou definição alterada | Autor do modelo | **Comparar com a nova definição** na aba **Vinculações de métricas** (§2.2, §3.1, item 6) |
| “Este ano” sempre gera a pergunta “qual data?”, ou a data usada é a errada | Autor do modelo | Definir o **Campo de tempo padrão** da medida ou a **Dimensão de tempo padrão** do modelo (§2.1, item 4) |
| Tendências por mês ou trimestre falham, ou “mesmo período do ano passado” sai errado | Autor do modelo | Completar a hierarquia de tempo e atribuir os papéis semânticos de tempo (§2.1, item 3) |
| Uma razão aparece como 0,41 em vez de 41% | Autor do modelo | Dar à medida um **Formato de dados** de porcentagem (§2.1, item 5) |
| Os valores deveriam aparecer em milhares ou milhões | Autor do modelo | Definir a **Escala de exibição** (§2.1, item 5) |
| Um detalhamento pedido sem dizer a dimensão cai em um agrupamento inútil | Autor do modelo | Definir as **Dimensões recomendadas** da medida (§2.1, item 5) |
| A resposta a “por que mudou?” decompõe a variação por dimensões inúteis | Autor do modelo | Definir as **Dimensões recomendadas** da medida (§2.1, item 5); o usuário também pode citar as dimensões na pergunta |
| Falta a comparação de uma razão com o ano anterior, ou a variação dela não pode ser decomposta | Autor do modelo / responsável pela métrica | Escrever a razão como numerador / denominador (§2.1, item 6) ou vinculá-la a uma métrica do tipo Razão cujos componentes estejam vinculados no mesmo modelo (§3.1, item 3) |
| Com **Modelo automático**, o agente responde a partir do modelo errado ou sempre pergunta que modelo usar | Autor do modelo | Vincular a métrica no modelo que deve responder por ela e evitar vinculá-la nos que não devem (§2.1, item 7) |

---

## 6. A sequência para um modelo novo

Quando um modelo de análise entra em uso e você quer que o agente seja útil desde o primeiro dia, siga esta ordem:

1. **Autor do modelo**: escrever para cada medida uma descrição em forma de definição e aliases; atribuir papéis semânticos de tempo aos atributos de data; escrever as razões como numerador / denominador, com formato de porcentagem; definir o campo de tempo padrão das medidas quando o modelo tem várias datas; responder ao **Questionário de negócio**; salvar o modelo.
2. **Administrador**: conferir em **Índices de conhecimento** se o salvamento criou o índice do modelo (ou usar **Preparar dados para IA**, se **Construir automaticamente o índice de conhecimento** está desativado).
3. **Usuários de negócio**: fazer dez perguntas reais e anotar cada expressão que não foi reconhecida.
4. **Autor do modelo**: acrescentar essas expressões como aliases e salvar o modelo de novo.
5. **Responsável pelas métricas**: registrar na biblioteca as principais métricas dos relatórios (em geral, 5–15), cada uma com pelo menos um sinônimo e uma definição que diga o que inclui e o que exclui.
6. **Autor do modelo**: vincular essas métricas às medidas, salvar o modelo, usar **Comparar tudo** e resolver os possíveis desvios.
7. **Responsável pelas métricas**: quando tudo estiver certo, **Marcar como certificada**.

A manutenção contínua é uma tarefa só: acrescentar como aliases e sinônimos as expressões novas que surgem nas perguntas dos usuários.

## Veja também

- [Agente de IA](/documentation/AI-Agent/AI-Chat/)
- [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
