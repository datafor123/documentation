---
source: b03d9a498a
title: Drill-through
description: Abra outro relatório ou um endereço web a partir de um valor clicado. Escolha o destino, a forma de abrir e os filtros que ele recebe, insira valores clicados em uma URL e confira o que chegou à página de destino.
---

# Drill-through

O drill-through abre um relatório de detalhe ou um endereço web a partir do valor em que o leitor clica e leva junto o membro clicado: clique nas vendas líquidas de uma loja em um scorecard, e o perfil da loja abre já filtrado por ela.

## Configurar

1. Selecione o gráfico ou a tabela, passe o mouse sobre um campo em **Dados** (por exemplo, Net Sales) e escolha **⋮ › Drill through**. Cada campo tem o próprio drill-through: em um gráfico com várias medidas, configure-o em cada medida que deve abrir um relatório.
2. A janela **Drill-through** tem três partes, descritas abaixo: **Destino**, **Abrir em** e **Passar filtros**. O subtítulo indica o campo e o componente, por exemplo *Net Sales · Store scorecard*.
3. Clique em **OK**. O botão **OK** só fica disponível depois que você escolhe um relatório ou informa um endereço.

![Janela Drill-through de Net Sales: relatório de destino Larkwood - Store Profile com o caminho da pasta, Abrir em Pop-up com Tamanho 80% (cerca de 1152 × 651) e Passar filtros com Region selecionado à esquerda e o campo Region · Store do modelo Larkwood Retail Sales à direita](./images/drill-through-dialog.png)

Depois do **OK**, o componente passa ao modo de drill-through, e o Datafor avisa: *Drill-through ativado: clique em um ponto de dados para abrir o relatório de destino. Ctrl+clique continua aplicando filtro cruzado.* Os cliques também fazem o drill-through no editor; você pode testar antes de salvar. Teste com dois membros diferentes: se o destino mostra os mesmos números para os dois, algum campo não está sendo passado.

### Destino

**Relatório** abre um painel ou um relatório paginado. A caixa mostra o nome do relatório escolhido e, em cinza, a pasta. Para escolher outro, clique nela e digite parte do nome em **Pesquisar relatórios por nome** ou percorra a árvore de pastas, que abre na pasta do relatório que você está editando (marcado como **Este relatório**). Pastas vazias não aparecem.

![Painel do relatório de destino: um campo de busca acima da árvore de pastas, aberta em Pessoal › Docs › 11.0 › Analysis, com os três relatórios de Drill-through Pages e Larkwood - Sales Overview marcado como Este relatório](./images/drill-through-report-picker.png)

Se o destino é um relatório paginado, **Passar filtros** associa os campos aos parâmetros do relatório; veja [Drill-through e incorporação](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).

