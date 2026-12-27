---
source: 482475ba83
title: Mapas GeoJSON
description: Mantenha os mapas GeoJSON usados pelo mapa coroplético e pelo mapa base Contornos das regiões do mapa de marcadores e do mapa de calor - adicione mapas e submapas, envie arquivos GeoJSON, defina aliases de mapas e regiões e o centro das regiões.
---


# Mapas GeoJSON

Em **Ferramentas › GeoJSON** ficam os mapas de regiões usados por:

- o **Mapa coroplético**, que colore essas regiões;
- o **Mapa de marcadores** e o **Mapa de calor** com o mapa base **Contornos das regiões**, que desenham essas fronteiras e colocam cada local no centro da região. É também nesta lista que o editor procura o mapa que combina com os dados ([Mapa de marcadores e mapa de calor](/documentation/Visualization/Marker-Map/#the-basemap-chosen-for-you));
- o mapa de marcadores sobre um mapa base online: os nomes que correspondem a uma região do mapa encontrado para os dados ficam no centro da região, sem passar por geocodificação.

Aqui você pode:

- adicionar mapas e submapas para o detalhamento (por exemplo **World › United States › California**);
- enviar o arquivo GeoJSON de cada mapa;
- definir aliases para um mapa e para as regiões dele, de modo que os nomes dos seus dados correspondam;
- definir o centro (latitude e longitude) de cada região, onde os mapas de marcadores colocam os marcadores.

<div align="left"><img src="./images/geojson-tool-united-states.jpg" alt="Ferramenta GeoJSON com o mapa United States na visualização à esquerda e a árvore Mapas à direita" width="100%" /></div>

A visualização do mapa, à esquerda, tem duas abas: **Região administrativa** mostra as fronteiras das regiões do mapa selecionado, e **Ponto central** mostra o centro de cada região como um ponto.

## A árvore Mapas

Os botões no alto do painel **Mapas** valem para todos os mapas:

| Botão | Ação |
| --- | --- |
| **Adicionar mapa** (+) | Adiciona um mapa de primeiro nível pelo nome. |
| **Importar** | Envia um `.zip` exportado desta ferramenta. Os mapas do arquivo substituem os de mesmo nome; os outros são mantidos. |
| **Exportar** | Baixa todos os mapas em um `.zip`, por exemplo para copiá-los para outro servidor. |

Cada mapa da árvore tem estes botões (passe o mouse para ver o nome):

| Botão | Ação |
| --- | --- |
| **Definir alias do mapa** | Outros nomes do mapa, separados por `/`. |
| **Definir arquivo GeoJSON** | Envia o arquivo GeoJSON do mapa. O ícone fica vermelho enquanto não há arquivo vinculado. |
| **Definir alias da região** | Outros nomes de cada região do mapa. |
| **Definir centro da região** | Latitude e longitude do centro de cada região. |
| **Adicionar mapa** (+) | Adiciona um submapa, escolhido entre as regiões deste mapa. |
| **Excluir mapa** (−) | Exclui o mapa e todos os submapas dele, depois de confirmar. |

## Adicionar um mapa ou submapa

1. No mapa pai (por exemplo **World**), clique em **Adicionar mapa** (+).
2. Em **Adicionar Submapa**, procure e selecione a região, por exemplo **United States**, e clique em **Salvar**.

   <div align="left"><img src="./images/geojson-add-sub-map-world.png" alt="Janela Adicionar Submapa com a lista das regiões do mapa World" width="520px" /></div>

3. O mapa novo aparece abaixo do pai. Vincule o arquivo GeoJSON dele (próxima seção) antes de usá-lo em um relatório.

A lista de **Adicionar Submapa** vem do arquivo GeoJSON do mapa pai. Por isso, um mapa precisa do próprio arquivo antes de receber submapas. Em **United States**, por exemplo, ela mostra os estados:

<div align="left"><img src="./images/geojson-add-sub-map-california.png" alt="Janela Adicionar Submapa no mapa United States, com California encontrada pela busca Cal" width="520px" /></div>

<div align="left"><img src="./images/image-20250720154730287.png" alt="Submapa California abaixo de United States, com as fronteiras dos condados" /></div>

É para os submapas que o mapa coroplético, e o mapa de marcadores com **Contornos das regiões**, mudam quando alguém detalha uma região. Nesses mapas, uma região sem submapa não aceita detalhamento.

## Enviar o arquivo GeoJSON

1. No mapa, clique em **Definir arquivo GeoJSON**.
2. Clique em **Enviar arquivo** e escolha um arquivo `.json` ou `.geojson`. Ele não pode passar de 5 MB (1 MB na 11.00 e em versões anteriores).

   <div align="left"><img src="./images/geojson-set-file.png" alt="Janela Definir arquivo GeoJSON com o botão Enviar arquivo e o limite de 5 MB" width="520px" /></div>

3. Clique em **Salvar**. A visualização mostra as fronteiras do arquivo enviado.

   <div align="left"><img src="./images/geojson-united-states-boundaries.jpg" alt="Mapa United States com as fronteiras dos estados, depois de vincular o arquivo GeoJSON" width="494px" /></div>

## Definir aliases

**Definir alias do mapa** recebe os outros nomes do mapa, separados por `/`, por exemplo `USA/United States/America`.

<div align="left"><img src="./images/geojson-set-map-alias.png" alt="Janela Definir alias do mapa para United States, com os aliases United States / US" width="520px" /></div>

**Definir alias da região** lista todas as regiões do mapa por **Nome da região**. Em **Alias da região**, informe as outras grafias que os seus dados usam, separadas por `/`, por exemplo `CA/06` para California, e clique em **Salvar**.

<div align="left"><img src="./images/geojson-set-region-alias.png" alt="Janela Definir alias da região com um Alias da região para cada estado, como CA para California" width="80%" /></div>

A forma como os valores do relatório são comparados com os nomes, códigos e aliases das regiões está descrita em [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched); o mapa de marcadores compara do mesmo jeito. Não dê a uma região um alias igual ao nome ou ao código de outra: ele nunca é usado, porque a outra região corresponde antes.

## Definir os centros das regiões

No mapa, clique em **Definir centro da região**, informe **Latitude do centro** e **Longitude do centro** de cada região e clique em **Salvar**. Para conferir as posições, mude a visualização do mapa para **Ponto central**.

Em uma região sem centro definido, o marcador fica no centro da maior parte dela. Defina o centro onde esse ponto não faz sentido para os seus leitores, por exemplo em um país cuja maior parte não é aquela em que fica a capital.

<div align="left"><img src="./images/geojson-center-point-view.jpg" alt="Aba Ponto central com um ponto para cada estado de United States" width="494px" /></div>

<div align="left"><img src="./images/geojson-region-center.png" alt="Janela Latitude e Longitude do Centro da Região com Latitude do centro e Longitude do centro para cada estado" width="80%" /></div>

## Importar aliases ou centros de um arquivo

As duas janelas de regiões têm um botão **Importar**, que lê um arquivo `.xlsx`, `.xls` ou `.csv`:

- Só a primeira planilha é lida.
- A coluna A é o nome da região. Ele precisa ser exatamente igual ao **Nome da região** mostrado na janela; as linhas que não correspondem a nenhuma região são ignoradas.
- Em **Definir alias da região**, a coluna B contém os aliases, separados por `/`. Eles se somam aos que já estão preenchidos, e os repetidos são descartados.
- Em **Definir centro da região**, a coluna B é a latitude, e a coluna C, a longitude. Elas substituem os valores atuais.

| A | B | C |
| --- | --- | --- |
| California | CA/06 | |
| Texas | TX/48 | |

A importação só preenche a janela. Clique em **Salvar** para manter o resultado.

## Formato do arquivo GeoJSON

O mapa enviado precisa ser um `FeatureCollection` GeoJSON padrão:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "California",
        "aliases": ["CA", "California"],
        "center": [-119.4179, 36.7783]
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [...]
      }
    }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `name` | Nome da região (identificador do sistema) |
| `adcode` | Código administrativo opcional, como o código de 6 dígitos de uma divisão administrativa da China (110000 para Pequim) |
| `aliases` | Aliases da região, para corresponder aos dados de negócio |
| `center` | Coordenadas do centro da região [longitude, latitude]; `cp` também é lido. Definido em **Definir centro da região** |
| `geometry` | Fronteira da região; aceita Polygon e MultiPolygon |
