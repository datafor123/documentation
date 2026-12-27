---
source: 0cd6b990ad
title: Mapa coroplético
description: Pinte as regiões de um mapa da ferramenta GeoJSON conforme uma medida; regras de correspondência das regiões, a barra de cores (seletor de dados), regras de cor e o quadro do mapa da China.
---

# Mapa coroplético

O mapa coroplético pinta regiões geográficas, como países, províncias ou estados, conforme uma medida. Ele usa os mapas de regiões mantidos na [ferramenta GeoJSON](/documentation/Tools/GeoJSON/) e não precisa de serviço de mapas online.

Regiões grandes chamam a atenção seja qual for o valor. Decida se o que responde à pergunta é um total absoluto ou uma medida normalizada (por habitante, por loja, uma taxa). Para mostrar os valores como marcadores de tamanhos diferentes, use o [mapa de marcadores](/documentation/Visualization/Marker-Map/).

## Vincular as regiões e escolher o mapa

1. Adicione **Mapa coroplético**, em **Componentes › Gráficos › Mapas** (480 × 360 px), e escolha um modelo de análise.
2. Preencha **Campo geográfico** e **Medida**.
3. Escolha o **Mapa** na aba **Dados**. A lista tem pesquisa; a seleção inicial é **World**. Trocar de mapa desfaz o centro e o zoom salvos.
4. Acrescente **Dicas**, um **Eixo de tempo** e os **Filtros** necessários.
5. Compare algumas regiões conhecidas com os dados de origem.

![Aba Dados do Mapa coroplético: Campo geográfico Country, Medida Parcels e a lista Mapa aberta, com pesquisa, mostrando World, World/Argentina, World/Australia e outros submapas](./images/filled-map-data.png)

No mapa **United States**, os códigos de estado de duas letras, como `CA`, `OR` e `WA`, são reconhecidos pelos aliases das regiões do mapa:

![Mapa coroplético com o mapa United States: Washington, Oregon e California coloridos pelas vendas das lojas, com a barra de cores de Low 270.88K a High 531.48K no canto inferior esquerdo](./images/filled-map-us-states-store-sales.jpg)

## Como os valores encontram a região

Cada valor do Campo geográfico é procurado entre as regiões do mapa selecionado: primeiro em todos os nomes, depois em todos os códigos, depois em todos os aliases:

1. o nome da região (`name` no GeoJSON);
2. o código administrativo (`adcode`, o código de 6 dígitos das divisões administrativas da China, por exemplo 110000 para Beijing);
3. os aliases da região (`aliases`, mantidos na ferramenta GeoJSON).

Vale a primeira correspondência. Ela precisa ser exata, inclusive em maiúsculas, minúsculas e espaços. Um valor vazio não corresponde a nada.

![No mapa World, Canada corresponde pelo nome, e CAN e CA por alias; as três linhas se juntam em Canada, com 40 + 25 + 10 = 75. Georgia corresponde ao país, mesmo que os dados se refiram ao estado americano. Calif. não corresponde a nada e gera o aviso 1 de 3 regiões não correspondem ao mapa atual. No mapa da China, o adcode 110000 prevalece sobre o mesmo alias em Liaoning](./images/filled-map-region-matching.svg)

- **Várias grafias, uma região**: as linhas que levam à mesma região (por exemplo `Canada`, `CAN` e `CA` no mapa World) e não diferem em nenhum outro membro se juntam em um só ponto de dados. Os valores são **somados**, a dica lista todas as grafias e o filtro cruzado usa o membro da primeira linha. Médias e razões também são somadas; por isso, mantenha uma só grafia por região quando a medida não é somável.
- **Escala de cores**: o mínimo e o máximo vêm só das regiões que correspondem ao mapa, e uma linha com a grafia errada não estica a escala. Se nada corresponde, entram todas as linhas.
- **Regiões sem correspondência**: no modo de edição, uma caixa amarela no canto superior esquerdo diz *{count} de {total} regiões não correspondem ao mapa atual*; passe o mouse sobre ela para ver os nomes (até 30). Ela não aparece no modo de visualização nem quando tudo corresponde. Um valor que corresponde à região errada não gera aviso: no mapa World, "Georgia" é o país e "CA" é o Canadá. Escolha o mapa adequado aos dados.
- **Sem dados**: quando a consulta não retorna linhas, o mapa cinza permanece, com a [mensagem de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/) por cima. Ainda dá para ampliar e mover o mapa e usar o menu do componente (inclusive para voltar de um detalhamento).

## Regras de cor

Por padrão, as regiões são pintadas com um gradiente que vai do azul-claro (menor valor) ao azul (maior valor). Para mudar isso, abra **Cor** no menu do campo em **Medida** e ligue **Ativar**:

- **Estilo de formato › Gradiente**: **Cor mínima**, **Cor máxima** ou uma **Predefinição**, como *Azuis (sequencial)*.
- **Estilo de formato › Regras**: o mesmo editor de regras da [formatação condicional](/documentation/Visualization/Conditional-Colors/), com **Nova regra**, **Inverter ordem das cores** e **Cor dos demais valores**.

No mapa:

- Quando duas regras se sobrepõem, vale a que vem antes. Uma regra coberta em parte mostra na barra de cores só a faixa que sobra; uma coberta por inteiro não aparece nela.
- 0 é um limite de verdade; um limite vazio quer dizer sem limite; um texto que não é número não corresponde a nada.
- Maior que, maior ou igual a, menor que e menor ou igual a são aplicados à risca; "menor que 100" não inclui 100. Os limites em porcentagem são calculados entre o mínimo e o máximo da escala de cores.
- As regiões cujo valor não atende a nenhuma regra recebem a **Cor dos demais valores**, se ela estiver ativada; se não, a de **Estilo › Região › Cor sem dados**.
- Desligar **Ativar** restaura na hora o gradiente padrão.