**URL** abre um endereço web. Veja [Drill-through para uma URL](#drill-through-to-a-url).

### Abrir em

| Opção | Onde o destino abre |
| --- | --- |
| **Aba atual** | No lugar deste relatório. O destino tem um caminho de volta ao relatório de origem; veja [Na página de destino](#on-the-target-page). |
| **Nova aba** | Em uma nova aba do navegador. |
| **Pop-up** | Em uma janela centralizada sobre este relatório. |
| **Pop-up no ponto do clique** | Em uma caixa ao lado do ponto clicado, do lado com mais espaço. Ela abre com um clique, não ao passar o mouse. |

Em **Pop-up** e **Pop-up no ponto do clique**, **Tamanho** define a largura como parte da janela do navegador (15–95%; 63% em um drill-through novo), e a janela de configuração mostra o resultado em pixels para a sua janela atual, por exemplo *Cerca de 1152 × 651*. A altura segue as proporções do relatório de destino, que assim preenche a caixa sem faixas vazias; para uma URL, a caixa é 16:9. A caixa nunca passa de 90% da altura da janela: um relatório de destino mais alto rola dentro dela, e a janela de configuração avisa *O relatório é mais alto que a tela; ele rola dentro do pop-up*.

Um relatório aberto em uma nova aba ou na aba atual tem a barra de ferramentas do visualizador (atualizar, exportar, compartilhar e as demais) quando o relatório de origem foi aberto no console, em uma janela própria ou no editor. Se a origem está incorporada em outro sistema, foi aberta por um link de compartilhamento ou é exibida pelo SDK, o destino abre sem a barra, como a origem. Os pop-ups nunca têm barra de ferramentas.

### Passar filtros

A coluna da esquerda lista os campos que o clique pode passar: os do próprio componente e os dos componentes de filtro da página, por exemplo *Store*, *Year*, *Region*. Selecione um para ver aonde ele vai. O lado direito tem uma linha para cada modelo de análise usado no relatório de destino, e a caixa de cada linha é o campo desse modelo que recebe o valor (**Campo que recebe "Region"**).

- Quando você escolhe o destino, cada caixa é preenchida com o mesmo campo daquele modelo: o mesmo nível da mesma hierarquia. Campos que só têm em comum o nome de exibição não são preenchidos. Eles aparecem primeiro na lista de campos da caixa, em **Mesmo nome**, com a dimensão e a hierarquia em cinza, para você escolher.
- Para não passar o campo a um modelo, limpe a caixa (**×**). Um campo com todas as caixas vazias não é passado.
- Para passar o valor a um campo de outro nome, escolha outro campo, como *Shop* para *Store*.
- Um campo que ficou com o valor preenchido automaticamente acompanha o destino: se mais tarde este relatório ganhar um componente de filtro, a seleção dele também é passada sempre que o destino tiver o mesmo campo.
- Um modelo do destino que não pode ser lido aparece em vermelho, com a caixa desativada: *Não foi possível ler este modelo*. Verifique se o modelo ainda existe e se você pode usá-lo.

Um clique passa o membro clicado e os outros campos da linha ou do ponto, as seleções atuais dos componentes de filtro da página (inclusive um padrão como *Período mais recente*) e os filtros do próprio componente. Um intervalo de datas é passado no fuso horário de quem lê: mesmo que o fuso do servidor seja outro, a pessoa recebe os dias que aparecem na página de origem, sem um dia a mais.

Drill-throughs salvos antes da versão 11.00 com **Passar filtros por campos de mesmo nome** desligado abrem com as caixas vazias nos campos que não associavam e continuam passando exatamente o que passavam.

### Excluir um drill-through

Um drill-through que já existe tem **Excluir drill-through** no canto inferior esquerdo da janela. Depois da confirmação (*Excluir as configurações de drill-through de "Net Sales"?*), as configurações são removidas na hora e a janela se fecha; os cliques no componente voltam a filtrar outros gráficos. **Cancelar** e **×** deixam o drill-through salvo como estava. Como em qualquer edição, salve o relatório para manter a mudança.

## Drill-through para uma URL

Escolha **Destino › URL** e informe o **Endereço**. **Inserir campo** coloca um marcador na posição do cursor. No clique, o marcador é substituído pelo valor clicado, com codificação de URL.

![Destino URL com o endereço https://crm.example.com/stores?id= e o menu Inserir campo, que lista cada campo como valor exibido e nome do membro, por exemplo Store (valor exibido) e Store (nome do membro), seguidos de Valor clicado e Valor exibido clicado](./images/drill-through-url-insert-field.png)

| Item do menu | Marcador | O que entra no lugar |
| --- | --- | --- |
| *Campo* (valor exibido) | `{{Store}}` | O nome de exibição do membro na linha clicada, por exemplo *New York SoHo* |
| *Campo* (nome do membro) | `{{Store.name}}` | O nome do membro (chave), por exemplo `S02`. Use-o quando o sistema de destino espera um ID. |
| **Valor clicado** | `{{value}}` | O valor bruto da célula clicada |
| **Valor exibido clicado** | `{{formatted}}` | O valor como aparece na célula clicada |

Exemplo: `https://crm.example.com/stores?id={{Store.name}}&year={{Year}}`.

- Um campo também pode ser escrito com o nome único, por exemplo `{{[Store].[store_id].[store_id].name}}`, e `{{Store.caption}}` é o mesmo que `{{Store}}`.
- Um campo que não está na linha clicada, como um ano escolhido em um filtro da página, recebe os membros selecionados nesse filtro, separados por vírgula (`2025,2026`, enviado como `2025%2C2026`).
- `{{value}}` e `{{formatted}}` são preenchidos quando o clique vem de uma célula de Tabela ou Tabela dinâmica.
- Valores ausentes ficam vazios. Só são aceitos endereços `http`, `https` e relativos.

## Como quem lê usa

- **Tabelas e tabelas dinâmicas**: clique na célula.
- **Gráficos**: passe o mouse sobre o gráfico, ative o botão de drill-through na barra de ferramentas dele (*Ativar drill-through: clique em um ponto de dados para abrir o relatório de destino*) e clique em um ponto de dados. Só um dos dois fica ativo por vez, o detalhamento ou o drill-through; com os dois desligados, o clique filtra outros gráficos. **Ctrl+clique** aplica o filtro cruzado mesmo com o drill-through ativo.
- **Botão direito › Ir para** abre o destino pelo menu do ponto de dados, sem ativar nada.
- Em um gráfico com várias medidas, só as que têm drill-through abrem um relatório; clicar em outra aplica o filtro cruzado, como sempre.
- Mudar o tipo do gráfico faz o modo de drill-through voltar ao filtro cruzado. As configurações são mantidas, e quem lê ativa o modo de novo pelo botão da barra.

### Na página de destino

Se a página de destino tem um componente de filtro no campo passado, o membro recebido fica selecionado nele, e quem lê pode mudar para outro membro ou para **Todos**. Os outros valores recebidos (exclusões, intervalos de datas, vários membros para um filtro de seleção única, um campo abaixo do nível mais alto da hierarquia, um campo sem componente de filtro) filtram os componentes do destino sem aparecer na página. Para ver o que chegou, passe o mouse sobre um componente do destino e abra **Condições**: os valores ficam em **Recebido**, com *Origem: Recebido do salto* ao passar o mouse sobre uma linha.

![Relatório Store Profile aberto na aba atual a partir da linha New York SoHo, com a barra do visualizador no alto e todos os cartões e gráficos filtrados por essa loja](./images/drill-through-target-current-tab.png)

- **Aba atual**: o botão **Voltar** do navegador retorna ao relatório de origem, que abre de novo com os valores de filtro salvos.
- **Aba atual** e **Nova aba**: os valores passados fazem parte do endereço do destino; por isso, atualizar a página ou copiar o link os mantém.
- Um clique em uma tabela dinâmica que abre um drill-through não filtra também outros gráficos.

## O que conferir

- Quem lê precisa de permissão para abrir o relatório de destino. Em um [link de compartilhamento](/documentation/Embedded/Share-link/), os visitantes podem abrir os relatórios a que o relatório compartilhado leva por drill-through, e nenhum outro. O drill-through também funciona quando o link de compartilhamento é exibido em um iframe de outro site.
- *Esta página não existe ou você não tem acesso a ela* no destino: quem lê não tem acesso, ou o destino foi movido ou excluído. Abra o drill-through no editor; um destino que não existe mais mostra só o nome, sem a pasta, e **Passar filtros** não tem modelos.
- Se o destino não muda ao clicar em dois membros diferentes, em geral um campo não está sendo passado: a caixa dele está vazia ou aponta para um campo pelo qual os componentes do destino não filtram. **Condições**, em um componente do destino, mostra o que de fato chegou.
- O [detalhamento](/documentation/Analysis/Drill-down/) muda o nível dentro do mesmo gráfico; o drill-through abre outro relatório.
