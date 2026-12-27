---
source: a084b9a463
title: Entender a linhagem
description: O que a linhagem do Datafor registra, de onde vêm as informações, quem vê cada parte e o que ela não consegue dizer.
---

# Entender a linhagem

A linhagem é o registro de que objeto depende de qual: um relatório consulta modelos de análise, um modelo lê uma fonte de dados, e um arquivo enviado está, como tabela, por trás de uma fonte de dados. O Datafor mantém esse registro para você e o mostra em três lugares:

- **Ver linhagem do item**, no menu de ações de um relatório, modelo ou fonte de dados, abre um painel lateral que lista o que o item usa e o que o usa, com um **Gráfico** da cadeia inteira. Veja [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/).
- **Configurações › Operações › Verificação de linhagem** lista, para os administradores, os relatórios com referências quebradas, os modelos que nenhum relatório usa e as métricas vinculadas a modelos excluídos. Veja [Verificação de linhagem](/documentation/Lineage/Lineage-Check/).
- **Listas de impacto**, na confirmação de toda exclusão ou mudança que possa quebrar relatórios: que relatórios usam esta medida e o que deixa de funcionar se você remover esta tabela. Veja [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/).

Desde a versão 11.00 não há mais uma página **Linhagem** no menu principal: as listas dela passaram para a verificação de linhagem, e o gráfico é aberto pelo painel lateral.

## O que é registrado

![A linhagem liga um conjunto de dados à fonte de dados dele, a fonte de dados aos modelos que a leem, os modelos aos relatórios que os consultam e um relatório aos relatórios que ele abre; métricas e índices de IA partem do modelo. Os vínculos vêm das definições dos modelos, do conteúdo dos relatórios lido quando são salvos e de Reconstruir dados de linhagem](./images/lineage-chain.svg)

| Objeto | De onde vem | O que a linhagem sabe sobre ele |
| --- | --- | --- |
| **Conjunto de dados** | Um arquivo CSV ou Excel enviado em **Fontes de dados › Conjuntos de dados de arquivo** | Em que conexão foi carregado, quantos arquivos e tabelas tem, que modelos usam essas tabelas |
| **Fonte de dados** | Uma conexão em **Fontes de dados** | O tipo de banco de dados, os modelos que a leem, os relatórios paginados cujos conjuntos de dados SQL a consultam diretamente, os conjuntos de dados carregados nela |
| **Modelo** | Um modelo de análise em **Modelos** | A fonte de dados, as tabelas e colunas, cada medida, membro calculado e atributo, as métricas vinculadas a ele, o índice de conhecimento da IA |
| **Relatório** | Um painel (`.datafor`) em **Público** ou em uma pasta pessoal | Os modelos que consulta, os campos que cada gráfico e filtro usa, os relatórios que abre por drill-through ou incorpora como página |
| **Relatório paginado** | Um arquivo `.pagereport` em **Público** ou em uma pasta pessoal | Os modelos que os conjuntos de dados de modelo consultam, com os campos usados, e as conexões que os conjuntos de dados SQL consultam diretamente |
| **Métrica** | Uma métrica da **Biblioteca de métricas** | Os modelos a cujas medidas está vinculada e o status dela (Certificada ou Rascunho) |
| **Índice de IA** | Um índice de conhecimento criado com **Preparar dados para IA** | O modelo que ele indexa e o status |

Só contam os componentes que executam uma consulta. Uma caixa de texto, uma imagem ou um botão de navegação não faz o relatório depender de um modelo; uma página que só tenha isso não mostra nenhum modelo na linhagem. Um relatório paginado que usa apenas conjuntos de dados SQL também não tem modelo, mas aparece ligado às conexões dele.

## De onde vêm os vínculos

O registro tem três origens, e nem todas são igualmente completas.

1. **Definições dos modelos.** O Datafor lê a fonte de dados, as tabelas, as medidas e as vinculações diretamente do modelo salvo. Essa parte está sempre atualizada.
2. **Conteúdo dos relatórios, lido quando um relatório é salvo.** A cada salvamento (na versão 10.01 e posteriores), o Datafor extrai os modelos que o relatório usa, os campos por trás de cada gráfico (medidas, hierarquias, filtros, membros calculados) e os relatórios para os quais ele aponta, e guarda tudo com o arquivo. A importação faz o mesmo. Só os relatórios com esse registro entram nas respostas em nível de campo, como “que gráficos usam Net Sales”. Os relatórios paginados são lidos diretamente do conteúdo e não precisam de reconstrução.
3. **Reconstruir dados de linhagem.** Os relatórios salvos por uma versão anterior à 10.01 não têm registro em nível de campo. Um administrador executa **Reconstruir dados de linhagem** uma vez, em **Configurações › Operações › Verificação de linhagem › Mais (⋯)**; a ação percorre todos os relatórios e grava o registro sem alterá-los. Até lá, as listas de impacto dizem quantos relatórios não puderam ser avaliados. Veja [Reconstruir os dados de linhagem](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).

Os vínculos seguem o arquivo, não o nome dele. Quando um relatório vinculado é renomeado ou movido, o vínculo permanece, e o gráfico de linhagem mostra **Anteriormente \<caminho antigo\>** no destino até que o relatório de origem seja salvo de novo.

## Quem vê o quê

A linhagem nunca mostra detalhes de um objeto que você mesmo não poderia abrir:

- **Relatórios**: entram os de **Público** e os da sua própria pasta pessoal. Para os administradores, o painel lateral e a verificação de linhagem contam também os das pastas pessoais de todos os usuários; no gráfico de linhagem há uma chave para isso, **Incluir as pastas pessoais de outros usuários**.
- **Modelos e fontes de dados** que você não pode ler aparecem mesmo assim quando um relatório que você vê os usa, marcados com **Sem permissão**; os detalhes ficam ocultos, e não é possível abri-los. Um modelo que foi excluído aparece como **Excluído**.

Por isso, quem não é administrador nunca pode concluir que um modelo está sem uso: um relatório na pasta pessoal de outra pessoa pode depender dele. Para esses usuários, o painel lateral termina com *Com base nos relatórios que você pode ver*, e só os administradores têm a lista **Modelos que nenhum relatório usa**.

## Quando o registro é atualizado

- A linhagem é lida de uma cópia que o Datafor mantém por alguns minutos. Salvar, renomear, mover ou excluir um relatório ou modelo a atualiza na hora.
- As listas de impacto do modelador se baseiam na última versão salva do modelo. Uma medida que você acrescentou e ainda não salvou não pode estar em uso em nenhum relatório.
- A reconstrução dos dados de linhagem é uma tarefa em segundo plano. Você pode fechar a janela e voltar depois; só uma reconstrução roda por vez.

## O que a linhagem não faz

- Ela não acompanha, até a tabela física, as colunas dentro de views SQL, consultas ou colunas calculadas. Uma tabela está “em uso” quando qualquer medida ou atributo criado sobre ela está em uso.
- Ela não segue um drill-through por URL para um site externo, só os vínculos entre relatórios deste Datafor.
- Ela não impede uma exclusão. As listas de impacto dizem o que vai parar de funcionar; a decisão é sua. A única exceção é um modelo ainda usado por relatórios que você não pode ver: só um administrador pode excluí-lo; veja [Excluir um modelo](/documentation/Model/Managing-Analysis-Models/#deleting-a-model).

## Veja também

- [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Verificação de linhagem](/documentation/Lineage/Lineage-Check/)
- [Análise de uso e impacto](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Consultar a linhagem (API)](/api/Lineage/Get-lineage/)
