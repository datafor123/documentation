---
source: d12c6bbd97
title: Pesquisa e paginação
description: Filtre pelos membros que contêm, começam ou terminam com uma palavra-chave digitada, ou percorra os membros de um campo um a um.
---

# Pesquisa e paginação

![Busca com a palavra-chave zhou e Paginação em East China, ambas vinculadas a um gráfico Net Sales by City, que agora mostra Hangzhou e Suzhou](./images/search-paginate-linked.jpg)

## Busca

A **Busca** filtra os componentes vinculados pelos membros cujo nome de exibição atende à palavra-chave digitada por quem lê, por exemplo *Shang* para Shanghai.

1. Adicione **Componentes › Filtros › Busca**.
2. Em **Dados**, escolha o **Modelo de análise** e o **Campo de busca**, por exemplo **City**.
3. Em **Ações › Palavra-chave › Condição**, escolha como a palavra-chave é comparada (veja abaixo).
4. Em **Ações › Interações**, marque os **Componentes vinculados**. **Filtrar em cascata outros filtros** também está disponível aqui.

| Condição | Mantém os membros cujo nome | *ville* mantém |
| --- | --- | --- |
| **Contém** (padrão) | contém a palavra-chave em qualquer posição | Nashville, Villeneuve |
| **Não contém** | não a contém | todas as outras cidades |
| **Começa com** | começa com ela | Villeneuve |
| **Termina com** | termina com ela | Nashville |
| **É** | é exatamente a palavra-chave | nenhuma |

A comparação não diferencia maiúsculas de minúsculas, e os caracteres especiais valem como texto comum. Com **Várias palavras-chave** ativado, quem lê separa as palavras-chave com espaços ou uma barra (**Separador**), e **Correspondência** define se o membro precisa atender a **Todas** ou a **Qualquer** uma delas. Com **Não contém**, *Todas* retira os membros que contêm todas as palavras-chave, e *Qualquer*, os que contêm pelo menos uma.

Quem lê digita a palavra-chave e pressiona Enter ou clica no botão de busca. Com **Pesquisa automática** ativado, a busca roda enquanto a pessoa digita, depois de um breve **Atraso**. A palavra-chave é mantida quando outro filtro muda; **Limpar seleções**, na barra de ferramentas, a apaga.

## Paginação

A **Paginação** mostra um membro por vez, com as setas **‹** e **›**, por exemplo para passar de região em região durante uma apresentação.

1. Adicione **Componentes › Filtros › Paginação**.
2. Em **Dados**, escolha o **Modelo de análise**, o **Campo** e, se quiser, um membro **Padrão**.
3. Marque os **Componentes vinculados**.

Sem nada selecionado, o controle mostra **Todos**. No primeiro membro, **‹** volta para **Todos**; no último, **›** para ali e não recomeça. As setas também funcionam no modo de edição: elas definem o padrão, e o relatório passa a constar como alterado. A Paginação não tem o botão **Limpar seleções** nem padrões relativos.

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/)
