---
source: ac9e4f26b2
title: Identidade visual (white label)
description: Troque o logotipo, o nome e as cores do Datafor no console, na página de login, na caixa Sobre, nos e-mails e nas mensagens; entenda como a cor da marca comanda as outras cores, o que os locatários herdam e os relatórios de exemplo da página inicial, e saiba importar, exportar e restaurar.
---

# Identidade visual (white label)

Em **Configurações › Geral › Marca**, você troca o logotipo, o nome do produto e as cores do Datafor que os usuários veem em volta dos relatórios: no console, na página de login, na caixa de diálogo Sobre e nos e-mails e mensagens que o Datafor envia. Só administradores veem a página. Se ela não aparece, talvez a sua licença não inclua esse recurso.

![O console com a identidade visual aplicada: o logotipo Northstar na barra lateral, o menu selecionado e os botões em verde-azulado e o subtítulo Sales and operations in one place na página inicial](./images/branding-result-home.jpg)

Três configurações de **Básico** formam uma marca completa: **Logotipo**, **Nome do produto** e **Cor da marca**. Todo o resto tem um padrão que combina com a aparência do Datafor e segue a cor da marca; mexa só no que precisar.

## Ativar a identidade visual

O primeiro cartão, **Usar marca personalizada**, decide se alguém vê as suas configurações:

- **Ativado**: todos os usuários veem a identidade visual da página.
- **Desativado**: todos veem a aparência padrão do Datafor. As suas configurações e imagens são mantidas; assim, você pode preparar uma marca com a chave desativada e ativá-la depois.

A chave é salva junto com o resto da página. As mudanças valem assim que você clica em **Salvar**: os outros usuários as veem ao atualizar a página, e você pode conferir o resultado em uma nova janela do navegador. Para conferir a página de login, abra-a em uma janela anônima, porque um navegador já conectado vai direto para o console.

A mensagem que aparece ao salvar diz o que aconteceu: *Salvo e ativado*, *Salvo e desativado* ou *Salvo. A marca personalizada ainda está desativada; ative a chave no topo.*

## Encontrar o que você procura na página

- Os botões abaixo do título (**Básico**, **Página de login**, **Navegação**, **Início**, **Sobre e ajuda**) levam a cada seção; a página é um único formulário longo. **Pesquisar configurações** encontra qualquer configuração pelo nome, inclusive as que estão em **Configurações avançadas**.
- Cada seção mostra as configurações mais usadas. **Configurações avançadas (*n*)** abre as cores, os tamanhos de fonte e os raios dos cantos em detalhe; o texto do botão diz quantos deles você personalizou.
- Uma configuração que você mudou mostra **Personalizado (padrão: …)** e **Restaurar padrão**. As cores em que você não mexeu mostram **Segue a cor da marca**.
- Uma linha editada fica com o fundo colorido e mostra **Não salvo**. Uma barra na parte de baixo conta as alterações e traz **Ver alterações** (uma lista com cada configuração antes e depois), **Descartar** e **Salvar**. Se você sair da página sem salvar, o Datafor pergunta antes.

![A barra flutuante com 1 alteração não salva, Ver alterações, Descartar e Salvar, sobre a linha Nome do produto editada e marcada como Não salvo](./images/branding-unsaved-bar.png)

