---
source: 7af69de1c9
title: Elementos auxiliares
description: Texto, imagens, ícones, formas, botões, páginas web, insight de IA e abas, o que eles têm em comum e como se chamavam nas versões anteriores.
---

# Elementos auxiliares

Os elementos auxiliares dão ao relatório títulos, explicações, decoração e navegação. Eles não precisam de um modelo de dados, com duas exceções: os blocos de valor do Texto formatado, que consultam uma medida, e a Página web, quando você a vincula a dados.

![A seção Assistentes da biblioteca de componentes](./images/assists-palette.png)

| Componente | Para que serve | Tamanho padrão (px) |
| --- | --- | --- |
| [Texto](/documentation/Visualization/Text/) | Títulos e textos curtos, com valores dinâmicos | 240 × 60 |
| [Texto formatado](/documentation/Visualization/TextBox/) | Parágrafos formatados, listas e valores atuais de medidas | 200 × 200 |
| [Imagem](/documentation/Visualization/Image/) | Logotipos e imagens fixas | 240 × 160 |
| [Ícone](/documentation/Visualization/Icon/) | Ícones de fonte ou um SVG enviado por você | 64 × 64 |
| [Forma](/documentation/Visualization/Shapes/) | Retângulos, linhas, setas, balões e outras formas, com texto | 160 × 100 |
| [Linha](/documentation/Visualization/Shapes/#connectors) | Uma Forma que começa como linha horizontal; mude o tipo para ter uma seta, um conector em cotovelo ou um conector em forquilha | 200 × 12 |
| [Botão de ação](/documentation/Visualization/Action-Button/) | Navegação e ações, como redefinir filtros | 120 × 36 |
| [Página web](/documentation/Visualization/Web-Page/) | Uma página web incorporada | 480 × 300 |
| [Insight de IA](/documentation/AI-Agent/Insight-Component/) | Uma leitura automática dos dados, aberta com um clique | 400 × 240 |
| [Abas](/documentation/Visualization/Multi-Tabbed-Page/) | Grupos de conteúdo em uma mesma página | 200 × 200 |

## O que eles têm em comum

- **Estilo › Efeitos**: fundo (**Sólido** ou **Gradiente**, com cor inicial, cor final e ângulo), borda, raio dos cantos, sombra, **Espaçamento interno**, **Opacidade** (do conteúdo, não do fundo) e **Efeito ao passar o mouse** (**Nenhum**, **Clarear**, **Elevar (sombra)**). As Formas têm só Opacidade e Efeito ao passar o mouse; o Botão de ação e as Abas têm configurações de estilo próprias.
- **Ações › Ação ao clicar** (Imagem, Ícone e Forma): ir para um relatório, abrir um link, trocar de aba, redefinir ou limpar filtros e outras ações. Texto e Texto formatado não têm ação de clique; no Texto formatado, insira um link. Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).
- **Ações › Visibilidade**: mostrar o componente sempre, nunca no relatório ou só para certos valores de parâmetro, usuários ou funções.
- **Valores dinâmicos**, como `{{param.Region}}` ou `{{date}}`, em Texto, no texto da Forma, em Texto formatado, na URL da Imagem e no endereço da Página web. Veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/).

## Nomes nas versões anteriores

| Antes da versão 10.00 | Agora |
| --- | --- |
| Text Box | **Texto formatado** |
| Image file | **Imagem** |
| Font icon, SVG | **Ícone** |
| Rectangle, Line, Ellipse | **Forma** |
| Image Button | **Botão de ação** (sem dados vinculados); se estava vinculado a um campo do modelo, continua como **Botão de dados (antigo)** |
| Iframe | **Página web** |
| Insight | **Insight de IA** |
| Image (em Gráficos) | **Imagem dinâmica** (Gráficos → Outros) |

Os componentes Rectangle, Line, Ellipse e SVG e os botões de dados antigos continuam funcionando nos relatórios que já os têm, mas não estão mais na biblioteca (o bloco **Linha** agora cria uma Forma). Para converter um Rectangle, Line ou Ellipse, use **Estilo › Forma › Converter em forma**; para um botão de dados sem dados vinculados, **Estilo › Conteúdo › Converter em botão de ação**.
