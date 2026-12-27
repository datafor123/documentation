---
source: ee60113f4f
title: Diagnóstico do modelo
description: Entenda os problemas de estrutura, de semântica e de governança de métricas que o diagnóstico do modelo aponta e revise as vinculações de métricas antes de usar um modelo.
---

# Diagnóstico do modelo

O diagnóstico aponta problemas de estrutura, de referência, de semântica e de governança de métricas antes que o modelo seja usado em relatórios ou em análises com IA.

## Abrir o diagnóstico

A barra na parte de baixo da tela do modelo tem as abas **Diagnóstico do modelo** e **Vinculações de métricas** e também [**Questionário de negócio**](/documentation/Model/Business-Questionnaire/), se você tem **Editar** no modelo e acesso à IA. Ela aparece quando pode mostrar o questionário ou quando o modelo tem problemas de diagnóstico, medidas vinculadas ou medidas visíveis sem vinculação a uma métrica, e começa recolhida. Clique em **Diagnóstico do modelo** para expandi-la; os selos da aba mostram o número de erros e de avisos.

<div align="left"><img src="./images/analysis-model-diagnostics-panel.png" alt="Painel Diagnóstico do modelo com as contagens por gravidade, um filtro de categoria e dicas de completude semântica" width="440px" /></div>

Use os controles de gravidade e o filtro **Todas as categorias** para reduzir a lista. Ao selecionar um problema, o modelador leva você à tabela, ao relacionamento, ao campo, à dimensão ou à medida em questão.

## Níveis de gravidade

| Gravidade | Significado | O que fazer |
| --- | --- | --- |
| **Erro** | Problema de estrutura, de referência ou de governança que pode deixar o modelo inconsistente. | Resolva-o antes de usar o modelo, sempre que possível. Para salvar mesmo assim, é preciso confirmar explicitamente. |
| **Aviso** | Provável problema de modelagem ou de compatibilidade, que precisa de revisão. | Confirme o desenho e o resultado esperado da consulta. |
| **Dica** | Falta de metadados semânticos ou outra melhoria recomendada. | Complete-a em modelos abertos aos usuários e à IA. |

## O que é verificado

O diagnóstico pode apontar:

- Aliases de tabela duplicados.
- Metadados de tabela ou de campo ausentes. Uma tabela que, segundo a fonte de dados, não existe é um **Erro**: *A tabela "store" não foi encontrada na fonte de dados "foodmart".* Uma tabela cujos metadados não puderam ser lidos no momento (tempo esgotado, conexão interrompida) continua como **Aviso**.
- Relacionamentos que fazem referência a tabelas ou campos ausentes.
- Expressões vazias em colunas ou medidas calculadas.
- Agregação ausente ou inválida em medidas.
- Referências a medidas desconhecidas em fórmulas calculadas.
- Tabelas isoladas, ou dimensões e grupos de medidas desconectados.
- Ciclos de relacionamentos em componentes com uma única tabela fato. Os componentes com várias tabelas de grupos de medidas ficam fora desse aviso; examine você mesmo cada caminho entre fato e dimensão.
- Falta de descrições de negócio ou configurações de tempo incompletas.
- Um atributo de data cujo formato não inclui a hora, embora a coluna guarde data e hora. É um **Aviso** em **Conteúdo ausente**: *O formato de data "yyyy-MM-dd" do atributo "Order Time" não inclui a hora, mas o campo contém data e hora, por isso os formatos de hora definidos nos relatórios não serão aplicados. Altere o formato de data para yyyy-MM-dd HH:mm:ss.SSS.* Nesse caso, as chaves dos membros trazem horas, minutos e segundos que o formato não consegue ler, e um relatório que formata o campo como `HH:mm` ou por hora mostra os valores brutos. Defina o formato de data do atributo como a mensagem indica. A verificação depende do tipo da coluna; por isso, não é feita enquanto os metadados da tabela não são carregados.
- Vinculações a métricas corporativas ausentes, desatualizadas, com desvio ou duplicadas.

## Diagnóstico ao salvar

Quando você salva um modelo:

- Avisos e dicas não impedem o salvamento.
- Erros abrem uma janela de revisão detalhada.
- Você pode voltar ao modelador ou decidir explicitamente continuar salvando.
- Depois do diagnóstico no navegador, o servidor também verifica o modelo.

Um **Erro** exige confirmação explícita, mas não é um bloqueio absoluto. Use **Continuar e salvar** só quando entender o impacto. Um modelo sem tabelas não pode ser salvo.

## Revisar as vinculações de métricas

A aba **Vinculações de métricas** resume as medidas e medidas calculadas do modelo que estão ligadas à biblioteca de métricas. **Comparar definição** pede ao serviço de IA configurado que compare uma implementação com a definição de negócio da métrica corporativa. **Comparar tudo** faz isso para todas as vinculações aptas. Se uma linha mostra **Não registrada**, salve o modelo antes de tentar de novo.

Quando **Comparar definição** ou **Comparar tudo** é concluído com sucesso, a vinculação também passa para a versão atual da métrica, e a referência de versão da medida é atualizada; por isso, a linha deixa de mostrar uma versão vinculada mais antiga. A comparação não muda a fórmula nem a agregação da medida. Ela pode falhar se o serviço de IA estiver indisponível, mal configurado ou sem autorização, ou se demorar demais para responder.

Enquanto o modelo tem medidas visíveis sem vinculação a uma métrica, a aba também mostra **Gerar métricas a partir deste modelo** a quem é administrador ou tem permissão para criar métricas. O comando registra as medidas selecionadas como métricas em rascunho e as vincula; veja [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/).

## Antes de usar o modelo

1. Resolva todos os erros, inclusive os de estrutura, de referência e de governança de métricas.
2. Confira as chaves, o tipo de junção e a cardinalidade de cada relacionamento.
3. Revise as dimensões e os grupos de medidas desconectados.
4. Verifique as referências e os formatos das medidas calculadas.
5. Acrescente descrições às dimensões e medidas visíveis para os usuários.
6. Revise as vinculações a métricas corporativas e a coerência das definições.
7. Salve e valide totais e caminhos de detalhamento representativos em um relatório.

## Veja também

- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Modelagem avançada de relacionamentos](/documentation/Model/Advanced-Relationship-Modeling/)
- [Organizar o modelo como esquema estrela](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/)
- [Semântica de negócio para a IA](/documentation/Model/Business-Semantics-for-AI/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
