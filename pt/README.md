# Documentation in Brazilian Portuguese

The pages behind `/pt/docs/` on datafor.cc. Every file stands for one English page and is named after that page's address:

| permalink of the English page | file here |
| --- | --- |
| `/documentation/Model/Query-Editor/` | `pt/Model/Query-Editor.md` |
| `/api/Users/Delete a user/` | `pt/api/Users/Delete-a-user.md` |
| `/release/11.00/` | `pt/release/11.00.md` |

The website reads this folder when it is built. Pictures are the English page's; none are stored here. An English page without a file here is shown in English. The subscription agreement, the privacy policy and the service level agreement (`pt/Security/`) are legal texts: keep their clauses in order, one by one, and do not apply "How it is written" to their structure.

## When an English page changes

`source` in the front matter is the fingerprint of the English page as it was when this one was written. When they stop matching, the website puts a notice on top of the Portuguese page until it catches up:

1. `node scripts/check-translations.mjs pt` lists the pages that are behind.
2. `git log -p -- <English file>` shows what changed. Change the page here.
3. `node scripts/check-translations.mjs pt <address>`, for example `Model/Query-Editor`, compares headings, pictures, links, code and numbers.
4. `node scripts/check-translations.mjs pt --stamp <address>` updates the fingerprint.

When an English page is renamed or moved, rename the file here.

## What must not change

`scripts/check-translations.mjs` compares most of this.

- **Facts**: numbers, versions, limits, defaults, conditions, required permissions, warnings. Nothing added, lost, strengthened or softened. No conclusion that the English page does not draw.
- **Headings**: number, level and order. A `# Title` at the top of the body stays if the English page has one. Write no ids (`{#…}`): the website gives each heading the id of the English one in the same place, so `#layers` works here too.
- **Pictures**: all of them, beside what they show. Lines with `<div><img …></div>` or `<img …>` are copied whole; only `alt` is rewritten, without `"` inside.
- **Links**: target and `#anchor` untouched. The words are the title of the Portuguese page (see "Titles of pages" below) or whatever fits the sentence.
- **Code blocks** byte for byte, comments included. Every distinct piece of `inline code`, unchanged, also numbers inside it.
- `::: tip / warning / details` blocks. A warning stays a warning. Only the title after the word is translated.
- Table rows and columns, HTML, `<a id="…">`.

Numbers: where the English has a figure, write a figure ("5 minutos", not "cinco minutos"); the script looks for it. Where the English has a word, write a word.

## How it is written

Do not go sentence by sentence. Read the page, understand what it lets the reader do, close it, and say it as a colleague in Brazil who knows the product would write it. Then compare with the English for facts.

### Six sentences, twice

From *Configuring MySQL Data Source*: "Datafor connects from its server, not from your browser, so a database tool that works on your laptop proves nothing."
- Stiff: O Datafor conecta a partir do seu servidor, não do seu navegador, então uma ferramenta de banco de dados que funciona no seu laptop não prova nada.
- Written: Quem se conecta ao banco é o servidor do Datafor, não o seu navegador. Por isso, uma ferramenta de banco que funciona no seu notebook não prova nada.
- Why: "seu servidor" could be the reader's; Portuguese puts the news first with "quem… é".

From *Data Security*: "Policies belong to one datasource. They do not grant access to content, and an enabled policy on one datasource does not protect another datasource."
- Stiff: As políticas pertencem a uma fonte de dados. Elas não concedem acesso ao conteúdo, e uma política habilitada em uma fonte de dados não protege outra fonte de dados.
- Written: Uma política vale só para a fonte de dados em que foi criada e não protege nenhuma outra. Ela também não dá acesso a conteúdo.
- Why: one idea said once; "vale para" instead of "pertence a"; "fonte de dados" once, not three times.

From *Report Editor Basics*: "Drag the left edge of a pane to make it wider or narrower; double-click the edge to return to the default width."
- Stiff: Arraste a borda esquerda de um painel para torná-lo mais largo ou mais estreito; clique duas vezes na borda para retornar à largura padrão.
- Written: Para mudar a largura de um painel, arraste a borda esquerda. Um clique duplo na borda restaura a largura padrão.
- Why: the purpose comes first, then the gesture; "mudar a largura" is what anyone would say.

From *Deploying Datafor Using Docker*: "Pulling a newer image does not update an existing installation, because the installation lives in the volume."
- Stiff: Puxar uma imagem mais nova não atualiza uma instalação existente, porque a instalação vive no volume.
- Written: Baixar uma imagem mais nova não atualiza a instalação que você já tem: ela fica no volume, não na imagem.
- Why: "puxar" and "vive" are English; the colon does the work of "porque".

From *Funnel*: "A funnel-shaped ranking of unrelated categories does not establish a conversion process."
- Stiff: Um ranking em forma de funil de categorias não relacionadas não estabelece um processo de conversão.
- Written: Pôr em forma de funil um ranking de categorias sem relação entre si não faz dele um processo de conversão.
- Why: the noun pile ("ranking em forma de funil de categorias") becomes a verb.

