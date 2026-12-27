---
source: a87486fdc4
title: Texto formatado
description: Escreva parágrafos formatados e listas e insira no texto valores atuais de medidas e valores dinâmicos.
---

# Texto formatado

O **Texto formatado** (*Text Box* antes da versão 10.00) contém parágrafos formatados, títulos, listas, links e valores que se atualizam, por exemplo *Net Sales neste ano: 5,09 mi (+8,2%)*.

## Editar

1. Em **Componentes › Assistentes**, clique em **Texto formatado** e depois na tela.
2. O primeiro clique seleciona o componente (você pode arrastá-lo, mesmo com o ponteiro sobre o texto). Para editar, clique de novo no texto ou clique duas vezes; o cursor vai para onde você clicou.
3. Use a barra de ferramentas acima do componente e clique fora para terminar.

Durante a edição, os atalhos da página, como Delete, as setas e Ctrl+C/V/Z, agem sobre o texto, não sobre o componente.

## Barra de ferramentas

A barra tem duas linhas: a primeira traz o estilo de parágrafo, a fonte, o tamanho, **Negrito**, **Itálico**, **Sublinhado** e **Tachado**; a segunda, as cores, o link, o alinhamento, as listas, o recuo, a divisória, **Limpar formatação** e os botões de valores.

| Grupo | Botões |
| --- | --- |
| Parágrafo | **Estilo de parágrafo** (Normal, Título 1–3), alinhamento, listas com marcadores e numeradas, **Aumentar recuo** / **Diminuir recuo**, **Divisória** |
| Caracteres | Fonte e tamanho, **Negrito**, **Itálico**, **Sublinhado**, **Tachado**, **Cor do texto**, **Realçar**, **Limpar formatação** |
| Links | **Link**: endereços `http`, `https`, `mailto` e do próprio site, com a opção **Abrir em nova janela** |
| Valores | **Inserir valor dinâmico** (data, usuário, nome do relatório, parâmetro, seleção de um filtro), **Inserir bloco de valor** (o valor atual de uma medida) |

**Cor do texto** e **Realçar** guardam a última cor: clique na parte esquerda do botão para aplicá-la de novo.

![A barra de edição acima de um Texto formatado com um bloco de valor que mostra o total de Net Sales](./images/rich-text-toolbar.png)

## Blocos de valor

**Inserir bloco de valor** acrescenta ao texto o valor de uma medida calculado por uma consulta, por exemplo o total de Net Sales com os filtros atuais. Escolha a medida nas configurações do bloco. Com **Igual ao texto** (ativado nos blocos novos), ele assume a fonte, o tamanho e a cor do parágrafo. Um bloco vazio mostra *Escolher dados* no editor e nada no relatório.

Ao copiar um componente Texto formatado, os blocos de valor vão junto; ao copiar um trecho do texto, os valores vão como estão na tela.

## Estilo

- **Texto padrão**: **Fonte padrão** (13 px), **Altura da linha** (1,4), **Alinhamento vertical**, **Transbordamento** (**Mostrar fora**, **Barras de rolagem**, **Cortar**).
- **Efeitos**: fundo, borda, espaçamento interno (padrão 5 px), opacidade, efeito ao passar o mouse.

Quando você cola um texto do Word ou de uma página web, as cores, os tamanhos, as fontes, o negrito, o itálico, o sublinhado e o tachado dos parágrafos são mantidos; as tabelas viram um parágrafo por linha.

## Ações

Só **Visibilidade**. O Texto formatado não tem ação de clique: insira um **Link** no texto. Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).

Para rótulos de um só estilo, [Texto](/documentation/Visualization/Text/) é mais simples.
