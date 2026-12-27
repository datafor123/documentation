---
source: f1ade171de
title: Licença e ativação
description: Instale e renove uma licença do Datafor, gerencie as licenças de usuário, faça o check-in online ou offline e resolva mudanças de servidor e problemas de licença.
---

# Licença e ativação

Este guia trata das licenças V2. O Datafor é licenciado por instalação, e os administradores gerenciam a licença em **Configurações › Geral › Licença**.

## 1. Os estados da licença

| Estado | O que significa e o que fazer |
| --- | --- |
| **Válida** | Use o Datafor dentro dos recursos e da capacidade licenciados. |
| **Válida (requer atenção)** | Leia o motivo na página e resolva antes do prazo indicado. |
| **Período de carência** | Os relatórios e as consultas existentes, e as exportações deles, continuam disponíveis. Não é possível adicionar usuários que ocupem licença, ativar mais usuários de IA nem criar locatários. Renove, faça o check-in ou atualize a licença antes do prazo. |
| **Restrita** | As operações de negócio licenciadas, inclusive relatórios, consultas e exportações, ficam restritas. Os administradores ainda podem entrar, desativar usuários e gerenciar a licença. |

Leia o motivo que aparece abaixo do estado. Licença expirada, check-in atrasado, usuários em excesso e mudança de máquina pedem ações diferentes.

## 2. Ativar um servidor

1. Na página Licença da instalação que você quer licenciar, clique em **Obter código da máquina** e copie o código completo.
2. Envie-o à equipe do Datafor com a edição, a quantidade de usuários e o prazo de que você precisa. Informe se o servidor tem acesso à internet.
3. Clique em **Envie sua licença** e selecione o arquivo `.lic` que você receber. Se você tem uma conta no portal de licenças, também pode baixar o arquivo lá.
4. Confira o número da licença, os recursos, a capacidade, a data de expiração e o modo de check-in. Se o check-in for obrigatório, faça-o como descrito na seção 6.

Obtenha o código da máquina na própria instalação de destino e não modifique o arquivo de licença.

Uma instalação nova tem 90 dias de avaliação, com 5 licenças de Criador. Os administradores ocupam licenças de Criador; conte com eles ao escolher a capacidade.

## 3. Renovar ou mudar a capacidade

Envie à equipe do Datafor o número da licença e o que deve mudar: prazo, licenças de usuário ou recursos. Baixe o arquivo atualizado e envie-o ao servidor. Um check-in concluído, automático ou manual, também pode instalar uma revisão atualizada da mesma licença.

Depois, confira na página Licença a nova data de expiração, a capacidade e a revisão. A revisão identifica uma atualização da mesma licença; uma mais antiga não pode substituir a que já está instalada.

### Expiração

As datas da licença usam **UTC+8 (horário de Pequim)**. A licença vale durante todo o dia da expiração e expira às 00:00 do dia seguinte. O período de carência padrão é de 15 dias; siga o prazo mostrado na sua página Licença. Sem período de carência, ou quando ele termina, as operações de negócio ficam restritas.

Fique atento aos lembretes no produto e aos avisos por e-mail. Renovar a licença e renovar a concessão de check-in são coisas separadas: o check-in não prolonga o prazo contratado, e a renovação não dispensa o check-in.

<a id="4-moving-to-another-server"></a>

## 4. Mudar para outro servidor

| Operação | O que fazer com a licença |
| --- | --- |
| Mover relatórios e outros conteúdos de negócio | Use o recurso de migração de conteúdo do Datafor. A instalação de destino usa a licença dela. |
| Substituir um servidor | Envie à equipe do Datafor o número da licença atual e o código da máquina do novo servidor, para a transferência. Instale o arquivo atualizado no novo servidor e pare a instalação antiga na hora combinada para a troca. |
| Adicionar uma instalação de produção ou de teste | Envie o código da máquina de cada instalação e providencie uma licença para cada uma. |
| Restaurar um backup | Pare a instância que está sendo substituída. Se a restauração for em outra máquina, pergunte à equipe do Datafor se é preciso transferir a licença. |

Ao reinstalar ou recriar contêineres, preserve o armazenamento persistente do repositório do sistema e dos dados da implantação. Em seguida, verifique o estado da licença e o resultado do check-in. Se houver divergência de máquina ou erro de check-in, envie o código da máquina atual e a mensagem ao suporte do Datafor.