From the API's *Delete a user*: "Files in the user's home folder and permissions granted to the user are not removed."
- Stiff: Os arquivos na pasta inicial do usuário e as permissões concedidas ao usuário não são removidos.
- Written: Os arquivos da pasta pessoal e as permissões já concedidas continuam existindo.
- Why: the reader wants to know what is left, so the sentence says what is left.

### Signs of a translated text, and what to do

- **"Permite que você…", "possibilita", "oferece a capacidade de"**: say the act. "Com X, você faz…" or the verb alone.
- **"Seu / sua" on every noun** because English has "your": keep it only where the owner matters. "Clique no nome", not "clique no seu nome".
- **"Ele / ela" for a thing** at the start of a sentence: leave the subject out, repeat the noun, or join the sentences.
- **Passives in a row** ("é exibido", "são aplicadas", "foi selecionado"): name who does it, or use "aparece", "vale", "fica".
- **"Isso significa que", "observe que", "por favor", "é importante notar"**: delete.
- **"Certifique-se de que", "assegure-se"**: "confira se", "verifique se".
- **"Realizar / efetuar" + noun**: the verb ("testar", not "realizar um teste").
- **"Suportar" for a feature**: "aceitar", "funcionar com", "oferecer". **"Através de"** for means: "por", "com", "em". **"O mesmo"** as a pronoun: never. **"Caso"** in every condition: "se".
- **"Baseado em", "relacionado a", "correspondente", "respectivo", "determinado"**: nearly always empty.
- **A pile of "de"** ("a lista de nomes de campos de tabelas de fatos"): turn one noun into a verb or cut one.
- **"Quando você + verb"** opening every step: "Ao salvar", or the imperative.
- **The English order** "To do X, do Y" in every line: vary, but keep purpose before gesture when the purpose helps to choose.
- **Semicolons and em dashes** as in English: Portuguese prefers a full stop, a comma or a colon. No dash as a pause.
- **English verbs in Portuguese dress**: "deletar", "setar", "startar", "logar", "printar", "customizar" are out: excluir, definir, iniciar, entrar, imprimir, personalizar.
- **European forms**, which the product's files hold here and there ("a carregar", "ficheiro", "utilizador", "contacte", "base de dados", "ecrã"): carregando, arquivo, usuário, contate, banco de dados, tela.
- Do not overdo it either: no slang, no jokes, no "basta", "simplesmente", "facilmente", no exclamation mark, no praise of the product.

## Names

**What the reader sees on the screen** (button, menu, tab, option, field, message) is in bold or quotes and is written exactly as the product's Portuguese interface has it, capitals included. Look it up; never guess:

    python -X utf8 C:/GitHub/datafor.cc/.cache/tools/ui.py pt "Save as" "Row access"
    python -X utf8 C:/GitHub/datafor.cc/.cache/tools/ui.py pt --like "refresh schedule"

- **Which file, when they disagree.** Report editor pages: `editor`, then `component:…`. Everything else: `console-common`, which is the current console; plain `console` is the older one and loses. AI Agent pages: `agent`. If one file still has two words, search with `--like` for a longer message of the same screen and take the word used there.
- **Labels that have several translations**, already settled:

  | English label | Where | Portuguese |
  | --- | --- | --- |
  | Home | left navigation | **Início** |
  | Preview | report editor toolbar | **Visualizar** |
  | Data preview | component menu in a report | **Prévia dos dados** |
  | Test connection | database connection form | **Testar** |
  | Connection name; Username; Driver class name | database connection form | **Conexão**; **Usuário**; **Nome da classe do driver** |
  | Driver class name | Database drivers | **Classe do driver** |
  | Upload | Models | **Carregar** |
  | Upload file; Refresh data; Uploaded; Used by | Data sources | **Enviar arquivo**; **Atualizar dados**; **Enviado em**; **Usada por** |
  | Time | column type of a file dataset | **Hora** |
  | Owner | Metrics Library; lineage | **Responsável**; **Proprietário** |
  | AI Agent | left navigation; pane in the report editor | **Agente de IA**; **AI Agent** |

- **`(none)` or "no such label"**: try `--like` with half of the label first, because apostrophes are curly in the files (`Don’t`) and messages carry variables (`Database said: {raw}`). If it is really missing, the interface shows English: write the English label in bold.
- **The paginated report designer and viewer**: `ui.py` prints them with the source name `paginated`; on a Paginated Reports page that source wins. The tab is **Dados** where English says **Dataset**, the thing is a *conjunto de dados*.
- **A label can be a poor word.** Use it for the label and the glossary's word in the sentence: on the tab **Fontes de banco de dados** you create a *conexão*; the field is **Conexão**, the thing is *o nome da conexão*.
- No English in brackets after a label. Once per page at most, where the Portuguese word would not let the reader find the button in the English screenshot.
- A menu path keeps the English page's sign: **Configurações › Dados › Drivers de banco de dados**.
- Quoted messages are the product's Portuguese ones, in italics where the English page has italics. A message that the server sends in English, or any text in `code`, stays.
- **Sample data stays English**, as in the screenshots: models, tables, fields, reports, metrics, files (Retail Chain Operations, Net Sales, `dim_store`), and what the reader types in an example.
- Never translated: Datafor, MCP, SQL, MDX, JSON, JDBC, DAX, Slack, Microsoft Teams, Claude, ChatGPT, Docker, Nginx; the built-in roles **SuperUser** and **Administrator** when the text means the role by its name.