**Mais**, no canto superior direito, reúne **Exportar**, **Importar** e **Restaurar todos os padrões** (em um locatário, **Voltar à marca da plataforma**); veja [Reaproveitar ou restaurar uma configuração](#reuse-or-restore-a-configuration).

## Básico

![Seção Básico: Logotipo com as prévias da barra lateral e da página de login, Ícone pequeno, Nome do produto Northstar Analytics, Cor da marca #0F766E com exemplos de botão, texto do link e menu selecionado, e Fonte da interface](./images/branding-basics.png)

| Configuração | O que ela muda |
| --- | --- |
| **Logotipo** | A barra lateral expandida e a página de login. As prévias o mostram sobre o fundo real, para você ver se ficou pequeno ou apagado demais. PNG ou JPG com fundo transparente, pelo menos 80 px de altura, até 1 MB; SVG não é aceito. Desative **Mesma imagem na página de login e na barra lateral** para enviar uma segunda versão, por exemplo um logotipo claro para uma barra lateral escura. |
| **Ícone pequeno** | A barra lateral recolhida e a aba do navegador. PNG, de preferência 64 × 64. Sem ele, o logotipo é reduzido para caber em um quadrado. |
| **Nome do produto** | Substitui “Datafor” onde os usuários e os destinatários das mensagens o veem (veja abaixo). Vazio, vale *Datafor*. |
| **Cor da marca** | Botões, links, itens de menu e abas selecionados, o botão de login e o destaque do campo ativo. Os tons claros e os de quando o mouse passa por cima são calculados a partir dela, e o texto dos botões alterna entre branco e escuro conforme o contraste. Uma cor muito clara mostra um aviso de que os links podem ficar difíceis de ler. |
| **Fonte da interface** | Os textos do console e do editor de relatórios. Ela não muda as fontes dentro dos relatórios; a fonte padrão dos relatórios novos está em [Configuração do sistema](/documentation/System/System-Configuration/). Veja [Fontes de texto](/documentation/Console/Fonts/). |
| Avançado: **Título do navegador** | O título da aba do navegador. Vazio, vale o nome do produto. Com um relatório aberto, a aba mostra *Nome do relatório - título*. |
| Avançado: **Ícone do site** | Um ICO ou PNG à parte (32 × 32 ou 48 × 48) para a aba. Vazio, vale o ícone pequeno. |

Cada imagem tem **Enviar imagem** e **Remover**; ao remover, volta a imagem padrão. Um arquivo de tipo ou tamanho errado é recusado, com o motivo logo abaixo.

### Onde o nome do produto aparece

Com a identidade visual ativa e o nome do produto preenchido, ele substitui “Datafor” em:

- aba do navegador (se **Título do navegador** não estiver definido), caixa Sobre e título da página de cadastro;
- aba do visualizador de relatórios paginados, que também recebe o seu ícone e a fonte da interface;
- páginas que os usuários comuns veem fora do console: vincular uma conta de mensagens, autorizar um cliente de IA por MCP e a descrição dos tokens pessoais em **Minha conta**;
- mensagens: assunto dos e-mails, rodapé dos e-mails e mensagens de assinaturas e alertas, mensagens de teste dos canais de entrega, a página que se abre pelo link *pausar notificações* de um alerta e as respostas do bot de mensagens.

Os e-mails de assinaturas e de relatórios paginados também usam a cor da marca nos botões. As páginas de configuração que só administradores veem mantêm o nome Datafor.

## Página de login

![Seção Página de login: cor de fundo #F6F8FB, a mensagem de boas-vindas Welcome to Northstar, as opções de login com Login único e Login com Google ativados e o rodapé com o texto de direitos autorais e a segunda linha vazia](./images/branding-sign-in-page.png)

| Configuração | Observações |
| --- | --- |
| **Fundo** | Uma **Cor** ou uma **Imagem** (JPG ou PNG, de preferência 1920 × 1080, até 2 MB) que preenche a página e é cortada pelo centro. Evite textos perto das bordas da imagem. |
| **Mensagem de boas-vindas** | A linha acima do formulário de login, com **Mostrar**. |
| **Opções de login** | **Lembrar de mim**, **Esqueci a senha**, **Login único**, **Cadastro**, **Login com Google**. **Cadastro** também abre o autocadastro; ative-o só se qualquer pessoa que chegue à página puder criar uma conta. Os botões de login único só aparecem para os métodos configurados em [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/). **Login com Google** vem desativado; ativado, mostra um botão do Google que inicia um login por OAuth 2.0, e só em um locatário em que o OAuth 2.0 esteja ativado ([Autenticação OAuth2](/documentation/System/OAuth2-Authentication/#_3-sign-in-button-on-the-datafor-sign-in-page)). |
| **Rodapé** | **Texto de direitos autorais** (usado também na caixa Sobre), com um **Link de rodapé** opcional, e uma **Segunda linha** com link próprio, por exemplo para um número de registro do site. Vazia, a segunda linha não aparece. |

Em **Configurações avançadas** ficam o estilo da mensagem de boas-vindas, o cartão de login (largura, raio dos cantos, sombra, fundo, borda), os campos de entrada, o botão de login e o estilo do rodapé. As cores deles seguem a cor da marca até você mudá-las.

Com a identidade visual ativa, as páginas de cadastro e de senha esquecida usam o mesmo logotipo, fundo, cartão e cores de botão, e a página de login usa o seu título do navegador, a sua fonte da interface e links na cor da marca.

## Navegação

![Cores da navegação: as predefinições Claro, Escuro e Cor da marca e o bloco Cores personalizadas selecionado](./images/branding-navigation.png)

**Cores da navegação** define com um clique a barra lateral, a barra superior e o campo de busca: **Claro**, **Escuro** ou **Cor da marca**. Depois de escolher, você ainda pode mudar cores isoladas em **Configurações avançadas (18)**: fundo da barra lateral, texto, títulos de grupo, fundo e texto do item selecionado, ícones, texto ao passar o mouse, tamanho da fonte e o equivalente para a barra superior e o campo de busca. Quando você muda uma delas, o bloco mostra **Cores personalizadas**.

Um logotipo escuro pode sumir em uma barra lateral escura ou na cor da marca. Desative **Mesma imagem na página de login e na barra lateral**, em **Básico**, e envie uma versão clara para a barra lateral.

## Início

![Seção Início: título Welcome back, {name}, subtítulo Sales and operations in one place e Relatórios de exemplo com Público / Samples, 8 relatórios, e cinco miniaturas de capa](./images/branding-home-section.png)

- **Título e subtítulo** são o texto grande no alto da página inicial e a linha abaixo dele. `{name}` é trocado pelo nome do usuário. Os tamanhos de fonte dos dois ficam em **Configurações avançadas**.
- **Relatórios de exemplo** mostra a pasta de exemplos, quantos relatórios ela tem e as cinco capas que a página inicial exibe. A pasta é escolhida em **Configuração do sistema**; veja [Relatórios de exemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

### Cartões salvos em uma versão anterior

Antes da versão 10.02, a página inicial mostrava cartões de relatório configurados aqui. Se a sua configuração tem esses cartões, a página inicial continua mostrando-os, e esta seção diz *O Início mostra os n cartões configurados antes*, com **Editar cartões** (título, imagem, link, ordem e visibilidade, como antes) e **Migrar para a pasta de exemplos**.

**Migrar para a pasta de exemplos** lista cada cartão visível e o que vai acontecer com ele. Em seguida:

1. copia o relatório de cada cartão para a pasta de exemplos, com o título do cartão (um relatório que já está na pasta só recebe o título e a capa);
2. usa a imagem do cartão como capa do relatório;
3. limpa os cartões e salva, e a partir daí a página inicial lista a pasta.

Depois disso, a página inicial mostra os 5 relatórios modificados mais recentemente, em vez da ordem que você definiu; os relatórios abrem em uma aba do console; os cartões ocultos não são migrados; e as cópias não são sincronizadas com os originais. Se algum cartão falhar, os cartões são mantidos e as falhas são listadas; os relatórios já copiados ficam na pasta.

## Sobre e ajuda

| Configuração | Observações |
| --- | --- |
| **Mostrar menu de ajuda** | O **?** à direita da barra superior, com **Documentação** e **Sobre**. Ocultá-lo não restringe nada; dê aos usuários outro caminho até o suporte. |
| **Mostrar a versão em Sobre** | O número da versão do Datafor, na parte de baixo da caixa Sobre. |
| **Endereço da documentação** | O endereço que **Documentação** abre no menu de ajuda. Aponta para a documentação do Datafor até você mudá-lo; **Ocultar Documentação** remove o item. |
| **E-mail de suporte** | Aparece na caixa Sobre; deixe-o vazio para ocultar a linha. É o endereço de suporte do Datafor até você mudá-lo. |

Com a identidade visual ativa, a caixa Sobre mostra o nome do produto, o texto de direitos autorais do rodapé, o e-mail de suporte e, se estiver ativada, a versão.

## Locatários

Um [locatário](/documentation/Multi-tenancy/Multi-tenancy/) que nunca salvou uma identidade visual própria usa a da plataforma: toda a configuração e as imagens do locatário padrão, inclusive na página de login dele. A página diz então *Este locatário usa a marca da plataforma* e mostra os valores da plataforma. Os cartões não são herdados; a página inicial do locatário usa a pasta de exemplos dele.

Quando um administrador do locatário salva a página, o locatário passa a ter uma cópia completa e própria e deixa de seguir a plataforma, mesmo nas configurações que não mudou. **Mais › Voltar à marca da plataforma** exclui as configurações e imagens do locatário e volta na hora à identidade visual da plataforma.

## Reaproveitar ou restaurar uma configuração

- **Exportar** baixa a configuração salva e as imagens em um ZIP. As alterações não salvas não entram.
- **Importar** lê o pacote antes e mostra o que ele substitui (*n configurações, n imagens, n cartões*); nada muda até você confirmar. Só pacotes de identidade visual são aceitos, e as alterações não salvas da página se perdem. Os pacotes exportados por versões anteriores podem ser importados.
- **Restaurar todos os padrões** devolve todas as configurações à aparência padrão do Datafor, depois de confirmar; a chave de ativação e os cartões ficam como estão. Para aplicar, clique em **Salvar**.

Para uma configuração só, use **Restaurar padrão** na linha dela.

### Configurações de versões anteriores

Atualizar o Datafor não muda a aparência de uma instalação com identidade visual própria. As cores que você salvou mantêm os valores e aparecem como **Personalizado**; elas não passam a seguir a cor da marca. Em Navegação, a predefinição selecionada aparece como **Cores da configuração anterior**.

As configurações que ainda têm os valores padrão da versão antiga aparecem como **Padrão de uma versão anterior**, e um aviso as conta. **Revisar e atualizar** lista cada uma com o valor atual e o padrão novo; **Atualizar** preenche os padrões novos (e as cores passam a seguir a cor da marca), e **Salvar** os aplica.

Com a identidade visual ativa, quatro coisas mudam ao atualizar o Datafor: a caixa Sobre mostra o seu texto de direitos autorais; as páginas de cadastro e de senha esquecida ganham o estilo da página de login; a página de login usa o seu título do navegador; e ela usa também a sua fonte da interface e a sua cor de link.

## Conferir antes de liberar para todos

- Abra a página de login em uma janela anônima: logotipo, fundo, link do rodapé e a aparência dos campos ativos e dos itens sob o mouse.
- Expanda e recolha a barra lateral; confira um item de menu selecionado e um sob o mouse.
- Abra a caixa Sobre e o menu de ajuda.
- Envie um teste para você a partir de um [canal de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) ou de uma assinatura, para ver o e-mail com o seu nome e a cor dos botões.
- Em uma instalação multilocatário, abra um locatário sem identidade visual própria.

A identidade visual só muda o que está em volta dos relatórios. As cores e fontes deles são definidas em cada relatório e em [Configuração do sistema](/documentation/System/System-Configuration/); a incorporação e o login têm configuração própria: veja [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/) e [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/).