O procedimento está em [Backup e restauração](/documentation/System/backup/) e em [Implantar o Datafor com Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/).

## 5. Licenças de usuário e recursos

| Item | Como é contado |
| --- | --- |
| Licenças de Criador | Contas ativas de Criador e de Administrador. |
| Licenças de Leitor | Contas ativas de Leitor. Os leitores podem ocupar licenças de Criador que estejam livres. |
| Licenças de IA | Contas ativas com **Ativar AI Agent** ligado. Cada uma continua ocupando também a sua licença de Criador ou de Leitor. |
| Locatários | Não entram na conta o locatário padrão nem o locatário-modelo do sistema. |
| Recursos | Incorporação, white label, multilocação e IA dependem dos recursos que constam na licença. |

O que se conta são as contas ativas, não as sessões simultâneas. Para liberar licenças, desative as contas que ninguém usa. As licenças de IA não definem uma cota de requisições nem de tokens.

O Datafor recusa a criação e a ativação de usuários, as importações e as mudanças de tipo de usuário que ultrapassem o limite. Depois de uma operação em lote, verifique a lista de itens com falha. O gerenciamento de contas está em [Usuários e tipos de usuário](/documentation/System/Users/).

**Ultrapassar a capacidade de Criadores ou de Leitores restringe as operações de negócio imediatamente, sem período de carência adicional.** As contas e os dados são mantidos. Os administradores podem desativar as contas excedentes ou enviar uma licença com capacidade suficiente. Por exemplo, se um servidor tem 5 contas ativas de Criador e recebe uma licença para 1, desative 4 contas ou aumente a capacidade.

Antes de passar da avaliação para uma licença paga, ou de reduzir a capacidade, verifique as contas ativas e reserve licenças de Criador para os administradores.

### Instalações com vários locatários

Os usuários precisam caber na capacidade total da instalação e na cota do locatário deles. A soma das cotas de Criador dos locatários não pode passar da capacidade de Criadores licenciada; a mesma regra vale para as cotas de Leitor.

Um locatário novo precisa de uma licença de Criador para o administrador inicial. Os administradores ativos do locatário padrão e do locatário-modelo também entram no total da instalação.

Se o único motivo da restrição for o excesso de usuários, os administradores autorizados ainda podem ajustar as cotas dos locatários existentes e desativar usuários. Enquanto durar a restrição, não podem criar locatários.

## 6. Check-in

O check-in confirma a autorização da instalação. A **concessão** é o período de validade que um check-in concluído garante; faça outro antes que ela expire.

| Modos comuns | Como fazer o check-in | Concessão padrão |
| --- | --- | --- |
| **Check-in obrigatório** | O servidor tenta automaticamente a cada 24 horas. Também é possível fazer o check-in manual. | 30 dias |
| **Check-in manual offline** | Um administrador faz o check-in manualmente. O servidor não contata o portal por conta própria. | 180 dias |

Siga o modo, o prazo da concessão e o período de carência mostrados na página Licença. Uma instalação que exige check-in fica restrita quando a concessão e o período de carência, se houver, terminam.

### Check-in pelo servidor

Para o check-in automático, libere no servidor o acesso HTTPS de saída ao endereço do portal que aparece na página Licença. Clique em **Fazer check-in agora** e confirme que **Último check-in** e **Concessão válida até** foram atualizados. O check-in da licença não precisa de nenhuma porta de entrada.

Quando o último check-in online falhou, o estado passa a **Válida (requer atenção)**, com a mensagem *O último check-in online falhou*, e os detalhes da licença mostram **Último erro**. Duas causas comuns aparecem explicadas em linguagem simples, com **Detalhes** para ver a mensagem original do servidor, útil para o suporte:

<div align="left"><img src="./images/license-last-error.png" alt="Detalhes da licença: modo Check-in obrigatório, Último check-in, Concessão válida até e Último erro, que explica que não foi possível verificar o certificado de segurança do portal de licenças, com Detalhes" width="778px" /></div>

