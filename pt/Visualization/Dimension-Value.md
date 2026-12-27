---
source: 8686e5e36c
title: Campo de dimensão
description: Mostre em texto o valor atual de uma dimensão, como a região selecionada; quando há mais de um valor, o componente lista até três.
---

# Campo de dimensão

Este componente mostra em texto o valor de uma dimensão, como a região, a loja ou o produto selecionado, e deixa claro o contexto do relatório. Ele só exibe dados: não é um controle para escolher um filtro.

## Mostrar a região selecionada

1. Adicione **Componentes › Gráficos › Cartões e KPI › Campo de dimensão** à tela. O componente novo mede 200 × 100 px e vem com o título oculto.
2. Escolha um modelo no alto do painel **Modelo de análise** e ponha Region em **Campo**.
3. Para um rótulo de contexto fixo, limite **Filtros** a uma única região. Para que ele acompanhe a escolha do leitor, configure a interação dos filtros do relatório de modo que o componente receba a seleção desejada.
4. Antes de cuidar do estilo, veja o resultado com um membro, com vários e com nenhum.

| Caixa | O que recebe |
| --- | --- |
| **Campo** | Um campo de dimensão. |
| **Eixo de tempo** | Campo de data opcional, para um filtro **Data** da página que filtre pelo eixo de tempo; veja [Data](/documentation/Visualization/Datepicker/). |
| **Filtros** | Filtros do componente. |

Para um rótulo que acompanha a seleção, use o mesmo campo de negócio do filtro que o controla. Nomes de exibição iguais não bastam se os campos forem de hierarquias ou modelos diferentes. Veja [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/).

## O que aparece

| Resultado | Exibição |
| --- | --- |
| Um membro | O nome do membro. |
| Dois ou três membros | Os nomes separados por vírgulas, por exemplo *North China, East China*. |
| Mais de três membros | Os três primeiros nomes seguidos de “…”, por exemplo *North China, East China, South China…*. O total de membros não aparece. |
| Nenhuma linha | A mensagem de falta de dados; veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). |

Com **Listar vários valores** desativado, só aparece o primeiro membro, seja qual for o número de resultados.

Ao passar o mouse sobre o texto, aparecem os nomes listados. Os nomes são exibidos como texto simples, mesmo que contenham HTML. Quando o componente aplica o filtro cruzado a outros ou leva a outra página, ele passa só o primeiro membro.

![Campo de dimensão no modo de visualização, com Region e sem filtro: as três primeiras regiões seguidas de …](../images/current/dimension-field-multi.jpg)

## Formatar conforme o espaço

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Título › Mostrar** | Mostra um texto acima do valor, como *Selected region*. | Desativado nos componentes novos, ativado nos relatórios mais antigos |
| **Medida › Fonte** | Tamanho, cor, negrito e itálico do valor. | 28 px |
| **Medida › Alinhamento** | Alinhamento horizontal. | Esquerda |
| **Medida › Quebra automática de texto** | Quebra os nomes longos em várias linhas. | Ativado |
| **Medida › Listar vários valores** | Lista os três primeiros membros quando há vários. Desativado: mostra só o primeiro. | Ativado; desativado nos relatórios anteriores à versão 10.00, que mostravam só o primeiro membro |
| **Dados vazios** | A mensagem para quando nenhuma linha atende aos filtros. | Configuração da página |

Reserve largura suficiente para nomes longos de produtos e lojas. Não monte o relatório como se houvesse sempre um único valor, a menos que os filtros garantam isso. Também não use o nome de uma região como texto de dados vazios: pareceria que há um filtro ativo quando nenhum dado foi encontrado.

## Quando o texto está errado

Um rótulo que muda enquanto os gráficos ligados a ele continuam iguais engana os leitores. Quando o filtro que os controla muda, o texto e os gráficos precisam se atualizar juntos: confira as interações de todos os componentes de destino.

Se o componente mostrar vários valores ou terminar em “…”, restrinja os filtros dele, ou a seleção que o controla, a um só membro. Se mostrar um valor inesperado, verifique o modelo, o campo exato e as vinculações dos filtros. Para um título fixo ou uma frase montada com valores dinâmicos, use **Assistentes › Texto**.
