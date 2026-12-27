---
source: 662e687772
title: Configuração dos modelos de linguagem
description: Crie perfis de modelos de linguagem, atribua-os às 15 etapas do agente, defina o modelo de embedding e troque ou exporte esquemas.
---

# Configuração dos modelos de linguagem

A configuração dos modelos de linguagem (LLM) tem três camadas:

| Camada | O que controla |
| --- | --- |
| **Perfil de modelo** | A conexão com o provedor, o ID do modelo, a chave de API e os parâmetros das requisições. |
| **Atribuição** | O perfil usado em cada etapa do agente e na função de sistema de embedding. |
| **Esquema** | Um conjunto salvo de perfis e atribuições, que pode ser reaplicado. |

## 1. Abrir a configuração

1. Clique em **Agente de IA** no menu lateral, logo abaixo de **Início**.
2. Clique em **LLM** na barra de ferramentas.

O painel LLM está disponível para administradores na página completa do Agente de IA. Ele abre em **Atribuições** e mostra o esquema atual e a situação das atribuições.

São 15 etapas do agente e uma função **Modelo Embedding**, ou seja, 16 atribuições. **16/16 atribuídos** quer dizer que todas têm um perfil compatível e que todos os perfis de chat têm a saída estruturada verificada na configuração atual. Não é uma verificação contínua do provedor.

::: tip Depois de atualizar para a versão 10.00
A etapa **Resolução do modelo** é nova na versão 10.00. Enquanto não tem atribuição própria, ela usa o perfil de **Roteamento do fluxo**, que aparece na linha dela em **Atribuições**. Por isso, uma instalação atualizada continua mostrando **16/16 atribuídos**. Ao clicar em **Salvar**, esse perfil passa a ser a atribuição própria da etapa; se quiser outro, escolha-o antes. Você só precisa fazer a atribuição à mão quando **Roteamento do fluxo** também está sem perfil.
:::

## 2. Criar e ativar um perfil de modelo

Em **Atribuições**, clique em **Gerenciar modelos →** e depois em **Adicionar modelo**.

<div align="left"><img src="./images/llm-models-panel.png" alt="Lista de modelos no painel LLM, com o número de modelos, Adicionar modelo, a busca e cartões que mostram em quantas etapas cada modelo é usado" width="420px" /></div>

<div align="left"><img src="./images/llm-add-model-form.png" alt="Formulário Adicionar modelo com Verificar e ativar, Criar, Nome do modelo, Nome exibido, Provedor, Endpoint da API, Chave API e Parâmetros extras com o texto de ajuda" width="420px" /></div>

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| **Nome do modelo** | Sim | O ID exato do modelo no provedor, usado nas chamadas. |
| **Nome exibido** | Não | O nome que aparece nas listas de modelos e nos seletores de atribuição. |
| **Provedor** | Não | Endpoint predefinido e identificação do provedor. As opções são OpenAI, Qwen, DeepSeek, Gemini, Anthropic e Personalizado; o padrão é OpenAI. |
| **Endpoint da API** | Sim | Endpoint base HTTP(S) do provedor. |
| **Chave API** | Para verificar | Exigida por **Verificar e ativar**. Na edição, deixe em branco para manter a chave salva. |
| **Parâmetros extras** | Não | Objeto JSON válido, acrescentado à requisição ao provedor. O padrão é `{}`. |

Para as etapas do agente, use um endpoint OpenAI Responses ou um endpoint Chat compatível com a OpenAI. O fato de um provedor estar no menu não garante que a API nativa dele seja compatível; quem dá essa resposta é **Verificar e ativar**.

Com o provedor **Qwen**, um perfil de embedding chama a API de embeddings no **Endpoint da API** do próprio perfil. Uma chave de um workspace do Alibaba Cloud Model Studio, ou do site internacional, só funciona no endereço daquele workspace ou site; informe esse endereço em **Endpoint da API**.

O formulário não tem um campo para dizer se o modelo é de chat ou de embedding. Um perfil novo é classificado como de embedding quando o ID do modelo, o nome exibido ou a descrição contém `embed` ou `embedding`; nos outros casos, como de chat. Se você precisa definir isso de forma explícita, prefira um esquema pronto ou um arquivo de importação.

### Ordem certa de ativação

1. Clique em **Criar**, para um perfil novo, ou em **Atualizar**, depois de editar um existente.
2. Abra o perfil salvo e clique em **Verificar e ativar**.
3. Espere a verificação com o provedor terminar com sucesso.
4. Atribua o perfil às etapas.

