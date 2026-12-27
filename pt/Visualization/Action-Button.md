---
source: 005935071a
title: Botão de ação
description: Adicione um botão que abre um relatório, troca de aba, redefine filtros ou executa outra ação, com estados e ícone próprios e regras de desativação e de visibilidade.
---

# Botão de ação

O **Botão de ação** faz uma única coisa ao ser clicado: abrir uma página de relatório ou um link, trocar de aba, redefinir filtros, exportar a página e outras ações. Ele não precisa de dados. O antigo *Image Button*, que era vinculado a dados, agora se chama [Botão de dados (antigo)](#data-button-legacy).

## Adicionar um botão

1. Em **Componentes › Assistentes**, clique em **Botão de ação** e depois na tela. O botão novo mede 120 × 36 px e traz o texto *Botão*.
2. Em **Estilo › Conteúdo**, defina o **Texto do botão**, a fonte e, se quiser, um ícone.
3. Em **Ações › Ação ao clicar**, escolha a ação e preencha as configurações dela.
4. Clique no botão para testar. O teste funciona também no editor, onde páginas de relatório e links abrem em uma nova aba; já **Redefinir filtros** e **Limpar filtros** só funcionam em **Visualizar** ou com o relatório aberto.

![Estilo → Conteúdo de um Botão de ação](./images/button-content.png)

## Estilo

| Grupo | Configurações |
| --- | --- |
| **Conteúdo** | **Texto do botão** com **Inserir valor dinâmico** (`{{filter.Region}}`, `{{param.Year}}`, `{{date}}`, `{{user.name}}`; veja [Valores dinâmicos](/documentation/Visualization/Dynamic-Values/)), **Fonte**, **Mostrar ícone**, **Ícone** (da biblioteca de ícones), **Posição do ícone** (Esquerda, Direita, Acima, Abaixo), **Tamanho do ícone** |
| **Aparência** | **Tipo de estilo**: **Preenchido**, **Contorno**, **Texto** ou **Imagem**. A **Cor principal** é a do preenchimento ou, nos tipos Contorno e Texto, a do texto e da borda; os botões novos usam a primeira cor da paleta do relatório. Com **Cores automáticas** ativado, as cores dos estados ao passar, pressionado e desabilitado derivam dela. Desative para definir **Fundo**, **Cor do texto** e **Borda** em cada **Estado**: Padrão, Ao passar, Pressionado, Desabilitado. O tipo Imagem acrescenta **Imagem do botão** (arquivo, ajuste, opacidade), **Mostrar texto** e **Deslocamento X do texto** / **Deslocamento Y do texto**. |
| **Efeitos** | Fundo, borda, raio dos cantos, sombra, Opacidade, Efeito ao passar o mouse |

## Ações

| Grupo | Configurações |
| --- | --- |
| **Ação ao clicar** | Nenhuma, Ir para relatório, Abrir link, Trocar aba, Redefinir filtros, Limpar filtros, Atualizar página, Exportar PDF, Tela cheia, Abrir análise de IA |
| **Condição de desativação** | **Nunca**, **Por parâmetro do relatório** |
| **Visibilidade** | Sempre, Oculto na pré-visualização, por parâmetro do relatório, por usuário ou por função |
| **Script personalizado** | **Executar script ao clicar**: o script roda no clique; retorne `false` para cancelar a ação |

![A lista Ação ao clicar de um Botão de ação](./images/button-click-action-list.png)

Cada ação e cada regra está descrita em [Ações de clique e visibilidade](/documentation/Visualization/Click-Actions-and-Visibility/).

## Passar filtros ao relatório de destino

**Ir para relatório › Configurações de salto** abre a página de destino já com as seleções atuais dos filtros da página e com os parâmetros do relatório:

- **Passar filtros**: a coluna da esquerda lista os filtros da página. Selecione um para ver, em cada modelo de análise do relatório de destino, o campo que recebe o valor. As caixas já vêm preenchidas com o mesmo campo; se o destino usa o mesmo modelo de análise, não é preciso associar nada. Para outro modelo, escolha o campo você mesmo. Para não passar o filtro, limpe todas as caixas. A janela funciona como a do [drill-through](/documentation/Analysis/Drill-through/#pass-filters).
- **Passar parâmetros do relatório** (ativado por padrão): os valores atuais dos parâmetros vão para os parâmetros de mesmo nome no relatório de destino.
- Também são passados os membros que o leitor selecionou em um gráfico da página (filtro cruzado, por exemplo ao clicar em uma coluna). Assim, o botão leva o valor pelo qual a página está filtrada naquele momento. Os campos de gráficos aparecem com a indicação **(vinculação)** e podem ser associados ou deixados de fora do mesmo jeito; os níveis de detalhamento não são passados.
- Os filtros de data passam o início e o fim. Não são passados os filtros de árvore hierárquica com vários caminhos selecionados, os intervalos numéricos nem as expressões de filtro avançado.

## Botão de dados (antigo)

Os botões que versões anteriores vinculavam a um campo do modelo de análise continuam funcionando como **Botão de dados (antigo)**: o texto mostra o primeiro valor do campo, e esse valor pode ser associado a uma imagem e é passado ao relatório de destino pelas configurações de drill-through do campo. O botão antigo não está mais na biblioteca de componentes. Se ele não tem dados vinculados, **Estilo › Conteúdo › Converter em botão de ação** o transforma no componente novo, com o mesmo estilo e as mesmas ações. Para mostrar um valor do modelo em um bloco clicável, use um **Campo de dimensão** (Gráficos → Cartões e KPI) com drill-through.
