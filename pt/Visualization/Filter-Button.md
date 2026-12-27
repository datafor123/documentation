---
source: ad709dcad1
title: Botão de filtros
description: Dê a quem lê um botão para redefinir ou limpar todos os filtros, ou para aplicar várias mudanças de filtro de uma vez.
---

# Botão de filtros

O **Botão de filtros** age sobre todos os filtros da página ao mesmo tempo. Escolha o que ele faz em **Estilo › Botão › Ação**:

| Ação | Texto padrão | Efeito |
| --- | --- | --- |
| **Redefinir** | Redefinir filtros | Devolve cada filtro ao valor que tinha quando a página abriu (inclusive os valores passados na URL) e limpa o filtro cruzado entre gráficos. Os detalhamentos são mantidos. |
| **Limpar** | Limpar filtros | Passa para **Todos** cada filtro que pode ser limpo. Seleções únicas obrigatórias e componentes Data voltam ao valor padrão. |
| **Aplicar** | Aplicar | Coloca a página no modo de aplicação sob demanda: quem lê muda vários filtros, e os gráficos fazem uma única consulta, no clique em **Aplicar**. |

![Configurações de Estilo do Botão de filtros com Ação definida como Aplicar](./images/filter-button-style.png)

O botão tem também **Texto do botão**, **Fonte**, **Cor de fundo**, **Cor da borda** e **Raio dos cantos**. Ele só funciona com o relatório aberto ou em visualização; no modo de edição, fica esmaecido, com a dica *Disponível ao abrir ou visualizar o relatório*. Também fica esmaecido quando não há nada a fazer, por exemplo *Todos os filtros estão com o valor inicial; nada a redefinir*.

## Modo de aplicação sob demanda

Ponha na página um Botão de filtros com **Ação › Aplicar** quando as consultas são pesadas ou quando quem lê costuma mudar vários filtros juntos.

1. Adicione **Componentes › Filtros › Botão de filtros** e defina **Ação › Aplicar**.
2. Salve e abra o relatório.
3. Mude um ou mais filtros. Os gráficos ainda não se atualizam; cada filtro alterado mostra um selo laranja de relógio, e o botão fica ativo: *Os filtros foram alterados. Clique para atualizar os visuais*.
4. Clique em **Aplicar**. Cada componente afetado faz uma consulta.

![Dois filtros alterados: selos de relógio nos filtros, gráficos ainda não atualizados e Aplicar ativo](./images/filter-button-apply-pending.png)

![Depois de Aplicar, os gráficos mostram só East China e Online](./images/filter-button-applied.png)

Enquanto há mudanças pendentes:

- Os filtros que dependem em cascata de um filtro alterado continuam atualizando a própria lista de membros.
- O filtro cruzado por clique em um gráfico, o detalhamento, a paginação e a troca de abas continuam imediatos e usam os valores de filtro aplicados por último.
- Os botões **Redefinir** e **Limpar** da mesma página também aplicam as mudanças pendentes; **Atualizar**, na barra do relatório, as descarta.
- Se um filtro é mudado e volta ao valor anterior, não há nada a aplicar.

Para voltar à filtragem imediata, exclua o botão Aplicar.

## Observações

- Só os componentes de filtro são afetados. Um filtro vinculado a um parâmetro também é redefinido e limpo, e grava o valor de volta no parâmetro, de modo que as fórmulas e os outros controles desse parâmetro acompanham a mudança; ele vale na hora, sem esperar por **Aplicar**. Os controladores de parâmetro de relatórios antigos não são afetados de forma alguma.
- **Redefinir** não limpa o cache do servidor; **Atualizar**, na barra do relatório, limpa.

Veja também: [Filtros](/documentation/Visualization/Filters/)
