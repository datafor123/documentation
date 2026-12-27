---
source: 427e332635
title: Conhecer o console
description: O que há na página inicial, de onde vêm os relatórios de exemplo e as capas deles e para que serve cada área do menu lateral.
---

# Conhecer o console

É no console que você encontra relatórios, faz perguntas ao Agente de IA e administra dados, modelos e o servidor. O que aparece depende das suas permissões.

![Página Início do console: o menu lateral com Início, Agente de IA e os grupos Conteúdo, Dados e Sistema; os atalhos Criar relatório, Conectar dados, Criar modelo e Perguntar à IA; Trabalho recente com nome, caminho, última abertura e os botões de favorito e de abrir em nova aba; e as primeiras capas de Relatórios de exemplo](./images/console-home.png)

## Início

- Atalhos: **Criar relatório**, **Conectar dados**, **Criar modelo** e, quando a IA está ativa para você, **Perguntar à IA**.
- **Trabalho recente**: os últimos 8 relatórios e modelos de análise que você abriu, com o caminho; **Ver tudo** lista os demais.
- **Relatórios de exemplo**: relatórios para explorar ou copiar; veja abaixo.

Um relatório criado em **Início** é salvo em **Pessoal**, a menos que você escolha outra pasta. Veja [Criar o primeiro relatório de análise](/documentation/Start/Create-Your-First-Analysis-Report/).

### Relatórios de exemplo

**Relatórios de exemplo** mostra até cinco relatórios de uma *pasta de exemplos*, por padrão **Público › Samples**. **Ver tudo** abre a pasta.

![Qual lista a página inicial mostra: primeiro os cartões salvos na identidade visual, depois a pasta de exemplos, depois os exemplos de uma instalação atualizada e, sem nada disso, nenhum; e a capa de cada cartão: uma capa enviada, senão a captura automática de um painel, senão um espaço reservado](./images/home-sample-reports.svg)

