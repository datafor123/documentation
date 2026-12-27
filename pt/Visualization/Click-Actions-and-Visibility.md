---
source: 9d31e9804d
title: Ações de clique e visibilidade
description: Faça imagens, ícones, formas e botões executarem uma ação ao serem clicados e mostre ou oculte componentes conforme um parâmetro, o usuário ou a função.
---

# Ações de clique e visibilidade

## Ações de clique

Imagem, Ícone e Forma têm **Ações › Ação ao clicar › Ao clicar** (Texto e Texto formatado não têm). No Botão de ação, as mesmas ações, com os mesmos nomes, ficam em **Ações › Ação ao clicar › Ao clicar**.

| Ação | O que faz | Configurações |
| --- | --- | --- |
| **Ir para relatório** | Abre outra página de relatório | **Configurações de salto**: a página de destino, a forma de abrir (aba atual, nova aba, pop-up no ponto do clique, pop-up), **Passar filtros**, com o campo de destino de cada filtro da página, e **Passar parâmetros do relatório** |
| **Abrir link** | Abre um endereço web | **URL do link**, **Abrir em**: Janela atual, Nova janela (padrão), Pop-up no ponto do clique, Pop-up |
| **Trocar aba** | Mostra uma aba de um componente Abas | **Componente de abas**, **Trocar para** |
| **Redefinir filtros** | Devolve todos os filtros ao valor que tinham quando o relatório abriu | – |
| **Limpar filtros** | Passa para Todos os filtros que podem ser limpos | – |
| **Atualizar página** | Refaz a consulta de todos os componentes de dados, sem recarregar a página | – |
| **Exportar PDF** | Exporta a página | – |
| **Tela cheia** | Mostra a página em tela cheia; outro clique sai | – |
| **Abrir análise de IA** | Abre uma leitura dos dados feita pela IA | **Escopo da análise**: Página inteira, Guia atual, Componentes escolhidos |

![A lista Ação ao clicar de um Botão de ação](./images/button-click-action-list.png)

- As ações funcionam no relatório (em **Visualizar** e no modo de visualização). No editor, o clique seleciona o componente. A exceção é o Botão de ação, que também executa a ação no editor: páginas de relatório e links abrem ali em uma nova aba, mas Redefinir filtros e Limpar filtros só funcionam no relatório.
- **Ir para relatório** passa ao relatório de destino as seleções atuais dos filtros da página. Cada filtro vai para o mesmo campo do destino; por isso, um destino com o mesmo modelo de análise não exige associação. Para outro modelo, escolha em **Passar filtros** o campo de destino de cada filtro. Para não passar um filtro, limpe a caixa. **Passar parâmetros do relatório** envia os parâmetros aos de mesmo nome no destino. Os filtros de data passam o início e o fim. Não são passados os filtros de árvore hierárquica com vários caminhos selecionados, os intervalos numéricos nem as expressões de filtro avançado.
- O ponteiro só vira uma mão quando a ação está completa, por exemplo **Abrir link** com uma URL.
- Links, campos de entrada e botões dentro do componente continuam se comportando como sempre.
- Uma Forma sem ação deixa o clique passar para os componentes que estão embaixo e, por isso, serve de painel de fundo.

**Redefinir filtros** e **Limpar filtros** funcionam como no [Botão de filtros](/documentation/Visualization/Filter-Button/).

## Visibilidade

**Ações › Visibilidade › Mostrar** existe em Texto, Texto formatado, Imagem, Ícone, Forma, Botão de ação, Página web e Insight de IA.

![Visibilidade por parâmetro do relatório](./images/visibility-group.png)

| Mostrar | Quando o componente aparece |
| --- | --- |
| **Sempre** (padrão) | Sempre |
| **Oculto na pré-visualização** | Só no editor, para recados a outros autores |
| **Por parâmetro do relatório** | Quando o **Parâmetro do relatório** atende à **Condição** com os **Valores** |
| **Pelo usuário atual** | Para os usuários que você listar |
| **Pela função atual** | Para as funções que você listar |

**Condição**: **É um de**, **Não é nenhum de**, **Está vazio**, **Não está vazio**. Uma regra incompleta não tem efeito. O valor do parâmetro vem, nesta ordem, de um filtro vinculado a ele, da URL ou do valor padrão do parâmetro; quando ele muda, os componentes aparecem ou somem.

No editor, os componentes ocultos ficam semitransparentes e recebem a marca *Oculto na pré-visualização* ou *Condicional*.

![No editor, um Texto definido como Oculto na pré-visualização e um Botão de ação com regra por parâmetro, marcado como Condicional](./images/visibility-marks.png)

A visibilidade é um recurso de layout, não de segurança: um componente oculto continua fazendo parte do relatório. Para controlar o acesso aos dados, use permissões e segurança em nível de linha.

## Desativar um Botão de ação

O Botão de ação tem ainda **Ações › Condição de desativação › Desativar**: **Nunca** (padrão) ou **Por parâmetro do relatório**. Um botão desativado aparece com o estilo do estado desabilitado e não faz nada. No Botão de dados (antigo), continua existindo **Quando não há dados**, para botões vinculados a um campo cuja consulta não retorna nada.

Veja também: [Elementos auxiliares](/documentation/Visualization/Assist-Components/) · [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/) · [Abas](/documentation/Visualization/Multi-Tabbed-Page/)
