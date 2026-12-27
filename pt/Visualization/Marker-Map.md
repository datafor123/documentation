---
source: 320d15d9b4
title: Mapa de marcadores e mapa de calor
description: Coloque marcadores pelo nome do lugar ou por longitude e latitude, sobre os contornos das regiões da ferramenta GeoJSON ou sobre um mapa base online, dê a eles a cor da categoria e mostre a densidade dos pontos com o mapa de calor.
---

# Mapa de marcadores e mapa de calor

O **Mapa de marcadores** põe um marcador em cada lugar, com o tamanho dado por uma medida: entregas por país, vendas por loja, incidentes por local. Os lugares vêm de um campo com nomes de lugares ou de campos de longitude e latitude. O mapa de fundo pode ser formado pelos contornos das regiões da [ferramenta GeoJSON](/documentation/Tools/GeoJSON/), que dispensam qualquer serviço online, ou por um mapa base online, como o OpenStreetMap. O **Mapa de calor** usa os mesmos campos e, em vez de marcadores isolados, mostra onde os pontos estão mais concentrados.

Para colorir regiões inteiras conforme o valor, use o [mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/). Para uma planta baixa ou outra imagem sua, use o [mapa de imagem](/documentation/Visualization/Image-Map/).

![Mapa de marcadores sobre os contornos das regiões de World: um marcador por país de destino, com o tamanho dado pelas remessas e a cor pela região; a legenda, no canto inferior esquerdo, traz Americas, Asia Pacific, Europe, Middle East & Africa](./images/marker-map-region-outlines.png)

## Montar um mapa de marcadores

1. Adicione **Mapa de marcadores** em **Componentes › Gráficos › Mapas** e escolha um modelo de análise. Antes de receber campos, o mapa novo mostra os contornos do mundo.
2. Preencha a localização de uma destas formas:
   - **Campo geográfico**: um nível cujos membros são nomes ou códigos de lugares, como *Country*, *State* ou *City*. Ao preenchê-lo, **Longitude** e **Latitude** ficam ocultos.
   - **Longitude** e **Latitude**: dois níveis cujos membros são números.