## Seletor de dados (barra de cores)

**Estilo › Seletor de dados** controla a barra de cores.

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Mostrar** | Mostra a barra de cores. Arraste as alças redondas para limitar a faixa de valores colorida. | Ativado |
| **Orientação** | **Horizontal** ou **Vertical**. | Vertical |
| **Posição** | Superior esquerda, Superior centro, Superior direita, Esquerda centro, Direita centro, Inferior esquerda, Inferior centro, Inferior direita. | Inferior esquerda |
| **Mostrar texto das extremidades** | Texto nas duas pontas da barra. | Ativado |
| **Texto da extremidade alta** / **Texto da extremidade baixa** | Os seus textos para as pontas; deixe vazio para mostrar "Alto" / "Baixo". | Vazio |
| **Mostrar valores** | Valores ao lado das alças. | Ativado |
| **Unidades de exibição** | **Seguir formato da medida**, **Automático** ou uma unidade fixa ([Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/)). | Mapas novos: Automático. Relatórios anteriores: Seguir formato da medida |
| **Casas decimais** | **Automático** ou 0–4. | Automático |
| **Fonte** | Fonte dos textos das pontas e dos valores. | 12 px, fonte do relatório |

- **Seguir formato da medida** usa o formato da própria medida, com unidade, casas decimais, prefixo e sufixo.
- Com regras de cor não há textos nas pontas; em vez deles, a faixa de cada regra tem um rótulo, formatado por **Unidades de exibição** e **Casas decimais**.
- No modo de edição, arrastar uma alça move a alça, não o componente.

::: details Ao abrir relatórios feitos antes da versão 10.00
- As antigas configurações de posição horizontal e vertical viram **Posição**: uma barra que estava no meio do mapa passa para Inferior centro; uma posição não definida vira Inferior esquerda.
- O texto da barra passa a usar a fonte padrão do relatório, e os textos das pontas ficam um pouco mais longe da barra, para não cobrir mais as alças.
:::

## Região, zoom e movimento, dica

| Grupo | Opção | Efeito | Padrão |
| --- | --- | --- | --- |
| **Rótulos de dados** | **Mostrar**, **Fonte** | Valores sobre as regiões. | Desativado |
| **Região** | **Mostrar nome da região** | Escreve os nomes das regiões. | Desativado |
| | **Fonte** | Fonte dos nomes das regiões. | 10 px |
| | **Cor sem dados** | Preenchimento das regiões sem dados. | Cinza-claro |
| | **Borda** | Espessura, cor e estilo de linha das bordas das regiões. | 1 px, branca, contínua |
| **Zoom e panorâmica** | **Zoom e panorâmica** | **Desativado**, **Zoom**, **Panorâmica** ou **Zoom e panorâmica** para quem lê. | Zoom e panorâmica |
| **Dica de ferramenta** | **Mostrar dica de ferramenta** | Dica com os dados ao passar o mouse ([Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)). A dica se fecha quando o ponteiro sai do mapa. | Ativado |
| **Dados vazios** | **Mostrar mensagem**, **Texto de dados vazios**, **Fonte** | A mensagem mostrada quando a consulta não retorna linhas. | Ativado |

Mova e amplie o mapa no modo de edição e salve o relatório para manter esse enquadramento.

**Roda do mouse no editor**: quando **Zoom e panorâmica** inclui o zoom, a roda rola a página do relatório; para ampliar o mapa, role com **Ctrl** pressionado (**⌘** no Mac) ou use o gesto de pinça no touchpad. A indicação *Mantenha Ctrl pressionada e role para aplicar zoom ao mapa* aparece por 1,5 s. No modo de visualização e no componente ampliado, a roda amplia o mapa.

Dentro do componente, o mapa mantém a forma original do GeoJSON e não é esticado até as proporções do componente.

## Mapa da China

No mapa da China, as ilhas do Mar do Sul da China são desenhadas em escala menor, em um quadro no canto inferior direito do mapa. O quadro tem o nome no idioma da interface (*Ilhas do Mar do Sul da China* em português) e não reage ao ponteiro. As ilhas do quadro recebem a cor de Hainan. Como elas não estendem mais a área do mapa para o sul, a parte continental aparece maior em um componente do mesmo tamanho. O mapa de marcadores desenha o mesmo quadro sobre os contornos das regiões da China.

::: details Ao abrir relatórios feitos antes da versão 10.00
- Se um mapa da China foi movido ou ampliado e esse enquadramento foi salvo, ele fica diferente depois da atualização: o mapa aparece maior e pode ficar cortado em parte. Abra o relatório no modo de edição, ajuste a posição e o zoom do mapa e salve de novo. Os mapas sem enquadramento salvo não são afetados.
:::

## Detalhar e trocar de gráfico

- Para [detalhar](/documentation/Analysis/Drill-down/) de uma região para as sub-regiões dela, é preciso que a ferramenta GeoJSON tenha um submapa dessa região. Um clique em uma região sem submapa, ou em um ponto fora das regiões do mapa, não detalha: vale como um clique comum, que destaca a região e filtra os outros componentes. Só quando o submapa não pode ser carregado (erro do servidor), uma mensagem curta no alto diz *Não foi possível carregar o mapa desta região*.
- **Alternar gráfico**, na barra de ferramentas, oferece os gráficos de dados (tabelas, cartões, colunas, linhas, pizza e outros), mas não o Mapa de marcadores nem o Mapa de calor. Um gráfico de dados pode ser convertido em Mapa coroplético.
- Um clique em uma região pode aplicar o [filtro cruzado](/documentation/Analysis/Cross-Filtering/) aos outros componentes.
