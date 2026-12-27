---
source: 07e8966e2a
title: Imagem
description: Adicione um logotipo ou uma imagem de um arquivo ou de uma URL, escolha como a imagem se ajusta à moldura e faça com que ela responda a cliques.
---

# Imagem

O componente **Imagem** mostra uma imagem fixa, como um logotipo. Para mostrar imagens que vêm dos dados da consulta, por exemplo a foto do produto de cada linha, use **Imagem dinâmica**, em **Gráficos › Outros**.

## Adicionar uma imagem

1. Em **Componentes › Assistentes**, clique em **Imagem** e depois na tela.
2. Em **Dados › Arquivo de imagem**, escolha a **Origem da imagem**:
   - **Carregar › Selecionar arquivo**: a imagem é salva dentro do relatório. Arquivos grandes deixam o relatório maior.
   - **URL › URL da imagem**: um endereço `http` ou `https`, carregado toda vez que o relatório abre. Ele pode conter [valores dinâmicos](/documentation/Visualization/Dynamic-Values/), por exemplo `https://cdn.example.com/logos/{{param.Brand}}.png`.
3. Configure **Estilo › Imagem**.

![Um componente Imagem com Origem da imagem em URL e uma URL da imagem](../images/current/image-url-source.png)

## Estilo → Imagem

| Configuração | Opções |
| --- | --- |
| **Ajuste** | **Tamanho original**, **Ajustar (imagem inteira)** (padrão nas imagens novas), **Esticar**, **Preencher (cortar bordas)**, **Lado a lado** |
| **Posição** | Onde a imagem fica quando não preenche a moldura (nove posições) |
| **Recortar na borda** | Corta o que passa da moldura e arredonda a imagem com o raio dos cantos. Ativado nas imagens novas. |
| **Texto alternativo** | Texto para leitores de tela |

**Estilo › Borda** define a moldura, o raio dos cantos, o fundo e os efeitos. Se uma URL não pode ser carregada, o componente mostra *Erro ao carregar*; verifique se quem lê o relatório consegue acessar o endereço.

## Ações

**Ação ao clicar** (por exemplo **Ir para relatório** ou **Trocar aba**), **Visibilidade** e um script de clique em **Eventos**. Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).
