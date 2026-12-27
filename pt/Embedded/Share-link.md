---
source: 2fe50f8076
title: Link de compartilhamento
description: Crie links que abrem um painel ou relatório paginado sem login, somente leitura ou editável, com data de validade e barra de ferramentas opcional.
---

# Link de compartilhamento

Um link de compartilhamento abre um painel ou um relatório paginado para qualquer pessoa que tenha o link, sem login no Datafor. Use-o para enviar um relatório a quem não tem conta no Datafor ou para incorporá-lo no `iframe` de outro site.

::: warning O link roda em seu nome
Tudo o que é aberto por um link de compartilhamento roda em nome de quem o criou. As pessoas veem os dados que **você** pode ver: a segurança em nível de linha e as permissões delas não valem, e qualquer um que receba o link vê os mesmos dados. Com um link **Editável**, qualquer pessoa que o tenha pode alterar o relatório e salvar as mudanças no original. Só compartilhe relatórios e dados que todos os possíveis destinatários possam ver, defina uma data de validade e desative os links de que não precisa mais.

A sua identidade serve só para o que a visualização do relatório compartilhado exige: as páginas dele, os dados e metadados do modelo e os relatórios que ele abre por drill-through ou navegação ou que incorpora. O link não permite navegar por outros arquivos, alterá-los nem excluí-los em seu nome, e um link **Editável** só consegue salvar o relatório compartilhado.
:::

## Usar o endereço público

Copie os links enquanto usa o Datafor pelo endereço que os destinatários vão usar, por exemplo `https://bi.example.com/datafor/`, não por `localhost` nem por um nome de host interno. Um link copiado em `http://localhost:28080/datafor/` só funciona no próprio servidor. Informe também esse endereço em **URL do site**, em **Configurações › Acesso e integração › Endereço do site** (veja [Endereço do site](/documentation/System/Site-Address/)).

Um link tem esta forma:

```text
https://bi.example.com/datafor/plugin/datafor/api/share/open?shareid=<id>
```

## Criar um link de compartilhamento

1. Abra o relatório e clique em **Compartilhar** na barra de ferramentas. Em um relatório paginado, use **Compartilhar** na barra de ferramentas do visualizador.

   <div align="left"><img src="./images/report-toolbar-share.png" alt="Barra de ferramentas do relatório com o botão Compartilhar em destaque e a dica dele" width="470px" /></div>

2. Em **Links de compartilhamento**, defina as opções do próximo link:

   | Configuração | Opções |
   | --- | --- |
   | **Expira em** | **Sem validade**, ou **Até** uma data e hora a partir da qual o link deixa de funcionar. |
   | **Permissão** | Só em painéis. **Somente leitura**: os destinatários podem ver o relatório. **Editável**: podem também editá-lo e salvar as mudanças no original; só aparece se você pode editar o relatório. |
   | **Mostrar barra de ferramentas** | Só em painéis, para links **Somente leitura**. Ativado: o relatório é aberto com a barra de ferramentas. Desativado: é aberto em modo de incorporação, sem ela, o que serve bem para um `iframe`. A lista mostra então a permissão como *Somente leitura, sem barra de ferramentas*. |
   | **Abrir no modo TV** | Só em painéis. Enquanto esta opção está marcada, os links copiados terminam em `&__kiosk=true` e são abertos no [modo TV](/documentation/Visualization/TV-Mode/), para um monitor de parede. Isso vale para o link novo e para qualquer outro que você copie de novo na lista. A escolha não fica guardada no link: sem esse final, o mesmo link é aberto normalmente. |

3. Clique em **Novo link**. O link é criado e copiado para a área de transferência na hora (*Link criado e copiado*).

![Janela Links de compartilhamento de um painel: Expira em com Sem validade, Permissão com Somente leitura, Mostrar barra de ferramentas ativado, Novo link e um link na lista, com Ativo ligado e as ações de copiar e excluir](./images/share-links-dialog.png)

Você pode acrescentar opções de URL a um link copiado, como `&locale=en-US` para o idioma, `&__device=mobile` para o [layout para celular](/documentation/Visualization/Mobile-Layout-View/) ou `&__kiosk=true` para o [modo TV](/documentation/Visualization/TV-Mode/).

## Gerenciar os links de compartilhamento

A janela lista os links que você criou para este relatório, com **Criado em**, **Expira em**, **Permissão** e **Ativo**.

- **Copiar um link de novo**: clique no ícone de link, em **Ações**.
- **Suspender um link**: desligue **Ativo**. O link deixa de funcionar até você ligar de novo; a URL continua a mesma.
- **Excluir um link**: clique no ícone de lixeira e confirme. O link deixa de funcionar, e um link excluído não pode ser recuperado.
- Para mudar a validade ou a permissão, crie outro link e exclua o antigo.

Todos os seus links, de todos os relatórios, também aparecem em **Minha conta › Link de Compartilhamento** (veja [Minha conta](/documentation/Console/My-Account/)).

## O que os visitantes podem fazer

| | Painel | Relatório paginado |
| --- | --- | --- |
| Ver, filtrar, detalhar | Sim | Passar as páginas e mudar os parâmetros (inclusive listas de opções e opções em cascata) |
| Exportar | Como no relatório | PDF, Excel e os outros formatos; os arquivos são baixados diretamente |
| Drill-through, botões e outras ações de clique | Abrem os relatórios para os quais o relatório compartilhado aponta, inclusive destinos indicados por caminho relativo | Abrem os relatórios para os quais o relatório compartilhado aponta |
| Editar | Só com links **Editável** | Não: o visualizador não tem **Editar**, **Downloads de relatórios** nem **Assinaturas** |
| Barra de ferramentas | Sem os botões de linhagem, do Agente de IA e de análise por IA, sem **Assinar** e sem alertas: tudo isso exige uma conta no Datafor | Como na linha acima |

Os visitantes não podem abrir relatórios para os quais o relatório compartilhado não aponta, e os conjuntos de dados SQL de um relatório paginado não enviam o SQL ao navegador. Os relatórios abertos por um link, inclusive os que são alcançados por drill-through, não entram na sua lista **Recentes**.

Um link com **Mostrar barra de ferramentas** desativado pode ficar no `iframe` de outro site. Os botões de navegação e o drill-through funcionam ali como nas páginas do próprio Datafor; um destino configurado para abrir na aba atual é aberto dentro do `iframe`, ainda pelo link.

Os links de relatórios paginados exigem o plugin do Datafor e o plugin de relatórios paginados na versão 10.03 ou posterior.

## Quando um link não abre

| Mensagem | Significado |
| --- | --- |
| `shareid is not enabled` | **Ativo** está desligado nesse link. |
| `shareid is overtime` | O link expirou. Crie outro. |
| `shareid not found` | O link foi excluído. |
| `Access denied, you do not have access to the page!` | Não foi possível abrir o relatório em nome de quem criou o link. Verifique se a conta dessa pessoa ainda existe e pode abrir o relatório. |
