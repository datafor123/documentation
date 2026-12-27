---
source: 3949060afc
title: Modelagem avançada de relacionamentos
description: Modele tabelas com vários papéis, várias tabelas fato e associações muitos para muitos com aliases, dimensões compartilhadas e tabelas ponte.
---

# Modelagem avançada de relacionamentos

Recorra a estes padrões quando o modelo tem várias tabelas fato, quando uma tabela de origem cumpre vários papéis no negócio ou quando existe uma associação muitos para muitos de verdade. O objetivo continua o mesmo: um caminho previsível de cada grupo de medidas até cada dimensão que se aplica a ele.

Antes, confira as chaves, o tipo de junção e a opção **Os valores-chave são únicos**, explicados em [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/). Uma chave de negócio formada por várias colunas fica em um só relacionamento; veja [Chaves compostas](/documentation/Model/Establishing-Table-Relationships/#composite-keys).

## Usar um alias para cada papel da tabela

Uma mesma tabela de origem pode ter papéis diferentes. A tabela de datas, por exemplo, pode ser **Order Date**, **Ship Date** e **Return Date**. Dê a cada papel um alias e um relacionamento próprios, para que usuários e consultas distingam os caminhos.

1. No menu da tabela de origem, escolha **Clonar**.
2. No menu da tabela clonada, escolha **Renomear alias**.
3. Digite um alias único, que identifique o papel.
4. Crie o relacionamento desse papel.
5. Dê à dimensão e aos atributos nomes de exibição que também identifiquem o papel.

**Clonar** cria no modelo outro alias para a mesma tabela física, com as colunas calculadas dela. São geradas dimensões e grupos de medidas padrão novos, mas a hierarquia e a semântica de negócio originais não são copiadas. Remova o grupo de medidas desnecessário do novo papel e configure explicitamente a hierarquia, os papéis de tempo, os nomes de exibição e as descrições.

O modelo abaixo usa dois aliases da tabela de lojas. **Clonar** e **Renomear alias**, no menu da tabela, servem para manter esses papéis.

<div align="left"><img src="./images/analysis-model-role-playing-table.png" alt="Tela do modelo com dois aliases da tabela store e as ações Clonar e Renomear alias" width="100%" /></div>

Não use o mesmo alias para duas chaves estrangeiras diferentes só porque ambas apontam para a mesma tabela. Com aliases separados, o caminho de junção pretendido fica explícito.

Para datas com vários papéis, indique em cada medida o **Campo de tempo padrão** que corresponde ao papel certo. A **Dimensão de tempo padrão** do modelo só pode indicar uma dimensão e não substitui essa configuração nas medidas.

## Compartilhar dimensões entre tabelas fato

Em um modelo com várias tabelas fato, ligue a dimensão conformada diretamente a cada tabela fato que usa a mesma chave de negócio e as mesmas definições de membros. Mantenha as medidas de cada tabela fato no grupo de medidas dela.

Antes de publicar, verifique:

- A chave da dimensão é única no lado **1** de todos os relacionamentos.
- A mesma chave de membro significa a mesma coisa em todas as tabelas fato.
- Os tipos de junção preservam os registros de que cada processo de negócio precisa.
- Uma dimensão que não se aplica a um grupo de medidas não é apresentada como se aplicasse.
- Nenhum grupo de medidas depende de outra tabela fato para chegar a uma dimensão (veja abaixo).

Se duas tabelas fato usam a mesma dimensão de origem com papéis ou granularidades diferentes, crie aliases separados em vez de forçar os dois caminhos por um único alias.

### Dimensões alcançadas só por outra tabela fato

O Datafor liga uma dimensão a um grupo de medidas somente quando ela pode ser alcançada, a partir da tabela fato desse grupo, sem nenhum passo de um para muitos. Chaves estrangeiras diretas da tabela fato, cadeias de muitos para um como `product` → `product_class` e tabelas ponte de muitos para muitos funcionam como antes. Uma dimensão a que o grupo de medidas só chega por outra tabela fato não é ligada a ele.

Um exemplo: `inventory_fact` e `sales_fact` têm junção com `product`, mas só `sales_fact` tem junção com `customer`. O caminho do estoque até `customer` passa por `product` → `sales_fact` → `customer`, e `product` → `sales_fact` é um para muitos. Por isso, a partir da versão 10.00, `customer` não é ligada ao grupo de medidas de estoque:

![De inventory_fact, os passos de muitos para um até product e product_class são seguidos, e as duas ficam ligadas ao grupo de medidas de estoque. O passo de product para sales_fact é de um para muitos: o caminho para ali, e customer, que só tem junção com sales_fact, não é ligada. Antes da versão 10.00 o caminho era seguido, e as linhas de estoque se repetiam uma vez para cada linha de venda correspondente](./images/fan-out-through-another-fact.svg)

- `customer` não tem relação com as medidas de estoque: um gráfico que reúne as duas coisas não distribui o estoque por cliente, e uma política de linha em `customer` não restringe o estoque. Veja [Modelos com várias tabelas fato](/documentation/Datasource/Row-Level-Security-in-Analytics/#models-with-several-fact-tables).
- As versões anteriores seguiam esse caminho e repetiam cada linha de estoque uma vez para cada linha de venda correspondente. Em um teste, um total de vendas do depósito ficou cerca de 9,4 vezes maior que o valor real.
- As tabelas de agregação são ligadas da mesma forma.

Se uma dimensão se aplica a vários grupos de medidas, crie o relacionamento dela diretamente com cada tabela fato. Se não se aplica a um deles, deixe-a desligada em vez de passar por outra tabela fato.

## Modelar uma associação muitos para muitos com uma tabela ponte

Use uma tabela ponte quando uma entidade de negócio pode estar associada a vários membros de uma dimensão, como um pedido atribuído a vários representantes de vendas.

Uma ponte típica tem:

- Um relacionamento 1:N da chave única da dimensão para essa chave, repetida na ponte.
- Um relacionamento 1:N da chave única que define a granularidade do fato para essa chave, repetida na ponte.
- Uma linha para cada associação válida.

Com a ponte, um mesmo fato pode participar de várias associações. Valide as medidas aditivas no total e em cada nível da dimensão ligada pela ponte.

A partir da versão 11.00, o Datafor conta uma linha de fato uma vez por membro exibido, não importa quantas linhas correspondentes existam do outro lado de um relacionamento um para muitos ou muitos para muitos. Se um pedido tem dois representantes, o valor aparece inteiro em cada um deles e uma única vez no total. A soma das linhas pode, portanto, passar do total; isso é correto em uma associação muitos para muitos. Antes da versão 11.00, os valores atrás de junções um para muitos e de cadeias de várias junções eram multiplicados pelo número de linhas correspondentes.

Não exponha medidas criadas sobre as linhas da ponte, a menos que esses valores tenham um significado de negócio intencional.

Se um relacionamento N:N direto é intencional, deixe **Os valores-chave são únicos** desativado dos dois lados e valide os resultados com uma consulta confiável à origem. O modelador avisa sobre a cardinalidade N:N, mas não impede a confirmação. Prefira a ponte quando a própria associação precisa de granularidade ou atributos definidos.

**Tabela esquerda**, **Tabela direita** e o tipo de junção controlam quais linhas são preservadas na junção SQL. Não são configurações de direção do filtro cruzado.

## Evitar caminhos ambíguos

Dois relacionamentos válidos ainda podem formar um modelo inválido se criam caminhos concorrentes entre as mesmas tabelas. É comum isso acontecer quando se acrescenta um relacionamento de atalho em um modelo com várias tabelas fato, ou quando uma tabela com vários papéis é ligada pelo alias errado.

Depois de adicionar ou alterar um relacionamento avançado:

1. Abra **Diagnóstico do modelo**.
2. Resolva os ciclos, os objetos desconectados e os caminhos ausentes entre grupos de medidas e dimensões.
3. Execute consultas representativas com um grupo de medidas por vez e, depois, consultas que combinem as dimensões compartilhadas previstas.
4. Compare os totais e a contagem de registros sem correspondência com uma consulta confiável à origem.
5. Salve só quando o grafo de relacionamentos e os resultados estiverem de acordo.

Uma constelação intencional, com várias tabelas fato, pode ter vários ramos de relacionamentos sem que isso seja um erro. Os componentes com várias tabelas de grupos de medidas ficam fora do diagnóstico de ciclos; examine você mesmo os caminhos concorrentes. O que importa é que cada combinação de medida e dimensão solicitada tenha um único caminho de negócio, sem ambiguidade.

## Veja também

- [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
- [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Segurança em nível de linha nas análises](/documentation/Datasource/Row-Level-Security-in-Analytics/)
