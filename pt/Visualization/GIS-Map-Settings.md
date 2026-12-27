---
source: ee75306899
title: Configurações de mapas
description: Defina o mapa base padrão, as chaves do Tianditu, do Google e do Mapbox que os mapas de marcadores e de calor usam e servidores próprios de blocos e de geocodificação, e resolva problemas de mapa base e de geocodificação.
---

# Configurações de mapas

Em **Configurações › Dados › Mapas** você define os mapas base online que os autores de relatórios podem escolher para o [mapa de marcadores e o mapa de calor](/documentation/Visualization/Marker-Map/) e o serviço que transforma nomes de lugares em coordenadas. Só administradores veem essa página. O mapa base **Contornos das regiões**, o [mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/) e o [mapa de imagem](/documentation/Visualization/Image-Map/) não precisam de nada daqui: eles usam os mapas da [ferramenta GeoJSON](/documentation/Tools/GeoJSON/) ou a sua própria imagem.

## Mapa base

![Configurações › Dados › Mapas, cartão Mapa base: Mapa base padrão OpenStreetMap e os campos Chave do Tianditu, Chave de API do Google e Token de acesso do Mapbox, todos preenchidos e mascarados](./images/settings-maps-basemap.png)

| Campo | O que faz |
| --- | --- |
| **Mapa base padrão** | O mapa base online que um mapa de marcadores ou de calor novo recebe quando é posicionado por longitude e latitude ou quando os nomes de lugares não correspondem a nenhum mapa da ferramenta GeoJSON. O autor pode mudá-lo em cada componente. A lista só tem os mapas base que podem ser desenhados no momento: OpenStreetMap e OpenFreeMap sempre; Tianditu, Google Maps e Mapbox depois que a chave deles é informada. Se mais tarde você remover a chave do mapa base padrão, o padrão passa a ser o OpenStreetMap. |
| **Chave do Tianditu** | Uma chave de navegador do console do Tianditu. Se ela tem uma lista de domínios permitidos, inclua o endereço do seu site do Datafor. A chave desenha o mapa base do Tianditu e localiza nomes de lugares pelo geocodificador dele. Os rótulos dos mapas do Tianditu são em chinês em todos os idiomas da interface. |
| **Chave de API do Google** | Ative a **Map Tiles API** para a chave no Google Cloud; sem isso, o Google recusa os blocos. Para localizar nomes de lugares em um mapa base do Google, é preciso também a **Geocoding API**. |
| **Token de acesso do Mapbox** | Desenha o mapa base do Mapbox e localiza nomes de lugares por ele. O uso comercial em BI exige uma licença comercial do Mapbox. |

Os campos de chave são mascarados e continuam assim depois de salvos. Quando você muda um campo, uma barra na parte de baixo mostra o número de alterações não salvas, com **Descartar** e **Salvar**.

