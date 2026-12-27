---
source: b0888b642f
title: Texto
description: Adicione títulos e textos curtos em um só estilo, insira valores que se atualizam, como a região selecionada ou a data de hoje, e faça um aviso rolar em um monitor de parede.
---

# Texto

**Texto** mostra um título, um rótulo ou uma observação em um só estilo. Para misturar formatações ou incluir listas e valores de medidas no texto, use [Texto formatado](/documentation/Visualization/TextBox/).

## Adicionar e editar

1. Em **Componentes › Assistentes**, clique em **Texto** e depois na tela.
2. Selecione o componente e clique duas vezes nele para digitar. Um Texto vazio mostra *Digite o texto aqui* no editor.
3. Clique fora para terminar.

## Estilo → Conteúdo

| Configuração | Opções |
| --- | --- |
| **Alinhamento**, **Alinhamento vertical** | À esquerda / ao centro / à direita; Topo / Meio / Base |
| **Fonte**, **Decoração** | Fonte, tamanho, cor, negrito, itálico; Nenhuma / Sublinhado / Riscado |
| **Altura da linha**, **Espaçamento entre letras** | 1–3 (padrão 1,4); 0–10 px |
| **Quebrar texto** | Ativado nos componentes Texto novos; nos relatórios antigos, o texto não quebra de linha |
| **Excesso** | **Barra de rolagem** (padrão), **Cortar**, **Reticências** |
| **Inserir valor dinâmico** | Data de hoje, Usuário atual, Nome do relatório, o valor de um parâmetro do relatório ou a seleção de um filtro |

![Inserir valor dinâmico](./images/text-dynamic-values.png)

O valor entra onde estava o cursor, como um marcador do tipo `{{filter.Region}}` ou `{{date:YYYY-MM-DD}}`. Quem lê vê o valor atual, que acompanha as mudanças de filtros e parâmetros. Veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/).

**Estilo › Efeitos** define o fundo (sólido ou gradiente), a borda, o espaçamento interno (padrão 5 px), a opacidade e o efeito ao passar o mouse.

## Texto rolante

**Ações › Reprodução › Texto rolante** faz o texto passar sem parar, por exemplo um aviso na parte de baixo de um monitor de parede. Vem desativado por padrão.

| Configuração | Padrão | Opções |
| --- | --- | --- |
| **Direção** | **Para a esquerda** | **Para a esquerda** passa o texto em uma só linha, mesmo que ele seja curto. **Para cima** é para textos de várias linhas e só se move quando o texto é mais alto que o componente. |
| **Velocidade** | **Média** | **Lenta**, **Média**, **Rápida**. A velocidade acompanha o tamanho da fonte; assim, um texto grande em um monitor de parede se lê no mesmo ritmo que um pequeno. |

<div align="left"><img src="./images/text-scrolling-settings.png" alt="Aba Ações de um texto com o grupo Reprodução aberto: Texto rolante ativado, Direção Para a esquerda, Velocidade Média" width="280" /></div>

Os valores dinâmicos funcionam no texto rolante: `Data as of {{date:YYYY-MM-DD}} · Region: {{filter.Region}}`. No editor, o texto fica parado; use **Visualizar** para vê-lo em movimento. Ele pausa enquanto o ponteiro está sobre ele. Veja [Criar um painel de parede](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Ações

**Visibilidade**: mostra o texto só para certos valores de parâmetro, usuários ou funções. O Texto não tem ação de clique; para um texto clicável, use um link em [Texto formatado](/documentation/Visualization/TextBox/) ou um [Botão de ação](/documentation/Visualization/Action-Button/).

Veja [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).

O texto aparece como foi escrito: o HTML contido nele não é executado.