## Terms

One word for one thing. The website's glossary (header of `src/data/site.pt.ts`) decides in running text, the product's files decide for a label. "Label" in the notes is what the button or field says when it differs.

### Console and content
| English | Portuguese | Note |
| --- | --- | --- |
| console | console (o) | |
| left navigation | menu lateral | |
| Home; home page | **Início** (menu); página inicial | |
| Personal, Public, Favorites, Recent, Trash | **Pessoal**, **Público**, **Favoritos**, **Recentes**, **Lixeira** | |
| home folder | pasta pessoal | |
| repository | repositório | the database where Datafor keeps its content; also the folder tree |
| content | conteúdo | |
| tab | aba | the key and the character: Tab, tabulação |
| pane, panel | painel + its name (o painel **Camadas**) | alone, or near a dashboard: painel lateral |
| dialog | caixa de diálogo; janela | |
| toolbar | barra de ferramentas | |
| tile; card | bloco; cartão | |
| switch | chave | "ative a chave **X**" |
| check box; tick; clear | caixa de seleção; marcar; desmarcar | |
| dimmed, greyed out | esmaecido | |
| search box | campo de busca | |
| account | conta | |

### Data sources
| English | Portuguese | Note |
| --- | --- | --- |
| data source, datasource | fonte de dados | |
| database; database server | banco de dados (banco); servidor de banco de dados | never "base de dados" |
| connection; database connection | conexão; conexão com o banco de dados | label of the tab: **Fontes de banco de dados** |
| file dataset | conjunto de dados de arquivo | plural: conjuntos de dados de arquivo |
| dataset | conjunto de dados | |
| upload; append; refresh data | enviar (o envio); anexar; atualizar os dados | label for models: **Carregar** |
| workbook; sheet | pasta de trabalho; planilha | Excel's own words |
| driver | driver | |
| schema; table; column; row | esquema; tabela; coluna; linha | |
| view (database) | view (a, as views) | label: **visualização**; "visualização" in a sentence means a chart |
| SQL view | view SQL | label: **visualização SQL** |
| connection pool, pooling | pool de conexões | |
| query; query engine | consulta; mecanismo de consulta | |
| cache | cache (o) | |
| data preview | prévia dos dados | label varies; look it up |
| warehouse | data warehouse; in Snowflake and Databricks: warehouse | |

### Data security and permissions
| English | Portuguese | Note |
| --- | --- | --- |
| Data Security | segurança de dados | |
| row-level security (RLS) | segurança em nível de linha (RLS) | |
| object-level security (OLS) | segurança em nível de objeto (OLS) | |
| row access; table and column access | acesso a linhas; acesso a tabelas e colunas | |
| policy; row policy; object policy | política; política de linha; política de objeto | |
| matching policy; to match (a policy, a person) | política que se aplica; aplicar-se a | "política correspondente" sounds translated |
| governed model; governed query, metric | modelo com regras de acesso; consulta, métrica governada | |
| a rule in the API (Data Security) | política de acesso a linhas; política de objeto | the console calls it a policy |
| subject, principal | usuário, função ou tipo de usuário; "a quem a política se aplica" | **sujeito** only in labels |
| enabled; enable; disable | ativo; ativar; desativar | "habilitar" only in labels |
| draft | rascunho | |
| permission; grant (verb) | permissão; conceder | |
| access control list (ACL) | lista de controle de acesso (ACL) | |
| Read, Edit, Delete, Full control | **Leitura**, **Editar**, **Excluir**, **Controle total** | permission levels |
| user type | tipo de usuário | |
| Administrator, Creator, Reader | Administrador, Criador, Leitor | capitals for the types; a person who reads a report is a leitor |
| AI user | usuário de IA | |
| role; business role | função; função de negócio | never "papel" in Datafor; label: **Funções comerciais**. Google Cloud's IAM roles are papéis, a Snowflake role stays role |
| to bypass (a rule) | não estar sujeito a; ignorar | |
| signed-in user | usuário conectado | |
| audit log | registro de auditoria | |

### Models and metrics
| English | Portuguese | Note |
| --- | --- | --- |
| analysis model | modelo de análise (modelo) | |
| semantic model | modelo semântico | |
| modeler | modelador | |
| canvas (modeler) | tela do modelo | |
| relationship; join | relacionamento; junção | left join: junção à esquerda |
| star schema; snowflake | esquema estrela; esquema floco de neve | |
| fact table; dimension table | tabela fato (tabelas fato); tabela de dimensão | |
| dimension; attribute; hierarchy; level; member | dimensão; atributo; hierarquia; nível; membro | |
| measure; calculated measure; measure group | medida; medida calculada; grupo de medidas | some labels say "métrica": keep the label |
| metric; Metrics Library | métrica; biblioteca de métricas | |
| certified | certificada | |
| owner | responsável (metric); proprietário (file, model) | |
| binding | vinculação | |
| calculated column; aggregation table | coluna calculada; tabela de agregação | |
| Query Editor | editor de consultas | |
| grain | granularidade | |
| time intelligence | inteligência de tempo | |
| business semantics; synonym; alias | semântica de negócio; sinônimo; alias | |
| business questionnaire | questionário de negócio | |
| model diagnostics | diagnóstico do modelo | |
| data dictionary | dicionário de dados | |
| lineage; impact | linhagem; impacto | |

