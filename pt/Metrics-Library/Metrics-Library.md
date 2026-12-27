---
source: 2a0d9984fa
title: Biblioteca de métricas
description: Encontre, crie, certifique e vincule métricas corporativas, gere várias de uma vez a partir de um modelo de análise e confira como os modelos as implementam.
---

# Biblioteca de métricas

A biblioteca de métricas guarda a definição de negócio governada de cada métrica corporativa. Ela não calcula dados: quem faz o cálculo é uma medida ou medida calculada de um modelo de análise.

Se você ainda não conhece a biblioteca, comece por [Entender a biblioteca de métricas](/documentation/Metrics-Library/Understanding-Metrics-Library/), que explica o que ela é, quando é necessária e como as métricas se relacionam com as medidas e medidas calculadas.

| Objeto | O que cabe a ele |
| --- | --- |
| **Métrica corporativa** | ID estável, nome de negócio, sinônimos, definição, relação de cálculo, unidade, direção, responsável e status de governança. |
| **Medida do modelo** | Fórmula, agregação, filtros e fonte de dados com que um valor é calculado. |
| **Vinculação de métrica** | Liga uma medida do modelo a uma métrica corporativa e pode declarar uma granularidade válida. |

## 1. Encontrar e avaliar uma métrica

Abra **Dados > Biblioteca de métricas**.

<div align="left"><img src="./images/metrics-library-overview-bound.png" alt="Biblioteca de métricas com as métricas de exemplo de Retail Chain Operations, o status, as referências de modelo e os filtros Todas, Certificada, Rascunho e Sem referências de modelo" width="100%" /></div>

Pesquise pelo nome de negócio, pelo ID da métrica, por um sinônimo ou pelo nome de um campo de modelo vinculado à métrica: `Net Sales` encontra também uma métrica vinculada à medida **Net Sales**, mesmo que a métrica se chame *Revenue after returns*. O nome do modelo não entra na pesquisa. Para reduzir a tabela, use **Certificada**, **Rascunho**, **Sem referências de modelo**, **Do modelo** (aparece quando há métricas geradas a partir de um modelo) e o filtro de responsável. A biblioteca inteira fica em uma só página.

Cada indicador responde a uma pergunta diferente:

| Indicador | Significado |
| --- | --- |
| **Rascunho** | A definição ainda está em revisão. |
| **Certificada** | A definição de negócio está aprovada. A certificação não cria nem valida a implementação em um modelo. |
| **Sem referências de modelo** | Nenhum modelo de análise vincula hoje uma medida a esta métrica. |
| **Referências de modelo** | Há uma ou mais medidas de modelo vinculadas. Abra a métrica para ver cada vinculação e o resultado da comparação. |

Uma métrica pode estar certificada e não ter nenhuma referência de modelo. Pode também estar certificada e vinculada, e a comparação da implementação ainda exigir atenção.

No exemplo abaixo, **Net Sales** está certificada e vinculada ao modelo **Retail Chain Operations**, com o resultado **Corresponde à definição**. No detalhe da métrica, cada vinculação tem um botão para fazer a comparação ali mesmo: **Comparar**, se ela nunca foi comparada, ou **Comparar novamente**, depois de uma comparação. O detalhe só mostra **Quanto maior, melhor** ou **Quanto menor, melhor** quando há uma direção definida; uma métrica com a direção **Não especificado** não mostra nenhum dos dois.

<div align="left"><img src="./images/net-sales-metric-detail-bound.png" alt="Métrica certificada Net Sales com a definição, os sinônimos e uma vinculação ao Retail Chain Operations que corresponde à definição" width="480px" /></div>

## 2. Criar e certificar uma métrica

Clique em **Nova métrica** e preencha:

