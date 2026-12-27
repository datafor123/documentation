---
source: 6690d2a8d6
title: Preparar os dados para a IA
description: Crie e mantenha o índice de conhecimento de cada modelo de análise, automaticamente ao salvar ou com Preparar dados para IA, e acompanhe tudo em Configurações › Agente de IA › Índices de conhecimento.
---

# Preparar os dados para a IA

Um **índice de conhecimento** guarda o que o Agente de IA aprendeu de um modelo de análise: campos, dimensões, significado de negócio e valores, armazenados como vetores criados pelo modelo de embedding. Antes da versão 10.00, chamava-se *índice vetorial*.

O agente usa o índice para reconhecer termos de negócio, expressões parecidas e valores (“East Region”, “Completed”), para escolher os campos relevantes de um modelo grande e como evidência ao escolher o modelo de análise de uma pergunta que não indica nenhum. Sem índice, ele ainda responde, mas bem pior.

## 1. Atribuir um modelo de embedding

1. Clique em **Agente de IA** no menu lateral e depois em **LLM**.
2. Em **Atribuições**, localize **Funções do sistema › Modelo Embedding** (`retrieval_embedding`).
3. Selecione um perfil de embedding compatível.
4. Clique em **Salvar**.

Se o perfil ainda não existe, crie-o antes em **Gerenciar modelos › Adicionar modelo**. Os modelos de embedding usam o mesmo formulário de perfil dos modelos generativos; não há uma página de configuração só para eles.

Trocar o modelo de embedding mais tarde, ou mudar qualquer opção do perfil, como o endpoint, inutiliza todos os índices existentes. Eles passam a aparecer como **Inválido**; reconstrua um por um, como descrito na seção 4.

## 2. Deixar que os índices sejam criados automaticamente

Com **Construir automaticamente o índice de conhecimento** ativado, o Datafor cria ou atualiza em segundo plano o índice de um modelo sempre que o modelo é gravado. A chave fica no alto de **Configurações › Agente de IA › Índices de conhecimento** e vale assim que você a muda: “Construído em segundo plano depois que um modelo de análise é salvo ou enviado.” Ela vem **ativada por padrão**.

| O que você faz com o modelo | Efeito no índice de conhecimento |
| --- | --- |
| Salvar no modelador, inclusive com **Salvar como** | Cria o índice, se o modelo não tem um; se tem, sincroniza as mudanças. |
| Copiar o modelo | Cria um índice para a cópia. |
| Importar um arquivo ZIP | Cria índices para os modelos que não existiam antes da importação. Um modelo substituído pela importação mantém o índice antigo até ser salvo de novo. |
| Mudar só o nome de exibição | O índice não muda. |

A criação roda em nome do usuário que salvou o modelo, e só quando a IA está ativada. Ela nunca impede nem faz falhar o salvamento: se der errado, a falha aparece só em **Índices de conhecimento**. Ativar a chave não cria índices para os modelos que já existem (“Aplica-se aos próximos salvamentos ou envios de modelos. Não recria os índices existentes.”). Para eles, use **Preparar dados para IA**.

## 3. Criar um índice quando quiser

1. Abra **Modelos**.
2. Abra o menu de ações do modelo de análise.
3. Clique em **Preparar dados para IA** e confirme.

<div align="left"><img src="./images/ai-prep-data-menu.png" alt="Opção Preparar dados para IA no menu de ações" width="246px" /></div>

A confirmação diz “Criar ou atualizar o índice de conhecimento deste modelo? Ele é construído em segundo plano; acompanhe o progresso em Configurações › Agente de IA › Índices de conhecimento.” Como na criação automática, o índice é criado se não existe; se existe, as mudanças são sincronizadas.

Use essa opção quando **Construir automaticamente o índice de conhecimento** está desativado, para modelos que não foram salvos desde que a chave foi ativada e depois de uma criação que falhou.

## 4. Acompanhar os índices de conhecimento

<div align="left"><img src="../System/images/settings-knowledge-indexes-retail.png" alt="Configurações, Agente de IA, Índices de conhecimento, filtrado por Retail Chain Operations, com a coluna Agendamento" width="100%" /></div>

Abra **Configurações › Agente de IA › Índices de conhecimento**. A página tem uma linha por cubo de cada modelo de análise. **Atualizar** recarrega a lista; durante uma criação, ela se atualiza sozinha a cada 10 segundos (“Uma construção está em andamento; atualizando a cada 10 segundos”).

| Coluna | Conteúdo |
| --- | --- |
| **Índice** | O cubo, com o modelo de análise e o modelo de embedding abaixo. |
| **Vetores** | Quantos vetores o índice tem. |
| **Status** | **Pendente**, **Indexando**, **Concluído**, **Falhou** ou **Inválido**. Uma criação em andamento mostra também a fase (por exemplo, **Obtendo valores dos campos** ou **Gerando vetores**) e uma barra de progresso; depois de 3 minutos sem avanço, aparece “Sem progresso há N min”. Uma criação que falhou mostra o motivo e o link **Detalhes**. **Inválido** marca um índice concluído que o Agente de IA não pode mais usar, com o motivo abaixo (veja a tabela de motivos adiante). |
| **Atualizado em** | Quando o índice mudou pela última vez. |
| **Agendamento** | **Configurar** ou o agendamento do modelo (“frequência · hora”), com uma chave para ligar e desligar. Veja a seção 5. |
| **Ações** | O menu da linha, descrito abaixo. |

