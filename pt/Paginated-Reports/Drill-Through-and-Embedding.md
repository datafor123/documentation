---
source: f1362443e0
title: Drill-through e incorporação
description: Abra um relatório paginado a partir de um painel, com os valores clicados como parâmetros, e incorpore o visualizador em outra página com uma URL.
---

# Drill-through e incorporação

## Do painel ao demonstrativo

O painel mostra a tendência; um clique em uma barra abre o demonstrativo paginado daquela barra. É o [drill-through](/documentation/Analysis/Drill-through/) comum de um componente de painel, com um relatório paginado como destino.

1. No editor de relatórios, selecione o componente, passe o mouse sobre a medida em **Dados** e escolha **⋮ › Drill through**.
2. Em **Destino**, selecione **Relatório** e escolha o relatório paginado, pesquisando pelo nome ou navegando pelas pastas. Painéis e relatórios paginados aparecem juntos na lista; os paginados têm um ícone verde-azulado.
3. **Passar filtros** mostra os parâmetros do relatório. Para cada campo do painel que você quer passar, selecione o parâmetro que deve recebê-lo. Campos e parâmetros de mesmo nome já vêm ligados. Um relatório sem parâmetros mostra *Este relatório paginado não tem parâmetros*; ele se abre mesmo assim, sem filtro.
4. Em **Abrir em**, escolha **Aba atual**, **Nova aba**, **Pop-up** ou **Pop-up no ponto do clique**. As quatro opções funcionam com relatórios paginados.
5. Clique em **OK** e teste clicando em dois membros diferentes.

Como os valores chegam:

| Campo do painel | Parâmetro do relatório | O que é passado |
| --- | --- | --- |
| Um membro de dimensão (um ou vários selecionados) | **Seleção múltipla** | Todos os membros selecionados, pelo nome do membro |
| Um membro de dimensão | Texto, número | O primeiro membro selecionado |
| Um ano, trimestre, mês ou dia clicado, ou um filtro de intervalo de datas | Dois parâmetros do tipo **Data** (ou data e hora) | O primeiro parâmetro recebe o início do período, e o segundo, o fim; um clique em *2025 Q3* vira 2025-07-01 a 2025-09-30 |
| Parâmetros do relatório do painel, com **Passar parâmetros do relatório** ativado | Parâmetros de mesmo nome | Os valores atuais |

Membros excluídos, expressões e campos sem ligação não são passados. Os nomes dos membros precisam ser iguais aos do modelo que está por trás do relatório paginado; entre dois relatórios sobre o mesmo modelo, isso sempre acontece.

O destino se abre em `…/api/repos/<path>/viewer?p_<name>=<value>…`, o mesmo endereço que o visualizador mostra quando é aberto em uma nova aba. O que o leitor vê é, portanto, uma execução normal do relatório com parâmetros. Para usá-lo, o leitor precisa de permissão de leitura no relatório paginado e no modelo ou na conexão dele.

## Incorporar o visualizador

O visualizador pode ficar em um iframe ou ser aberto por um link em outro aplicativo. Monte o endereço com o caminho do relatório (`/` trocado por `:`) e acrescente os parâmetros de consulta:

```text
https://bi.example.com/datafor/api/repos/:public:Docs:Regional Sales Statement.pagereport/viewer
    ?toolbar=false&paramPanel=hidden&p_region=East%20China&p_full_date_from=2026-01-01&p_full_date_to=2026-03-31
```

| Parâmetro | Efeito |
| --- | --- |
| `p_<name>` | Define um parâmetro; repita a chave para passar vários valores a um parâmetro de seleção múltipla. |
| `paramPanel=left` / `top` / `collapsed` / `hidden` | Onde o painel de parâmetros aparece, ou se não aparece. Com `hidden`, o relatório é executado na hora com os valores da URL e os padrões; se um parâmetro obrigatório continuar vazio, o painel se abre mesmo assim, para o leitor preenchê-lo. Podem ser combinados, como em `top,collapsed`. |
| `toolbar=false` | Sem barra de ferramentas; a navegação entre páginas passa para a barra flutuante do canto inferior direito, e o leitor não pode exportar. |
| `locale=en-US` | Idioma da interface do visualizador. |

Um parâmetro oculto (veja [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/#parameters)) mantém fora do painel e do resumo dos filtros um valor passado na URL, como o número de um cliente. Isso não impede ninguém de editar a URL. Quando os dados devem depender de quem está conectado, defina a **Origem do valor** do parâmetro como **Usuário**: ele recebe sempre o valor do usuário conectado e ignora os da URL.

O login funciona como nos painéis: o visualizador usa a sessão do Datafor. Incorpore-o, portanto, em uma página com o mesmo login ou passe um token, como descrito em [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/). Para um iframe em outra origem, o host precisa ser adicionado em [Acesso entre origens (CORS)](/documentation/System/CORS/).

As exportações também são URLs comuns: `…/plugin/datafor-pagereport/api/render/export?path=<report path>&format=pdf&p_region=East%20China` devolve o arquivo diretamente (de forma síncrona, até 200.000 linhas nos conjuntos SQL e 100.000 linhas nos conjuntos de modelo). Para arquivos agendados, use uma [assinatura](/documentation/Paginated-Reports/Subscriptions/).

## Ainda não disponível

- Um componente que incorpore um relatório paginado dentro da página de um painel e a mudança de parâmetros por mensagens entre janelas estão previstos para uma versão futura. Até lá, use o drill-through ou um iframe com uma URL.

## Veja também

- [Drill-through](/documentation/Analysis/Drill-through/)
- [Visualização, paginação e exportação](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [URLs de relatórios (abrir, editar, incorporar)](/documentation/Embedded/Report-URLs/)
