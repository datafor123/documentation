---
source: f6d56f23fe
title: Colunas calculadas
description: Adicione a uma tabela do modelo uma coluna com expressão SQL por linha, com Coluna personalizada no editor de consultas; confira, use-a como atributo ou medida e edite colunas calculadas de versões anteriores.
---

# Colunas calculadas

Uma coluna calculada avalia uma expressão SQL em cada linha de uma tabela do modelo. Use-a quando o modelo precisa de um valor por linha, reutilizável, que não está armazenado na origem.

| Necessidade | Use |
| --- | --- |
| Obter por linha uma categoria, um rótulo, uma parte de data ou um valor normalizado | Coluna calculada |
| Agregar uma coluna de origem | [Medida](/documentation/Model/Measures-and-Calculated-Measures/#configure-a-measure) |
| Calcular a partir de medidas, na hora da consulta | [Medida calculada](/documentation/Model/Measures-and-Calculated-Measures/#create-a-calculated-measure) |

A partir da versão 11.00, as colunas calculadas são adicionadas no [Editor de consultas](/documentation/Model/Query-Editor/); o menu da tabela não tem mais **Nova coluna**.

## Adicionar uma coluna calculada

1. No menu **⋯** da tabela, na tela do modelo, escolha **Editar consulta**. Se a tabela ainda não está no modelo, clique em **Nova consulta** na barra de ferramentas e escolha a tabela.
2. Na aba **Adicionar coluna**, clique em **Coluna personalizada**.
3. Informe o **Nome da nova coluna**. Ele precisa ser diferente dos nomes das outras colunas da tabela.
4. Em **Fórmula de coluna personalizada**, escreva uma expressão SQL no dialeto da fonte de dados. Refira-se às colunas como `[column name]`: clique duas vezes em uma coluna em **Colunas disponíveis** ou selecione-a e clique em **<< Inserir**.
5. Aguarde a verificação abaixo da fórmula. O Datafor executa a expressão no banco de dados. *Nenhum erro de sintaxe foi detectado.* quer dizer que ela foi executada, e o tipo do resultado no banco passa a ser o tipo da coluna. Um erro diz qual é o problema, por exemplo uma coluna que não existe.
6. Clique em **OK**. A coluna aparece na prévia, como a etapa **Coluna personalizada**.
7. Clique em **Fechar e aplicar** e salve o modelo.

<div align="left"><img src="./images/query-editor-custom-column.png" alt="Janela Coluna personalizada: Nome da nova coluna call_time, fórmula CAST([job_time] AS TIMESTAMP), Colunas disponíveis agent_name, client_ip, input_tokens, job_time, output_tokens, spend_time, status_code, total_tokens e agent_group com os ícones de tipo, o botão << Inserir e o status Nenhum erro de sintaxe foi detectado." width="85%" /></div>

A aba **Adicionar coluna** também tem colunas prontas, que não exigem SQL, como **Coluna condicional**, **Mesclar colunas**, **Extrair**, **Data e hora** e **Diferença de tempo**. Veja [Editor de consultas](/documentation/Model/Query-Editor/#add-column).

## Exemplo: data e hora a partir de um texto

No registro de chamadas `vllm_traffic_log_v1`, `job_time` está armazenado como texto, por exemplo `2026-09-01 08:01:23.510`. Uma coluna personalizada `call_time` o converte em data e hora no PostgreSQL:

```sql
CAST([job_time] AS TIMESTAMP)
```

O Datafor verifica a fórmula e dá a `call_time` o tipo data e hora. Assim, o atributo criado sobre ela ganha uma hierarquia de datas e pode ser convertido para [Hora ou Minuto](/documentation/Model/Time-Dimensions-and-Time-Intelligence/#hour-and-minute-levels). Se os relatórios não devem usar a versão em texto, remova `job_time` na mesma consulta.

## Usar o resultado no modelo

**Fechar e aplicar** adiciona a nova coluna à dimensão da tabela como atributo e, se for um número, também ao grupo de medidas como medida de soma, tal como em uma tabela recém-adicionada. Para mudar isso, abra o menu **⋯** do campo na tela do modelo:

- **Definir como dimensão** para um atributo de agrupamento, filtro, rótulo ou hierarquia.
- **Definir como métrica** para um valor que precisa ser agregado. Resultados numéricos começam com soma; os outros tipos, com contagem.

Configure o atributo ou a medida gerada na árvore Modelo de análise, como qualquer outro criado a partir de uma coluna de origem.

## Editar ou excluir

Abra a tabela com **Editar consulta** e selecione a etapa **Coluna personalizada** em **Etapas aplicadas**. A engrenagem (**Editar configurações**) altera a fórmula; o **×** exclui a etapa. Se outros objetos do modelo usam a coluna, ela é listada antes que **Fechar e aplicar** a remova; veja [Editor de consultas](/documentation/Model/Query-Editor/#apply-the-query-to-the-model).

As colunas calculadas criadas com **Nova coluna** antes da versão 11.00 continuam funcionando e mantêm as opções no menu do campo:

- **Editar coluna calculada** altera a expressão ou o tipo do resultado. O nome da coluna é só de leitura. Mudar o tipo entre data e data e hora também atualiza o formato de data do atributo criado sobre a coluna, para que os valores não percam a hora.
- **Excluir coluna calculada** remove a coluna do editor na hora. Com ela saem as referências em **Campo de legenda** e **Campo de ordenação**, mas não todas as referências em chaves de atributos, colunas de medidas ou chaves de relacionamentos. Revise o **Diagnóstico do modelo**, corrija as referências a campos ausentes e teste os relatórios afetados antes de salvar.

## Permissões em conexões sensíveis

A expressão de uma coluna calculada é SQL personalizado que o Datafor envia ao banco de dados.

- O editor de consultas, e com ele a verificação da fórmula, só está disponível para quem pode executar SQL na conexão; os demais não veem **Nova consulta** nem **Editar consulta**. Veja [Quem pode usar o editor de consultas](/documentation/Model/Query-Editor/#who-can-use-the-query-editor).
- Quem não é administrador não consegue salvar um modelo que tenha uma expressão de coluna em uma conexão sensível; o salvamento falha com *Este modelo usa SQL personalizado (visões SQL, colunas calculadas ou scripts), o que exige permissão de SQL personalizado na fonte de dados.*

São sensíveis as conexões com mecanismos que rodam dentro do Datafor (DuckDB e semelhantes), as conexões JNDI e as conexões com o servidor de banco de dados que hospeda o repositório do Datafor, quando a conta usada alcança o repositório. Peça a um administrador que adicione a coluna ou monte o modelo sobre uma conexão de banco de dados comum. Veja [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

## Cuidados práticos

- Mantenha a expressão no nível da linha. Para agregar, use medidas; para trazer colunas de outras tabelas, use **Mesclar consultas** ou relacionamentos.
- Trate nulos e conversões de tipo explicitamente quando o banco não deduz o tipo pretendido.
- Confira na prévia casos extremos representativos, e não só as primeiras linhas.
- Expressões complexas são executadas no SQL da origem e podem encarecer a consulta. Quando fizer sentido, leve para uma view do banco de dados a lógica muito reutilizada ou pesada.

## Veja também

- [Editor de consultas](/documentation/Model/Query-Editor/)
- [Trabalhar com tabelas e com a tela do modelo](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