### Reports
| English | Portuguese | Note |
| --- | --- | --- |
| report; dashboard | relatório; painel | |
| report editor; canvas | editor de relatórios; tela | "tela" is the canvas here, so a display is "monitor" and a dialog is "janela" |
| report viewer | visualizador | |
| component; visual | componente; visual (o) | |
| chart; table; pivot table; tree table | gráfico; tabela; tabela dinâmica; tabela hierárquica | |
| measure card; KPI trend card | cartão de medida; cartão de tendência de KPI | label: **Cartão de tendência KPI** |
| filter (component, condition); to filter | filtro; filtrar | |
| cross-filter | filtro cruzado; filtrar os outros gráficos | |
| drill down; drill up | detalhar, detalhamento; subir um nível | label in the editor: **Explorar detalhe** |
| drill through | drill-through (o) | |
| parameter | parâmetro | |
| member group | grupo de membros | |
| quick calculated measure | medida calculada rápida | label: **Métrica rápida** |
| field parameter; dynamic value | parâmetro de campo; valor dinâmico | |
| what-if analysis | análise de cenários (what-if) | a label says "análise de hipóteses" |
| assist components, Assists | elementos auxiliares | label of the group: **Assistentes**, which in a sentence would read as AI assistants |
| wall display | monitor de parede | |
| reference line; legend; axis; data label | linha de referência; legenda; eixo; rótulo de dados | |
| tooltip | dica (dica de ferramenta at first use) | |
| conditional formatting; conditional colors | formatação condicional; cores condicionais | |
| theme; style; color scheme | tema; estilo; esquema de cores | |
| small multiples | múltiplos pequenos | |
| row limit, Top N | limite de linhas, N primeiros | label: **Superior N** |
| mobile layout | layout para celular | label: **Layout mobile** |
| TV mode; wallboard | modo TV; painel de parede | |
| lock; layer; handle | bloquear; camada; alça | |
| format painter | pincel de formatação | |