| Ação | Efeito |
| --- | --- |
| **Detalhes** | Abre o registro da criação: modelo de análise, índice, status, fase, modelo de embedding, vetores, **Início da execução**, **Fim da execução**, **Duração**, **Última atividade**, **Atualizado em** e **Criado em**. Se a criação falhou, há também **Motivo da falha** e **Detalhes de diagnóstico**, com **Copiar**; o log completo está em `logs/app.log`, no serviço de IA. |
| **Reconstruir índice** | Exclui este índice e o cria de novo, do zero, mesmo que esteja **Inválido**. Não está disponível durante uma criação. Até terminar, os usuários recebem a mensagem de índice em criação (seção 6); por isso, faça isso fora dos horários de pico. |
| **Agendar atualização** / **Excluir agendamento** | Cria, edita ou remove o agendamento do modelo. Excluir o agendamento não exclui o índice. |
| **Marcar como falhou** | Só com uma criação **Pendente** ou **Indexando**. Use para uma criação que parou de avançar, por exemplo depois que o serviço de IA foi reiniciado, para poder refazê-la. Se ela ainda estiver rodando, para na próxima vez que informar o progresso e fica como **Falhou**. |
| **Excluir** | Exclui o índice de todos os cubos do modelo (“Os índices de todos os cubos deste modelo serão removidos.”). É recusado enquanto uma criação do modelo está em andamento; use antes **Marcar como falhou**. |

Um índice **Inválido** mostra um de dois motivos. Nos dois casos, a solução é **Reconstruir índice**. Salvar o modelo não resolve, porque a criação automática só atualiza o índice, e isso falha em um índice inválido.

| Motivo exibido | Causa |
| --- | --- |
| *As configurações do modelo de embedding foram alteradas, por isso este índice não pode mais ser usado. Reconstrua o índice.* | A atribuição de **Modelo Embedding** ou o perfil dela mudou depois que o índice foi criado. |
| *Os dados do índice não correspondem mais ao registro ou ele foi criado por uma versão anterior, por isso não pode mais ser usado. Reconstrua o índice.* | Os vetores armazenados e o registro do índice divergem, em geral porque o índice é anterior a uma atualização do produto. |

## 5. Agendar a atualização

O agendamento relê periodicamente os valores dos campos do modelo. Assim, valores novos, como uma loja ou um produto recém-cadastrado, passam a ser reconhecidos sem que alguém salve o modelo.

1. Na coluna **Agendamento**, clique em **Configurar** (ou em **Agendar atualização**, no menu da linha).
2. Escolha a frequência: **Executar uma vez**, **Diário**, **Semanal**, **Mensal**, **Anual** ou **Cron**. Defina a hora e a data de início; as frequências que exigem mais informações mostram outros campos.
3. Confirme. Aparece “Agendamento salvo”.

O agendamento é do modelo de análise; por isso, todas as linhas de índice desse modelo mostram o mesmo. Use a chave para pausá-lo; um agendamento pausado mostra **Pausado**. Se um modelo tem agendamento, mas não tem índice, a página avisa “Estes modelos têm agendamento, mas nenhum índice: …” e oferece **Excluir agendamento**.

## 6. O que os usuários veem enquanto o índice não está pronto

| Situação | O que o Agente de IA faz |
| --- | --- |
| Não há índice utilizável: nunca foi criado, a primeira criação falhou ou ele está **Inválido** | Mostra no alto o aviso **O índice de conhecimento está temporariamente indisponível**. Uma pergunta que cita valores específicos termina com “Esta pergunta cita valores específicos (como uma loja ou uma região), e para associá-los aos dados deste modelo é preciso o índice vetorial do modelo, que ainda não está pronto. Peça a um administrador que o construa; depois disso, a pergunta funcionará como está.” Em um modelo com muitos campos: “Este modelo tem campos demais para ler todos de uma vez, e o índice vetorial que escolhe os campos relevantes ainda não está pronto. …” Perguntar de novo não adianta enquanto o índice não for criado. |
| A primeira criação está em andamento | Nenhum aviso. As perguntas que dependem do índice terminam com as mesmas mensagens, na forma “…que está sendo criado agora. Isso costuma levar alguns minutos; depois disso, a pergunta funcionará como está.” |
| Uma atualização ou sincronização está em andamento, ou a última sincronização falhou | O agente continua respondendo com a última versão concluída. O motivo da falha aparece em **Índices de conhecimento**. |
| **Reconstruir índice** está em andamento | Não há versão anterior a que recorrer; até o fim, os usuários recebem as mensagens de índice em criação. |

## Rotina recomendada

1. Verifique o perfil de embedding e a atribuição dele.
2. Mantenha **Construir automaticamente o índice de conhecimento** ativado e, depois de mudanças importantes em um modelo, confira **Índices de conhecimento**.
3. Use **Preparar dados para IA** nos modelos que ainda não têm índice e não foram salvos desde que a criação automática foi ativada.
4. Agende a atualização quando os valores dos campos mudam com regularidade.
5. Depois de trocar o modelo de embedding, clique em **Reconstruir índice** em cada índice marcado como **Inválido**.

O índice permite encontrar os metadados do modelo, mas não lhes acrescenta significado. As descrições, os aliases, as unidades, as datas padrão e a propriedade **Excluído por padrão** das medidas são mantidos no modelador, à mão ou pelo questionário de negócio; veja [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/).
