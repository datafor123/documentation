---
source: ae31e59250
title: Estilos de tabela
description: Dê a uma Tabela, Tabela dinâmica, Tabela hierárquica ou Tabela Pai-Filho uma aparência completa com um modelo de estilo, uma cor de destaque e uma densidade.
---

# Estilos de tabela

Um estilo de tabela define de uma vez o cabeçalho, as faixas, as linhas de grade, as cores de subtotais e totais e a altura das linhas. Ele existe em **Tabela**, **Tabela dinâmica**, **Tabela hierárquica** e **Tabela Pai-Filho**, em **Estilo › Estilo da tabela**.

![Grupo Estilo da tabela: modelo, Cor de destaque e Densidade](./images/table-style-group.png)

## Escolher um modelo

Clique no botão do modelo para abrir a galeria.

![A galeria de modelos](./images/table-style-picker.png)

| Grupo | Modelo | Aparência |
| --- | --- | --- |
| Claros | **Clássico** | A das tabelas anteriores à versão 10.00. |
| | **Minimalista** | Cabeçalho simples com uma linha na cor de destaque, só linhas horizontais. |
| | **Com faixas** | Cabeçalho com fundo suave e linhas alternadas também com fundo suave, sem linhas de grade. |
| | **Cabeçalho destacado** | Cabeçalho preenchido com a cor de destaque e texto branco, linhas horizontais. |
| | **Cabeçalho destacado com faixas** | Cabeçalho preenchido com a cor de destaque, linhas alternadas, linhas verticais. |
| | **Faixas de contraste** | Cabeçalho e total escuros, faixas fortes. |
| | **Grade** | Todas as linhas de grade, colunas de dimensão em cinza-claro. |
| | **Três linhas** | Estilo acadêmico: linhas só acima, abaixo e sob o cabeçalho. |
| Escuros | **Escuro**, **Escuro com destaque** | Fundo escuro no componente e texto claro. |
| Outros | **Sem estilo** | Transparente, só com o cabeçalho em negrito. |

A **Cor de destaque** colore o modelo: **Auto** usa a primeira cor do esquema de cores do relatório; você também pode escolher uma das oito cores prontas ou **Cor personalizada**. Clássico, Três linhas e Sem estilo não têm cor de destaque. Sobre os preenchimentos com a cor de destaque, o texto alterna entre branco e escuro para continuar legível.

A **Densidade** define a altura das linhas: **Compacta**, **Padrão** ou **Espaçosa** (22, 28 ou 36 px na maioria dos modelos).

## O modelo e as suas configurações

- Uma configuração que você muda na tabela, como a cor da fonte do cabeçalho, prevalece sobre o modelo. O controle mostra **↺** depois do nome; clique nele para voltar ao valor do modelo.
- Ao trocar de modelo, as configurações que você mudou são mantidas.
- **Restaurar estilo do modelo** apaga todas as mudanças de aparência. A formatação condicional, a largura das colunas e o alinhamento são mantidos.
- Os modelos nunca mudam o tamanho nem a família da fonte, a largura das colunas, o alinhamento ou a formatação condicional.

## Padrão da página

Uma tabela sem modelo próprio segue o modelo padrão do relatório, que aparece na galeria como **Padrão da página**.

- Os relatórios novos usam **Minimalista** como padrão da página. O primeiro item da galeria, **Padrão da página · Minimalista**, retira o modelo próprio da tabela.
- Os relatórios criados antes da versão 10.00 não têm padrão da página; por isso, as tabelas deles, inclusive as que você acrescentar depois, usam **Clássico**.

## Configurações relacionadas

Os modelos usam quatro configurações que você também pode mudar:

| Configuração | Onde |
| --- | --- |
| **Direção das linhas de grade**: Todas, Só horizontais, Só verticais, Nenhuma | Estilo → Grade |
| **Linhas superior e inferior** (0–4 px) | Estilo → Grade |
| **Linha abaixo do cabeçalho** (0–4 px) | Estilo → Cabeçalho |
| **Linha acima do total** (0–4 px) | Estilo → Total geral |

**Exportar como Excel** leva o estilo da tabela para a pasta de trabalho. Veja [Exportação](/documentation/Visualization/Export/).

Veja também: [Tabela](/documentation/Visualization/Table/) · [Tabela dinâmica](/documentation/Visualization/Pivot-Table/) · [Formatação condicional](/documentation/Visualization/Conditional-Colors/)
