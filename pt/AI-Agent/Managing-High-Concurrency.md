---
source: 65e4076991
title: Atender muitas perguntas ao mesmo tempo
description: Aumente o número de workers de análise do Agente de IA quando as perguntas formam fila, escolha a quantidade medindo e interprete o endpoint de integridade da fila.
---

# Atender muitas perguntas ao mesmo tempo

Quando as perguntas esperam em fila, o administrador da instalação pode aumentar o número de workers de análise do Agente de IA. Essa quantidade é definida no **servidor**, no arquivo `.env` do agente instalado.

Esta página trata da instalação padrão, com os scripts de inicialização fornecidos. Os scripts atuais aceitam **de 1 a 8 workers de análise** (*dispatch workers*), com **2 por padrão**. É uma configuração manual da implantação: não há controle para ela em **Operações**, em **LLM** nem nas configurações do Agente de IA no console.

## 1. Aumentar o número de workers

Faça isto quando as análises se acumulam e o serviço de modelos, o Datafor e o servidor ainda têm folga.

### Antes de mudar

- Obtenha acesso à conta do servidor que administra a instalação do agente. Ser administrador do console não dá acesso aos arquivos do servidor.
- Localize a pasta `ai-agent` instalada, que contém `app-console.bat` ou `app-console.sh` e o executável `ai-agent-dispatch-worker`. Use a pasta da implantação, não uma pasta de configuração do frontend.
- Anote o valor atual, para poder voltar a ele. Escolha um horário de pouco uso e deixe terminar as perguntas em andamento: **o reinício encerra a API e os workers e pode interromper análises em andamento**.

### Editar a configuração

Abra o `.env` dessa pasta. Desde a versão 10.03, o Agente de IA o cria na primeira inicialização a partir de `.env.example`, com todas as linhas comentadas; em uma instalação mais antiga, se o arquivo não existir, crie-o como texto simples. Retire o `#` do início da linha, ou acrescente ou atualize esta única linha:

```dotenv
AI_AGENT_DISPATCH_WORKERS=3
```

Aumente um de cada vez, por exemplo de **2**, o padrão, para **3**. Mantenha as outras configurações. Salve o arquivo em UTF-8 sem BOM, com o nome exato `.env`, não `.env.txt`, e deixe uma só entrada para essa chave.

| Regra | Comportamento |
| --- | --- |
| Valores válidos | Números inteiros de **1 a 8**, inclusive. |
| Sem valor | São iniciados **2** workers de análise. Para ter um só, informe `1`. |
| Valor inválido | Um valor que não é número ou está fora do intervalo, como `two`, `0` ou `9`, gera um aviso, e são usados **2**. |
| Precedência | Uma variável de ambiente não vazia herdada pelo script de inicialização prevalece sobre o `.env`. |
| Alcance | Só muda os workers de análise. O iniciador fornecido mantém uma instância da API e um worker de roteamento. |

Se o serviço do sistema operacional ou o ambiente de inicialização já define `AI_AGENT_DISPATCH_WORKERS`, atualize também esse valor ou remova-o. Se não fizer isso, editar o `.env` não muda a quantidade em uso. Não edite `instance-secrets.env` para mudar a capacidade.

### Reiniciar os processos do agente

Execute o comando do seu sistema operacional **a partir da pasta `ai-agent` instalada**, com a conta que normalmente administra o serviço.

**Windows: PowerShell ou Prompt de Comando**

```powershell
.\app-console.bat restart agent
```

**Linux: shell**

```bash
./app-console.sh restart agent
```

O alvo `agent` reinicia a API do agente, o worker de roteamento e os workers de análise configurados. O processo MCP, administrado à parte, continua rodando; mesmo assim, as perguntas feitas por MCP dependem do que está reiniciando.

O processo MCP mantém os valores que leu de `instance-secrets.env` quando foi iniciado. Depois de uma mudança nesse arquivo, por exemplo no segredo compartilhado (veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)), use `restart` sem alvo (`.\app-console.bat restart` ou `./app-console.sh restart`). Ele reinicia primeiro o agente e depois o MCP, e os dois carregam os valores novos.

Se a instalação é administrada por um supervisor de serviços externo, siga o procedimento de reinício aprovado para ele e confira se ele chama o iniciador fornecido com o ambiente certo. Não abra uma segunda cópia da implantação, administrada separadamente.

::: tip Aumentar e diminuir
A ação `start` fornecida inicia os processos que faltam para chegar à quantidade configurada. Ela **não** para os workers saudáveis que sobram quando você diminui o número. Para ter sempre o mesmo resultado, sobretudo ao diminuir, use `restart agent`.
:::

### Conferir a mudança