A verificação de um rascunho não salvo não fica registrada. Mudar o provedor, o ID do modelo, o endpoint, a chave de API ou os parâmetros efetivos da requisição apaga a verificação anterior: salve a alteração e use **Verificar e ativar** de novo.

Nos perfis de chat, a verificação testa a saída estruturada real no provedor. Não é um ping local e pode fazer várias chamadas. Um perfil de chat não verificado não pode ser atribuído a etapas do agente.

## 3. Definir os parâmetros extras

Use **Parâmetros extras** só para opções da requisição ao provedor, como `temperature`, `max_output_tokens`, `top_p`, o esforço de raciocínio, `dimensions` de embedding, `encoding_format`, `seed` ou opções próprias do fornecedor.

O valor precisa ser um objeto JSON. Não coloque ali credenciais, cabeçalhos de autorização, endpoints, `response_format`, `tools`, `tool_choice` nem controles de saída estruturada; essas chaves são removidas na execução. Não defina `reasoning_effort` e `thinking_budget` ao mesmo tempo.

O formato dos parâmetros depende do adaptador. O OpenAI Responses, por exemplo, usa `{"reasoning":{"effort":"medium"}}`, enquanto um endpoint Chat compatível com a OpenAI pode usar `{"reasoning_effort":"medium"}`.

## 4. Gerenciar os perfis de modelo

Os cartões mostram o nome exibido, o ID do modelo no provedor, em quantas etapas ele é usado, se falta a chave e se a saída estruturada foi verificada.

- **Saída estruturada não verificada**: salve o perfil e use **Verificar e ativar**.
- **Usado por _n_ etapas**: antes de excluir o perfil, atribua outro a essas etapas e salve.
- **Sem chave de API**: edite o perfil e informe uma chave antes de verificar.

As chaves salvas aparecem mascaradas na interface e na API. Na edição, o campo Chave API em branco mantém a chave salva.

## 5. Atribuir modelos às etapas

Volte a **Atribuições**. O botão **Salvar** só fica disponível quando as 16 linhas têm um perfil.

| Atribuição | Chave de execução | Para que serve |
| --- | --- | --- |
| Roteamento do fluxo | `workflow.routing` | Escolher o fluxo de trabalho governado para a pergunta. |
| Resolução do modelo | `model.resolution` | Escolher o modelo de análise quando a pergunta não indica nenhum, a partir dos modelos que o usuário pode ver e das vinculações da biblioteca de métricas (**Modelo automático** no Agente de IA e chamadas MCP sem modelo). |
| Vinculação semântica | `semantic.binding` | Confrontar o significado de negócio com a implementação do modelo: a verificação de desvio da biblioteca de métricas, o **questionário de negócio** do modelador e as **medidas calculadas redigidas pela IA**. Atribua aqui um modelo mais forte em raciocínio; o modelo de configuração OpenAI integrado usa GPT-5.6 Sol com raciocínio médio. Responder a perguntas não usa esta etapa. |
| Rascunho semântico | `semantic.draft` | Produzir o rascunho da consulta semântica. |
| Estratégia de análise | `analysis.strategy` | Planejar uma investigação delimitada, em várias etapas. |
| Consulta da etapa de investigação | `analysis.investigation_step_query` | Gerar a consulta governada de uma etapa da investigação. |
| Análise de evidências | `analysis.evidence` | Interpretar os resultados das consultas como constatações apoiadas em evidências. |
| Sugestões de acompanhamento | `analysis.follow_up` | Propor as próximas perguntas, dentro de limites. |
| Observação da investigação | `analysis.investigation_observation` | Transformar o resultado de uma etapa em uma observação padronizada. |
| Replanejamento da investigação | `analysis.investigation_replan` | Decidir se o plano da investigação precisa de ajuste. |
| Síntese da investigação | `analysis.investigation_synthesis` | Escrever a resposta final a partir das evidências da investigação. |
| Resumo do modelo | `model.brief` | Resumir os metadados do modelo e o que ele permite analisar. |
| Revisão do painel | `dashboard.review` | Analisar o conteúdo do painel recebido. |
| Sugestões de perguntas | `model.question_suggestions` | Gerar perguntas de exemplo baseadas no modelo. |
| Explicação da falha | `workflow.failure_explanation` | Redigir a explicação de uma falha já decidida pelo fluxo. |
| Modelo Embedding | `retrieval_embedding` | Busca vetorial, recuperação de metadados e correspondência semântica. |