Tianditu, Google e Mapbox só aparecem na lista **Mapa base** de um componente de mapa depois que a chave deles é salva. Um relatório salvo com um deles é desenhado sobre o OpenStreetMap enquanto não há chave; veja [Que mapa base é desenhado](/documentation/Visualization/Marker-Map/#which-basemap-is-drawn). O Amap não é mais um mapa base: os relatórios que o usavam abrem com o Tianditu.

Todo mapa base oficial mostra o crédito do provedor no canto inferior direito do mapa: © OpenStreetMap contributors, o crédito do OpenFreeMap, o do Tianditu com o número de aprovação do mapa, o logotipo do Mapbox com os links dele ou o logotipo do Google. O crédito não pode ser ocultado, porque os termos dos provedores o exigem.

### Conferir uma chave

Abra um relatório com um mapa de marcadores, selecione na aba **Dados** o mapa base que você configurou e observe o mapa no editor:

- Os blocos aparecem: a chave funciona.
- O mapa continua no OpenStreetMap, e uma mensagem amarela diz *Não foi possível carregar o mapa base Google (a chave pode não ter a API necessária ativada). Usando OpenStreetMap por enquanto.*: o Google recusou a chave. Ative a Map Tiles API para ela ou confira as restrições de referrer. A mensagem só aparece no editor; quem lê o relatório vê o mapa base do OpenStreetMap.
- Os blocos ficam cinza ou vazios: o navegador não alcança o provedor. Verifique se o firewall ou o proxy libera o host de blocos dele.

## Avançado

A seção **Avançado** fica recolhida. Abra-a só para usar os seus próprios servidores de blocos ou de geocodificação, mudar o intervalo da geocodificação ou limpar um cache de geocodificação.

![Seção Avançado expandida: o cartão OpenStreetMap com URL de blocos (vazia, mostrando a URL oficial), URL de geocodificação, Intervalo entre solicitações de geocodificação (ms) 1200 e Limpar cache de geocodificação, e o cartão OpenFreeMap com URL do estilo](./images/settings-maps-advanced.png)

| Cartão | Campos | Padrão (campo vazio) |
| --- | --- | --- |
| **OpenStreetMap** | **URL de blocos**, **URL de geocodificação**, **Intervalo entre solicitações de geocodificação (ms)**, **Limpar cache de geocodificação** | `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, `https://nominatim.openstreetmap.org/search`, 1200 ms |
| **OpenFreeMap** | **URL do estilo** | `https://tiles.openfreemap.org/styles/positron` (o estilo escuro, quando o estilo do mapa é **Escuro**) |
| **Tianditu** | **URL de blocos**, **URL de geocodificação**, **Limpar cache de geocodificação** | Blocos oficiais, `https://api.tianditu.gov.cn/geocoder` |
| **Google Maps** | **URL de blocos**, **URL de geocodificação**, **Limpar cache de geocodificação** | Blocos oficiais, `https://maps.googleapis.com/maps/api/geocode/json` |
| **Mapbox** | **URL de geocodificação**, **Limpar cache de geocodificação** | `https://api.mapbox.com/geocoding/v5/mapbox.places/` |

- A **URL de blocos** aponta para o seu próprio servidor de blocos. Ela usa os marcadores `{z}`, `{x}` e `{y}` para o nível de zoom e a posição do bloco. Com um servidor próprio, o crédito do provedor não é acrescentado ao mapa, exceto o do OpenStreetMap.
- Uma **URL de blocos** do Tianditu ou do Google, mesmo sem chave, também torna esse mapa base disponível. Sem chave, porém, não dá para localizar nomes de lugares nele, e o editor avisa: *Chave da API do mapa não encontrada, configure-a em "Configurações > Chave da API do mapa".* Com um mapa base assim, use campos de longitude e latitude.
- O **Intervalo entre solicitações de geocodificação (ms)** espaça as requisições ao geocodificador do OpenStreetMap. O serviço público Nominatim aceita cerca de uma requisição por segundo; mantenha 1200, a menos que você tenha um Nominatim próprio.
- O OpenFreeMap não tem geocodificador. Sobre um mapa base OpenFreeMap, os nomes de lugares são localizados com as configurações do cartão OpenStreetMap.

## Geocodificação e cache

A geocodificação transforma os valores de um **Campo geográfico** (países, cidades, endereços) em coordenadas. Ela só acontece sobre um mapa base online. Os mapas posicionados por **Longitude** e **Latitude** não precisam dela, e o mapa base **Contornos das regiões** coloca cada lugar no centro da região correspondente do mapa GeoJSON.

- **Que serviço é usado**: o do mapa base realmente desenhado. Um relatório salvo com o Google, mas desenhado sobre o OpenStreetMap por falta da chave do Google, também localiza os lugares pelo OpenStreetMap.
- **Cache do servidor**: os resultados encontrados ficam em cache, um por serviço, e as visualizações seguintes não chamam o serviço de novo. As buscas sem resultado não são guardadas no servidor.
- **Falhas no navegador**: o navegador se lembra por 24 horas de um lugar que não pôde ser localizado. Nesse período, o lugar não é consultado de novo, mas continua listado na mensagem de erro. Depois das 24 horas, há nova tentativa; se ela der certo, o registro é apagado.
- **Resultados do OpenStreetMap**: tem preferência um limite administrativo, depois um lugar com nome e, por fim, o primeiro resultado; assim, dá para localizar pontos de referência e endereços. Nomes com `&`, `#` ou `+` são enviados por inteiro.
- **Limpar cache de geocodificação**, em um cartão, apaga o cache desse serviço no servidor, depois de uma confirmação (*Depois de limpar, a geocodificação será solicitada novamente ao visualizar mapas GIS.*). Use depois de mudar uma chave ou URL ou quando um local em cache está errado. A lembrança de 24 horas das falhas, no navegador, não é apagada.

## Solução de problemas

As mensagens de mapa aparecem só no editor, como notificação; quem visualiza o relatório não vê nenhuma delas.

| Mensagem | Causa e solução |
| --- | --- |
| *Locais que não puderam ser localizados ({count}): {list}* | Em um mapa base online, o serviço não encontrou resultado para esses nomes (são listados até 10). Em **Contornos das regiões**, os nomes não correspondem a nenhuma região do mapa selecionado. Confira a grafia, acrescente o país aos dados, escolha outro mapa ou use campos de Longitude e Latitude. |
| *O serviço de geocodificação não está disponível, por isso os nomes de locais não puderam ser convertidos em coordenadas. Verifique a configuração da chave do serviço de mapas ou use campos de longitude/latitude.* | O serviço recusou a requisição, por exemplo porque a chave não está autorizada para geocodificação ou a cota acabou. A mensagem do próprio provedor está no console do navegador. |
| *Chave da API do mapa não encontrada, configure-a em "Configurações > Chave da API do mapa".* | Há nomes de lugares em um mapa base do Tianditu ou do Google sem chave (só a URL de blocos está definida). Informe a chave. |
| *Não foi possível carregar o mapa base {name} (a chave pode não ter a API necessária ativada). Usando OpenStreetMap por enquanto.* | O provedor recusou os blocos. No Google, ative a Map Tiles API. |
| *Os pontos cuja longitude/latitude não é um número ou está fora do intervalo não são exibidos ({count}): {list}. …* | Algumas coordenadas são inválidas. Veja as [regras de coordenadas](/documentation/Visualization/Marker-Map/#coordinate-rules). |
| *URL de solicitação inválida* | A URL de geocodificação responde “não encontrado”. Confira a URL. |
| *permissão negada* | O serviço recusou o acesso (HTTP 403). Confira a chave e as restrições dela. |
| *O serviço de mapas não está respondendo, contate o administrador.* | Não foi possível alcançar o serviço. Verifique a rede, o firewall e o acesso à URL do serviço pelo proxy. |

Se o mapa base carrega, mas um marcador está no lugar errado, confira os valores de local e os campos de coordenadas; para coordenadas vindas de aplicativos de mapas chineses, defina a [Origem das coordenadas](/documentation/Visualization/Marker-Map/#coordinate-source). Depois, limpe o cache de geocodificação e teste de novo.