1. Veja na saída da inicialização se aparecem os workers de análise esperados e se há aviso de valor padrão ou erro. Executar de novo `start agent` com a mesma configuração informa a quantidade atual, se todas as instâncias esperadas já estão rodando; se falta alguma, o comando pode iniciá-la.
2. Confira nos logs em `ai-agent/logs/` se os horários são recentes. Com dois workers, devem existir `ai-agent-dispatch-worker.log` e `ai-agent-dispatch-worker-2.log`, além dos arquivos `-err.log` correspondentes. Arquivos de log antigos, sozinhos, não provam que os workers estão rodando.
3. Consulte o endpoint de integridade, como descrito na [seção 4](#check-the-queue-from-the-server).
4. Envie algumas perguntas típicas em sessões ou conversas separadas. Confira se as respostas terminam e se a fila se esvazia quando os envios param.

Os componentes empacotados podem aparecer como processo pai e processo filho com o mesmo nome de executável. Dois processos iguais no Gerenciador de Tarefas não querem dizer necessariamente dois workers; guie-se pela contagem de instâncias do iniciador e por logs recentes de cada worker.

No Windows, cada processo empacotado extrai os arquivos do programa (cerca de 90 MB) em uma pasta própria dentro de `ai-agent\tmp\`, por exemplo `ai-agent\tmp\mcp-server`. O iniciador esvazia essas pastas ao parar e de novo antes de iniciar; mais workers, portanto, só ocupam mais disco enquanto rodam. Versões mais antigas extraíam para a pasta TEMP do Windows da conta do serviço e deixavam ali pastas `_MEI…` a cada reinício; elas podem ser excluídas.

**Para voltar atrás:** restaure o valor válido anterior no `.env` e em qualquer variável do ambiente de inicialização, execute o mesmo comando de reinício e repita a conferência.

## 2. Entender o que muda com mais workers

![O Agente de IA executa a API na porta 28081, um worker de roteamento e de 1 a 8 workers de análise (dois por padrão, definidos com AI_AGENT_DISPATCH_WORKERS em ai-agent/.env), ao lado do servidor MCP na porta 38081; todos usam o PostgreSQL incluído, e os workers de análise chamam os provedores de LLM e o Datafor](./images/ai-agent-deployment-topology.svg)

A API recebe a pergunta e registra o trabalho. Um worker de roteamento escolhe o fluxo, quando é preciso. **Quem faz a análise são os workers de análise**, inclusive a espera pelas respostas dos modelos e pelos resultados das consultas no Datafor. Cada um cuida de uma tarefa por vez; o que excede espera na fila.

Mais workers de análise podem reduzir a espera atrás de outras análises, mas não aceleram a resposta de um modelo nem uma consulta ao banco. Uma pergunta pode exigir várias chamadas a modelos, e uma análise complexa, várias consultas. Portanto, o número de workers não é um limite de requisições a modelos nem de conexões com o banco.

Não confunda estas três quantidades:

| Quantidade | O que ela diz |
| --- | --- |
| Usuários conectados | Quantas pessoas têm uma sessão aberta. Uma sessão ociosa não ocupa um worker de análise. |
| Perguntas enviadas por minuto | O ritmo contínuo de chegada que a implantação precisa atender. |
| Análises simultâneas | O trabalho que disputa agora os workers e os recursos de que eles dependem. |

Muitos usuários lendo respostas anteriores, por exemplo, podem pesar menos sobre o sistema do que uma equipe pequena enviando perguntas complexas ao mesmo tempo. Dimensione a implantação pelo pico de envios e pelo tipo de pergunta, não pelo número de contas.

Aumentar `LIMIT_CONCURRENCY` não acrescenta workers de análise: essa variável controla a concorrência HTTP. Mudar um parâmetro de um perfil de LLM também não altera o número de processos.

**Limite de tempo das análises em várias etapas.** As etapas de consulta de uma análise têm um limite por canal: 180 segundos no Agente de IA e nos aplicativos com o Datafor incorporado, 120 segundos nos clientes MCP que pedem a análise completa. Atingido o limite, as etapas concluídas são devolvidas como resposta parcial. Raramente é preciso mudar os padrões. Se for o caso, acrescente esta linha ao mesmo arquivo `.env` e execute `restart agent`:

```dotenv
AGENT_VNEXT_INVESTIGATION_EVIDENCE_DEADLINE_SECONDS=ui=180,embed=180,mcp=120
```

Cada valor vai de 1 a 3600 segundos, ou `0`, para não ter limite. Definida a variável, um canal que não está nela fica sem limite. Com um limite maior, mais etapas terminam, e os usuários esperam mais por essas respostas.

**Criação de índices de conhecimento.** A criação envia em lotes as requisições ao provedor de embedding. Todas as criações que rodam ao mesmo tempo em um processo do Agente de IA dividem um único limite de requisições simultâneas, `AGENT_EMBEDDING_CONCURRENCY` (padrão `2`, mínimo `1`). Diminua para `1` se o provedor recusar requisições por limite de taxa; só aumente se ele permitir mais requisições em paralelo. Defina o valor no mesmo arquivo `.env` e execute `restart agent`.

## 3. Escolher a quantidade medindo

Não existe um número universal de “usuários por worker”, nem uma especificação de CPU e RAM que sirva a todo modelo de análise e a todo provedor de LLM. Encare o **8** como o máximo aceito pelo script de inicialização, não como um padrão recomendado nem como garantia de que qualquer servidor aproveita bem oito workers.

Compare quantidades sob a mesma carga:

- Com a quantidade atual, registre as respostas concluídas por minuto, o tempo entre o envio e a resposta e a fila (seção 4), com uma mistura realista de perguntas simples, acompanhamentos e análises complexas.
- Aumente um passo (por exemplo, `1 → 2`, depois `4`) e repita com os mesmos modelos, as mesmas atribuições de LLM e o mesmo ritmo de envio. Confira se a fila se esvazia quando os envios param.
- Fique com a menor quantidade que atende à sua meta. Pare de aumentar quando o volume atendido não melhorar, as falhas crescerem ou o gargalo passar a ser o provedor de modelos, o Datafor, o banco de dados, a CPU ou a memória.

### Verificar os recursos que os workers compartilham

| Recurso | O que acompanhar ao aumentar os workers |
| --- | --- |
| Serviços de LLM e de embedding | As cotas de requisições e tokens do provedor, respostas de limite de taxa, como HTTP 429, e tempos esgotados. Várias etapas do agente, ou vários aplicativos, podem dividir a mesma cota da conta no provedor. |
| Datafor e fontes de dados analíticas | A duração das consultas, os tempos esgotados no servidor, a CPU e a E/S do banco de dados e se os relatórios comuns também ficam mais lentos. |
| Servidor do agente | O uso de memória, a CPU e os reinícios de processos. Processos a mais consomem recursos mesmo enquanto esperam serviços remotos. |
| Banco de dados PostgreSQL do agente | As conexões ativas, os erros de conexão e as operações lentas. Cada worker mantém o seu pool de conexões. |

Se os relatórios e a IA dividem a mesma infraestrutura, inclua no teste de capacidade o uso normal dos relatórios. Quando a operação permitir, faça fora do horário de pico as reconstruções pesadas de índices de conhecimento e outros trabalhos em lote.

## 4. Monitorar as respostas e a fila

### Ver o uso no console

1. Entre como administrador e clique em **Agente de IA** no menu lateral.
2. Clique em **Operações** e depois em **Uso**.
3. Escolha **Hoje**, **Últimos 7 dias**, **Este mês** ou **Personalizado** e clique em **Atualizar**.

| Indicador | Como usar |
| --- | --- |
| **Perguntas** | Acompanhe a atividade no período. Não é o número de perguntas rodando ao mesmo tempo nem de respostas concluídas por minuto. |
| **Taxa de sucesso** | Veja se uma carga maior coincide com mais execuções concluídas sem sucesso. Com poucas amostras, aparece a contagem de sucessos/finalizados, como `3/3`. |
| **Tempo de resposta / p95** | Compare a duração registrada das execuções em cargas parecidas. O valor principal é a mediana, ou p50. |
| **Total de tokens** | Acompanhe o consumo de modelos, com entrada e saída separadas. Para o custo real, use as ferramentas de cobrança do provedor. |

**Meça à parte a espera do usuário.** O cartão Tempo de resposta é calculado com a duração registrada no rastreamento das execuções. Ele não mede todo o intervalo entre clicar em **Enviar** e ver a resposta, com a espera na fila. Em um teste de capacidade, cronometre esse intervalo e compare-o com o que você observa na fila, como descrito abaixo. A aba Uso também não mostra o número de workers.

### Consultar a fila no servidor

Execute o comando no próprio servidor do agente. Se a sua instalação usa outra `SERVER_PORT`, troque a porta.

**Windows**

```powershell
curl.exe --include --silent --show-error --max-time 10 http://127.0.0.1:28081/ai/health
```

**Linux**

```bash
curl --include --silent --show-error --max-time 10 http://127.0.0.1:28081/ai/health
```

A resposta diz se o banco de dados está acessível e traz dois objetos separados, `queues.routing` e `queues.dispatch`. Leia os campos em conjunto e compare várias observações em um período movimentado:

| Campo ou resultado | O que significa e o que fazer |
| --- | --- |
| HTTP **200** | Nenhuma falha foi detectada naquele instante. Isso não prova que todos os workers configurados estão rodando nem que o tempo de resposta atende à sua meta. |
| `pending` | Trabalho na fila. Um pico curto é normal; um aumento constante indica que o trabalho chega mais rápido do que é atendido ou que o processamento está falhando. |
| `inProgress` | Trabalho já assumido, não o número de processos ativos. Um worker saudável e ocioso não entra nessa conta. |
| `dueAgeSeconds` | Há quanto tempo o item mais antigo da fila está pronto para rodar. Use a tendência para saber se a espera está aumentando. |
| `oldestAgeSeconds` | Tempo desde a criação do item mais antigo ainda na fila. Um item que continua antigo pode indicar tentativas repetidas. |
| `expiredLeases` | Trabalho cujo prazo de processamento venceu. Verifique encerramentos e reinícios de workers e problemas de recursos. |
| `parked` | Trabalho agendado para bem mais tarde, fora das medidas de fila e de idade. Esse valor, sozinho, não é motivo para acrescentar workers. |
| `stalled: true` ou HTTP **503** | Investigue problemas nos workers, no banco de dados, na migração ou na fila antes de tratar a situação como simples falta de capacidade. |

`stalled` pode indicar trabalho pronto há muito tempo sem nada em andamento, trabalho muito antigo na fila ou um prazo de processamento vencido. Não significa só “nenhum worker está rodando”. E uma resposta **200** com `pending` crescendo ainda pode querer dizer que os usuários esperam demais.

## 5. Cotas diárias

A cota diária limita quantas perguntas cada usuário faz por dia; não limita perguntas simultâneas nem reserva um worker. Veja [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/).

## 6. O que examinar antes de acrescentar mais workers

| O que você observa | O que verificar ou mudar |
| --- | --- |
| `pending` de análise (dispatch) e o tempo de espera crescem, mas o trabalho é concluído e os demais recursos têm folga | Teste mais workers de análise. Compare o volume atendido, a espera do usuário e as falhas sob a mesma carga. |
| A fila de roteamento cresce, e a de análise é pouco usada | Verifique os logs do worker de roteamento e o serviço de modelos dele. Mais workers de análise não aumentam a capacidade de roteamento. |
| Uma pergunta é lenta mesmo sem nada na fila | Investigue o tempo de resposta do modelo, a duração das consultas, a recuperação de metadados e a complexidade da pergunta. Mais workers não reduzem o tempo de processamento dela. |
| Depois do aumento, crescem os erros de limite de taxa ou os tempos esgotados no provedor | Volte à quantidade anterior. Antes de aumentar de novo, verifique a cota no provedor e que outros usos a dividem. Não confunda os limites do provedor com a mensagem de cota diária do usuário. |
| Os relatórios do Datafor também ficam lentos | Verifique os recursos de consulta compartilhados e a capacidade do banco de dados. Mantenha uma quantidade de workers que deixe folga para os relatórios. |
| As perguntas ficam na fila e os workers não mostram atividade | Examine falhas de inicialização e logs recentes dos workers; use o iniciador fornecido para restaurar os processos que faltam. O fato de a página do agente abrir não prova que os workers estejam saudáveis. |
| O `.env` foi alterado, mas o número de workers continua o mesmo | Verifique se é essa a pasta da instalação, se o arquivo não virou `.env.txt`, se há valores inválidos (que iniciam 2 workers) ou variáveis de ambiente herdadas, a saída da inicialização e se este pacote tem um iniciador que aceita a configuração. |
| Diminuir a quantidade não parou os workers a mais | Aplique o valor menor com `restart agent`; `start agent` só inicia os processos que faltam. |

Os logs ficam em `ai-agent/logs/`, na pasta da instalação. Comece por `ai-agent-dispatch-worker.log` e `ai-agent-dispatch-worker-err.log`; o worker 2 usa `ai-agent-dispatch-worker-2.log` e `ai-agent-dispatch-worker-2-err.log`. O roteamento usa `ai-agent-routing-worker.log` e `ai-agent-routing-worker-err.log`.

Para pedir suporte, anote a versão do produto, o número de workers configurado, o período afetado com o fuso horário, o ritmo de chegada das perguntas, o que você observou na fila, as mensagens de falha e alguns IDs de execução representativos. Envie os trechos de log relevantes sem o conteúdo sensível. Não inclua `.env`, `instance-secrets.env`, senhas nem chaves de API.

## 7. Quando uma instalação não basta

Esta configuração aumenta os workers dentro da implantação fornecida; ela não cria um cluster de vários servidores nem escala automaticamente.

Guias relacionados: [Ativar os recursos de IA](/documentation/AI-Agent/AI-Feature/), [Configuração dos modelos de linguagem](/documentation/AI-Agent/LLM-Configuration/) e [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
