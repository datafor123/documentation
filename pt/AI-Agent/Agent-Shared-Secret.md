---
source: 962b07cf9a
title: Segredo compartilhado do Agente de IA
description: Como o Agente de IA e o Datafor compartilham o segredo que permite a usuários que não são administradores usar os modelos de linguagem configurados no Datafor, onde o Datafor o procura e como defini-lo, conferi-lo e trocá-lo, com o agente no mesmo servidor ou em outro.
---

# Segredo compartilhado do Agente de IA

O Datafor só entrega a configuração completa de um modelo de linguagem (LLM) configurado nele, com a chave de API do provedor, a administradores e a quem apresenta o **segredo compartilhado** no cabeçalho `X-Datafor-Agent-Secret` da requisição. Todos os outros, inclusive os usuários autorizados a usar aquele modelo, recebem uma cópia sem `api_key`, `apiKey` e `extra_params` (que pode conter cabeçalhos de autenticação personalizados).

O Agente de IA lê as configurações de modelo com a sessão do usuário conectado. Por isso, precisa ter o mesmo segredo do servidor do Datafor. Se os valores não coincidem, os recursos que usam um LLM configurado no Datafor falham para quem não é administrador.

Nos dois lados, o valor se chama `DATAFOR_AGENT_SECRET`. Esta página vale para o Datafor 10.01 e posteriores. Na versão 10.00, o Datafor guardava a cópia dele em `<agent-secret>`, no `settings.xml` do modelador; a 10.01 não lê mais esse elemento (veja [Atualizar a partir da versão 10.00](#_7-upgrading-from-10-00)).

![O Agente de IA guarda DATAFOR_AGENT_SECRET em instance-secrets.env; o Datafor lê o mesmo valor na pasta ai-agent, ao lado dele, e o Agente de IA o envia no cabeçalho X-Datafor-Agent-Secret quando chama o Datafor em DATAFOR_URL](./images/ai-agent-deployment-topology.svg)

## 1. Quem é afetado

As perguntas feitas na página **Agente de IA** usam os perfis de modelo atribuídos às etapas do agente na página **LLM** (veja [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/)) e não dependem do segredo. Alguns recursos recorrem a um LLM configurado no Datafor quando a etapa deles não tem atribuição, e só esses precisam do segredo:

- o insight de IA nos painéis (etapa **Revisão do painel**);
- o resumo de boas-vindas e as perguntas de exemplo do modelo (etapas **Resumo do modelo** e **Sugestões de perguntas**);
- a redução dos metadados de modelos grandes.

Administradores nunca são afetados. Mantenha o segredo configurado mesmo que todas as etapas tenham atribuição, para que uma mudança futura não interrompa esses recursos para os outros usuários.

Sinais de que o segredo falta ou não coincide:

- Os administradores usam esses recursos normalmente, e os outros usuários recebem erros de modelo.
- Os logs do Agente de IA, em `ai-agent/logs`, contêm `get_llm_config_by_id: Datafor withheld the api_key of LLM <id>`. A mesma linha aparece quando a configuração do LLM no Datafor simplesmente não tem chave de API.
- O log do Datafor, `tomcat/logs/datafor.log` (`pentaho.log` em versões anteriores), contém `AI service secret is not configured`. O Datafor registra isso uma vez a cada inicialização, na primeira vez que não encontra valor em nenhum dos lugares da seção 2. Um valor diferente do que está no Agente de IA não gera aviso no Datafor.

## 2. Onde cada lado encontra o valor

**O Datafor** usa o primeiro destes que tenha um valor não vazio:

1. a opção da JVM `-Ddatafor.agent.secret=<value>`;
2. a variável de ambiente `DATAFOR_AGENT_SECRET` do processo do Datafor;
3. `DATAFOR_AGENT_SECRET` em `bi-server/ai-agent/.env`;
4. `DATAFOR_AGENT_SECRET` em `bi-server/ai-agent/instance-secrets.env`.

O Datafor só procura na pasta `ai-agent` que está ao lado da pasta `pentaho-solutions` dele, onde o pacote de instalação põe o Agente de IA. Os dois arquivos são lidos sempre que o valor é necessário; por isso, um valor novo neles vale sem reiniciar o Datafor. Uma opção da JVM ou uma variável de ambiente só vale depois que o Datafor é reiniciado.

**O Agente de IA** usa o `DATAFOR_AGENT_SECRET` do `.env` dele, se houver um não vazio; se não, o de `instance-secrets.env`. É a mesma ordem dos itens 3 e 4 acima. Em uma instalação no mesmo servidor, portanto, os dois lados sempre coincidem, desde que nada esteja definido do lado do Datafor (itens 1 e 2).

O segredo fica fora das pastas de plugins do Datafor. Instalar uma atualização de plugin ou um pacote de atualização que substitui o `settings.xml` do modelador não o afeta.

## 3. No mesmo servidor: nada a configurar

No layout padrão, com o Agente de IA em `bi-server/ai-agent`, o iniciador do agente cria o valor e o Datafor o lê no mesmo arquivo. Não é preciso copiar nada.

- **Primeira inicialização.** O iniciador (`app-console.bat` ou `app-console.sh`, na pasta do Agente de IA; no Windows, também chamado por `bi-server/start-server.bat` e `bi-server/ai-start.bat`) gera um valor aleatório de 43 caracteres e o grava em `instance-secrets.env`. Ele mostra `generated … DATAFOR_AGENT_SECRET in instance-secrets.env` (Windows) ou `Generated in instance-secrets.env: … DATAFOR_AGENT_SECRET` (Linux); a linha pode citar outros segredos da instalação. As inicializações seguintes reutilizam o valor.
- **Use o iniciador.** Se os executáveis do Agente de IA forem iniciados de outra forma, por exemplo registrados direto como serviços, nenhum valor é gerado.
- **Rode o Datafor com a mesma conta do iniciador do Agente de IA.** O iniciador deixa `instance-secrets.env` legível só para a conta que o criou (no Linux, `chmod 600`; no Windows, essa conta, Administrators e SYSTEM). Se o Datafor roda com outra conta, não consegue ler o arquivo, e os usuários que não são administradores recebem erros de modelo. Rode os dois com a mesma conta ou passe o valor ao Datafor em uma variável de ambiente, como na seção 4.

Mantenha o valor em um só lugar:

- Com os dois no mesmo servidor, não defina `DATAFOR_AGENT_SECRET` do lado do Datafor, nem como variável de ambiente nem como opção da JVM. Elas prevalecem sobre os arquivos, e o Agente de IA nunca as vê. Se precisar de uma, dê a ela exatamente o mesmo valor.
- Não defina `DATAFOR_AGENT_SECRET` em `ai-agent/.env` e em `instance-secrets.env` ao mesmo tempo. Se os valores forem diferentes, os dois lados usam o do `.env`, e o iniciador mostra a cada inicialização: `DATAFOR_AGENT_SECRET in .env differs from the one in instance-secrets.env; this service and Datafor use the .env value. Keep it in one of the two files only.`

::: warning
`instance-secrets.env` também guarda a chave que criptografa as chaves de API de modelos armazenadas pelo Agente de IA. Nunca exclua nem substitua o arquivo inteiro, preserve-o nas atualizações e inclua-o nos backups.
:::

## 4. Em servidores separados: passar o valor ao Datafor

Quando o Agente de IA roda em outro servidor, ou em uma pasta que não é `bi-server/ai-agent`, o Datafor não consegue ler os arquivos dele. Passe o valor do Agente de IA ao Datafor em uma variável de ambiente ou em uma opção da JVM.

### Copiar o valor do servidor do Agente de IA

1. Inicie o Agente de IA uma vez com `app-console.bat start` (Windows) ou `./app-console.sh start` (Linux), para que o valor exista.
2. Na pasta do Agente de IA, olhe primeiro o `.env`. Se ele tem uma linha `DATAFOR_AGENT_SECRET=` com valor, é esse que está em uso.
3. Se não tem, abra `instance-secrets.env` e copie o texto depois de `DATAFOR_AGENT_SECRET=`.

Se nenhum dos dois arquivos o contém, o Agente de IA é anterior à versão 10.00 ou não foi iniciado pelo iniciador.

Trate o valor como uma senha. Transfira-o por um canal seguro e não o cole em e-mails, chats nem chamados de suporte.

### Definir o valor no servidor do Datafor

Use uma destas opções para a conta ou o serviço que roda o Datafor:

| Onde o Datafor roda | O que definir | Continua valendo depois de um pacote de atualização do Datafor? |
| --- | --- | --- |
| Linux ou Windows, iniciado por um serviço ou por um script seu | A variável de ambiente `DATAFOR_AGENT_SECRET` na definição do serviço (por exemplo, `Environment=` em uma unit do systemd) ou no ambiente do sistema | Sim |
| Docker | `-e DATAFOR_AGENT_SECRET=<value>` no `docker run` ou `environment:` no Compose | Sim |
| Qualquer um, por opção da JVM | `-Ddatafor.agent.secret=<value>` acrescentado a `CATALINA_OPTS` em `start-server.sh` ou `start-server.bat` | Não: um pacote de atualização substitui `start-server.*` e `set-env.*`. Acrescente-o de novo depois de cada atualização. |

Depois, reinicie o Datafor. Prefira a variável de ambiente: ela se mantém nas atualizações e não aparece na lista de processos, como acontece com uma opção da JVM.

## 5. Conferir e trocar o segredo

### Conferir

1. **Compare os valores.** O do Agente de IA é o `DATAFOR_AGENT_SECRET` não vazio do `.env` dele ou, se não houver, o de `instance-secrets.env`. O do Datafor é o primeiro encontrado na ordem da seção 2. Os dois têm de ser idênticos. Não os compartilhe durante a comparação.
2. **Em servidores separados:** confira se o Datafor foi reiniciado depois que você definiu a variável de ambiente ou a opção da JVM.
3. **Teste funcional, opcional.** Ele só prova alguma coisa se um recurso de fato recorre a um LLM configurado no Datafor, ou seja, se uma das etapas da seção 1 está sem atribuição. As perguntas na página **Agente de IA** nunca usam o segredo. Com um usuário que não é administrador, use um desses recursos e verifique se os logs do Agente de IA não têm uma nova linha `Datafor withheld the api_key`.

### Trocar

Os recursos dos usuários que não são administradores falham até que os dois lados voltem a coincidir; faça a troca em um horário de pouco uso.

1. Exclua a linha `DATAFOR_AGENT_SECRET` de `instance-secrets.env` e verifique se o `.env` não define a chave; se definir, nenhum valor novo é gerado. Não mexa nas outras linhas do arquivo.
2. Reinicie o Agente de IA com `app-console.bat restart` ou `./app-console.sh restart`. Use `restart` sem alvo, para que o servidor MCP também reinicie; `app-console restart agent` deixa o servidor MCP rodando com o valor antigo.
3. **No mesmo servidor:** mais nada. O Datafor lê o valor novo no arquivo na próxima requisição.
   **Em servidores separados:** defina o valor novo no servidor do Datafor, como na seção 4, e reinicie o Datafor.

## 6. Mudar o Agente de IA de lugar

- **Um valor por instalação.** Não copie `instance-secrets.env`, nem os valores dele, de uma instalação para outra.
- **Trazer o Agente de IA para junto do Datafor** (para `bi-server/ai-agent`): o Datafor passa a ler os arquivos. Remova a variável de ambiente ou a opção da JVM que você tinha definido, ou mantenha-a igual ao valor do Agente de IA, porque ela prevalece sobre os arquivos.
- **Levar o Agente de IA para outro servidor:** defina o valor no servidor do Datafor, como na seção 4.

## 7. Atualizar a partir da versão 10.00

Atualize juntos o plugin do modelador do Datafor e o Agente de IA. Um modelador 10.00 ainda só lê o `settings.xml`, em que o iniciador 10.01 não grava mais.

| Como estava na versão 10.00 | Depois da atualização |
| --- | --- |
| No mesmo servidor, com o valor gravado pelo iniciador | Nada a fazer. O valor já está em `instance-secrets.env`, que o Datafor agora lê. Isso inclui um valor que o iniciador 10.00 aproveitou de um `settings.xml` editado à mão. |
| Em servidores separados, com `<agent-secret>` definido à mão em `settings.xml` | **É preciso agir.** A 10.01 ignora o elemento. Defina o mesmo valor em uma variável de ambiente ou opção da JVM (seção 4) e reinicie o Datafor; sem isso, os usuários que não são administradores recebem erros de modelo. |
| Em servidores separados, com variável de ambiente ou opção da JVM | Nada a fazer. |

Um elemento `<agent-secret>` que tenha ficado em `settings.xml` é ignorado; você pode excluí-lo.

## 8. Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Tudo funciona para os administradores, os outros usuários recebem erros de modelo, e o log do Agente de IA tem `Datafor withheld the api_key` | Compare os valores como na seção 5. Causas comuns: uma variável de ambiente ou opção da JVM antiga do lado do Datafor prevalece sobre os arquivos; `.env` e `instance-secrets.env` são diferentes; o Datafor roda com uma conta que não consegue ler `instance-secrets.env`. Se os valores coincidem, verifique se a configuração do LLM no Datafor tem chave de API. |
| As falhas para os outros usuários começaram logo depois da atualização para a versão 10.01 (servidores separados) | O valor estava em `settings.xml`, que a 10.01 não lê mais. Defina-o em uma variável de ambiente (seção 4) e reinicie o Datafor. |
| `tomcat/logs/datafor.log` tem `AI service secret is not configured` | O Datafor não encontrou nenhum valor. No mesmo servidor: verifique se `bi-server/ai-agent/instance-secrets.env` existe (inicie o Agente de IA uma vez pelo iniciador) e se a conta do Datafor consegue lê-lo. Em servidores separados: seção 4. |

Para as configurações de conexão de um Agente de IA instalado à parte, veja [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/).