::: tip Vinculação semântica depois de atualizar para a versão 11.00
O questionário de negócio e as medidas calculadas redigidas pela IA precisam de um modelo que raciocine bem. A atualização não muda as atribuições existentes, e as instalações que usaram versões anteriores do modelo de configuração OpenAI têm em **Vinculação semântica** o GPT-5.6 Luna com raciocínio baixo. Escolha nessa linha o perfil que **Roteamento do fluxo** usa no modelo de configuração OpenAI (GPT-5.6 Sol, raciocínio médio) ou outro perfil forte em raciocínio e clique em **Salvar**. A verificação de desvio passa a usar esse mesmo modelo.
:::

Os seletores das etapas listam os perfis de chat verificados; o seletor de **Modelo Embedding**, os perfis de embedding. Um perfil pode servir a várias etapas.

Depois de qualquer mudança, clique em **Salvar**, no alto de **Atribuições**; elas não são salvas automaticamente. As atribuições salvas são lidas a cada nova chamada de uma etapa, sem reiniciar o serviço. Uma etapa obrigatória não recorre a um ID de modelo antigo nem a um perfil de reserva sem atribuição. A única exceção é **Resolução do modelo**: enquanto não tem atribuição própria (veja a observação na seção 1), ela usa a de **Roteamento do fluxo**.

::: tip Modelos configurados no Datafor
As perguntas no Agente de IA só usam as atribuições desta página. Alguns recursos, porém, recorrem a um modelo de linguagem configurado no Datafor quando a etapa deles não tem atribuição, como o insight dos painéis, o resumo do modelo e as perguntas de exemplo. Para usuários que não são administradores, isso só funciona se o Agente de IA e o servidor do Datafor tiverem o mesmo segredo. Veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/).
:::

## 6. Usar esquemas

**Esquema atual** mostra o último modelo de configuração aplicado ou salvo. Mudar atribuições à mão depois disso não altera esse nome; por isso, ele não prova que a configuração em uso ainda é igual à do modelo de configuração.

<div align="left"><img src="./images/llm-switch-scheme-templates.png" alt="Trocar de esquema com 5 modelos de configuração, entre eles o DeepSeek integrado (2 modelos, 16 atribuições) e o OpenAI integrado (5 modelos, 16 atribuições), cada um com o botão Aplicar" width="420px" /></div>

<div align="left"><img src="./images/llm-switch-scheme-import.png" alt="Cartão Importar de arquivo em Trocar de esquema, com o botão Escolher arquivo" width="410px" /></div>

Há três modelos de configuração integrados. Cada um preenche as 15 etapas e o modelo de embedding:

| Modelo de configuração | Modelos de chat | Modelo de embedding | Chaves a informar |
| --- | --- | --- | --- |
| **OpenAI** | GPT-5.6 Sol (raciocínio médio) para o roteamento, a resolução do modelo e a Vinculação semântica; GPT-5.6 Terra para o rascunho semântico; GPT-5.6 Luna para as demais etapas | `text-embedding-3-large` | Uma chave da OpenAI |
| **Qwen**, listado como *通义千问（国内站）* | `qwen4-max` com raciocínio baixo em Rascunho semântico e Consulta da etapa de investigação, e sem raciocínio nas demais etapas | `text-embedding-v4`, 1024 dimensões | Uma chave do Alibaba Cloud Model Studio |
| **DeepSeek** | `deepseek-flash` em todas as etapas | `text-embedding-v4`, da Qwen, porque a DeepSeek não tem modelo de embedding | Uma chave da DeepSeek e uma do Model Studio |

Os modelos de configuração Qwen e DeepSeek apontam para os endpoints da China continental (`https://dashscope.aliyuncs.com/compatible-mode/v1`, `https://api.deepseek.com/v1`). Para usar o endereço de um workspace do Model Studio ou o site internacional, mude o endpoint na caixa de diálogo ao aplicar.

Os controles são estes:

- **Salvar**, no alto: salva as atribuições em uso das etapas e das funções de sistema.
- **Salvar esquema › Salvar configuração atual**: salva os perfis e as atribuições atuais como um modelo de configuração seu.
- **Salvar esquema › Exportar para arquivo**: baixa em JSON os perfis atuais e as atribuições que podem ser resolvidas.
- **Trocar de esquema**: aplica um modelo de configuração integrado ou seu, ou importa um arquivo JSON exportado antes.

Salve as atribuições em uso antes de salvar um esquema. Esquemas e exportações nunca contêm chaves de API.

**Aplicar** abre uma caixa de diálogo com as **Mudanças por etapa** em relação às atribuições atuais e com o número de perfis que serão criados e substituídos. Abaixo, há uma **Chave API** e um **Endpoint da API** para cada provedor usado. Com um só provedor, aparece um único par; com o DeepSeek, aparecem **Chave API · DeepSeek**, **Endpoint da API · DeepSeek**, **Chave API · Qwen** e **Endpoint da API · Qwen**. Só mude um endpoint se você usa um gateway, um proxy ou um endereço próprio do provedor.

