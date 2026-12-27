---
source: c9c32e4d90
title: URLs de relatórios (abrir, editar, incorporar)
description: As URLs que abrem um relatório para ver, editar ou incorporar, as opções delas e como o usuário entra quando o relatório está incorporado.
---
# URLs de relatórios (abrir, editar, incorporar)

Todo relatório pode ser aberto por URL, em uma aba do navegador ou em um `iframe`. Essas URLs devolvem a página do relatório (HTML), não os dados.

## Abrir o editor de relatórios em branco

`http://your-server:28080/datafor/plugin/datafor/api/createDo`

## Abrir um relatório

**Formato da URL**: `<server url>/plugin/datafor/api/<mode>/<report id>?<option>&<option>`

- `<server url>`: o endereço base, por exemplo `http://your-server:28080/datafor` (`28080` é a porta padrão).
- `<mode>`:
  - **open**: modo de visualização, com a barra de ferramentas do relatório.
  - **edit**: modo de edição (editor de relatórios). O usuário precisa ter permissão de edição.
  - **integrate**: modo de incorporação, sem barra de ferramentas. Use-o para incorporar o relatório em outra página com um `iframe`.
- `<report id>`: o caminho do relatório no repositório, codificado em Base64; veja [mais abaixo](#how-to-retrieve-a-report-id).

Na lista de arquivos do console, o menu de ações de um relatório tem **Abrir em uma nova janela**, que abre a URL `open`, e **Abrir em nova aba (sem barra de ferramentas)**, que abre a URL `integrate`. Copie a URL da nova aba.

### Opções da URL

Atenção: `__` são dois caracteres de sublinhado.

| Opção | Modos | Efeito |
| --- | --- | --- |
| `locale=<language>` | todos | Idioma da interface, por exemplo `locale=en-US` ou `locale=zh-CN`. Sem ela, vale o idioma do usuário. |
| `__compact=true` | integrate | Remove as margens externas da página do relatório. |
| `__clean=true` | integrate | Remove a sombra em volta da página do relatório. |
| `__forceAdjust=true` | integrate | Ajusta o relatório à largura da janela ou do `iframe`. |
| `__device=mobile` | open, integrate | Mostra o [layout para celular](/documentation/Visualization/Mobile-Layout-View/) do relatório em qualquer navegador. |
| `__xdmTimeout=<ms>` | open, integrate | Quanto tempo o relatório espera pela primeira mensagem de filtro da página que o recebe (50 ms por padrão); veja [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/). |
| `default_<filter>=<values>` | open, integrate | Seleção inicial de um componente de filtro, pelo título ou pelo ID; veja [Filtros](/documentation/Visualization/Filters/). |
| `<parameter name>=<value>` | open, integrate | Valor de um parâmetro do relatório ou global; veja [Passar parâmetros pela URL](/documentation/Embedded/URL-Parameters/). |

### Exemplos

- Modo de edição: `http://your-server:28080/datafor/plugin/datafor/api/edit/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- Modo de visualização: `http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- Modo de visualização em inglês: `http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?locale=en-US`
- Modo de incorporação sem margens externas: `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__compact=true`
- Modo de incorporação sem sombra, ajustado à largura do `iframe`: `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__clean=true&__forceAdjust=true`

## Quem está conectado dentro de um iframe

A URL de um relatório é aberta em nome de um usuário do Datafor, e valem as permissões e a segurança em nível de linha dele. Em um `iframe`, há estas formas de identificar o usuário:

| Forma | Como funciona | Observações |
| --- | --- | --- |
| Sessão existente | O usuário já entrou no Datafor no mesmo navegador. | O navegador pode não enviar o cookie de sessão do Datafor a um `iframe` em outro site (cookies de terceiros). |
| Link de compartilhamento | Em vez da URL do relatório, use um [link de compartilhamento](/documentation/Embedded/Share-link/) com **Mostrar barra de ferramentas** desativado. | Roda em nome de quem criou o link, para todos que o abrem. |
| Token de incorporação | Seu backend assina um [JWT](/documentation/System/JWT/) para o usuário e o acrescenta à URL no parâmetro `token`, por exemplo `.../api/integrate/<report id>?__compact=true&token=your-jwt-token`. | Funciona também quando o navegador bloqueia o cookie de sessão do Datafor (veja abaixo). As URLs ficam no histórico do navegador e nos logs do servidor: use um `exp` curto nos tokens. |
| Logon único | Com OAuth 2.0, SAML 2.0 ou CAS ativado, quem não tem sessão entra pelo provedor de identidade. | Veja [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/). |

### Tokens de incorporação quando o cookie de sessão é bloqueado

O Datafor identifica o usuário pelo token da URL e, nas requisições seguintes, pelo cookie de sessão. Em um `iframe` em outro site, a maioria dos navegadores não guarda nem envia esse cookie; sem uma alternativa, só a primeira tela carregaria. Por isso, ao carregar, a página do relatório verifica se pode usar cookies. Se não pode e a URL traz um token, toda requisição que a página envia ao Datafor leva o token como `Authorization: Bearer <token>`, e o endereço de um relatório aberto por drill-through, por um botão de navegação ou por uma ação de clique também o leva. Quando há cookies, como em uma aba comum ou em um `iframe` no mesmo site, nada muda.

- A página reconhece o token pela forma de JWT. Ela usa o parâmetro chamado `token` ou, na falta dele, o primeiro que pareça um JWT; assim, uma configuração anterior à versão 10.00 com outro **Nome do Token** também funciona.
- As requisições que não passam pelos scripts da página não levam o token: imagens carregadas com `<img>`, envios de formulário e janelas abertas em endereços que não são páginas de relatório. Teste as exportações e os links que os seus leitores usam.
- O console e as páginas de relatórios paginados não fazem isso. Incorpore-os com um [link de compartilhamento](/documentation/Embedded/Share-link/) ou com logon único.

## Relatórios em um componente Página web

Um relatório do Datafor mostrado no componente **Página web** de outro relatório não muda o título da aba do navegador nem o cabeçalho do console, e abri-lo ali não o acrescenta a **Recentes**. Só aparece o relatório que você mesmo abriu.

## Obter o ID de um relatório

### Método 1: Copiar da URL

1. Na lista de arquivos, abra o menu de ações do relatório e escolha **Abrir em uma nova janela**.

   <div align="left"><img src="./images/console-row-menu-open-new-window.png" alt="Menu de ações de um relatório com Editar, Abrir em uma nova janela e Abrir em nova aba (sem barra de ferramentas)" width="640px" /></div>

2. O ID do relatório é a última parte do endereço na barra de endereços do navegador.

   <div align="left"><img src="./images/1721974037609.png" width="100%" /></div>


### Método 2: Gerar por código

1. Use a API para obter o caminho do arquivo.

   Por exemplo:

   ```
   http://your-server:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public&filter=*|FILES
   ```

   <div align="left"><img src="./images/1721974712812.png" width="100%" /></div>

2. Codifique o caminho em Base64, trocando `+` por `-` e `/` por `_`:

   ```js
   window.btoa(unescape(encodeURIComponent("/public/123.datafor"))).replace(/\+/g, "-").replace(/\//g, "_");
   ```
