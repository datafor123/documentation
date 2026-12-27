---
source: 6fbbef3419
title: Formas
description: Desenhe retângulos, linhas, setas, conectores em cotovelo e em forquilha, estrelas e balões com preenchimento, contorno e texto, use-os como painéis ou botões e converta as formas antigas.
---

# Formas

Com **Forma** você desenha painéis de fundo, blocos de título, divisórias, setas, conectores e balões. Ela substitui os componentes separados Rectangle, Line e Ellipse. **Componentes › Assistentes** tem dois blocos para ela: **Forma**, que começa como um retângulo de 160 × 100, e **Linha**, que começa como uma linha horizontal de 200 × 12. Os dois criam o mesmo componente; só mudam o tipo e o tamanho iniciais.

![Configurações de estilo de uma forma](./images/shape-style.png)

## Estilo → Forma

| Configuração | Opções |
| --- | --- |
| **Tipo** | Retângulo (padrão), Retângulo arredondado, Elipse, Linha, Seta, Seta dupla, **Conector em cotovelo**, **Seta em cotovelo**, **Conector em forquilha**, Triângulo, Triângulo retângulo, Losango, Pentágono, Hexágono, Estrela, Balão |
| **Estilo predefinido** | **Fundo de cartão**, **Divisória**, **Bloco de título**, **Barra decorativa**: define tipo, preenchimento e linha de uma vez |
| **Direção** | Linhas e setas retas: Horizontal, Vertical, De cima à esquerda para baixo à direita, De baixo à esquerda para cima à direita |
| **Ponta** | Balões: Em cima, Embaixo (padrão), Esquerda, Direita |
| **Raio do canto** | Retângulo arredondado e balão, 0–100 px |
| **Girar** | 0–360° |

![Estilos predefinidos](./images/shape-presets.png)

### Formas comuns

Adicione uma forma com **Componentes › Assistentes › Forma** e um clique na tela. Depois:

| Forma | Como fazer |
| --- | --- |
| Linha ou seta | Adicione **Linha** pela biblioteca ou defina **Tipo › Linha**, **Seta** ou **Seta dupla** (o estilo predefinido **Divisória** dá uma linha cinza fina) e escolha uma **Direção**. Redimensione o componente para mudar o comprimento e o ângulo. |
| Conector com dois cotovelos | **Tipo › Conector em cotovelo** ou **Seta em cotovelo**; veja [Conectores](#connectors). |
| Uma caixa ligada a uma fileira de caixas | **Tipo › Conector em forquilha**; veja [Conectores](#connectors). |
| Círculo ou elipse | **Tipo › Elipse**. Para um círculo, dê ao componente a mesma largura e altura. |
| Painel ou cartão | **Tipo › Retângulo** ou **Retângulo arredondado**, ou o estilo predefinido **Fundo de cartão** ou **Bloco de título**. Coloque-o atrás dos gráficos com **Mover camada › Mover para o final**, na barra de ferramentas ou no menu do botão direito. |

## Conectores

Os conectores ligam caixas em árvores, fluxogramas e decomposições de métricas, como uma análise DuPont. São desenhados dentro da área do componente e não acompanham as caixas que ligam: posicione primeiro as caixas e depois dimensione o conector para caber entre elas.

O **Conector em cotovelo** e a **Seta em cotovelo** vão de um canto da área ao canto oposto, com dois cotovelos em ângulo reto:

| Configuração | Opções |
| --- | --- |
| **Percurso** | **Primeiro horizontal** (para o lado, para baixo, para o lado; comum em fluxogramas) ou **Primeiro vertical** (para baixo, para o lado, para baixo; comum em árvores) |
| **De / para** | **Do canto superior esquerdo ao inferior direito** ou **Do canto inferior esquerdo ao superior direito**: os dois cantos da área que o conector une |
| **Posição do cotovelo** | Onde fica o segmento do meio, 0–100%; padrão 50% |
| **Raio do cotovelo** | Arredonda os dois cotovelos; com 0, eles ficam retos |

O **Conector em forquilha** desenha um tronco que se divide em ramos a distâncias iguais. É a forma usual de ligar uma caixa superior a uma fileira de caixas inferiores com um só componente:

![Na tela, um conector em forquilha com quatro ramos para baixo e as configurações de Forma dele: Tipo Conector em forquilha, Direção dos ramos Baixo, Ramos 4, Posição do tronco 50, Posição da barra 50](./images/shape-fork-connector.png)

| Configuração | Opções |
| --- | --- |
| **Direção dos ramos** | **Baixo**, **Cima**, **Direita** ou **Esquerda**; o tronco fica do lado oposto |
| **Ramos** | 2–12. O primeiro e o último ficam nas duas pontas da área, e os demais, a distâncias iguais; por isso, dê ao componente a largura da distância entre as caixas inferiores das pontas |
| **Posição do tronco** | Onde o tronco encontra a barra, 0–100%; padrão 50% |
| **Posição da barra** | A que distância da ponta do tronco fica a barra, 0–100%; padrão 50% |

Se as caixas inferiores não estão a distâncias iguais, use várias linhas retas ou conectores em cotovelo. A espessura, a cor, o estilo da linha e as extremidades são definidos em **Preenchimento e linha**, como nas linhas retas. Os conectores saem no PDF e nas imagens como as outras formas. No layout automático para celular, são empilhados como qualquer componente; por isso, deixe as páginas de diagrama para o layout de desktop.

## Estilo → Preenchimento e linha

**Preenchimento**: Nenhum, Sólido (padrão) ou Gradiente, com **Cor de preenchimento** e **Cor final**. **Espessura da linha** (0 = sem contorno), **Cor da linha**, **Estilo da linha** (Contínua, Tracejada, Pontilhada), **Extremidades**, nas linhas (Reta, Arredondada, Quadrada), e **Sombra**.

## Estilo → Texto

Digite em **Texto** o que deve aparecer dentro da forma; ele quebra de linha dentro dela. Defina **Fonte**, **Alinhamento**, **Alinhamento vertical** e **Espaçamento interno**. **Inserir valor dinâmico** acrescenta ao fim do texto um valor como `{{filter.Region}}`. Veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/).

**Estilo › Efeitos** tem **Opacidade** e **Efeito ao passar o mouse**.

## Ações

- **Ação ao clicar** transforma a forma em botão: **Ir para relatório**, **Abrir link**, **Trocar aba**, **Redefinir filtros**, **Limpar filtros**, **Atualizar página**, **Exportar PDF**, **Tela cheia**, **Abrir análise de IA**.
- **Visibilidade** e, em **Eventos**, um **Script de clique**.
- Uma forma sem ação nem script deixa os cliques passarem para os componentes que estão embaixo; assim, um painel de fundo não bloqueia os gráficos que estão sobre ele.

Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).

## Converter formas antigas

Os componentes Rectangle, Line e Ellipse das versões anteriores continuam funcionando. Selecione um deles e clique em **Estilo › Forma › Converter em forma › Converter** para trocá-lo por uma Forma com a mesma posição, tamanho, estilo, ação de clique e visibilidade.

Veja também: [Elementos auxiliares](/documentation/Visualization/Assist-Components/)