<div align="left"><img src="./images/llm-apply-template-deepseek.png" alt="Caixa de diálogo para aplicar o modelo de configuração DeepSeek: o aviso, Mudanças por etapa com 0 de 15 etapas, cria 0 modelos, substitui 2, grava 16 atribuições, e os campos de chave de API vazios com os endpoints https://api.deepseek.com/v1 para a DeepSeek e https://dashscope.aliyuncs.com/compatible-mode/v1 para a Qwen" width="420px" /></div>

O Datafor testa primeiro a chave de cada provedor. Se um deles a recusa, nada é gravado e a caixa de diálogo mostra *O provedor rejeitou esta chave de API. Nenhum perfil de modelo foi gravado; sua configuração existente permanece inalterada.* Se todas são aceitas, ele cria ou substitui os perfis do modelo de configuração, verifica a saída estruturada deles e, por último, grava as atribuições; os outros perfis não são alterados. Se a verificação ficar incompleta, as atribuições podem continuar pendentes. Volte a **Atribuições**, resolva os avisos, confira se aparece **16/16 atribuídos** e clique em **Salvar**.

Depois de uma importação, informe as chaves de API que faltam e use **Verificar e ativar** nos perfis salvos antes de salvar as atribuições. Um esquema salvo ou exportado antes da versão 10.00 não tem atribuição para **Resolução do modelo**; ao ser aplicado, ele põe nessa linha o modelo de **Roteamento do fluxo** do esquema. Se quiser outro, confira a linha depois.

Se o esquema muda o **Modelo Embedding**, a caixa de diálogo avisa: *O embedding muda de … para …*. Reconstrua o índice de conhecimento de todos os modelos de dados logo depois de aplicar. Qualquer mudança no perfil de embedding, mesmo só no endpoint, inutiliza os índices existentes: **Configurações › Agente de IA › Índices de conhecimento** os mostra como **Inválido**, e **Reconstruir índice**, em cada linha, exclui o índice e o cria de novo. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/#_4-review-knowledge-indexes).

## 7. Conferir a configuração

1. Confira se aparece **16/16 atribuídos**, sem aviso de verificação.
2. Clique em **Salvar**, no alto.
3. Abra um **Novo Chat**, selecione um modelo de análise e confira se o resumo e as perguntas sugeridas carregam.
4. Faça uma pergunta de análise típica, que passe pelo roteamento, pela geração da consulta e pela redação da resposta.
5. Clique em **Novo Chat**, deixe **Modelo automático** selecionado e faça uma pergunta que cite uma métrica. O cartão da resposta deve dizer de que modelo ela veio.

| Sintoma | O que fazer |
| --- | --- |
| Um modelo não aparece no seletor de uma etapa do agente | Confira se é um perfil de chat, salve-o e use **Verificar e ativar**. |
| **Saída estruturada não verificada** | Verifique o acesso ao provedor, o endpoint, a chave de API, o ID do modelo e os parâmetros; depois, verifique de novo o perfil salvo. |
| O botão **Salvar** de Atribuições está desativado | Preencha as 16 linhas e resolva todos os avisos de compatibilidade ou de verificação. |
| **Resolução do modelo** está vazia | **Roteamento do fluxo** também está sem perfil. Atribua um perfil de chat verificado às duas etapas e clique em **Salvar**. |
| Uma etapa que tinha perfil fica indisponível depois de uma edição | Salve o perfil e use de novo **Verificar e ativar**; a verificação vale para a configuração efetiva naquele momento. |
| As atribuições importadas continuam pendentes | Informe as chaves de API, verifique os perfis de chat importados, revise todas as linhas e clique em **Salvar**. |
| Os índices de conhecimento aparecem como **Inválido** depois da troca do Modelo Embedding | Clique em **Reconstruir índice** em cada índice inválido, para que ele seja refeito com o novo perfil de embedding. |
| Ao aplicar um modelo de configuração, o processo para em *O provedor rejeitou esta chave de API* | A chave não é daquele provedor ou endpoint. Uma chave do Model Studio, de um workspace ou do site internacional, exige o endpoint correspondente em **Endpoint da API · Qwen**. |
| Quem não é administrador recebe erros de modelo no insight dos painéis ou nas perguntas de exemplo, e os administradores não | Atribua aqui um perfil à etapa em questão ou configure o segredo compartilhado: [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/). |
