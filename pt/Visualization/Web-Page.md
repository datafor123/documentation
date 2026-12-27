---
source: 37f71c3dc1
title: Página web
description: Incorpore uma página web pela URL, passe parâmetros e valores de filtro no endereço e controle a atualização, as barras de rolagem e os cliques.
---

# Página web

A **Página web** (*Iframe* antes da versão 10.00) incorpora outra página ao relatório, como um serviço de mapas, um formulário ou um portal interno.

## Definir o endereço

1. Em **Componentes › Assistentes**, clique em **Página web** e depois na tela.
2. Em **Dados**, defina o endereço de uma destas três formas:
   - **URL personalizada**: digite a URL.
   - **Do repositório**: escolha um arquivo ou relatório do repositório.
   - **Modelo de análise** e **Campo de URL**: o endereço vem dos dados.
3. **Inserir valor dinâmico** acrescenta ao endereço um valor como `{{param.Region}}`; os valores são codificados para URL. Veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/).
4. **Acrescentar valores de filtro** (ativado por padrão) inclui no endereço as seleções dos filtros vinculados, no formato `field=value`.

![Aba Dados de uma Página web: URL personalizada com um valor dinâmico inserido, Do repositório, Inserir valor dinâmico e Acrescentar valores de filtro](../images/current/web-page-address.png)

A página é recarregada quando mudam os parâmetros ou filtros presentes no endereço. Só são usados endereços `http`, `https` e relativos.

## Estilo → Comportamento da página

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Atualização automática** | 0 (desligada) | Recarrega a página a cada 5–600 s no relatório. Não acontece enquanto a aba do navegador está em segundo plano. |
| **Barras de rolagem** | Automático | **Ocultas** retira as barras de rolagem da página. |
| **Permitir tela cheia** | Ativado nos componentes novos | Permite que a página incorporada passe para tela cheia. |
| **Clique através** | Desativado | Os cliques passam para os componentes que estão embaixo, por exemplo quando a página é só um fundo. |

## Ações

**Visibilidade** e **Eventos › Antes da alteração**, um script que pode mudar o endereço antes de a página carregar. Veja [Scripts de eventos e CSS personalizado](/documentation/Advanced/Event-Scripts-and-Custom-CSS/#events).

## Se a página continua em branco

Muitos sites não permitem ser incorporados ou exigem login próprio. Nesse caso, o navegador mostra a própria página de erro dentro da moldura; depois de 20 s sem carregar, o componente mostra *A página não carregou: o endereço pode ser inválido ou o site não permite ser incorporado*. Use então um botão com a ação de clique **Abrir link**.