- Entram na lista só os relatórios que estão diretamente na pasta (painéis, relatórios paginados e relatórios `.prpt`, não as subpastas), do mais recente ao mais antigo em **Última modificação**. Para trazer um relatório para a frente, abra-o e salve-o de novo ou copie um novo para a pasta. Cada usuário vê só os relatórios que pode ler.
- Os administradores escolhem a pasta em [Configuração do sistema](/documentation/System/System-Configuration/#home-page). Ela precisa estar em **Público**. Uma instalação nova define **Público › Samples** como somente leitura para os usuários conectados, com controle total para os administradores; uma pasta escolhida por você mantém as permissões que você der a ela.
- **Capas.** A capa de um painel é uma captura de tela que o Datafor faz em segundo plano na primeira vez em que a página inicial precisa dela e refaz quando o relatório é modificado. Enquanto ela não existe, aparece um espaço reservado, trocado cerca de 15 segundos depois. Os relatórios paginados e `.prpt` mostram o espaço reservado, a menos que um administrador envie uma capa. As capturas automáticas dependem do serviço de renderização, instalado com o Agente de IA.
- **Definir capa.** Na pasta de exemplos, um administrador (também o de um locatário) pode abrir o menu **⋮** de um relatório › **Definir capa** e escolher um PNG ou JPG de até 2 MB, de preferência com 640 × 400. A imagem preenche o cartão e é cortada pelo centro. Uma capa enviada tem prioridade sobre a captura e é mantida quando o relatório muda. Na mesma caixa de diálogo, **Restaurar captura automática** (painéis) mostra uma prévia da captura feita em segundo plano, que substitui a imagem enviada quando você salva; **Remover capa** (outros relatórios) volta ao espaço reservado quando você salva. Se não for possível fazer a captura, a capa enviada é mantida.

![Caixa de diálogo Definir capa de Larkwood - Sales Overview: a captura automática atual, Escolher imagem, a indicação de tamanho e formato, Cancelar e Salvar](./images/set-cover-dialog.png)

Em uma instalação atualizada a partir de uma versão anterior à 10.02 não há pasta de exemplos; por isso, a página inicial continua mostrando os exemplos de antes, sem **Ver tudo**. Para mudar, [importe o pacote de exemplos da versão 10.02](/documentation/Setup/Importing-the-Sample-Reports/), que cria **Público › Samples**, ou crie uma pasta em **Público**, coloque relatórios nela e escolha-a como pasta de exemplos. Se houver cartões de relatório salvos em [Identidade visual (white label)](/documentation/Console/Branding/#cards-saved-in-an-earlier-version), a página inicial mostra esses cartões até que eles sejam movidos para a pasta de exemplos.

## Menu lateral

| Item | Para que serve |
| --- | --- |
| **Início** | Começar uma tarefa ou retomar um trabalho recente |
| **Agente de IA** | Fazer perguntas sobre os seus dados com as suas palavras. Aparece quando a IA está ativada; quem não tem permissão de IA vê *Entre em contato com o administrador para habilitar a IA para este usuário*. Veja [Agente de IA](/documentation/AI-Agent/AI-Chat/). |
| **Conteúdo › Pessoal**, **Público** | Suas pastas e as pastas compartilhadas que você pode abrir. **Novo** cria uma pasta, um **Relatório** (painel) ou um [relatório paginado](/documentation/Paginated-Reports/Understanding-Paginated-Reports/); só aparece nas pastas em que você pode gravar. |
| **Conteúdo › Favoritos**, **Recentes** | Os itens que você marcou com estrela e os que abriu há pouco |
| **Conteúdo › Lixeira** | Os itens que você excluiu, para restaurar ou excluir de vez. Veja [Lixeira](#trash). |
| **Dados › Fontes de dados** | Conexões com bancos de dados e arquivos enviados |
| **Dados › Modelos** | Modelos de análise: campos, relacionamentos, medidas |
| **Dados › Biblioteca de métricas** | As definições acordadas das métricas de negócio. Veja [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/). |
| **Sistema › Ferramentas** | Parâmetros, dicionário de dados, mapas GeoJSON e outras ferramentas |
| **Sistema › Usuários** | Usuários, funções e as permissões deles |
| **Sistema › Configurações** | Administração do servidor. Veja [Visão geral das configurações](/documentation/System/Settings-Overview/). |

A linhagem não tem um item no menu. Para ver do que um relatório, modelo ou fonte de dados depende e o que depende dele, abra o menu de ações do item › **Ver linhagem do item**; os administradores encontram as referências quebradas e os modelos sem uso em **Configurações › Operações › Verificação de linhagem**. Veja [Entender a linhagem](/documentation/Lineage/Understanding-Lineage/).

O botão à esquerda da barra superior oculta e mostra o menu lateral. Durante a edição de um relatório ou modelo, o menu fica oculto para dar largura ao editor; o mesmo botão o traz de volta naquele momento, e o próximo editor abre de novo sem ele. O campo de busca, no alto, encontra relatórios, modelos e pastas pelo nome. O **?**, no canto superior direito, abre a ajuda, e o avatar abre [Minha conta](/documentation/Console/My-Account/).

## Encontrar um relatório

Abra uma pasta e clique em um relatório para vê-lo; para mudá-lo, clique em **Editar** no relatório. Use a trilha de navegação para subir de nível e o campo de busca, no alto, para encontrar um relatório, modelo ou pasta pelo nome. Quando vários itens têm o mesmo nome, confira o caminho. A aba do navegador mostra o nome do relatório aberto, o que ajuda a distinguir vários relatórios em várias abas.

![Lista de uma pasta com três relatórios marcados; ao lado de Novo e Carregar aparecem os ícones Excluir, Baixar, Copiar e Mover](./images/content-batch-toolbar.png)

Na lista de uma pasta, marcar linhas mostra as ações para todas elas: **Excluir**, **Baixar** e, quando só há arquivos marcados, **Copiar** e **Mover**. Escolha a pasta de destino e clique em **Salvar**.

- **Copiar** dá um nome novo à cópia quando o destino já tem um arquivo com aquele nome. Se alguns arquivos não puderem ser copiados, a mensagem os lista.
- **Mover** move todos os arquivos ou nenhum: se o destino já tem um arquivo com um dos nomes, a mensagem lista esses nomes e nada é movido.
- As cópias mantêm as permissões bloqueadas do original; quem copia recebe **Controle total** sobre a cópia.

A lista mostra também arquivos que não são relatórios, por exemplo um PDF enviado; para baixar um deles, clique no nome. A busca filtra a lista enquanto você digita. Um novo termo de busca limpa as marcações; assim, uma exclusão ou um download em massa nunca atinge linhas que você não vê mais. Uma busca sem resultados mostra *Nenhum resultado corresponde a “…”*. A lista de **Pessoal** não tem a coluna **Modificado por**, porque só você pode mudar esses arquivos; **Público** e as outras pastas compartilhadas mostram quem salvou cada arquivo por último. Em um arquivo copiado aparece quem fez a cópia, não o autor do original.

Para excluir um relatório, é preciso ter nele a permissão **Excluir** ou **Controle total**; só **Editar** não é suficiente. Veja [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/).

## Lixeira

**Excluir**, em uma pasta ou na lista **Modelos**, move o item para **Conteúdo › Lixeira**. Isso vale para pastas, relatórios, relatórios paginados, modelos de análise e outros arquivos. O último item excluído aparece primeiro.

![Lixeira com cinco itens excluídos; o menu de ações do primeiro relatório mostra Excluir permanentemente e Restaurar](./images/trash-actions.png)

| Para | Faça isto |
| --- | --- |
| Recuperar um item | Aponte para a linha, clique em **⋮** e escolha **Restaurar**. Ele volta para a pasta de onde saiu. Restaurar uma pasta traz de volta o conteúdo dela. |
| Excluir um item de vez | Clique em **⋮** e escolha **Excluir permanentemente**, digite `DELETE` e confirme. |
| Excluir vários | Marque as linhas e clique em **Excluir** na barra de ferramentas. |
| Esvaziar a Lixeira | Sem nada marcado, clique em **Excluir tudo** na barra de ferramentas. |

- **Você só vê o que você mesmo excluiu.** Se um colega excluiu um relatório seu de uma pasta compartilhada, ele está na Lixeira do colega, e só ele o vê ali. Pelo [registro de auditoria](/documentation/System/Audit-Log/), um administrador descobre quem excluiu.
- **Um nome já ocupado impede a restauração**: *Já existe um arquivo ou uma pasta chamado "Sales" no local original. Mova-o para outro local ou exclua-o e restaure novamente.*
- **Itens excluídos quebram o que depende deles.** Os relatórios param de funcionar enquanto o modelo deles está na Lixeira e voltam a funcionar quando ele é restaurado.
- A exclusão permanente não pode ser desfeita; só um [backup](/documentation/System/backup/) traz o item de volta.