3. Preencha **Medida**. Ela define o tamanho dos marcadores.
4. Se quiser, preencha **Categoria** para colorir os marcadores ([Cores e ícones por categoria](#category-colors-and-icons)) e acrescente **Dicas**, um **Eixo de tempo** e **Filtros**.
5. Confira o **Mapa base** escolhido para você (próxima seção) e alguns lugares que você conhece.

Vários milhares de marcadores não são problema. Eles não são agrupados; por isso, pontos próximos se sobrepõem.

## Escolher o mapa base

O **Mapa base** fica na aba **Dados**, abaixo dos campos.

![Aba Dados de um mapa de marcadores: Campo geográfico Country, Medida Parcels, Categoria Region e a lista Mapa base aberta com Contornos das regiões, OpenStreetMap, OpenFreeMap, Tianditu, Google e Mapbox; em Mapa, World](./images/marker-map-data-basemap.png)

| Mapa base | O que desenha | Do que precisa |
| --- | --- | --- |
| **Contornos das regiões** | As fronteiras das regiões de um mapa da ferramenta GeoJSON, escolhido em **Mapa**. Cada lugar fica no centro da região dele. | De nada online. Os nomes dos lugares precisam corresponder às regiões do mapa. |
| **OpenStreetMap** | Ruas e relevo do openstreetmap.org. | De acesso à internet no navegador. |
| **OpenFreeMap** | Um mapa vetorial claro; escuro com o estilo do mapa **Escuro** e azul-escuro com **Azul-marinho**. | De acesso à internet no navegador. |
| **Tianditu** | O mapa oficial da China, com os nomes em chinês. | De uma chave do Tianditu. |
| **Google** | O mapa de ruas do Google. | De uma chave de API do Google com a Map Tiles API. |
| **Mapbox** | Mapbox Streets, Light, Dark ou Navigation Night, conforme o estilo do mapa. | De um token de acesso do Mapbox. |

Tianditu, Google e Mapbox só aparecem na lista depois que um administrador informa a chave deles em **Configurações › Dados › Mapas** ([Configurações de mapas](/documentation/Visualization/GIS-Map-Settings/)). Em um mapa base online, os nomes de lugares são localizados pelo serviço de geocodificação do mapa desenhado; o OpenFreeMap usa o do OpenStreetMap.

### O mapa base escolhido para você

Quando você coloca um campo em **Campo geográfico**, ou o substitui, o editor compara os valores distintos dele (até 500) com as regiões de todos os mapas da ferramenta GeoJSON:

- Se um mapa contém pelo menos 60% dos nomes, o mapa base passa a ser **Contornos das regiões** com esse mapa. Nomes de países levam a *World*, nomes de estados dos Estados Unidos, a *World/United States*, e assim por diante.
- Se nenhum contém, e sempre que se usam **Longitude** e **Latitude**, vale o mapa base padrão definido pelo administrador, que é o OpenStreetMap se ninguém o mudou.

Depois que você mesmo escolhe um **Mapa base** ou um **Mapa**, o componente mantém a sua escolha e não muda mais sozinho. Os mapas de relatórios salvos antes de existir esse comportamento continuam com o mapa base que tinham.

Em um mapa base online, os nomes que correspondem a uma região do mapa encontrado nessa comparação (por exemplo, os nomes de países em *World*) vão para o centro da região, sem geocodificação. Só os outros nomes são enviados ao serviço de geocodificação.

### Que mapa base é desenhado

O relatório mantém o mapa base com que foi salvo, mas um mapa base sem chave configurada não pode ser desenhado. Nesse caso, o mapa aparece sobre o OpenStreetMap, e no editor a lista **Mapa base** mostra a escolha salva assim: *Google (sem chave configurada, usando OpenStreetMap por enquanto)*. Quem lê o relatório vê o mapa do OpenStreetMap, sem nenhuma mensagem. Quando o administrador informa a chave, o mapa base salvo volta sem que ninguém precise editar o relatório.

![Contornos das regiões é desenhado a partir da ferramenta GeoJSON, sem nenhum serviço; OpenStreetMap e OpenFreeMap não precisam de chave; Tianditu, Google e Mapbox são desenhados quando a chave está em Configurações › Dados › Mapas, senão entra o OpenStreetMap e a lista Mapa base do editor indica que não há chave configurada; o Amap de relatórios antigos abre como Tianditu; uma chave do Google sem a Map Tiles API é recusada, e entra o OpenStreetMap com um aviso](./images/marker-map-basemap-resolution.svg)

## Contornos das regiões

Com **Contornos das regiões**, o navegador desenha o mapa a partir de um mapa da [ferramenta GeoJSON](/documentation/Tools/GeoJSON/). Funciona sem acesso à internet e mostra só as fronteiras, o que deixa os marcadores em primeiro plano.

- **Mapa**, na aba **Dados**, lista os mapas da ferramenta, inclusive submapas como *World/United States*. Digite para pesquisar.
- O lugar é procurado pelo nome da região, depois pelo código administrativo e depois pelos aliases da região, como no [mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched). O marcador fica no centro da região definido na ferramenta ou, se não há um definido, no centro da maior parte dela.
- Os nomes que não correspondem a nenhuma região não são desenhados. No editor, eles são listados em *Locais que não puderam ser localizados ({count}): {list}*. Corrija a grafia, acrescente um alias na ferramenta ou escolha um mapa adequado aos dados.
- **Estilo › Estilo do mapa** tem duas configurações para os contornos: **Cor da região** preenche as regiões (com o valor padrão, ela segue o estilo do mapa), e **Mostrar nome da região** escreve os nomes no mapa.
- No mapa da China, as ilhas do Mar da China Meridional aparecem em um quadro no canto inferior direito.

### Detalhar para o mapa de uma região

Se o campo de localização é um nível de hierarquia, como *Country* em *Destination › Geography*, com *State / Province* abaixo dele, o mapa aceita detalhamento como os outros gráficos ([Detalhamento](/documentation/Analysis/Drill-down/)): ative o botão de detalhamento na barra de ferramentas do componente e clique em um marcador. A barra só oferece o botão enquanto **Categoria** está vazia. Com **Contornos das regiões**, o contorno acompanha o detalhamento: se a ferramenta tem um submapa da região clicada, por exemplo *World/United States* em *World*, o mapa muda para ele, e os marcadores do nível seguinte são colocados ali.

![Depois do detalhamento no marcador United States: o caminho mostra Tudo › United States, o título é Parcels por State / Province e o mapa traz os contornos dos estados dos EUA, com um marcador por estado](./images/marker-map-drill-united-states.png)

- Se a ferramenta não tem um submapa da região, o clique não detalha. Ele seleciona o marcador e filtra os outros componentes, como qualquer clique no mapa.
- Se o submapa não pode ser carregado por causa de um erro do servidor, o editor mostra *Não foi possível carregar o mapa desta região*.
- **Subir um nível** e os trechos do caminho de detalhamento trazem de volta o mapa daquele nível.
- Em um mapa base online, e com marcadores posicionados por longitude e latitude, o clique detalha os dados como nos outros gráficos, e o mapa base continua o mesmo.

## Cores e ícones por categoria

**Categoria** recebe um nível, por exemplo *Region*, *Store type* ou *Device status*. Cada membro tem a própria cor, e uma legenda no canto inferior esquerdo do mapa lista os membros com as cores. Com mais de 12 membros, a legenda mostra os 11 primeiros e uma última linha, *Mais {count}*; o mapa continua colorindo todos os marcadores.

![Menu do campo Region em Categoria: Substituir campo, Renomear, Top/Bottom N, Ordenar, Cor, Ícone e Mostrar itens sem dados](./images/marker-map-category-menu.png)

- **Cor**, no menu do campo, define a cor de cada membro. Os membros que você não definir usam as cores de membros da página, se **Cores de membros consistentes** está ativado ([Cores e esquemas de cores](/documentation/Visualization/Colors/)), ou a paleta, na ordem em que aparecem.
- **Ícone**, no menu do campo, dá a um membro uma imagem de marcador própria: clique em **Selecionar arquivo** ao lado do membro e escolha um arquivo SVG ou PNG. O ícone SVG assume a cor do membro (preenchimentos e traços sólidos mudam de cor; as partes brancas, transparentes e em gradiente ficam como estão). O PNG aparece como é. A legenda mostra o ícone no lugar do ponto colorido. Os ícones pertencem ao campo: se você substituir o campo de Categoria por outro nível, eles deixam de ser usados.
- Os marcadores sem membro de Categoria, como os das linhas de total, usam **Estilo › Marcadores do mapa › Cor padrão**.
- As regras de cor da medida prevalecem sobre as cores de Categoria. Elas são definidas em **Cor**, no menu do campo em **Medida**, como no [mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#color-rules). Com regras ativas, a legenda fica oculta.

## Origem das coordenadas

**Origem das coordenadas** aparece abaixo de **Latitude** quando o mapa é posicionado por **Longitude** e **Latitude** e não há Campo geográfico. As coordenadas copiadas de serviços de mapas chineses são deslocadas de propósito e, por isso, ficam algumas centenas de metros fora das ruas em um mapa base que usa GPS. Escolha de onde vieram as suas, e elas serão convertidas antes de o mapa ser desenhado:

| Opção | Para coordenadas de |
| --- | --- |
| **Dispositivo GPS ou mapas internacionais** (padrão) | Receptores GPS, OpenStreetMap, Google Maps fora da China, a maioria dos bancos de dados. Não são convertidas. |
| **Amap, Tencent, WeChat** | Amap (Gaode), Tencent Maps, compartilhamento de localização do WeChat. |
| **Baidu** | Baidu Maps. |

As dicas continuam mostrando os valores dos seus dados; só muda a posição desenhada.

## Regras das coordenadas

- Use as colunas de coordenadas como níveis de dimensão. Os valores são lidos como números e precisam ter ponto decimal: “116,4074” (com vírgula) ou “abc” não são números.
- A longitude deve estar entre −180 e 180, e a latitude, entre −90 e 90. Campos trocados costumam deixar a latitude fora do intervalo (por exemplo, latitude 116).
- (0, 0) equivale a “sem coordenadas” e não é desenhado. Um ponto com só uma das coordenadas igual a 0 é desenhado.
- Os pontos inválidos não são desenhados. O editor lista até 10 deles: *Os pontos cuja longitude/latitude não é um número ou está fora do intervalo não são exibidos ({count}): {list}. A longitude deve estar entre -180 e 180 e a latitude entre -90 e 90.* As linhas com uma coordenada vazia, como as de total, são ignoradas sem mensagem.
- As linhas com a medida vazia não são desenhadas e não influenciam o tamanho dos marcadores; o valor 0 é desenhado.

As mensagens de geocodificação dos mapas base online estão em [Configurações de mapas](/documentation/Visualization/GIS-Map-Settings/#troubleshooting).

## Estilo

![Aba Estilo de um mapa de marcadores: Marcadores do mapa, com Tipo de tamanho, Tamanho, Cor padrão, Imagem do marcador e Animação de ondulação, e Estilo do mapa, com Normal, Cor da região e Mostrar nome da região](./images/marker-map-style.png)

| Grupo | Opção | Efeito | Padrão |
| --- | --- | --- | --- |
| **Rótulos de dados** | Mostrar, fonte | Rótulos nos marcadores. | Desativado |
| **Marcadores do mapa** | **Tipo de tamanho** | Como a medida se traduz em tamanho do marcador: **Linear**, **Quadrado** ou **Logarítmico**. | Linear |
| | **Tamanho** | Tamanho geral dos marcadores, 2–90%. | 10% |
| | **Cor padrão** | Cor de todos os marcadores quando não há Categoria e dos que não têm um membro de Categoria. | Primeira cor da paleta do relatório |
| | **Imagem do marcador** | Um SVG ou PNG desenhado em todos os marcadores no lugar do círculo. O SVG assume a cor do marcador, e o PNG aparece como é. Um membro de Categoria com ícone próprio usa esse ícone. | Nenhuma |
| | **Animação de ondulação** | Anéis que se expandem de cada marcador. A opção fica oculta quando há uma Imagem do marcador; a animação não roda com mais de 300 marcadores nem quando algum marcador usa ícone. | Desativado |
| **Estilo do mapa** | **Estilo do mapa** | **Normal**, **Cinza**, **Escuro** ou **Azul-marinho**. **Azul-marinho** combina com painéis de fundo azul-escuro. Contornos das regiões, OpenFreeMap e Mapbox mudam para o próprio estilo claro, escuro ou azul-escuro; os outros mapas base recebem uma tonalidade. | Normal |
| | **Cor da região**, **Mostrar nome da região** | Só com Contornos das regiões; veja [Contornos das regiões](#region-outlines). | Segue o estilo do mapa; Desativado |
| **Controles** | **Botões de zoom** | Os botões + e − no canto superior esquerdo. | Ativado |
| | **Escala automática** | Ativado: a vista se ajusta aos marcadores sempre que o mapa é desenhado. Desativado: o mapa abre no centro e no zoom salvos; mover o mapa ou mudar o zoom no editor salva os novos. | Ativado |
| | **Vista fixa › Usar vista atual** | No editor, mova o mapa e ajuste o zoom até a área que os leitores devem ver e clique aqui: salva o centro e o zoom atuais e desativa a **Escala automática**. | — |
| **Dica de ferramenta** | **Mostrar dica de ferramenta** | Dica com os dados ao passar o mouse ([Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)). | Ativado |

A aba **Ações** tem **Interações** (componentes vinculados), **Atualização de dados** e **Eventos** (clique na área de plotagem, pré-execução, pré-busca). Clicar em um marcador pode [filtrar os outros componentes](/documentation/Analysis/Cross-Filtering/); as condições mostram então os pontos como “{count} local(is) no mapa”. O menu de exportação oferece Excel, CSV e imagem.

## Mapa de calor

Adicione **Mapa de calor** em **Componentes › Gráficos › Mapas**. Ele tem os campos de localização, a **Origem das coordenadas**, a **Medida**, o **Mapa base**, o **Mapa**, o **Eixo de tempo** e os **Filtros** do mapa de marcadores e a mesma escolha automática do mapa base; não tem **Categoria** nem **Dicas**. A medida dá o peso de cada ponto.

| Grupo | Opção | Efeito | Padrão |
| --- | --- | --- | --- |
| **Estilo do mapa** | **Estilo do mapa**, **Cor da região**, **Mostrar nome da região** | Como no mapa de marcadores. | Normal |
| **Pontos de calor** | **Raio** | Raio de cada ponto de calor, 2–50. | 8 |
| | **Desfoque** | Intensidade do desfoque, 2–50. | 15 |
| **Gradiente** | **Cor inicial**, **Cor (40%)**, **Cor (60%)**, **Cor (80%)**, **Cor final** | Cores da menor à maior densidade. | Azul, ciano, verde, amarelo, vermelho |
| **Controles** | **Botões de zoom**, **Escala automática**, **Vista fixa** | Como no mapa de marcadores. | Ativado, Ativado |

A camada de calor não reage a cliques e não tem dica com os dados. Por isso, **Ações** oferece só **Atualização de dados** e os **Eventos** de pré-execução e pré-busca.

## Usar o mapa

- **Roda do mouse no editor**: a roda rola a página do relatório. Para mudar o zoom do mapa, role com **Ctrl** pressionado (**⌘** no Mac) ou faça o gesto de pinça no touchpad; uma indicação no mapa lembra isso. No modo de visualização e no componente ampliado, a roda muda o zoom do mapa.
- **Alternar gráfico**, na barra de ferramentas: o mapa de marcadores oferece o mapa de calor, e vice-versa, e os campos são mantidos. Os gráficos de dados também aparecem na lista, mas o mapa coroplético, não.
- **Zoom da página**: o texto e os botões do mapa base mantêm o tamanho quando a escala da página muda.

::: details Relatórios de versões anteriores
- O **Marker map (legacy)**, sobre regiões GeoJSON, e o mapa de marcadores **Mapbox/Amap** não existem mais. Os relatórios que os usam abrem com o Mapa de marcadores. O de regiões recebe o Campo geográfico, **Contornos das regiões** e o mesmo mapa; o do Mapbox/Amap mantém os campos de localização, de tamanho e de dica, as cores por categoria e o Mapbox, e o Amap passa a ser Tianditu. O arquivo do relatório só muda quando você o salva.
- As configurações sem equivalente se perdem: a fonte dos nomes e a borda das regiões do mapa de regiões; os formatos de marcador, as colunas 3D, a barra de escala, a cor ao passar o mouse, a inclinação, a rotação e o campo de rótulo do mapa Mapbox/Amap. O zoom e a posição salvos não são convertidos; o mapa se ajusta aos marcadores. Confira esses relatórios e salve-os.
- O mapa base era escolhido em **Actions › Map Type Options › Type**. Agora é o **Mapa base** da aba Dados, e o valor salvo é mantido. Os mapas que nunca salvaram um mapa base eram desenhados sobre o Google e continuam pedindo o Google; sem uma chave do Google, agora aparecem sobre o OpenStreetMap.
:::
