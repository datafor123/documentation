---
source: 3bda7d837f
title: Plataformas de mensagens
description: Para administradores. Conecte ao Datafor aplicativos do WeCom, DingTalk, Feishu, Slack e Microsoft Teams para login a partir do aplicativo de mensagens, sincronização do diretório, perguntas no chat e mensagens diretas de assinaturas e alertas, e vincule as pessoas às contas delas.
---

# Plataformas de mensagens

**Configurações › Notificações › Plataformas de mensagens** conecta ao Datafor um aplicativo que você cria no WeCom, DingTalk, Feishu, Slack ou Microsoft Teams. Esta página é para administradores. O que as pessoas fazem no aplicativo de mensagens está em [Usar o Datafor em aplicativos de mensagens](/documentation/System/Using-Datafor-in-IM-Apps/).

O que um aplicativo oferece depende da plataforma:

| | WeCom | DingTalk | Feishu | Slack | Microsoft Teams |
| --- | --- | --- | --- | --- | --- |
| Mensagens diretas de assinaturas e alertas | Sim | Sim | Sim | Sim | Sim |
| Canais escolhidos direto nas assinaturas e nos alertas | — | — | — | Sim | Sim |
| Abrir o Datafor pelo aplicativo de mensagens sem fazer login | Sim | Sim | Sim | — | — |
| Sincronização do diretório | Sim | Sim | Sim | Só membros, sem departamentos | Só membros, sem departamentos |
| Contas vinculadas automaticamente pelo e-mail | — | — | — | Sim | Sim |
| Perguntas e comandos no chat | Mensagens diretas ao aplicativo | Mensagens diretas e @ em grupos | Mensagens diretas e @ em grupos | Mensagens diretas e @ em canais; exige o App-Level Token | — |
| O Datafor precisa ser acessível pela internet | Sim | Só no modo Callback | Só no modo Callback | Não | Não |

Robôs de grupo e webhooks que só publicam em um grupo não precisam de aplicativo. Eles são canais de entrega; veja [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

## Antes de começar

- **Licença.** As plataformas de mensagens exigem uma licença Enterprise ou superior. Sem ela, salvar um aplicativo falha com *Sua licença não inclui plataformas de mensagens*.
- **Endereço do site.** Todos os endereços que a página fornece são montados com a **URL do site**, em **Configurações › Acesso e integração › Endereço do site** (veja [Endereço do site](/documentation/System/Site-Address/)). As páginas de login abrem no celular e no computador das pessoas, que precisam conseguir acessar esse endereço. No modo Callback, os servidores da plataforma também precisam acessá-lo pela internet. Enquanto o endereço do site é `localhost` ou um endereço privado, a página mostra um aviso com **Alterar endereço do site**.
- **Acesso de saída.** O servidor do Datafor chama a plataforma: `qyapi.weixin.qq.com` (WeCom), `api.dingtalk.com` e `oapi.dingtalk.com` (DingTalk), `open.feishu.cn` (Feishu), `slack.com` (Slack), `login.microsoftonline.com`, `graph.microsoft.com`, `api.botframework.com` e `smba.trafficmanager.net` (Teams). As conexões Stream, persistente e Socket Mode são WebSockets de saída para as mesmas plataformas.
- **Regra de segurança.** O login a partir do aplicativo de mensagens, a página de vínculo de contas e os callbacks da plataforma são acessados sem uma sessão do Datafor. A atualização acrescenta esta regra ao arquivo `pentaho-solutions/system/applicationContext-spring-security.xml`, antes da regra `\A/plugin/.*\Z`. Se o login a partir do aplicativo de mensagens termina na página de login do Datafor, verifique se ela está lá e reinicie:

  ```xml
  <sec:intercept-url pattern="\A/plugin/datafor-im/api/(sso|callback|bind)/.*\Z" access="Anonymous,Authenticated" />
  ```

- **Serviço de IA.** As perguntas no chat usam o Agente de IA; veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/).

## A página

![Plataformas de mensagens: um cartão por plataforma, com o número de aplicativos, os que estão OK e os com falha; a tabela Aplicativos lista WeCom Datafor (Callback), DingTalk Datafor (Stream, Conectado), datafor-slack (Socket Mode, Conectado) e datafor (Microsoft Teams, Apenas notificações), com Ativo, Credenciais, Última sincronização e Vinculados](./images/im-platforms.png)

Os cartões mostram quantos aplicativos há em cada plataforma e quantos têm credenciais que funcionam. A tabela **Aplicativos** mostra:

| Coluna | Significado |
| --- | --- |
| **Ativo** | Desligado, pausa o aplicativo: nada é enviado por ele, e a conexão de entrada é fechada. Os vínculos e as configurações são mantidos. |
| **Credenciais** | Resultado da última verificação de credenciais: **OK**, **Com falha**, **Não verificado** ou **Permissões ausentes**, para um aplicativo do Slack que funciona, mas não tem todos os escopos. Passe o mouse para ver o erro e a hora da verificação. |
| **Entrada** | Como as mensagens do aplicativo chegam ao Datafor e o estado da conexão; veja [Modo de entrada](#inbound-mode). Passe o mouse para ver a hora da última mensagem recebida. |
| **Última sincronização** | Resultado e hora da última sincronização do diretório. Clique para abrir o **Histórico de sincronização**. |
| **Vinculados** | Número de usuários do Datafor vinculados a uma conta neste aplicativo. |

O menu ⋮ de cada linha tem **Editar**, **Verificar credenciais**, **Sincronizar agora**, **Enviar teste**, **Histórico de sincronização** e **Excluir**.

## Criar um aplicativo

1. Crie o aplicativo no console de desenvolvedor ou de administração da plataforma, como explicado abaixo para cada uma.
2. No Datafor, clique em **Novo aplicativo** e escolha a **Plataforma**. Ela não pode ser mudada depois de salvar.
3. Informe um **Nome**. As pessoas o veem nos nomes dos canais de entrega, em **Como recebo** e em **Minha conta › Contas de mensagens vinculadas**. No Slack, é também o nome do aplicativo.
4. Preencha **Credenciais** e depois as seções [Sincronização do diretório](#directory-sync) e [Perguntas](#asking-questions-in-chat).
5. Clique em **Salvar**. Para WeCom, DingTalk e Feishu, a janela seguinte lista os [endereços para informar na plataforma](#addresses-to-enter-in-the-platform). Para Slack e Teams, as credenciais são verificadas ao salvar, e a janela mostra o resultado.
6. Use **Verificar credenciais** e **Enviar teste**, na linha do aplicativo, para confirmar que tudo funciona; veja [Verificar e testar](#check-and-test).

Os segredos são guardados criptografados e aparecem como asteriscos. Ao editar um aplicativo, deixe um segredo como está para manter o valor.

![Janela Novo aplicativo com DingTalk selecionado: Nome DingTalk Datafor, Ativo, Modo de entrada Stream (recomendado, sem URL pública) ou Callback, Client ID (AppKey), Client secret (AppSecret), Código do robô e Agent ID](./images/im-app-new-dingtalk.png)

### WeCom

Crie um aplicativo próprio no console de administração do WeCom, em **App Management**. Depois informe:

| Campo | Onde encontrar |
| --- | --- |
| **Corp ID** | **My Company › Company Information** |
| **Agent ID**, **Secret** | A página de detalhes do aplicativo |
| **Token de callback**, **EncodingAESKey de callback** | **Receive Messages › Set API Receiving**, no aplicativo, onde você gera os dois. Opcionais: sem eles, o aplicativo só envia, e as pessoas não podem fazer perguntas no WeCom. |

O WeCom só entrega mensagens por callback; por isso, a **URL de callback** precisa ser acessível pela internet. No aplicativo do WeCom, defina também o **Trusted domain** (autorização web), a **App homepage** e, em **Receive Messages**, a **URL de callback**, com os valores de [Endereços para informar na plataforma](#addresses-to-enter-in-the-platform). O WeCom verifica o domínio confiável com um arquivo (`WW_verify_….txt`) que precisa ser acessível na raiz desse domínio; publique-o no seu servidor web ou proxy reverso.

Os aplicativos mais novos do WeCom só aceitam chamadas de API vindas dos endereços IP listados em **Enterprise trusted IP**, no fim da página do aplicativo. Essa lista pode ser preenchida depois que o domínio confiável ou a URL de Receive Messages está definida. Se **Verificar credenciais** informa `60020` (*not allow to access from your ip*), acrescente o endereço IP que aparece no erro: é o endereço público de saída do servidor do Datafor.

Os aplicativos novos do WeCom não recebem o celular nem o e-mail dos membros. Se os IDs de usuário do WeCom são iguais aos nomes de login do Datafor, faça a correspondência por **ID da plataforma = nome de login**. Se não, deixe que as pessoas se vinculem abrindo o aplicativo uma vez.

### DingTalk

Crie um aplicativo interno no console de desenvolvedor do DingTalk (`open-dev.dingtalk.com`) e acrescente o recurso **Robot**. Depois informe:

| Campo | Onde encontrar |
| --- | --- |
| **Client ID (AppKey)**, **Client secret (AppSecret)** | A página de credenciais do aplicativo |
| **Código do robô** | A página de configuração do robô |
| **Agent ID** | As informações básicas do aplicativo; opcional |
| **Token de callback**, **EncodingAESKey de callback** | Só no modo **Callback**: o token e a chave AES da assinatura de eventos do aplicativo |

O **Modo de entrada** é **Stream** (recomendado: o servidor abre a conexão com o DingTalk e não precisa de endereço público) ou **Callback**. No DingTalk, escolha para o robô o mesmo modo de recebimento de mensagens; com Callback, informe a **URL de callback**. Defina também a página inicial do aplicativo com a **URL da página inicial do app** e registre a **URL de redirecionamento** para o login. Conceda ao aplicativo permissão para ler o diretório (membros e departamentos) e para enviar mensagens como o robô. Por fim, publique uma versão dele para que as mudanças entrem em vigor.

### Feishu

Crie um aplicativo personalizado no console de desenvolvedor do Feishu (`open.feishu.cn/app`) e acrescente o recurso **Bot**. Depois informe:

| Campo | Onde encontrar |
| --- | --- |
| **App ID**, **App secret** | **Credentials & Basic Info** |
| **Token de verificação**, **Encrypt key** | Só no modo **Callback**: as configurações de criptografia de eventos do aplicativo. **Encrypt key** é opcional. |

O **Modo de entrada** é **Conexão persistente** (recomendado, sem endereço público) ou **Callback**. Nas configurações de eventos do aplicativo, escolha a conexão persistente ou informe a **URL de callback** e assine o evento de mensagens recebidas. Defina a página inicial do aplicativo com a **URL da página inicial do app** e acrescente a **URL de redirecionamento** nas configurações de segurança. Conceda permissões para ler o diretório, enviar mensagens e enviar imagens e arquivos, e publique uma versão do aplicativo.

### Slack

Os aplicativos do Slack não precisam de endereço público: as mensagens chegam pelo Socket Mode, uma conexão de saída.

![Janela Novo aplicativo com Slack selecionado: três etapas numeradas e o manifest com o link Copiar; o Modo de entrada mostra Apenas notificações porque nenhum App-Level Token foi informado ainda](./images/im-app-new-slack.png)

1. Informe primeiro o **Nome**: o manifest o usa como nome do aplicativo no Slack (no máximo 35 caracteres).
2. Clique em **Copiar** para copiar o manifest. Em `api.slack.com/apps`, escolha **Create New App › From a manifest**, selecione o workspace, cole o manifest e crie o aplicativo. Depois instale-o no workspace.
3. Na página **OAuth & Permissions** do aplicativo, copie o **Bot User OAuth Token** (começa com `xoxb-`) para **Bot Token**.
4. Para que as pessoas possam fazer perguntas e usar comandos no Slack, vá a **Basic Information › App-Level Tokens**, gere um token com o escopo `connections:write` (começa com `xapp-`) e cole-o em **App-Level Token**. Sem ele, o **Modo de entrada** mostra **Apenas notificações**.
5. Clique em **Salvar**. A janela mostra **Conectado a** *workspace* ou os escopos que faltam ao aplicativo. Acrescente no Slack os que faltam e reinstale o aplicativo.

O manifest solicita `chat:write`, `im:write`, `im:history`, `app_mentions:read`, `files:write`, `users:read`, `users:read.email`, `channels:read`, `groups:read` e `channels:join`. O bot só lê as mensagens diretas e as que o mencionam.

Um aplicativo do Slack atende um workspace; crie um para cada workspace.

### Microsoft Teams

O aplicativo do Teams só envia. Ele não responde a mensagens e, por isso, não precisa de endereço público.

![Janela Novo aplicativo com Microsoft Teams selecionado: três etapas com links para o Entra, o portal do Azure e o centro de administração do Teams, e as seis permissões de aplicativo do Graph a consentir, com o link Copiar](./images/im-app-new-teams.png)

1. No centro de administração do Microsoft Entra, registre um aplicativo de locatário único e crie um segredo do cliente. Acrescente estas permissões **de aplicativo** do Microsoft Graph e conceda o consentimento do administrador: `TeamsAppInstallation.ReadWriteSelfForUser.All`, `TeamsAppInstallation.ReadWriteSelfForTeam.All`, `AppCatalog.Read.All`, `User.ReadBasic.All`, `Team.ReadBasic.All`, `Channel.ReadBasic.All`.
2. No portal do Azure, crie um recurso **Azure Bot**: escolha locatário único, informe o ID do aplicativo da etapa 1 e deixe vazio o ponto de extremidade de mensagens. Em **Canais**, habilite o **Microsoft Teams**.
3. No Datafor, preencha **ID do locatário (ID do diretório)**, **ID do aplicativo (cliente)** e **Segredo do cliente** e salve.
4. Clique em **Baixar pacote do aplicativo** e carregue o zip no centro de administração do Teams, em **Gerenciar aplicativos › Carregar novo aplicativo**. De volta ao Datafor, execute **Verificar credenciais**.

O aplicativo está pronto quando o editor mostra *O pacote está no catálogo da organização; pronto para enviar*. Até lá, ele informa o que falta: permissões do Graph, o pacote do aplicativo ou o recurso Azure Bot e o canal do Teams nele.

### Mensagens diretas e canais

- **Slack e Teams.** Ao salvar um aplicativo novo, é criado também o canal de entrega de mensagem direta dele (**Mensagem direta do Slack** ou **Mensagem direta do Teams**), e as pessoas já podem escolhê-lo em **Como recebo**. Com **Permitir que os usuários escolham canais** (ativado por padrão), todos os que podem criar assinaturas e alertas escolhem os canais públicos do aplicativo em **Enviar para canais**; desativado, só os administradores. Os canais privados são sempre só para administradores, e um canal privado do Slack precisa antes convidar o bot. No editor, **Destinos** lista os canais que recebem assinaturas e alertas, quem os usa e a última entrega. Para parar de enviar a um canal, desative ou edite essas assinaturas e alertas.
- **WeCom, DingTalk e Feishu.** Crie um canal de entrega do tipo **Mensagem de app WeCom**, **Mensagem de aplicativo do DingTalk** ou **Mensagem de aplicativo do Feishu** e escolha o aplicativo; veja [Canais de mensagem direta](/documentation/Subscriptions-and-Alerts/Delivery-Channels/#direct-message-channels).

## Endereços para informar na plataforma

Para WeCom, DingTalk e Feishu, a janela que aparece depois de salvar lista os endereços a copiar para a plataforma, seguidos de uma nota sobre o que mais configurar no console dela. Ao editar o aplicativo, você os encontra de novo em **Endereços para informar na plataforma**.

![Janela “DingTalk Datafor” salvo: o pedido para informar os endereços no aplicativo do console de administração do DingTalk, com a URL de callback, a URL da página inicial do app e a URL de redirecionamento, cada uma com um ícone de copiar](./images/im-app-saved.png)

| Endereço | Formato | Uso |
| --- | --- | --- |
| **URL de callback** | `<site>plugin/datafor-im/api/callback/<platform>/<app id>` | Para onde a plataforma envia as mensagens. Necessária no WeCom e, no modo Callback, no DingTalk e no Feishu. |
| **URL da página inicial do app** | `<site>plugin/datafor-im/api/sso/<platform>/<app id>/start` | A página inicial do aplicativo dentro da plataforma. Ao abri-la, a pessoa entra no Datafor; veja [Como as pessoas são vinculadas](#how-people-get-linked). |
| **URL de redirecionamento** | `<site>plugin/datafor-im/api/sso/<platform>/<app id>/callback` | DingTalk e Feishu: registre-a como endereço de redirecionamento do login. |
| **Domínio confiável** | O endereço do site | WeCom: o domínio autorizado para o login web. |

`<site>` é a **URL do site**. A URL da página inicial abre o console do Datafor. Para cair em outra página, acrescente `?target=` e um caminho no servidor, por exemplo `?target=/datafor/biagent` para o Agente de IA. Se você mudar o endereço do site depois, atualize esses endereços também na plataforma.

## Modo de entrada

A entrada é o caminho por onde as mensagens que as pessoas mandam ao aplicativo chegam ao Datafor. Ela é necessária para responder a perguntas e comandos no chat, mas não para enviar mensagens.

| Modo | Plataformas | Como funciona |
| --- | --- | --- |
| **Stream** | DingTalk | O servidor mantém uma conexão de saída com o DingTalk. Não precisa de endereço público. |
| **Conexão persistente** | Feishu | O equivalente para o Feishu. |
| **Socket Mode** | Slack | O equivalente para o Slack; exige o App-Level Token. |
| **Callback** | WeCom (único modo), DingTalk, Feishu | A plataforma envia cada mensagem para a **URL de callback**, que precisa ser acessível pela internet. |
| **Apenas notificações** | Teams; Slack sem App-Level Token | Nada chega. |

A coluna **Entrada** mostra o estado da conexão: **Conectado**, **Conectando**, **Desconectado** (o Datafor se reconecta sozinho), **Desativado** (o aplicativo ou a entrada está desligada), **Aguardando callbacks** ou **Erro**. Ao salvar credenciais novas, a conexão é refeita na hora com elas, sem reiniciar. No modo Callback do DingTalk, o Datafor confere a assinatura digital de cada callback e descarta os que não correspondem.

## Sincronização do diretório

A sincronização lê os membros do diretório da plataforma e os vincula a usuários do Datafor. Ela é opcional: as pessoas também podem se vincular sozinhas, e no Slack e no Teams o vínculo pelo e-mail funciona sem ela.

![Seções Sincronização do diretório e Perguntas do editor de aplicativo: Sincronização agendada ativada, diariamente às 02:00 Asia/Shanghai, Ordem de correspondência com Número de celular e E-mail marcados, Departamentos, Criar usuários Reader para quem não corresponder (desativado porque a configuração do servidor está desligada) e Permitir perguntas no chat](./images/im-app-sync.png)

| Configuração | Efeito |
| --- | --- |
| **Sincronização agendada**, **Agendamento** | Executa a sincronização todo dia, toda semana ou todo mês, na hora e no fuso horário escolhidos. **Sincronizar agora**, no menu da linha, a executa na hora. Cada aplicativo faz uma sincronização por vez. |
| **Ordem de correspondência** | Marque os campos usados para encontrar o usuário do Datafor de cada membro e arraste para reordenar: **Número de celular** (o código de país `+86` e o que não for dígito são ignorados), **E-mail** (sem diferenciar maiúsculas de minúsculas), **Matrícula** e **ID da plataforma = nome de login**. Os campos são testados em ordem, e vale o primeiro que encontrar um usuário. Slack e Teams só oferecem **E-mail** e **ID da plataforma = nome de login**. |
| **Departamentos** | IDs dos departamentos da plataforma a sincronizar, com os subdepartamentos; pressione Enter depois de cada um. Vazio, sincroniza todos os que o aplicativo pode ver, ou seja, a faixa de visibilidade dele na plataforma. Não aparece para Slack e Teams. |
| **Criar usuários Reader para quem não corresponder** | Cria um usuário Leitor para cada membro que não correspondeu a ninguém, com o ID de usuário da plataforma como nome de login, o nome e o e-mail da plataforma e uma senha aleatória. Só está disponível quando **Permitir criar usuários Reader na sincronização** está ativado em [Configurações para todos os aplicativos](#settings-for-all-apps); sem isso, a chave fica desativada. |
| **Associar contas por e-mail automaticamente** | Só Slack e Teams, ativado por padrão. A pessoa é vinculada assim que o Datafor precisa dela (para lhe enviar uma mensagem ou quando ela escreve ao bot), se exatamente um usuário do Datafor tem o mesmo e-mail. No Teams, também conta um e-mail ou nome de login do Datafor igual ao e-mail ou ao nome de entrada da pessoa no Microsoft 365. Convidados e pessoas de outros workspaces ou locatários nunca são associados. |

O que uma sincronização muda e o que ela não muda:

- Um membro que corresponde a exatamente um usuário ativo do Datafor é vinculado, com a origem **Sincronização**.
- Um membro que corresponde a vários usuários, ou cujo usuário já está vinculado a outra conta neste aplicativo, é um **conflito** e não é vinculado.
- Os vínculos feitos pelas próprias pessoas (**Autoatendimento**) ou por um administrador (**Manual**) nunca são substituídos.
- Se o usuário do Datafor a que um membro estava vinculado foi excluído, o vínculo é desfeito e a correspondência é refeita; se a criação está ativada, o membro pode receber um novo usuário Leitor (**Ligados de novo**). O vínculo com um usuário *desativado* é mantido, e nenhuma segunda conta é criada para essa pessoa.
- **Criar usuários Reader** ignora convidados e nunca reaproveita um nome de login que ainda pertence a um usuário desativado.
- Os membros que não estão mais no diretório, ou que a plataforma informa como desativados, são marcados como **Desligado**. Os vínculos deles são mantidos, mas nada lhes é enviado. Quando não foi possível ler todos os membros (tempo limite, um departamento com falha, o limite de membros), ninguém é marcado como **Desligado** naquela execução. Assim, uma leitura parcial nunca corta o acesso de ninguém.
- Os números de celular e e-mails vindos da plataforma são guardados só como hashes.

### Histórico de sincronização

**Histórico de sincronização**, no menu da linha, ou um clique em **Última sincronização**, lista as sincronizações do aplicativo, da mais recente para a mais antiga, com a origem, o status e um resultado que cita só o que aconteceu, por exemplo *852 membros: 837 correspondentes, 3 criados, 4 sem correspondência, 2 desligados* (quem foi criado na execução não conta como correspondente) ou *852 membros, todos correspondentes*. **Só execuções com alterações** oculta as que não mudaram nada. Na lista de aplicativos, **Última sincronização** mostra o mesmo resumo e fica laranja quando a execução deixou pessoas sem correspondência ou em conflito.

![Histórico de sincronização de DingTalk Datafor com Só execuções com alterações: a execução mais recente, Concluído, com 852 membros, 837 correspondentes, 3 criados, 4 sem correspondência e 2 desligados, expandida em Sem correspondência (4), com o que a plataforma devolveu (E-mail 812/852, Número de celular 852/852) e os motivos, Criados (3) com os logins do Datafor, Ligados de novo (1) com Wang Lei, de wanglei para wang.lei, Desligados (2) com os motivos Não está no diretório desta vez e Desativado ou desligado na plataforma, e Não incluídos na correspondência com 3 convidados](./images/im-sync-history.png)

Expanda uma execução para ver quem foi afetado. Só aparecem as listas que têm itens; se não há nenhuma, aparece *Sem alterações*:

| Lista | O que mostra |
| --- | --- |
| **Sem correspondência** | Membros que não corresponderam a ninguém, com o **Motivo**: *A plataforma não deu nada para comparar* (nenhum dos campos de **Ordem de correspondência** veio para essa pessoa) ou *Nenhum utilizador Datafor ativo corresponde* |
| **Conflitos** | Membros que corresponderam a vários usuários, com os usuários do Datafor candidatos |
| **Criados** | Usuários Leitores criados nesta execução, com o login em **Utilizador Datafor** |
| **Ligados de novo** | Membros cujo usuário do Datafor foi excluído e cuja correspondência foi refeita, com o login antigo em **Utilizador anterior** |
| **Desligados** | Membros marcados como **Desligado** nesta execução, com o login do Datafor e o motivo: *Não está no diretório desta vez* ou *Desativado ou desligado na plataforma* |

Acima das listas, *Devolvido pela plataforma: E-mail 812/852, Número de celular 852/852, Matrícula 0/852* indica que campos a plataforma de fato enviou. Quando ela não envia e-mail nem celular de ninguém, a execução diz isso diretamente (*A plataforma não devolveu … de nenhum membro, por isso não houve correspondências. Verifique as permissões de diretório da aplicação.*). Os convidados e os membros desativados na plataforma são contados em *Não incluídos na correspondência*. As execuções do Slack e do Teams não têm a coluna de departamento.

**Concluído** indica que a sincronização terminou sem problemas. **Parcial**, que terminou com problemas, por exemplo um departamento que não pôde ser lido ou *Limite de membros excedido; só os primeiros … foram sincronizados*. **Falhou**, que não foi possível ler nada do diretório, por exemplo porque as credenciais não funcionam mais, ou *O servidor reiniciou e a sincronização foi interrompida*. Quando a plataforma recusa por falta de permissão, a execução diz qual é o problema: **Faltam permissões ao app** lista as permissões a conceder (no Feishu, conceda uma e publique uma nova versão do aplicativo), e **Escopo de contatos insuficiente** indica que a faixa de visibilidade do aplicativo não cobre os departamentos sincronizados. **Conceder permissão** abre o console da plataforma, quando é possível, e **Mensagem original** mostra o que ela devolveu.

Para resolver um membro sem correspondência ou um conflito, preencha no Datafor o celular, o e-mail ou a matrícula do usuário, de modo que exatamente um corresponda. Você também pode vincular a pessoa manualmente ou deixar que ela se vincule.

## Perguntas no chat

Com **Permitir perguntas no chat** (ativado por padrão; não disponível para o Teams), as pessoas enviam perguntas ao aplicativo. O Agente de IA responde a cada uma com as permissões de quem perguntou, e a pergunta conta para a cota diária de IA dessa pessoa (veja [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/)). Quando a opção está desligada, aqui ou para todos os aplicativos em [Configurações para todos os aplicativos](#settings-for-all-apps), o aplicativo responde que as perguntas de dados não estão habilitadas ali. Os comandos de assinaturas e alertas continuam funcionando.

Para perguntar, é preciso uma conexão de entrada funcionando, o serviço de IA e uma conta vinculada para quem pergunta. Em grupos, a resposta é publicada no grupo, e todos veem dados calculados com as permissões de quem perguntou; o cartão informa de quem são. O que as pessoas veem está em [Usar o Datafor em aplicativos de mensagens](/documentation/System/Using-Datafor-in-IM-Apps/#ask-questions).

## Verificar e testar

- **Verificar credenciais** pede à plataforma um token de acesso com as credenciais salvas. No Slack e no Teams, verifica também os escopos ou as permissões e, no Teams, o pacote do aplicativo. Uma falha mostra o código e a mensagem de erro da própria plataforma, que você pode copiar.
- **Enviar teste** envia uma mensagem direta de teste a um usuário do Datafor pelo aplicativo. Informe o nome de login (por padrão, o seu). O usuário já precisa estar vinculado neste aplicativo; se não estiver, o teste falha com *Este usuário não está vinculado neste aplicativo*.

## Como as pessoas são vinculadas

O Datafor só envia uma mensagem direta a quem tem o usuário do Datafor vinculado à própria conta no aplicativo. Em cada aplicativo, uma conta da plataforma só pode ser vinculada a um usuário do Datafor. Um vínculo é feito de uma destas formas, indicada na coluna **Origem** dele:

| Origem | Como |
| --- | --- |
| **Sincronização** | A [sincronização do diretório](#directory-sync) ou, no Slack e no Teams, a associação automática pelo e-mail. |
| **Autoatendimento** | A pessoa abre o Datafor pela página inicial do aplicativo no WeCom, no DingTalk ou no Feishu e entra uma vez na página de vínculo. Quem não está vinculado e escreve ao aplicativo recebe uma resposta com o botão **Abrir o Datafor e vincular**; no Slack, o link chega em uma mensagem direta. |
| **Manual** | Um administrador vincula a pessoa em **Usuários**. |

Para vincular alguém manualmente, abra **Usuários**, clique em ⋮ na linha do usuário e escolha **Contas de mensagens**. Escolha o **Aplicativo**, digite um nome para pesquisar no diretório da última sincronização, ou informe o ID de usuário da plataforma, e clique em **Vincular**. **Desvincular** remove o vínculo: o usuário deixa de receber mensagens diretas do aplicativo e de entrar por ele.

![Janela Contas de mensagens do usuário admin: Aplicativo WeCom Datafor, ID da plataforma chenjing, Nome na plataforma Chen Jing, Origem Autoatendimento, a data de atualização, Vincular a outra conta da plataforma com um campo de busca e o botão Vincular, e Desvincular](./images/im-user-accounts-dialog.png)

A coluna **Contas de mensagens** da lista de usuários mostra um ícone para cada plataforma que tem um aplicativo, cinza quando o usuário não está vinculado. Passe o mouse sobre um ícone para ver o aplicativo e o nome na plataforma. Cada pessoa vê e pode remover os próprios vínculos em **Minha conta › Contas de mensagens vinculadas**.

## Excluir um aplicativo

**Excluir** remove o aplicativo com o login, o histórico de sincronização e todos os vínculos de contas dele. A exclusão é recusada enquanto um canal de entrega usa o aplicativo ou enquanto uma assinatura ou um alerta publica em um dos canais dele; altere-os ou exclua-os primeiro. Para parar um aplicativo só por algum tempo, desligue **Ativo**.

Criar, editar e excluir aplicativos, vincular e desvincular usuários, sincronizar o diretório e mudar as configurações abaixo podem ficar no [Registro de auditoria](/documentation/System/Audit-Log/), no grupo **Plataformas de mensagens**.

## Configurações para todos os aplicativos

A seção **Configurações para todos os aplicativos**, abaixo da tabela, vale para todos eles. As mudanças entram em vigor quando você clica em **Salvar**, sem reiniciar.

| Configuração | Padrão | Efeito |
| --- | --- | --- |
| **Receber mensagens dos aplicativos de IM** | Ativado | Desativado: nenhum aplicativo recebe mensagens, e ninguém pode fazer perguntas nem usar comandos no chat. O envio não é afetado. |
| **Permitir perguntas no chat** | Ativado | Desativado: nenhum aplicativo responde a perguntas, seja qual for a chave dele. Os comandos no chat continuam funcionando. |
| **Permitir criar usuários Reader na sincronização** | Desativado | Permite que um aplicativo ative **Criar usuários Reader para quem não corresponder** na [sincronização do diretório](#directory-sync) dele. |
| **Mensagens por pessoa por minuto** | 10 | As mensagens além disso no mesmo minuto recebem *Mensagens demais, tente novamente mais tarde.* |

Os padrões vêm do `settings.xml` do plugin (chaves `inbound-enabled`, `ask-enabled`, `auto-create-reader` e `inbound-rate-per-user-minute`). O que você salva aqui prevalece sobre eles e fica em `settings-override.json`, na pasta de saída, de modo que continua valendo depois de reiniciar. **Restaurar os valores do settings.xml** aparece quando algo foi mudado e desfaz as mudanças.

## Configurações do servidor

O `settings.xml` do plugin, em `pentaho-solutions/system/datafor-im/`, guarda as configurações que não têm campo na página. Mudanças nele exigem reiniciar.

| Chave | Padrão | Significado |
| --- | --- | --- |
| `ask-timeout-seconds` | 120 | Quanto o aplicativo espera por uma resposta antes de encaminhar a pessoa ao Datafor |
| `ask-context-minutes` | 30 | Por quanto tempo uma resposta conta como continuação da pergunta anterior |
| `agent-url` | vazio | Endereço do Agente de IA; vazio usa o endereço `/ai` do próprio Datafor |
| `sync-timeout-minutes` | 30 | Duração máxima de uma sincronização do diretório |
| `bind-ticket-minutes` | 10 | Por quanto tempo vale um link do aplicativo de mensagens para a página de vínculo |
| `send-rate-per-app-minute` | 600 | Mensagens que um aplicativo envia por minuto; as demais esperam em uma fila |
| `public-base-url` | vazio | Prefixo dos endereços desta página; vazio usa a **URL do site**. Defina só quando o aplicativo de mensagens precisa acessar o Datafor em outro endereço. |
| `output-dir` | vazio | Onde ficam os aplicativos, os vínculos e o histórico de sincronização; vazio usa `pentaho-solutions/system/datafor-im-output`. Inclua essa pasta nos seus backups. |

## Solução de problemas

| Sintoma | Causa e correção |
| --- | --- |
| **Credenciais** mostra **Com falha** | Execute **Verificar credenciais** e leia o erro da plataforma. Em geral, é um segredo errado, um segredo que foi redefinido na plataforma ou, no erro `60020` do WeCom, o endereço IP do servidor que falta em **Enterprise trusted IP**, no aplicativo. |
| **Entrada** não sai de **Conectando** ou **Desconectado** | O servidor não consegue abrir a conexão de saída: verifique o acesso de saída e o proxy, se houver. No Slack, verifique se o Socket Mode continua ligado no aplicativo e se o App-Level Token é válido. |
| **Aguardando callbacks**, mas o aplicativo nunca responde | A plataforma não consegue acessar a **URL de callback**. Verifique o endereço do site e se ele é acessível pela internet, e compare o token e a chave com os da plataforma. |
| Ao abrir o aplicativo, aparece a página de login do Datafor | Falta a regra de segurança de [Antes de começar](#before-you-start), ou a **URL da página inicial do app** ou a **URL de redirecionamento** cadastrada na plataforma não corresponde ao endereço atual do site. |
| Um destinatário não recebe a mensagem direta | A pessoa não está vinculada no aplicativo ou está marcada como **Desligado**. A execução da assinatura mostra o motivo de cada destinatário. Vincule a pessoa ou peça que ela abra o Datafor pelo aplicativo uma vez. |
| A sincronização encontra poucas correspondências no WeCom | O aplicativo não recebe celulares nem e-mails; faça a correspondência por **ID da plataforma = nome de login** ou deixe que as pessoas se vinculem. |
| O Slack mostra **Permissões ausentes** | Acrescente ao aplicativo do Slack os escopos listados, reinstale-o no workspace e execute **Verificar credenciais**. |

## Veja também

- [Usar o Datafor em aplicativos de mensagens](/documentation/System/Using-Datafor-in-IM-Apps/)
- [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Endereço do site](/documentation/System/Site-Address/)
