---
source: 6a5052b2a8
title: Mecanismo de consulta
description: Limite as consultas simultâneas, as linhas por resultado e o tempo de consulta, e defina como aparecem os valores infinitos e os membros vazios.
---

# Mecanismo de consulta

Em **Configurações › Dados › Mecanismo de consulta** ficam os limites do mecanismo de análise que executa todas as consultas dos relatórios e da IA.

![Configurações do mecanismo de consulta](./images/settings-query-engine.png)

| Configuração | Significado | Padrão |
| --- | --- | --- |
| **Representação de Infinito** | Texto que aparece como resultado de uma divisão por zero ou de outro cálculo que dá infinito, por exemplo `Infinity` ou `-` | `Infinity` |
| **Exibir membros vazios como** | Texto que aparece no lugar dos membros sem nome | (vazio) |
| **Limite de Consultas** | Quantas consultas podem ser executadas ao mesmo tempo; as demais esperam | `200` |
| **Limite de Resultados** | Máximo de linhas que uma consulta pode retornar; 0 = sem limite | `500000` |
| **QueryTimeout** | Tempo, em segundos, depois do qual uma consulta é interrompida; 0 = sem tempo limite. Os relatórios esperam esse tempo mais 10 segundos antes de mostrar *A consulta excedeu o tempo limite*. | `300` |
| **UseAggregates** / **ReadAggregates** | Permitem que o mecanismo leia e use as tabelas de agregação mapeadas; as duas precisam estar ativadas. Nos modelos já carregados, a mudança vale depois que o cache do modelo é limpo ou o servidor é reiniciado. Veja [Usar tabelas de agregação](/documentation/Model/Use-Aggregation-Tables/). | Desativado |

Uma barra na parte de baixo conta as alterações, com os botões **Descartar** e **Salvar**; um valor que voltou ao que estava salvo não entra na conta. **Mais › Restaurar padrão**, no alto da página, devolve todas as configurações do mecanismo aos valores de fábrica, inclusive as que esta página não mostra; a mudança só é aplicada com **Salvar**.

Uma página de relatório pode reduzir o número de linhas por componente em **Página › Configurações › Desempenho › Máx. registros de consulta**. O padrão desse valor está em [Configuração do sistema](/documentation/System/System-Configuration/).

## Comandos SQL do mecanismo

Cada consulta envia comandos SQL ao banco de dados por um conjunto de threads compartilhado por todas as consultas (`mondrian.rolap.maxSqlThreads`, padrão 100). Quando todas as threads estão ocupadas, os próximos comandos esperam em uma fila; antes da versão 10.00, a consulta inteira falhava com *The number of concurrent SQL statements … has been reached*. Uma única consulta pode usar no máximo `mondrian.rolap.maxSqlThreadsPerQuery` threads. O padrão `0` equivale à metade de `maxSqlThreads`, para que uma consulta muito ampla não bloqueie as outras. Os dois valores não estão nesta página: são definidos em `bi-server/pentaho-solutions/system/datafor/mondrian.properties` e valem depois de reiniciar o servidor.

Veja também: [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/)