### Paginated reports, subscriptions, alerts
| English | Portuguese | Note |
| --- | --- | --- |
| paginated report | relatório paginado | |
| designer; viewer | designer; visualizador | |
| header; footer; body | cabeçalho; rodapé; corpo | |
| crosstab; section; band | tabela cruzada; seção; faixa | |
| group; subtotal; page break; margin | grupo; subtotal; quebra de página; margem | |
| subscription; to subscribe | assinatura; assinar | |
| alert; threshold; condition | alerta; limite; condição | |
| schedule | agendamento | "on a schedule": por agendamento |
| delivery; delivery channel | envio; canal de entrega | |
| recipient | destinatário | |
| render service | serviço de renderização | |
| run (a subscription's) | execução | |

### AI Agent
| English | Portuguese | Note |
| --- | --- | --- |
| AI Agent, the Agent | Agente de IA, o agente | the pane in the report editor is labelled **AI Agent**. "Assistente de IA" is an outside assistant: Claude, ChatGPT |
| ask in your own words | perguntar com as suas palavras | |
| answer; follow-up question; clarification | resposta; pergunta de acompanhamento; pedido de esclarecimento | |
| insight | insight | |
| LLM; model profile; provider | modelo de linguagem (LLM); perfil de modelo; provedor | "modelo" alone is an analysis model |
| knowledge index | índice de conhecimento | |
| embedding | embedding | |
| quota | cota | |
| MCP server; MCP client | servidor MCP; cliente MCP | |
| personal token | token pessoal | |

### Embedding, sign-in, tenants
| English | Portuguese | Note |
| --- | --- | --- |
| embed, embedding | incorporar, incorporação | |
| IM app, IM platform | aplicativo de mensagens; plataforma de mensagens | label: **Plataformas de mensagens** |
| share link | link de compartilhamento | |
| embed token | token de incorporação | |
| host page | página que recebe o relatório | |
| sign in; sign-in; sign out | entrar; login; sair | |
| login name; user name | nome de login; nome de usuário | label on a connection: **Usuário** |
| single sign-on | logon único (SSO) | |
| tenant; multi-tenancy; multi-tenant | locatário; multilocação; multilocatário | |
| tenant template; `template0` | locatário-modelo; `template0` | the website's word |
| platform administrator; tenant administrator | administrador da plataforma; administrador do locatário | |
| branding; white label | identidade visual; white label | label: **Marca branca** |
| license; seat | licença; licença de Criador, de Leitor | "seat" as a count: licença; label: **Assentos** |
| machine code | código da máquina | |

### Deployment and API
| English | Portuguese | Note |
| --- | --- | --- |
| deployment; installation package; update package | implantação; pacote de instalação; pacote de atualização | |
| to upgrade; to update | atualizar | say from which version to which where it matters |
| server; host; host name | servidor; host; nome do host | |
| container; image; volume | contêiner; imagem; volume | docker pull: baixar a imagem |
| reverse proxy | proxy reverso | |
| directory, folder | pasta | "diretório" where the shell is meant |
| log | log | |
| to restart; to shut down | reiniciar; encerrar | |
| backup and restore | backup e restauração | |
| default | padrão; "por padrão" | |
| endpoint; call; caller | endpoint; chamada; quem faz a chamada | |
| request; response | requisição; resposta | |
| field; value; array; object | campo; valor; array; objeto | |

## Fixed words

### API pages
The title is a verb in the infinitive, one verb per operation. The first sentence and `description` use the same verb in the third person: "Exclui um usuário…", "Lista os modelos…".

| Operation (English title) | Verb | Example |
| --- | --- | --- |
| Get, Query, List: several items come back | Listar + os/as | Listar os modelos |
| Get, Query: one thing or one configuration | Consultar | Consultar uma conexão |
| Add; Add or modify; Modify, Change, Patch | Adicionar; Adicionar ou alterar; Alterar | Adicionar ou alterar um usuário |
| Recaption | Alterar o nome de exibição de | Alterar o nome de exibição de um modelo |
| Change ACLs | Alterar a ACL de | Alterar a ACL de um modelo |
| Delete | Excluir | Excluir modelos |
| Enable (rules) | Ativar ou desativar | the call does both |
| Save; Set (a configuration) | Salvar; Definir | Salvar a configuração do CAS |
| Check if, Verify … can be | Verificar se | Verificar se um modelo existe |
| Verify | Validar | Validar um modelo |
| Test; Verify a LDAP | Testar | Testar a conexão com o LDAP |
| Upload; Download | Enviar; Baixar | Baixar uma pasta |
| Preview; Generate; Copy; Move; Restore; Search | Pré-visualizar; Gerar; Copiar; Mover; Restaurar; Pesquisar | |
| Log in, Log out (JSON); Form login, Form logout | Fazer login, Fazer logout; Login por formulário, Logout por formulário | |

| English | Portuguese |
| --- | --- |
| Method and path; Permission; Content type | Método e caminho; Permissão; Tipo de conteúdo |
| none (query string) | nenhum (query string) |
| Parameters; Example; Errors | Parâmetros; Exemplo; Erros |
| Request; Response | Requisição; Resposta |
| Name · In · Type · Required · Description | Nome · Onde · Tipo · Obrigatório · Descrição |
| query, body, form, path, header (under In) | unchanged |
| string, boolean, integer, array, object (under Type) | unchanged |
| Yes; No; On create | Sim; Não; Ao criar |
| Default `x`. | Padrão: `x`. |
| `code` · `msg` · When | `code` · `msg` · Quando |
| Field; Meaning; HTTP status | Campo; Significado; Status HTTP |
| Any signed-in user | Qualquer usuário conectado |
| Administrator | Administrador |
| The caller is not an administrator. | Quem faz a chamada não é administrador. |
| `x` is missing. | Falta `x`. |
| `msg` has the reason. | o motivo está em `msg`. |
| None. (no parameters) | Nenhum. |
| Related: | Veja também: |

### Section titles
| English | Portuguese |
| --- | --- |
| Before you start; Requirements | Antes de começar; Requisitos |
| Steps; Step 1: … | Passo a passo; Etapa 1: … |
| Troubleshooting; Common symptoms | Solução de problemas; Sintomas comuns |
| Related topics; Related | Veja também |
| Next steps; Next | Próximos passos; A seguir |
| Limits; Notes; Example | Limites; Observações; Exemplo |
| Style; Actions; Interaction | Estilo; Ações; Interação |
| Highlights; Upgrade notes | Destaques; Antes de atualizar |
| Important bug fixes; New Features; Bug Fixes | Correções importantes; Novos recursos; Correções |
| Symptom · Check; Message · What to check | Sintoma · O que verificar; Mensagem · O que verificar |
| Field · What to enter | Campo · O que informar |

"Since 11.00" is "A partir da versão 11.00" or "Desde a versão 11.00"; "Before 10.00", "Antes da versão 10.00"; "New in 10.00", "Novo na versão 10.00".

### Titles of pages
Every title is settled in `C:/GitHub/datafor.cc/.cache/terms/docs-titles-pt.tsv` (address, English title, Portuguese title). Copy your page's title from there, for `title` and for the `# …` heading if the English page has one. A link that names a page uses that title, whatever name the English link gives it; a link inside a sentence may use the ordinary words ("um [gráfico de linhas](…)").

- Task pages: infinitive (Criar, Configurar, Usar). An "Overview" is "Visão geral de…"; "Understanding…" is "Entender…".
- Release pages: "Notas da versão 10.00", all alike, without "v" and without "Datafor".

**Chart pages** carry the name of the tile in the component library, without "Gráfico de" and in sentence case. In a sentence write the full name:

| Title | In a sentence |
| --- | --- |
| Linha; Área | gráfico de linhas; gráfico de área |
| Coluna agrupada; Barra agrupada | gráfico de colunas agrupadas; de barras agrupadas |
| Coluna e barra empilhadas; Coluna e barra empilhadas 100% | gráfico de colunas empilhadas, de barras empilhadas; … 100% |
| Coluna de intervalo | gráfico de colunas de intervalo |
| Barras contrapostas | gráfico de barras contrapostas |
| Combinado; Pizza; Donuts agrupados | gráfico combinado; de pizza; donuts agrupados |
| Dispersão; Radar; Cascata; Funil | gráfico de dispersão; de radar; de cascata; de funil (o funil) |
| Bullet; Gantt; Calendário; Sankey; Treemap | gráfico bullet; de Gantt; de calendário; de Sankey; treemap |
| Explosão solar | gráfico de explosão solar (sunburst at the first mention) |
| Diagrama de caixa; Histograma | diagrama de caixa (box plot at the first mention); histograma |
| Matriz de calor; Mapa de calor | the grid of two dimensions; the map. Never one for the other |
| Medidor; Indicador circular | medidor; indicador circular |
| Mapa coroplético; Mapa de marcadores; Mapa de imagem | the same in lower case |
| Tabela; Tabela dinâmica; Tabela hierárquica; Tabela pai-filho | the same in lower case; label: **Tabela Pai-Filho** |

A label in bold keeps the product's own spelling: **Gráfico de dispersão**, **Coluna empilhada 100%**, **Gráfico de cascata**.

### Section headings already cited
Pages already written link to these sections. Whoever writes the page gives the heading these words, so that the link and the heading agree.

| Section | Heading |
| --- | --- |
| System/Permission-Evaluation-Overview: Data connections: targets and custom SQL | Conexões de dados: destinos e SQL personalizado |
| System/Permission-Evaluation-Overview: Deleting requires Delete or Full control | Excluir exige a permissão Excluir ou Controle total |
| System/Permission-Evaluation-Overview: 4. OLS: evaluate each policy, … | begins with "4. OLS:"; cited as "Avaliação da OLS" |
| System/Users: 6. Resetting a password | 6. Redefinir uma senha |
| System/License: 4. Moving to another server | 4. Mudar para outro servidor |
| Model/Advanced-Relationship-Modeling: Share Dimensions across fact tables | Compartilhar dimensões entre tabelas fato |
| Multi-tenancy/Multi-tenancy: File data storage | Armazenamento dos dados de arquivos |
| Subscriptions-and-Alerts/Setting-Up-Delivery: Render service | Serviço de renderização |
| Best/Performance-Tuning: Memory (heap size) | Memória (tamanho do heap) |
## Form

- **The reader is "você"**, mostly left unsaid. Never "vocês", "tu", "o usuário deve" for the reader. "Usuário" is someone the reader administers.
- **Steps are in the imperative**: Abra, Clique em, Selecione, Informe, Marque, Digite. "Clique **em**", "clique duas vezes em"; to hover is "passe o mouse sobre". One action, or two that belong together, per step.
- **Headings and titles that name a task are in the infinitive** ("Criar a conexão", "1. Escolher o modelo"), the others are nouns. Sentence case; no full stop. "How to…" is the infinitive alone.
- **A cell or list item**: capital at the start; a full stop only if the English one has it.
- Datafor is masculine: o Datafor, do Datafor, no Datafor.
- **Quotes** in running text: “ ”, with the full stop outside. In front matter use straight quotes only to wrap a value.
- **Bold** for labels as on the English page, not for emphasis of your own. The article stays outside: na aba **Dados**.
- **Numbers**: decimal comma and point for thousands in the text (5.094.084,39; 3,7 MB; 31.673 linhas); % without a space; a space before other units (8 GB, 600 px). Versions keep the point (11.00). Nothing changes inside `code`. Dates in words: 5 de junho de 2026. Months in lower case.
- **Keys**: Ctrl+Z, Enter, Esc, as on the English page; "clique com **Ctrl** pressionado".
- "e.g." is "por exemplo"; "etc." rarely. No "e/ou". No "!".
- Gender: "administrador", "quem abre o relatório", "a pessoa"; no "(a)", no "@".

## Settled while writing

Words the later batches fixed; they hold for every page.

| English | Portuguese |
| --- | --- |
| composer | campo de pergunta |
| model selector; answer card | seletor de modelo; cartão da resposta |
| dispatch worker; routing worker | worker de análise (*dispatch workers* once per page); worker de roteamento |
| launcher | iniciador |
| co-located / split deployment | no mesmo servidor / em servidores separados |
| template, scheme, stage (LLM) | modelo de configuração, esquema, etapa |
| build stage (index) | fase |
| change breakdown, decomposition | decomposição da variação |
| drift | desvio |
| model author; metric owner | autor do modelo; responsável pela métrica |
| caption | nome de exibição (the label is **Legenda**) |
| semantic role | papel semântico (the one use of *papel*) |
| "Chart by chart" | **Gráfico a gráfico** |
| Compare and rank | **Comparar e ranquear** |

A label with an accent missing in the product (*usuario*) is written correctly.

The model pages:

| English | Portuguese |
| --- | --- |
| bridge table; conformed dimension | tabela ponte; dimensão conformada |
| enterprise metric | métrica corporativa |
| badge; ribbon | selo; faixa de opções |
| applied steps | etapas aplicadas |
| client diagnostics | diagnóstico no navegador |
| hand-written SQL | SQL escrito à mão |
| matched / unmatched rows | linhas com / sem correspondência |
| display scale | escala de exibição (options **mil, mi, bi**) |

The system pages:

| English | Portuguese |
| --- | --- |
| seat (License page) | licença de usuário; licença de Criador, de Leitor, de IA |
| lease, lease code; check-in; grace period; trial | concessão, código de concessão; check-in; período de carência; avaliação |
| allow-list; deny-only policy | lista de permissão; política só de negação |
| parent folder; private folder; hand over | pasta superior; pasta privada; transferir |
| path rules; redirect URI; assertion | regras de caminho; URI de redirecionamento; asserção |
| to register (at the identity provider) | cadastrar |
| Datafor, the company | a equipe do Datafor |
| Branding (settings menu) | **Marca**; the page and other screens **Identidade visual** |

Labels that differ from screen to screen (follow the screen the page is about):

| English | Portuguese |
| --- | --- |
| Ratio (calculation method) | **Razão** in the library form, **Rácio** in "Generate metrics" |
| Single sign-on | **Logon único** in settings, **Login único** on the branding page; in text *logon único (SSO)* |
| Calculated measures (group in the modeler) | **Métricas calculadas**; in text *medidas calculadas* |
| Needs comparison, Possible drift, Not enough evidence, Effective grain | **Requer comparação**, **Possível desvio**, **Evidências insuficientes**, **Granularidade válida** |
| Access permission (share link) | **Permissão** |

An example question to the AI Agent is in Portuguese, with metric and field names in English as the model has them.

Clients, embedding, lineage and tenants:

| English | Portuguese |
| --- | --- |
| disclosure (MCP); dry run | ressalva; simulação |
| the app (Claude, ChatGPT); desktop app | o aplicativo; aplicativo para computador |
| custom connector; developer mode | conector personalizado; modo de desenvolvedor |
| host application | a sua aplicação |
| view / edit / embed mode | modo de visualização / de edição / de incorporação |
| calculated member | membro calculado |
| impact list; lineage graph | lista de impacto; gráfico de linhagem |
| end date (tenant); usage guard (SPA) | data de término; guarda de rota |

Subscriptions, alerts and IM apps:

| English | Portuguese |
| --- | --- |
| owner (of a subscription or alert) | proprietário (the product says **Criador**, also the user type) |
| signature (HMAC, robot security) | assinatura digital |
| AI brief / figures summary | resumo de IA / resumo de números |
| breakdown (AI analysis) | decompor a variação (label: **atribuição**) |
| group robot / direct message | robô de grupo / mensagem direta |
| directory sync; self-registration | sincronização do diretório; autocadastro |
| linked, link (account) | vinculado, vínculo |
| in alarm; silence | em alarme; silenciar |
| inbound; thread (Slack) | entrada; thread |

The analysis pages:

| English | Portuguese |
| --- | --- |
| drill path | caminho de detalhamento |
| link, link conditions (cross-filter) | vínculo, condições de vínculo |
| to re-query | refazer a consulta |
| template (quick measure) | modelo pronto (the analysis model is then written out in full) |
| Along the rows; rank; running total; moving average | **Ao longo das linhas**; posição; total acumulado; média móvel |
| ties | empates |
| preset (relative date); rolling window | período pronto; janela móvel |
| relative component filters | Filtros relativos de componente |
| placeholder | marcador |
| target line; target report | linha de meta; relatório de destino |
| garbage collection; heap dump; swap | coleta de lixo; cópia do heap (heap dump); memória de troca (swap) |
| the reader | quem lê |

Paginated reports:

| English | Portuguese |
| --- | --- |
| choices; cascading | opções; em cascata |
| flat / formatted / data-only export | exportação plana / formatada / de somente dados |
| raw SQL permission | permissão de SQL nativo |
| *manage schedules* | *gerenciar agendamentos* |
| account form | balanço em duas colunas (label: "Lado a lado (forma de conta)") |
| structure dataset | conjunto de dados de estrutura |
| node, parent, top level, lowest level | nó, pai, primeiro nível, último nível |
| task (export); drawer; section; block | tarefa; painel lateral; seção; bloco |
| enforced user value | valor de usuário imposto |
| Parameter Management | gerenciamento de parâmetros |

Charts:

| English | Portuguese |
| --- | --- |
| field box, slot | caixa |
| On / Off as a default | Ativado / Desativado |
| in Preview (captions) | no modo de visualização |
| outlier, whiskers, IQR | valor atípico, bigodes, intervalo interquartil (IIQ) |
| segment, stack, band of a stacked area | segmento, pilha, camada (*faixa* for reference bands and bullet ranges) |
| tick; milestone; net total | marca; marco; total líquido |
| share; additive; cohort (funnel) | participação; somável; grupo |
| data point menu | menu do ponto de dados |
| actual (bullet, gauge) | real, valor real |
| bin | intervalo (the label is **Compartimentos**) |
| merged slice (pie) | fatia agrupada |
| small chart (Small multiples) | gráfico pequeno |
| status (KPI) | situação (the label is **ícone de status**) |
| link / node (Sankey) | ligação / nó |
| end caps (Range column) | extremidades |
| running total (Waterfall) | acumulado |

Visualization:

| English | Portuguese |
| --- | --- |
| jump settings (label) | configurações de salto |
| component palette | biblioteca de componentes |
| swatch; color well | amostra; caixa |
| mark "(cross-filter)" (label) | **(vinculação)** |
| map toolbox | ferramenta GeoJSON |
| China map inset | quadro |
| upstream / downstream filter | filtro de que ele depende / filtro dependente |
| end of a gradient or color bar | ponta |
| apply-on-demand mode | modo de aplicação sob demanda |

Counts inside a quoted message take Portuguese separators (*1.000 de 10.181*); values read from a screenshot stay as shown (*11.09M*).

Visualization, second part:

| English | Portuguese |
| --- | --- |
| Playback; plays by itself | Reprodução; passar sozinho |
| fork connector: stem, bar, branches; elbow bend | tronco, barra, ramos; cotovelo |
| table style template | modelo de estilo |
| accent color (tables) | cor de destaque (on tabs the label is **Cor principal**) |
| Page view, previewed | **Visualizar** |
| mobile layout | layout para celular (the button is **Layout mobile**) |

API pages, fixed sentences and words:

| English | Portuguese |
| --- | --- |
| Content type: none; Permission: None; Parameters: None. | nenhum; Nenhuma; Nenhum. |
| Any signed-in user | Qualquer usuário conectado |
| Creator or Administrator user type | Tipo de usuário Criador ou Administrador |
| the caller | quem faz a chamada |
| Omit to create; Leave out | Para criar, não envie; não envie |
| Default `false`. … | Padrão: `false`. … |
| Administrators only: … | Só administradores: … |
| Ignored when `x` is set | Ignorado quando `x` é enviado. |
| Comma-separated IDs; ID from […] | IDs …, separados por vírgulas; ID …, obtido em […] |
| HTTP 200 with `success: false` and a `msg`. | HTTP 200 com `success: false` e um `msg`. |
| HTTP 200 with `success: false`, `code` `"500"`, and the reason in `msg`. | HTTP 200 com `success: false`, `code` `"500"` e o motivo em `msg`. |
| Per entry in `data`, with `success: false`: | Em cada item de `data`, com `success: false`: |
| Response / When; HTTP status | Resposta / Quando; Status HTTP |
| The caller lacks Read / Full control on X | Quem faz a chamada não tem Leitura / Controle total em X |
| The caller's user type cannot create content. | O tipo de usuário de quem faz a chamada não pode criar conteúdo. |
| X does not exist or the caller cannot read it. | X não existe, ou quem faz a chamada não pode lê-lo. |
| `x` is missing / is empty; Any other failure. | Falta `x`. / `x` está vazio.; Qualquer outra falha. |
| Nothing is saved. | Nada é salvo. |
| Each X is reported separately. | A resposta traz o resultado de cada X separadamente. |
| The response is abridged. | A resposta acima está resumida. |
| This is **Y** in the console. | É o **Y** do console. |
| raw SQL / custom SQL / SQL fragments | SQL nativo / SQL personalizado / fragmentos de SQL |
| parent, home, target folder | pasta superior, pessoal, de destino |
| repository path; display name; top level | caminho no repositório; nome de exibição; primeiro nível |
| grant (ACL entry); locked | concessão; bloqueada |
| stored | gravado (salvar is what the user does) |
| epoch milliseconds; JSON string | epoch, em milissegundos; string JSON |
| condition builder; trigger (scheduler); export manifest | construtor de condições; gatilho; manifesto de exportação |

Release notes: headings and fixed phrases:

| English | Portuguese |
| --- | --- |
| title and H1 | Notas da versão 10.00 |
| Highlights; Upgrade notes | Destaques; Antes de atualizar |
| New Features; Bug Fixes; Important bug fixes | Novidades; Correções; Correções importantes |
| Report editor and viewer | Editor de relatórios e visualizador |
| Charts; Charts and maps; Charts and tables; Filters | Gráficos; Gráficos e mapas; Gráficos e tabelas; Filtros |
| Modeling and data; Calculations and the query engine | Modelagem e dados; Cálculos e mecanismo de consulta |
| AI Agent; Paginated reports | Agente de IA; Relatórios paginados |
| Console and administration; Sharing and embedding | Console e administração; Compartilhamento e incorporação |
| Security and sign-in; Multi-tenancy; Platform and operations | Segurança e login; Multilocação; Plataforma e operação |
| See X; Before, …; in 10.02; no longer | Veja [X]; Antes, …; na versão 10.02; não … mais |
| week to date; year on year (comparison) | acumulado da semana; comparação com o ano anterior |
| platform patch jar; multi-fact-table reports | jar de correção da plataforma; relatórios com várias tabelas fato |

| English (API, second part) | Portuguese |
| --- | --- |
| legacy call; JWT claims; revision; snapshot | chamada legada; campos do token; revisão; estado atual |
| self-registration; registration code | autocadastro; código de cadastro |
| built-in role; zero-based offset | função interna; posição contada a partir de zero |

Older release notes:

| English | Portuguese |
| --- | --- |
| Model Designer / Model Editor / Modeler | modelador |
| AI Assistant (9.x) | Agente de IA |
| topology view; snowflake model | vista de topologia; modelo floco de neve |
| mix / rate effect | parte que vem da mudança do peso no denominador / da própria razão |
| check-in / lease / lease code | check-in / concessão / código de concessão |
| seats | licenças |
