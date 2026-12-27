---
source: 2c2a285512
title: Imagem dinâmica
description: Mostre uma imagem cuja URL ou cujos dados em Base64 vêm de um campo do modelo, com nome, tipo de preenchimento e opacidade.
---

# Imagem dinâmica

Este componente mostra imagens cujo endereço vem do modelo de análise, por exemplo a foto de um produto, que muda conforme o produto selecionado. Para um logotipo ou uma ilustração fixa, use **Assistentes › Imagem**.

## Definir a imagem e o nome

1. Adicione **Componentes › Gráficos › Outros › Imagem dinâmica** (240 × 160 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha em **Campo de imagem** o campo que contém a imagem. Ele aceita a URL de uma imagem (`https://…`, `//…` ou um caminho no servidor do Datafor) ou a imagem codificada em Base64 e escrita como data URI, por exemplo `data:image/png;base64,iVBORw0…`.
3. Ponha em **Nome** o texto que identifica a imagem, como Product Name.
4. Em **Filtros**, chegue ao resultado que quer mostrar, ou configure um filtro do relatório para controlar o componente.
5. Antes de cuidar do estilo, confira se a imagem que volta é mesmo a do nome que volta.

Use endereços que as pessoas que abrem o relatório consigam acessar. Um caminho que só funciona no computador de quem o criou não serve como origem de imagens de um relatório.

## Configurar a apresentação

**Estilo › Configurações** tem duas opções:

| Opção | Escolhas | Padrão |
| --- | --- | --- |
| **Tipo de preenchimento** | **Automático** encaixa a imagem inteira no componente e mantém as proporções; **Original** a mostra no próprio tamanho; **Esticado** preenche o componente e pode distorcer a imagem. | **Automático** |
| **Opacidade** | 0–100%. | 100% |

Com **Automático**, ajuste o componente às proporções da imagem para não sobrarem margens vazias. Use **Dados vazios** para deixar claro quando não há resultado.

O componente mostra só a imagem da **primeira linha**. Quando for o leitor quem escolhe a imagem, filtre um único membro, por exemplo com um Menu suspenso de Product.

## Mensagens e imagens que não aparecem

Duas mensagens separam as causas. *“{value}” não é um endereço de imagem. Escolha um campo que contenha URLs de imagens* indica que o campo contém outra coisa. *Falha ao carregar a imagem* indica que o endereço está certo, mas o navegador não consegue carregá-la (falta de acesso, link expirado). Uma consulta vazia mostra a mensagem de falta de dados. Se a imagem estiver certa e o nome não, examine o relacionamento no modelo e a granularidade dos campos.

Para que o leitor possa selecionar, veja [componentes vinculados](/documentation/Visualization/Filter-Subscriptions/). Deixe visível um nome ou uma legenda, para que se saiba de que item se trata mesmo quando a imagem não carrega.