| Campo | Orientação |
| --- | --- |
| **Nome de negócio** | O nome que as pessoas devem ver nos relatórios e usar nas perguntas. |
| **ID da métrica** | Um sufixo em minúsculas que começa com uma letra e só contém letras, dígitos ou sublinhados. O Datafor acrescenta o prefixo `metric.`. O ID não pode ser mudado depois da criação. |
| **Sinônimos** | Palavras do dia a dia do negócio, sem ambiguidade; pelo menos uma. Veja [Sinônimos](#synonyms). |
| **Definição de negócio** | O que entra, o que fica de fora e as condições de prazo ou de política. Veja [Definição de negócio e ressalvas](#business-definition-and-caveats). |
| **Ressalvas / observações** | Armadilhas de agregação e quebras no histórico. O Agente de IA leva esse texto junto sempre que informa ou explica a métrica. |
| **Método de cálculo** e **Relação de cálculo** | Escolha **Métrica base**, **Razão**, **Diferença**, **Taxa de atingimento** ou **Fórmula personalizada** e as métricas base que ela relaciona. Uma **Métrica base** não tem relação. As métricas relacionadas precisam existir na biblioteca, e as relações não podem formar um ciclo; ao salvar, importar e certificar, o Datafor cita as que não existem mais. |
| **Unidade / Direção / Responsável** | A unidade, se é melhor um valor maior ou menor (ou **Não especificado**) e quem responde pela métrica (você, por padrão), pessoa que o agente pode indicar para tirar dúvidas. As unidades são gravadas como códigos que não dependem do idioma e aparecem no idioma de cada usuário; veja [Unidades e escala de exibição](/documentation/Model/Units-and-Display-Scale/). |
| **Dimensões aplicáveis (referências a conceitos)** | Os conceitos de dimensão em que a métrica faz sentido. Registre-os antes, na aba **Conceitos de dimensão**. |

Uma relação não é SQL nem MDX; a agregação e os filtros que de fato são executados ficam no modelo de análise. Uma fórmula personalizada aceita referências a métricas, números, operadores aritméticos e parênteses. Em **Razão**, **Diferença** e **Taxa de atingimento**, a relação decide quais medidas o agente consulta (veja a [seção 6](#_6-ask-ai-agent-about-an-enterprise-metric)); a de uma **Fórmula personalizada** só é lida ao comparar definições.

Clique em **Salvar alterações**. Os registros novos entram como Rascunho.

### Sinônimos

O Agente de IA encontra as métricas pelo nome ou sinônimo exato, sem tentar adivinhar: “Net Sales”, “Gross Sales” e “Sales after Returns” soam parecido e significam coisas diferentes, e um palpite errado daria um número errado sem ninguém perceber. O preço disso é que uma expressão que você não registrou não encontra a métrica. O agente recorre então ao campo do próprio modelo, sem aviso, como se o termo nunca tivesse tido uma definição governada.

- Inclua as palavras que as pessoas realmente usam: `AOV, average order value, basket size`. O formulário avisa quando uma métrica não tem sinônimos.
- Confira os sinônimos de novo antes de certificar. Uma métrica certificada sem sinônimos é a definição que mais precisa de governança e a mais fácil de contornar.
- Quando um autor de modelo vincula uma medida, o modelador lista os **Sinônimos ausentes na biblioteca de métricas** e oferece **Adicionar à biblioteca de métricas**.

### Definição de negócio e ressalvas

Escreva o significado para o negócio e, no mesmo lugar, o que entra, o que fica de fora e as ressalvas. O agente usa o texto para tirar ambiguidades, explicar resultados e comparar a implementação do modelo. Seja específico o bastante para que **Comparar definição** chegue a um veredito:

- Fraca: `Net sales`
- Utilizável: `Sales amount of completed and paid orders, net of returned amounts`
- Boa: `Sales amount of completed and paid orders, net of returned amounts. Cancelled and unpaid orders are excluded. Differs from "Gross Sales", which includes cancelled and unpaid orders and does not deduct returns.`

Em **Ressalvas / observações**, registre armadilhas e quebras, como `Do not average line-level margin rates; aggregate numerator and denominator first` ou `Data before June 2025 still includes internal transfers`.

### Conceitos de dimensão

A aba **Conceitos de dimensão** registra as dimensões de negócio compartilhadas entre modelos, cada uma com **Nome**, **ID do conceito**, **Sinônimos** e **Descrição** (**Registrar conceito**). As métricas fazem referência a elas em **Dimensões aplicáveis**. O agente vê todos os conceitos com os sinônimos; assim, sabe que “região”, “área” e “território” descrevem a mesma dimensão de negócio e em quais dimensões uma métrica faz sentido.

### Certificar

Para certificar, são obrigatórias a **Definição de negócio** e a **Unidade**; sem elas, o Datafor pede que você as preencha antes. Use **Marcar como certificada** só depois de revisar a definição, os sinônimos, a relação de cálculo, a unidade, a direção, o responsável e a implementação prevista no modelo. A falta de sinônimos ou de vinculações a modelos gera avisos, mas não impede a certificação. Para retirá-la, escolha **Remover certificação** no menu da métrica: ela volta a **Rascunho**, e o agente deixa de tratar a definição como obrigatória. Você pode certificá-la de novo quando quiser.

As métricas em rascunho entram nas respostas, mas o agente avisa que a definição não está certificada. Depois de certificada, o agente precisa usar a definição ao responder sobre a métrica e não pode mais improvisar. Uma métrica certificada que nenhum modelo vincula ainda pode ser explicada por completo; se a pergunta pede um número, o agente responde com os campos do modelo e diz que o número não veio de uma vinculação certificada.

### Mudar uma definição certificada ou vinculada

Ao salvar a edição de um campo que muda o sentido (**Definição de negócio**, **Relação de cálculo**, **Unidade**, **Direção**, **Dimensões aplicáveis**) de uma métrica certificada ou vinculada, abre-se **A alteração da definição exige uma nova versão**. **Subir versão e salvar** aumenta a versão, e todas as vinculações a modelos passam a **Requer comparação (definição da métrica alterada)**. Até que um autor do modelo execute **Comparar com a nova definição** na aba **Vinculações de métricas**, as respostas que usam a métrica trazem uma nota de nova verificação pendente. Os rascunhos sem vinculações podem ser editados à vontade e mantêm a versão.

A aprovação vale para a definição que foi aprovada. Quando você muda a definição de uma métrica certificada, a caixa de diálogo diz *Salvar remove a certificação* e cita os campos alterados; depois de salva, a métrica fica em **Rascunho** até que alguém a revise e certifique de novo.

## 3. Gerar métricas a partir de um modelo de análise

Quando o modelo já tem as medidas, gere as métricas delas de uma vez, em vez de digitar uma por uma. Tudo é copiado do modelo; nada é escrito pela IA.

1. Abra a caixa de diálogo de uma destas formas:
   - em **Dados › Biblioteca de métricas › Gerar a partir de um modelo**, selecione o modelo de análise e clique em **Abrir no modelador**;
   - no modelador, abra a aba **Vinculações de métricas**, na parte de baixo, e clique em **Gerar métricas a partir deste modelo** (aparece enquanto o modelo tem medidas sem vinculação).
2. Em **Gerar métricas a partir deste modelo**, selecione as medidas a registrar. As medidas calculadas e as que entram nas fórmulas delas já vêm selecionadas; as que já têm vinculação aparecem como *Já vinculadas*.
3. Em cada linha, confira a **Ação** (**Criar métrica** ou **Vincular a existente**, quando uma métrica da biblioteca tem exatamente o mesmo nome ou sinônimo), o **Nome e ID da métrica**, o **Cálculo** lido na fórmula (**Base**, **Rácio**, **Diferença**, **Fórmula personalizada**), a **Definição de negócio** e **Unidade · direção**. Os campos vazios mostram *Por preencher*.
4. Defina o **Responsável** e clique em **Gerar (n)**.
5. **Salve o modelo**: as vinculações só valem depois disso.

<div align="left"><img src="./images/metrics-generate-dialog.png" alt="Gerar métricas a partir deste modelo, com três medidas selecionadas" width="100%" /></div>

| Preenchido a partir do modelo | Origem |
| --- | --- |
| Nome, sinônimos, definição | Nome de exibição, aliases e descrição da medida |
| Unidade | Unidade da medida, ou % quando o formato é uma porcentagem |
| Direção | Direção da medida (vazia quando neutra ou não definida) |
| Cálculo | A fórmula da medida calculada: A/B é uma razão, A−B uma diferença, e outra aritmética, uma fórmula personalizada. Se uma medida usada na fórmula não está selecionada, a métrica é registrada sem a relação. |
| ID da métrica | Nome interno ou nome de exibição; os nomes em alfabeto não latino recebem um ID curto gerado, e os repetidos, _2, _3 |

As métricas geradas entram como **Rascunho**, versão v1, com a marca **Do modelo**. Os rascunhos podem ficar sem definição e sem unidade; certifique-os quando esses campos estiverem preenchidos. Editar a definição, o cálculo ou as observações de uma métrica gerada faz dela uma métrica comum (a marca desaparece). Um rascunho gerado em que ninguém mexeu não provoca avisos de rascunho nas respostas da IA, porque a definição dele é só a descrição do modelo.

O lote é tudo ou nada: se uma métrica não puder ser salva, nenhuma é criada.

## 4. Vincular uma métrica no Retail Chain Operations

1. Abra **Modelos > Retail Chain Operations**.
2. Selecione a medida ou medida calculada que implementa a métrica. Por exemplo, abra **Métricas calculadas > Gross Margin Rate**.
3. Em **Atributos**, expanda **Governança de métricas**. É um grupo à parte, abaixo de **Semântica de negócio**, e vem recolhido; o título mostra se a medida tem vinculação.
4. Em **Métrica corporativa**, selecione o registro correspondente da biblioteca pelo nome, ID da métrica ou sinônimo.
5. Defina **Granularidade válida** só quando o valor vale apenas em uma granularidade de análise específica; do contrário, deixe vazia.
6. Clique em **Salvar** no modelo.

<div align="left"><img src="./images/gross-margin-rate-metric-governance-matches.png" alt="Gross Margin Rate selecionada em Retail Chain Operations, com o grupo Governança de métricas mostrando a métrica corporativa, a Granularidade válida e a Consistência da definição como Corresponde à definição" width="500px" /></div>

Ao salvar o modelo, a vinculação é gravada na biblioteca de métricas. As vinculações acompanham o modelo: renomeá-lo as atualiza, salvá-lo remove as das medidas que ele não tem mais, e excluí-lo remove todas. O modelador aceita registros em rascunho e certificados; para análises governadas em produção, use um certificado.

Mantenha uma medida por métrica em cada modelo. Ao vincular uma métrica que outra medida do modelo já usa, abre-se **Métrica já vinculada**, porque o Agente de IA não tem como saber com qual medida calcular; se você confirmar, o diagnóstico do modelo aponta as duas medidas como Erro. As outras opções de vinculação estão em [Vincular uma métrica corporativa governada](/documentation/Model/Business-Semantics-for-AI/#bind-a-governed-enterprise-metric).

## 5. Revisar a consistência das definições

Abra **Vinculações de métricas**, na parte de baixo do modelador. O painel lista a medida do modelo, a métrica corporativa, o status da comparação, a granularidade válida e a hora da última comparação.

<div align="left"><img src="./images/retail-chain-metric-bindings-compared.png" alt="Painel Vinculações de métricas em Retail Chain Operations com 13 medidas vinculadas, todas com Corresponde à definição, a granularidade e a hora da última comparação" width="680px" /></div>

Use **Comparar definição** para uma vinculação (também na linha **Consistência da definição**, em **Governança de métricas** da medida) ou **Comparar tudo** para o modelo. O Datafor envia à IA a implementação do modelo e a definição de negócio e grava o veredito na biblioteca de métricas. A fórmula, a agregação, os filtros e o modelo não mudam. Uma métrica sem **Definição de negócio** não tem com o que ser comparada: **Comparar definição** fica desativado para ela, e **Comparar tudo** a ignora.

A comparação julga só o que o modelo mostra: quais medidas uma fórmula combina, como são agregadas, por qual valor ela divide, o que exclui, os valores vazios e a granularidade. Presume-se que uma medida vinculada, e cada medida usada na fórmula dela, contém o que o nome e a descrição dizem ou, quando não há descrição, o que diz a definição. As exclusões só contam quando a definição ou as observações as mencionam. Por isso, escreva na definição o que importa no escopo, como “o denominador exclui pedidos cancelados”; uma descrição de medida que a contradiga é apontada. Quando a comparação aponta algo que não está realmente errado, corrija o texto da descrição ou da definição em vez de mudar o modelo para calar o aviso. Um veredito gravado antes da versão 10.00 seguiu regras mais rígidas; execute **Comparar tudo** de novo.

Uma comparação bem-sucedida também leva a vinculação para a versão atual da métrica, o que elimina o aviso “Vinculado a v1, a versão atual é v2”. Ao salvar o modelo, a **Granularidade válida** e o mapeamento de dimensões da medida são gravados nas vinculações que ele cria.

| Status | O que fazer |
| --- | --- |
| **Não registrada** | A vinculação está no modelo, mas ainda não na biblioteca de métricas, porque o modelo foi importado ou não foi salvo depois que a medida foi vinculada. Salve o modelo; depois disso, as definições podem ser comparadas. |
| **Não comparado** | Execute a comparação antes da aprovação de governança. |
| **Corresponde à definição** | O que foi lido da implementação confirma a definição. |
| **Possível desvio** | A implementação provavelmente contradiz a definição; o motivo, em uma linha, diz como. Combine com o responsável pela métrica se muda a fórmula ou a definição e compare de novo. |
| **Requer comparação (definição da métrica alterada)** ou **Requer comparação (implementação do modelo alterada)** | A definição ganhou uma nova versão ou a implementação mudou. Clique em **Comparar com a nova definição**. |
| **Evidências insuficientes** | Parte da implementação não pôde ser lida, por exemplo um membro referenciado de tipo desconhecido ou uma fórmula cortada. Examine a medida você mesmo; o resultado não prova que a implementação está errada. |

## 6. Perguntar ao Agente de IA sobre uma métrica corporativa

1. Abra **Agente de IA** no menu lateral.
2. Deixe **Modelo automático** no seletor de modelo ou selecione **Retail Chain Operations**. Selecionar o modelo é opcional: uma métrica vinculada a um modelo seleciona esse modelo, e o cartão da resposta diz “Base: um indicador correspondente à pergunta está vinculado a este modelo.” Quando a métrica está vinculada em vários modelos que você pode usar, o cartão lista os outros, ou o agente pergunta qual usar.
3. Pergunte com o nome oficial da métrica ou um sinônimo sem ambiguidade e inclua o período e o detalhamento de que precisa.

Exemplo:

> Qual foi a Gross Margin Rate por região em 2025?

<div align="left"><img src="./images/gross-margin-rate-by-region-agent-answer.jpg" alt="Resposta do Agente de IA com Modelo automático: respondida a partir de Retail Chain Operations porque a métrica governada Gross Margin Rate está vinculada a ele, com um gráfico de colunas do percentual de margem bruta por região em 2025" width="700px" /></div>

A biblioteca de métricas fornece o significado governado e os sinônimos; a vinculação no modelo, a medida consultada. Um registro da biblioteca sem uma vinculação utilizável não gera um valor por si só.

O **Método de cálculo** também influi em como o valor é calculado. Em uma métrica de **Razão**, **Diferença** ou **Taxa de atingimento**, o agente localiza o numerador e o denominador (ou os dois operandos) pelas vinculações deles no mesmo modelo, consulta-os e calcula ele mesmo o resultado, a menos que a fórmula do modelo já os declare. Com isso, as comparações da razão com o ano anterior ficam exatas, e uma pergunta do tipo “por que mudou?” pode dividir a variação entre o efeito da participação de cada membro e o da razão de cada um, ou entre as contribuições das métricas que entram no cálculo. Para que funcione, vincule essas métricas no modelo. A relação de uma **Fórmula personalizada** só é usada na comparação de definições.

Os sinônimos precisam continuar sem ambiguidade. Nos dados de exemplo, **GM%** leva a **Gross Margin Rate**, e **AOV**, a **Average Order Value**. Se o mesmo termo está registrado como sinônimo de duas métricas, o agente pergunta de qual você está falando. Use o nome oficial ou o ID da métrica quando um termo pode identificar mais de uma.

Vinculações em rascunho, desatualizadas, com desvio ou inconclusivas podem gerar avisos de governança na resposta do agente. Trate o aviso como sinal de que é preciso revisar a vinculação ou a definição. Um rascunho gerado a partir do modelo e nunca editado não gera aviso de rascunho. Os clientes de IA conectados por MCP não recebem esses avisos no modo de dados padrão.

## 7. Perguntas frequentes

| Pergunta | Resposta |
| --- | --- |
| **Certificada quer dizer que a métrica pode ser consultada?** | Não. A certificação aprova a definição. O modelo de análise selecionado ainda precisa de uma vinculação utilizável com a métrica. |
| **Uma vinculação quer dizer que a definição está aprovada?** | Não. Hoje, uma métrica em rascunho pode ser vinculada. Revise-a e certifique-a à parte. |
| **Comparar definição corrige a medida?** | Não. O comando grava um veredito da IA e nunca edita o modelo. |
| **Por que uma métrica certificada aparece com Evidências insuficientes?** | A certificação aprova a definição; a comparação verifica o modelo à parte. **Evidências insuficientes** quer dizer que a comparação não conseguiu ler parte da implementação. Um veredito gravado antes da versão 10.00 pode vir das regras antigas; compare de novo. Revise a fórmula, a agregação, os filtros e as descrições de apoio. |
| **Uma métrica pode ser usada em vários modelos?** | Sim. Cada modelo tem a própria vinculação e implementação. Revise cada vinculação à parte. |
| **Por que o agente perguntou de qual métrica eu estava falando?** | Um nome ou sinônimo correspondia a várias métricas. Use o nome oficial ou o ID da métrica e, na revisão de governança, remova os sinônimos ambíguos. |
| **Posso mudar o ID de uma métrica?** | Não. Crie uma métrica para substituí-la e vincule de novo as medidas afetadas nos modelos. |
| **O que significa Métrica inexistente no modelador?** | O registro da biblioteca a que a medida se refere não existe mais. Use **Vincular novamente** ou limpe **Métrica corporativa** e salve o modelo. |

## 8. Manutenção em massa e acesso

- **Importar:** aceita arquivos JSON ou CSV exportados, de até 2 MB. Resolva cada conflito com Ignorar ou Sobrescrever. Os registros novos entram como Rascunho, e os existentes mantêm o status, a menos que **Manter o status de certificação do arquivo** esteja marcado; marque-o só ao migrar um ambiente inteiro. Mesmo assim, uma métrica certificada cuja definição no arquivo difere da que está na biblioteca vira rascunho e precisa ser certificada de novo; a prévia a lista. As vinculações a modelos nunca são importadas; ao sobrescrever uma métrica, as vinculações que ela já tem são preservadas.
- **Exportar:** **Exportar CSV (editável no Excel)** serve para editar sinônimos e definições em massa; **Exportar JSON (pacote completo)** leva a biblioteca de um ambiente para outro. Se há linhas selecionadas, o Datafor exporta a seleção; sem seleção, a biblioteca inteira. A pesquisa e os filtros não definem o que é exportado.
- **Excluir:** a exclusão é definitiva. Uma métrica ainda usada na relação de cálculo de outra não pode ser excluída sozinha: a mensagem cita as métricas que a usam. Mude-as ou selecione-as também e exclua todas juntas. As vinculações a modelos geram um aviso, mas não impedem a exclusão; depois, vincule essas medidas de novo.
- **Acesso:** a página Biblioteca de métricas exige permissão de administrador ou de criação de métricas. Já as definições podem ser lidas por qualquer usuário conectado (não por links de compartilhamento), e assim o Agente de IA pode usá-las, seja quem for que pergunte. Uma vinculação em um modelo que você não pode abrir mostra só o modelo, a medida, o resultado da comparação e a versão, não as tabelas, as colunas, a granularidade nem o motivo. Para criar, mudar ou remover vinculações e usar **Gerar métricas a partir deste modelo**, é preciso ter permissão de gravação no modelo; para refazer uma comparação, a de leitura é suficiente.