- *O servidor não consegue acessar o portal de licenças.* As configurações de DNS, firewall ou proxy impedem o acesso. Corrija a rede ou faça o check-in manual.
- *Não foi possível verificar o certificado de segurança do portal de licenças.* Em geral, o servidor está atrás de um proxy que inspeciona o tráfego HTTPS, ou o truststore Java dele está desatualizado. Adicione o certificado raiz do proxy ao truststore Java do servidor do Datafor ou faça o check-in manual.

Outros erros, como uma recusa do portal, aparecem como o portal os devolveu.

### Pelo navegador de um administrador

Se o servidor não consegue acessar o portal, mas o seu computador consegue, clique em **O servidor não consegue acessar o portal? Faça check-in manualmente** e depois em **Fazer check-in por este navegador**. Confirme que deu certo e que o prazo da concessão mudou. Se o seu navegador também não conseguir acessar o portal, o Datafor avisa; use então um código de check-in. No modo **Check-in manual offline**, os controles manuais já aparecem abertos.

### Por outro dispositivo com acesso à internet

1. Abra os controles do check-in manual e clique em **Gerar código de check-in**. Copie o código completo.
2. Em um dispositivo com acesso à internet, abra o endereço de resgate do portal mostrado na página. Envie o código e copie o **código de concessão** devolvido.
3. Volte à instalação que gerou o código. Cole o resultado em **Enviar código de concessão** e envie.
4. Confirme que deu certo e que o prazo da concessão mudou.

Um código de check-in vale por 30 dias. Se você gerar outro, use só o mais recente e a resposta dele. Gere um código novo também depois de substituir a licença.

O check-in manual não muda o modo da licença nem a duração da concessão. Para uso offline contínuo, peça à equipe do Datafor que configure **Check-in manual offline** e deixe um administrador encarregado de renovar a concessão antes de cada prazo.

O check-in da licença envia dados da implantação e da autorização e contagens de uso. Ele não envia o conteúdo dos relatórios nem os resultados das consultas.

## 7. Atualizar a partir de uma versão anterior

Antes de atualizar, providencie uma licença V2 com a equipe do Datafor. Depois da atualização do software, obtenha o novo código da máquina, solicite o arquivo V2 e envie-o ao servidor.

Uma licença V1 antiga tem um **período de transição de 14 dias** no novo software. Siga o prazo da página Licença. Durante a transição valem as restrições do período de carência; depois dela, as operações de negócio ficam restritas. Uma data de expiração posterior no arquivo antigo não prolonga a transição, e o excesso de usuários continua causando restrição imediata.

Servidores antigos que não foram atualizados não aceitam arquivos V2. Planeje juntas a atualização do software e a troca da licença.

## 8. Solução de problemas

| Mensagem ou sintoma | O que fazer |
| --- | --- |
| Licença ou concessão expirada | Verifique os dois prazos. Renove a licença ou faça o check-in, conforme o caso. |
| Limite de licenças de usuário ultrapassado | Desative as contas excedentes ou aumente a capacidade. Inclua os administradores na conta dos Criadores. |
| Licença vinculada a outra implantação, ou divergência de máquina | Confira se você escolheu o arquivo certo. Envie ao suporte o código da máquina atual e as mudanças recentes de servidor ou de hardware. |
| **Último erro**: o servidor não consegue acessar o portal de licenças | Verifique as configurações de DNS, firewall e proxy do servidor ou faça o check-in manual (seção 6). |
| **Último erro**: não foi possível verificar o certificado de segurança do portal | Adicione o certificado raiz do proxy que inspeciona o HTTPS ao truststore Java do servidor ou faça o check-in manual. |
| Conflito de check-in | Envie ao suporte a mensagem da página e as mudanças recentes na implantação. |
| Revisão antiga da licença | Baixe o arquivo mais recente daquela licença. |
| Arquivo inválido, erro de assinatura ou produto diferente | Baixe de novo o arquivo certo e não o modifique. Se ele continuar sendo recusado, contate o suporte. |
| Licença antiga não é mais aceita | Obtenha o novo código da máquina, solicite um arquivo V2 e envie-o ao servidor. |
| Erro no relógio do servidor | Corrija o relógio do sistema e a sincronização de horário. Se o erro continuar, contate o suporte. |
| Acesso à IA negado | Verifique o recurso de IA na licença, a opção **Ativar AI Agent** do usuário e o estado da licença. |

Ao contatar o suporte, inclua uma captura de tela da página Licença, o número da licença e as mudanças recentes no ambiente.
