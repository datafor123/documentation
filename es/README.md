# Spanish documentation

What `/es/docs/` on datafor.cc shows. One file per English page, named after that page's address:

| permalink of the English page | Spanish file |
| --- | --- |
| `/documentation/Model/Query-Editor/` | `es/Model/Query-Editor.md` |
| `/api/Users/Delete a user/` | `es/api/Users/Delete-a-user.md` |
| `/release/11.00/` | `es/release/11.00.md` |

The website reads this folder when it is built. Pictures are the English pages' own; none are kept here. A page without a Spanish file is shown in English and marked EN. The legal pages (`es/Security/`) have contractual force: their clauses are not rearranged as the section on writing asks, and they change together with the English ones.

## When an English page changes

`source` in the front matter is the fingerprint of the English page as it was when the Spanish one was written. Once the English page changes, the fingerprint no longer matches and the website says so at the top of the Spanish page, until it catches up:

1. `node scripts/check-translations.mjs es` lists the pages that are behind.
2. `git log -p -- <English file>` shows what changed. Change the Spanish page.
3. `node scripts/check-translations.mjs es <address>`, for example `Model/Query-Editor`, compares headings, pictures, links, code and numbers.
4. `node scripts/check-translations.mjs es --stamp <address>` renews the fingerprint.

When an English page is renamed or moved, rename the Spanish file.

## What must not change (the script compares most of it)

- Headings: number, levels and order (anchors depend on them). An English body that opens with `# Title` keeps one, with the Spanish title; if it has none, add none.
- Facts, numbers, versions, limits, defaults, conditions, permissions and warnings: nothing added, lost, strengthened or weakened.
- Pictures: every one, beside what it shows. Copy `<div><img …></div>` lines whole and change only `alt`. The `alt` is in Spanish, says what the picture shows, names buttons as the text does, and holds no `"`; use “ ”.
- Links: every one, target and `#anchor` untouched. The words of the link are the Spanish title of the page, or fit the sentence.
- Code blocks byte for byte, comments included. Every distinct piece of inline code, unchanged.
- A `::: warning` stays a `::: warning`; `tip` and `details` keep their kind. The title after the word is translated.

## How it is written

Read the page, understand what the reader wants to get done, and write that in Spanish. Paragraphs, sentences and steps may be merged, split and reordered. The reader is an administrator, an analyst or a developer in Spain or Latin America, with the product open in front of them. The tone is that of a good manual: exact, calm, short. No selling, no jokes.

### Worked examples

1. Data Security. *Policies belong to one datasource. They do not grant access to content, and an enabled policy on one datasource does not protect another datasource.*
   - Stiff: Las políticas pertenecen a una fuente de datos. No otorgan acceso al contenido, y una política habilitada en una fuente de datos no protege otra fuente de datos.
   - Written: Cada política vale solo para la fuente de datos en la que se crea; las demás necesitan las suyas. Tampoco da acceso al contenido.

2. Report Editor Basics. *Drag the left edge of a pane to make it wider or narrower; double-click the edge to return to the default width.*
   - Stiff: Arrastre el borde izquierdo de un panel para hacerlo más ancho o más estrecho; haga doble clic en el borde para volver al ancho predeterminado.
   - Written: El ancho de un panel se cambia arrastrando su borde izquierdo; con doble clic en ese borde vuelve al predeterminado.

3. Funnel. *A funnel-shaped ranking of unrelated categories does not establish a conversion process; use a Clustered bar to rank unrelated categories.*
   - Stiff: Una clasificación en forma de embudo de categorías no relacionadas no establece un proceso de conversión; use barras agrupadas para clasificar categorías no relacionadas.
   - Written: Un embudo con categorías que no son etapas de un mismo proceso no mide ninguna conversión, solo las ordena por tamaño. Para eso son mejores las barras agrupadas.

4. Delete a user (API). *Deletes a user and removes their role assignments. Files in the user's home folder and permissions granted to the user are not removed.*
   - Stiff: Elimina un usuario y remueve sus asignaciones de rol. Los archivos en la carpeta de inicio del usuario y los permisos otorgados al usuario no son removidos.
   - Written: Elimina un usuario y lo quita de sus roles. Los archivos de su carpeta personal y los permisos que tuviera concedidos se conservan.

5. Metric Alerts. *It does not open a dashboard and does not need the render service; it runs a query and compares numbers.*
   - Stiff: No abre un panel y no necesita el servicio de renderizado; ejecuta una consulta y compara números.
   - Written: Para comprobarla basta una consulta que compara cifras: no se abre ningún panel ni interviene el servicio de renderizado.

6. Deploying Datafor Using Docker. *If you start the container without one, everything users create is stored in the container itself, and `docker rm` deletes it for good.*
   - Stiff: Si usted inicia el contenedor sin uno, todo lo que los usuarios crean es almacenado en el contenedor mismo, y `docker rm` lo elimina para siempre.
   - Written: Sin volumen, lo que crean los usuarios se guarda dentro del propio contenedor, y `docker rm` lo elimina de forma definitiva.

7. Understanding Paginated Reports. *It is made to be printed, exported to PDF or Excel, and sent on a schedule, where a dashboard is made to be looked at on a screen and filtered.*
   - Stiff: Está hecho para ser impreso, exportado a PDF o Excel y enviado según un programa, mientras que un panel está hecho para ser visto en una pantalla y filtrado.
   - Written: Sirve para imprimir, exportar a PDF o Excel y enviar de forma programada; el panel, en cambio, se consulta y se filtra en pantalla.

8. Cloud data warehouses. *Tables created later need their own grant.*
   - Stiff: Las tablas creadas más tarde necesitan su propia concesión.
   - Written: A las tablas que se creen después hay que darles permiso aparte.

### Signs of a translated text, and what to do

| Sign | Do |
| --- | --- |
| *permite* + infinitive, *le permite*, *hace posible* for every feature | Say who does what: “En **Capas** se ordenan los componentes”, not “El panel Capas permite ordenar…”. |
| *usted puede*, *puede* in every sentence | Imperative, or the plain fact. Never write the pronoun *usted*. |
| *es/son* + participle (*es guardado*, *son eliminados*) | *se* (*se guarda*), or the active with its subject. |
| Gerunds one after another, or a gerund for what happens next (*…, eliminando así los datos*) | A second verb with *y*, or a new sentence. |
| *el mismo, la misma, dicho, este último* for a noun | Repeat the noun, or leave it out. |
| *su, sus* where Spanish takes the article (*introduzca su contraseña*) | *la contraseña*. Keep *su* only when whose it is matters. |
| *Si… entonces*, *en caso de que*, *cuando* + subjunctive heading every sentence | Put the short condition first (*Sin controlador, …*; *Con dos o más componentes seleccionados, …*). |
| *Tenga en cuenta que, cabe señalar que, es importante, asegúrese de que* | Say the thing itself. *Compruebe que* is for a real check. |
| *simplemente, fácilmente, por favor* | Delete. |
| Chains of *de* (*la configuración de la caducidad de la caché del modelo*) | A verb, or two sentences. |
| Calques: *soportar, remover, asumir, basado en, aplicar para, luego de, en orden a, ser capaz de, proveer, reportar, la data* | *admitir, quitar o eliminar, suponer, a partir de o según, corresponder a, después de, para, poder, ofrecer o dar, notificar, los datos* |
| A list of sentences that all begin with the same word, a summary at the end of each paragraph | Vary, merge, cut. |
| A dash (—) or a semicolon in every sentence | A full stop. No long dashes at all. |

But the text must not go the other way either: no jokes, no slang, no rhetorical questions, no opinions, and no conclusion the English page does not draw.

### Spanish that every country reads as its own

- Neither *vosotros* nor *tú* nor *vos*. The reader is usted.
- *equipo* or *servidor* (not ordenador, computadora); *archivo* (not fichero); *costo* (not coste, except inside a label of the product); *teléfono* (not móvil or celular, except in a label); *presione* a key (not pulse, oprima); *escriba* or *indique* a value (rather than introduzca or ingrese); *complete* a form (not rellene, llene); *lista desplegable*; *firewall*.
- Choose the tense so that the text need not decide between *ha guardado* and *guardó*: the present (*Al guardar, …*), a participle (*con el informe guardado*), a noun (*tras la actualización*).
- For a feature, avoid *en tiempo real, en vivo, en directo*; the site says *con una consulta directa a la base de datos*.

## Names

A button, menu, tab, option, field or message is written as the product shows it in Spanish, in **bold**, without the English beside it. The website tells the reader once per page that the screenshots are in English. Look every label up in the product's language files; never guess one:

- Labels of the console, models, data sources, metrics, settings, subscriptions: the file `common/src/locales/es.json` is what the console loads (`console-common` in the lookup tool). `zzss-console-1` (`console`) is an older copy; use it only when the first has nothing.
- Labels of the report editor: `editor`, and `component:…` for one component. The AI Agent's: `agent`. The designer and viewer of paginated reports: `paginated`.
- When a file gives two translations, use the one from the screen the page is about.
- When the product has none, its interface shows the English label: write that one, in bold, unaltered (**HTTP Path**, **Catalog**).
- When the product's word would not let the reader find the button in an English screenshot, the English may follow in brackets, once per page at most: **Conexión de datos** (Data sources).
- In running text use the word of the list below even where a button says something poorer: the menu says **Conexión de datos**, the thing is *una fuente de datos*.
- Messages of the product are quoted in Spanish, in italics, with the inner quotation marks « » the product uses: *«Ventas» creado*. A message that the server always returns in English stays in English.
- Paths through menus: **Configuraciones › Datos › Controladores de base de datos**.
- Labels of other vendors' consoles (Snowflake, Google Cloud, Databricks, Azure, Slack…) and the role names in them stay as the English page has them.
- Sample data stays English, as in the screenshots: model, field, report, metric, file and member names (Larkwood Retail Sales, Net Sales, East), and what the reader types into an example.

Labels that come up on many pages:

| English | Product in Spanish |
| --- | --- |
| Home, AI Agent, Content, Data (left navigation) | **Inicio**, **Agente AI**, **Contenido**, **Datos** |
| Personal, Public, Favorites, Recent, Trash | **Personal**, **Público**, **Favoritos**, **Recientes**, **Papelera** |
| Data sources, Models, Metrics library | **Conexión de datos**, **Modelos**, **Biblioteca de métricas** |
| Database connections, File datasets (tabs) | **Fuentes de base de datos**, **Conjuntos de datos de archivo** |
| Settings; General, Access & Integration, Notifications, Operations, Data, AI Agent, Appearance | **Configuraciones**; **General**, **Acceso e integración**, **Notificaciones**, **Operaciones**, **Datos**, **Agente de IA**, **Apariencia** |
| Read, Edit, Delete, Full control | **Leer**, **Editar**, **Eliminar**, **Control total** |
| Create content (capability) | **Crear contenido** |
| Permissions, Data security, View item lineage, View activity | **Permisos**, **Seguridad de datos**, **Ver linaje del elemento**, **Ver actividad** |
| Visualizations, Analysis model, AI Agent, Layers (panes of the editor) | **Visualizaciones**, **Modelo de análisis**, **AI Agent**, **Capas** |
| Data, Style, Analytics, Actions, Components, Settings (tabs of a pane) | **Datos**, **Estilo**, **Análisis**, **Acciones**, **Componentes**, **Configuraciones** |
| Save, Save as, Preview, Edit, Apply, Cancel, Back | **Guardar**, **Guardar como**, **Vista previa**, **Editar**, **Aplicar**, **Cancelar**, **Atrás** |
| OK | **Aceptar** (in a few dialogs **OK** or **Entendido**: look it up) |
| Enable | **Habilitar** (in single sign-on **Activar**) |

## Terms

One word for one thing, on every page. They follow the website's glossary (`src/data/site.es.ts` there).

**Datafor and the console**: AI Agent *el agente de IA* (“asistente de IA” is only for Claude, ChatGPT and other outside ones); report editor *el Visualizador*, on its first mention in a page *el Visualizador, el editor de informes*, afterwards *el editor*; modeler *el modelador*; console *la consola*; left navigation *la navegación izquierda*; toolbar *la barra de herramientas*; pane (beside the canvas) *panel*, always with its name (*el panel **Capas***), and *panel lateral* where no name stands beside it; canvas *lienzo*; dialog *cuadro de diálogo*; tab *pestaña*; switch *interruptor*; check box *casilla*; drop-down list *lista desplegable*; tile *mosaico*; list *lista*; search box *cuadro de búsqueda*; edition *edición* (Enterprise, Multiinquilino, Community); plugin *complemento*; trash *la papelera*.

**Content**: report *informe*; dashboard *panel* (in a page about the editor, where panes are near, say *informe*); paginated report *informe paginado*; folder *carpeta*; share link *enlace compartido*; permission *permiso*; owner (of a file) *propietario*; template *plantilla*; backup *copia de seguridad*; to restore *restaurar*.

**Data sources**: data source, datasource *fuente de datos*; database connection *conexión de base de datos* or *conexión*; database *base de datos*; schema *esquema*; table, view, column, row *tabla, vista, columna, fila*; driver *controlador* (*controlador JDBC*); JAR file *archivo JAR*; connection pool, pooling *agrupación de conexiones*, the pool *el grupo de conexiones*; file dataset *conjunto de datos de archivo*, afterwards *conjunto de datos*; upload (noun) *carga*, to upload *cargar* a data file, *subir* a driver, a license or a model; to append *anexar*; refresh *actualizar los datos*; delimiter *delimitador*; header row *fila de encabezado*; data warehouse *almacén de datos*; service account *cuenta de servicio*; service principal *entidad de servicio*; grants (in the database) *permisos*; idle connection *conexión inactiva*; virtual warehouse *almacén virtual*, SQL warehouse *almacén de SQL*; catalog *catálogo*; key pair *par de claves*, passphrase *frase de contraseña*; sheet (Excel) *hoja*; wide table *tabla ancha*; host *host*; port *puerto*; time zone *zona horaria*; data preview *vista previa de datos*.

**Models**: analysis model *modelo de análisis* or *modelo*; semantic model *modelo semántico*; fact table *tabla de hechos*; dimension table *tabla de dimensión*; star schema *esquema en estrella*; snowflake model *modelo en copo de nieve*; relationship *relación*, to relate *relacionar*; join *unión* (*unión izquierda, interna*), join path *ruta de unión*, key *clave*; dimension *dimensión*; hierarchy *jerarquía*; level *nivel*; attribute *atributo*; member *miembro*; measure *medida*; calculated measure *medida calculada*; quick measure *medida rápida*; measure group *grupo de medidas*; calculated column *columna calculada*; aggregation table *tabla de agregación*; aggregation *agregación*; Query Editor *editor de consultas*; SQL view *vista SQL*; grain *granularidad*; time intelligence *inteligencia de tiempo*; unit *unidad*, display units *unidades de visualización*; cache *caché* (la caché); data dictionary *diccionario de datos*; business semantics *semántica de negocio*; business questionnaire *cuestionario de negocio*; synonym *sinónimo*; model diagnostics *diagnóstico del modelo*.

**Metrics and lineage**: metric *métrica*; Metrics Library *la biblioteca de métricas*; binding *vinculación*, to bind *vincular*; certified *certificada*; draft *borrador*; owner (of a metric) *responsable*; definition *definición*; lineage *linaje*; impact (of a change) *a qué afecta un cambio*, in a heading *impacto*; usage *uso*.

**Report editor**: component *componente* (the product also says *objeto visual*, only in its own messages); chart *gráfico*; field *campo*; axis *eje*; legend *leyenda*; data label *etiqueta de datos*; tooltip *información emergente*; reference line *línea de referencia*; small multiples *múltiplos pequeños*; table *tabla*, pivot table *tabla dinámica*, tree table *tabla jerárquica*; KPI card *tarjeta de KPI*; filter *filtro*, filter component *componente de filtro*, page filter *filtro de página*; cross-filter *filtro cruzado*, to cross-filter *aplicar un filtro cruzado*; cascading filters *filtros en cascada*; drill down (verb) *profundizar*, (noun) *exploración por niveles*, drill path *ruta de exploración*, drill up *subir un nivel*; drill through (noun) *perforación*, explained on first mention as *abrir otro informe desde un dato*; to export *exportar*; parameter *parámetro*, field parameter *parámetro de campo*; member group *grupo de miembros*; relative date *fecha relativa*; what-if analysis *análisis de hipótesis*; conditional formatting *formato condicional*, conditional colors *colores condicionales*; dynamic value *valor dinámico*; theme *tema*; color scheme *esquema de colores*; layer *capa*; format painter **Copiar formato**; undo, redo *deshacer, rehacer*; mobile layout *diseño móvil*; TV mode *modo TV*; wallboard *pantalla mural*; pop-up *ventana emergente*. The names of components are the product's (look them up); as a common noun they take a small letter (*un gráfico de barras agrupadas*).

**Paginated reports**: header and footer *encabezado y pie de página*; band *banda*; body *cuerpo*; section *sección*; crosstab *tabla cruzada*; dataset *conjunto de datos*; page break *salto de página*; group *grupo*; detail row *fila de detalle*; total, subtotal *total, subtotal*; designer *diseñador*; viewer *visor*; the menus say **Encabezado**, **Pie de página**, **Cuerpo**, **Banda**, **Secciones**, **Tabla cruzada**, **Salto de página**, **Conjuntos de datos**.

**Subscriptions and alerts**: subscription *suscripción*; alert *alerta*; to fire, triggered *dispararse, disparada*; threshold *umbral*; severity *gravedad*; Warning *advertencia*; recovery *recuperación*; to mute *silenciar*; recipient *destinatario*; delivery *envío*; delivery channel *canal de entrega*; schedule *programación*, scheduled *programado*; run *ejecución*; render service *servicio de renderizado*; mail server *servidor de correo*.

**AI**: AI *IA*; LLM, language model *modelo de lenguaje* (LLM only in the feature's name, *configuración de LLM*); provider *proveedor*; prompt *prompt*; knowledge index *índice de conocimiento*; embedding model *modelo de embedding*; quota *cuota*; MCP server, MCP client *servidor MCP, cliente MCP*; AI client *cliente de IA*; tool *herramienta*; insight component *componente de insight de IA*; answer *respuesta*; common questions *preguntas frecuentes*.

**Embedding, sign-in, security**: to embed *incrustar*, embedding *incrustación*, embedded analytics *análisis integrado*; embed token *token de incrustación* (the menu says **Tokens de inserción (JWT)**); personal token *token personal*; claim *claim* (masculine); origin, CORS *origen, acceso entre orígenes (CORS)*; to sign in *iniciar sesión*, sign-in *inicio de sesión*, signed-in user *el usuario con la sesión iniciada*; single sign-on *inicio de sesión único*; identity provider *proveedor de identidad*; password *contraseña*; to expire (token, key, license, password) *vencer*, expiry date *fecha de vencimiento* (*caducidad* is for the cache only, as in **Caducidad de la caché**); user type *tipo de usuario*; Administrator, Creator, Reader *administrador, Creador, Lector*; AI user *usuario de IA*; role *rol*, business role *rol de negocio* (the menu says **Roles comerciales**); capability *capacidad*; access control list *lista de control de acceso (ACL)*; data security *seguridad de datos*; row-level security *seguridad a nivel de fila (RLS)*; object-level security *seguridad a nivel de objeto (OLS)*; row policy *política de filas*, object policy *política de objetos*; subject *sujeto*; policy: enabled *activa*, disabled *inactiva*, in effect *en vigor*; a policy matches someone *se aplica a*; coverage gap *vacío de cobertura*; full-row exception *excepción con todas las filas*; to bypass data security *no estar sujeto a la seguridad de datos*; to validate *validar*; audit log *registro de auditoría*; white label *marca blanca*; tenant *inquilino*, multi-tenancy *multiinquilino* (*la arquitectura multiinquilino*), platform administrator *administrador de la plataforma*.

**Installation and operation**: to install, installation *instalar, instalación*; to deploy, deployment *implementar, implementación*; package *paquete*, update package *paquete de actualización*; to upgrade, upgrade *actualizar, actualización*; to extract *descomprimir*; server *servidor*; container, image, volume *contenedor, imagen, volumen*, tag *etiqueta*; host folder *carpeta del host*; reverse proxy *proxy inverso*; firewall *firewall*; port *puerto*, to publish a port *publicar*; heap *heap de Java*; repository (where Datafor keeps its content) *el repositorio*; log *registro*; to restart *reiniciar*; license *licencia*, machine code *código de máquina*; cluster *clúster*; environment variable *variable de entorno*; settings *configuración*, one setting *ajuste* or *opción*; default *predeterminado*, by default *de forma predeterminada*.

**API**: endpoint *endpoint*; call *llamada*, caller *quien hace la llamada*; request, response *solicitud, respuesta*; body *cuerpo*; header *encabezado*; field *campo*; string, integer, boolean, array, object: the type names stay English and in lower case; file *archivo*.

## Fixed words

| English | Spanish |
| --- | --- |
| Related topics (section) | Temas relacionados |
| Before you start, Before you connect | Antes de empezar, Antes de conectar |
| Requirements | Requisitos |
| Next steps, Next | Pasos siguientes, Siguiente paso |
| Troubleshooting | Solución de problemas |
| Limits | Límites |
| Example, Worked example | Ejemplo, Ejemplo completo |
| Highlights, Upgrade notes, Important bug fixes, New Features, Bug Fixes (releases) | Lo más destacado, Notas de actualización, Correcciones importantes, Novedades, Correcciones |
| Symptom, Problem, Cause, Fix, Check, What to do | Síntoma, Problema, Causa, Solución, Qué comprobar, Qué hacer |
| Setting, Option, Effect, Default, Notes, Meaning | Ajuste, Opción, Efecto, Valor predeterminado, Observaciones, Significado |
| Field, What to enter, Value | Campo, Qué indicar, Valor |
| To, You want to / Do this, Use | Para / Haga esto, Use |
| In short (tip) | En pocas palabras |
| Since 11.00, before 10.00, from 10.02 on | desde la versión 11.00 (*desde la 11.00* when a version was just named), antes de la 10.00, a partir de la 10.02 |
| yes, no, none, empty | sí, no, ninguno, vacío |

API pages. Titles are infinitives, always with the same verb:

| English | Spanish |
| --- | --- |
| Add, Add or modify, Modify | Crear, Crear o modificar, Modificar |
| Get, Query, List | Obtener (one thing or a list) |
| Set, Save, Patch (settings) | Guardar; Patch: Modificar en parte |
| Delete, Permanently delete, Restore | Eliminar, Eliminar de forma definitiva, Restaurar |
| Change ACLs for X | Cambiar la ACL de X |
| Check, Verify, Test | Comprobar; a rule or an expression: Validar; a connection or the mail server: Probar |
| Enable, Download, Upload, Copy, Move, Search | Activar, Descargar, Subir, Copiar, Mover, Buscar |
| Recaption | Cambiar el nombre visible de |

| English | Spanish |
| --- | --- |
| Method and path, Permission, Content type | Método y ruta, Permiso, Tipo de contenido |
| none (query string) | ninguno (cadena de consulta) |
| Parameters, Example, Errors, Response (headings) | Parámetros, Ejemplo, Errores, Respuesta |
| Name, In, Type, Required, Description | Nombre, En, Tipo, Obligatorio, Descripción |
| In: form, body, query, path, header | formulario, cuerpo, query, ruta, encabezado |
| Required: Yes, No, To update, Yes, on create | Sí, No, Al modificar, Sí, al crear |
| string array, integer array, file | array de string, array de integer, archivo |
| When (column of the errors table) | Causa |
| Response, Meaning, Typical `msg` | Respuesta, Significado, `msg` habitual |
| Administrator (permission) | Administrador |
| Any signed-in user; Anyone (no sign-in) | Cualquier usuario con la sesión iniciada; Cualquiera (sin iniciar sesión) |
| **Full control** on the connection | **Control total** sobre la conexión |
| HTTP 200 with `success: false`. | HTTP 200 con `success: false`. |
| Default: … | Valor predeterminado: … |
| Omit to create. | Se omite al crear. |
| Related: | Ver también: |

The first sentence of an API page says what the call does, in the third person: *Elimina un usuario…*, *Devuelve la lista…*. In *Causa*, a plain clause: *Falta `username`.*, *Quien hace la llamada no es administrador.* For a failure on the server, *No se pudo eliminar…*.

In the Data Security API a *rule* is what the console calls a policy: *política de filas* (Rows), *política de objetos* (Objs).

How the verbs were settled in the titles:

- One verb per operation, whatever the English title says: Get, Query, List and Preview are *Obtener*; Set and Save are *Guardar*; Add is *Crear*, except *Añadir a recientes*.
- *Obtener las…* with the article when the call returns all there are; *Eliminar modelos*, *Subir archivos* without it when the caller names them; *una conexión* for exactly one.
- Verify: *Validar* a policy or a model, *Probar* a connection (LDAP too), *Comprobar* a code, a name, an address.
- The browser form has *Iniciar sesión con formulario*, *Cerrar sesión con formulario*; the JSON calls are plain *Iniciar sesión*, *Cerrar sesión*.
- Where the English title names a field of the response (configList, grantedList), the title says what it holds: *las condiciones*, *los sujetos*.



## Titles

Every page has its Spanish title already: third column of `.cache/terms/docs-titles-es.tsv` in the website's repository (address, English title, Spanish title). Use it in the front matter and in the `# Title`, and in a link that names the page. A link that is part of a sentence keeps the words the sentence needs (*un [componente de filtro]*). A link to a heading uses the words of that heading.

- **Components** carry the name the component library shows, without *Gráfico de*: **Columnas agrupadas**, **Embudo**, **Cascada**, **Barras enfrentadas**, **Pastel**, **Línea**, **Sankey**. *Gráfico* stays in *Gráfico de calendario*, which would otherwise read as a date picker; *Diagrama* and *Mapa* always stay (*Diagrama de caja, de Gantt, de dispersión*; *Mapa coroplético*, *Mapa de árbol*). The area page is *Áreas*, because it covers two components.
- Names that mislead: Gauge is **Indicador** and Ring progress **Indicador circular**; Filled map is **Mapa coroplético**; Image map is **Mapa de imagen**; Date is **Fecha**. Explain them once at the start of the page, not in the title.
- Assist components: *Elementos auxiliares*, as in the site's menu; the product's group is called **Asistentes**, which is not the AI assistant.
- Show items with no data follows its option, **Mostrar ítems sin datos**; elsewhere in the text the word is *elementos* or *miembros*.
- Wallboard *pantalla mural* is the report; wall display *pantalla de pared* is the screen it hangs on.
- Understanding X: *Qué es X*. X Overview: *Introducción a X*, or *Qué es X* when the page defines a thing. A task is an infinitive, a feature its noun. Installation pages: *Instalación en X*. Authentication pages: *Autenticación X*. Releases: *Notas de la versión 10.00*, without *v* or *Datafor*.

Headings that other pages already link to; keep these words:

| Heading in | Words |
| --- | --- |
| System/Users | Restablecer una contraseña |
| System/License | Cambiar de servidor |
| System/Permission-Evaluation-Overview | Conexiones de datos: destinos y SQL personalizado; Modelos de análisis: ACL predeterminada y Leer sobre la fuente de datos |
| Multi-tenancy/Multi-tenancy | template0; Almacenamiento de los datos de archivos |
| Model/Advanced-Relationship-Modeling | Compartir dimensiones entre tablas de hechos |
| Best/Performance-Tuning | Aumentar el límite de memoria del servidor de Datafor |
| Subscriptions-and-Alerts/Setting-Up-Delivery | Servicio de renderizado |

The pages linked most often:

| Page | Title |
| --- | --- |
| Start/Datafor-Overview | Introducción a Datafor |
| Start/Set-Up-the-Sample-Data | Cargar los datos de ejemplo |
| Start/Create-Your-First-Analysis-Report | Crear su primer informe de análisis |
| Start/Basic-Operations-for-Report-Design | El Visualizador, el editor de informes |
| Setup/Installation-CentOS | Instalación en Linux compatible con RHEL |
| Setup/Deploying-Datafor-Using-Docker | Implementar Datafor con Docker |
| Setup/Deploying-Datafor-Behind-Nginx | Implementar Datafor detrás de Nginx |
| Setup/Upgrading-Datafor | Actualizar Datafor |
| Console/Quick-Tour-of-the-Console | Recorrido por la consola |
| Datasource/Supported-Databases | Bases de datos compatibles |
| Datasource/JDBC-Driver-Management | Controladores JDBC |
| Datasource/Configuring-MySQL-Data-Source | Configurar una fuente de datos MySQL |
| Datasource/Cloud-Data-Warehouses | Conectar almacenes de datos en la nube |
| Datasource/File-Dataset | Conjuntos de datos de archivo |
| Datasource/Data-Security | Seguridad de datos |
| Datasource/Row-Level-Security-in-Analytics | Seguridad a nivel de fila en los análisis |
| Model/Analysis-Model-Overview | Qué es un modelo de análisis |
| Model/Creating-an-Analysis-Model | Crear un modelo de análisis |
| Model/Establishing-Table-Relationships | Relacionar las tablas |
| Model/Advanced-Relationship-Modeling | Relaciones avanzadas |
| Model/Managing-Analysis-Models | Administrar los modelos de análisis |
| Model/Measures-and-Calculated-Measures | Medidas y medidas calculadas |
| Model/Creating-Hierarchy | Crear jerarquías |
| Model/Query-Editor | Editor de consultas |
| Model/Model-Diagnostics | Diagnóstico del modelo |
| Model/Business-Semantics-for-AI | Semántica de negocio para la IA |
| Model/Time-Dimensions-and-Time-Intelligence | Semántica de tiempo y ajustes predeterminados |
| Metrics-Library/Metrics-Library | Biblioteca de métricas |
| Lineage/Understanding-Lineage | Qué es el linaje |
| Lineage/Viewing-an-Items-Lineage | Ver el linaje de un elemento |
| Lineage/Lineage-Check | Comprobación de linaje |
| Visualization/Choose-a-Chart | Elegir un gráfico |
| Visualization/Adding-Charts | Añadir componentes |
| Visualization/Size-Display | Configuración de la página |
| Visualization/Filters | Filtros |
| Visualization/Filter-Subscriptions | Filtros vinculados y en cascada |
| Visualization/Display-Units | Unidades de visualización y decimales |
| Visualization/Tooltips-for-Chart-Components | Información emergente |
| Visualization/Mobile-Layout-View | Diseño móvil |
| Visualization/Empty-Data-and-Errors | Sin datos y mensajes de error |
| Analysis/Component-Level-Filtering | Filtrar un componente |
| Analysis/Cross-Filtering | Filtro cruzado |
| Analysis/Drill-down | Profundizar por niveles |
| Analysis/Drill-through | Perforación: abrir otro informe desde un dato |
| Analysis/Creating-Parameters | Crear parámetros |
| Paginated-Reports/Understanding-Paginated-Reports | Qué son los informes paginados |
| Subscriptions-and-Alerts/Setting-Up-Delivery | Configurar los envíos |
| AI-Agent/AI-Agent-Overview | Introducción al agente de IA |
| AI-Agent/AI-Chat | Agente de IA |
| AI-Agent/AI-Feature | Activar las funciones de IA |
| AI-Agent/LLM-Configuration | Configuración de LLM |
| AI-Agent/Preparing-Data-for-AI | Preparar los datos para la IA |
| AI-Agent/Connect-AI-Clients | Conectar clientes de IA (MCP) |
| Embedded/SDK-Embedding | Incrustación con el SDK |
| Embedded/Share-link | Enlaces compartidos |
| Multi-tenancy/Multi-tenancy | Arquitectura multiinquilino |
| System/Settings-Overview | Resumen de las configuraciones |
| System/System-Configuration | Configuración del sistema |
| System/Access-Control-List | Lista de control de acceso (ACL) |
| System/Permission-Evaluation-Overview | Cómo se evalúan los permisos |
| System/Users | Usuarios y tipos de usuario |
| System/Audit-Log | Registro de auditoría |
| System/Single-Sign-On | Introducción al inicio de sesión único |
| System/JWT | JSON Web Token (JWT) |
| System/License | Licencia y activación |
| System/backup | Copia de seguridad y restauración |
| Best/Performance-Tuning | Ajuste de rendimiento y capacidad |

## Form

- **Titles and headings**: sentence case, no full stop. A task is an infinitive (*Añadir un controlador*), a thing is a noun (*Tipos de columna*). A number at the start of an English heading stays.
- **Steps**: imperative of usted, one action per step: *haga clic en* a button, *elija* a menu entry or an option, *abra* a page, *seleccione* an object, *escriba* a text, *active* and *desactive* a switch, *marque* and *desmarque* a box, *arrastre*. Say where before what: *En **Conexión de datos**, haga clic en **Nueva conexión**.*
- **Tables**: cells that describe what something does have the third person (*Muestra…*, *Elimina…*), those that tell the reader what to do the imperative. A full stop only in cells that are sentences.
- **Quotation marks** “ ”, inside them ‘ ’. « » only inside a message quoted from the product. No straight quotes in the text.
- **Punctuation**: no comma before *y* in a list, no *y/o*, no `!`, no long dash. A colon is followed by a small letter. After *Ejemplo:* or *por ejemplo,* no capital.
- **Numbers**: decimal comma and thousands point, none in four figures: `5.094.084,39`, 31.673 filas, 1440 px. One-word numbers in a sentence are words (*tres pestañas*, *veinte tiendas*), except measures, limits, settings and anything with a unit. Values inside code, values that a message shows and formats that the page explains stay as the English page has them.
- **Units and signs**: a space between figure and unit (8 GB, 640 px, 30 segundos); `&nbsp;` before % in the text (40&nbsp;%), a plain space in front matter and `alt`.
- **Dates**: *22 de diciembre de 2026*; months and weekdays in lower case.
- **Keys**: **Enter**, **Esc**, **Supr**, **Ctrl+Z**, **Alt+2**; *mantenga presionada **Ctrl** y haga clic*.
- **Bold** for labels only, never for emphasis the English page does not have. The full stop or comma goes outside the bold.
- **Acronyms** have no plural *s*: *las API, los KPI*. Feminine: la API, la URL, la ACL, la IA. Masculine: el SDK, el JWT, el PDF, el KPI, el SQL.

## Settled while writing

Words the later batches fixed; they hold for every page.

| English | Spanish |
| --- | --- |
| sample report, samples folder | informe de ejemplo, carpeta de ejemplos |
| cover (of a report) | portada |
| placeholder image | imagen provisional |
| sidebar, top bar | barra lateral, barra superior (the left navigation of the console stays *navegación izquierda*) |
| dump, to dump (database) | volcado, volcar |
| Needs comparison (grain) | **Requiere comparación** |
| verdict | veredicto |
| governed (metric) | gobernada |
| calculation relation | relación de cálculo |
| Ratio (calculation method) | **Ratio** |
| proxy buffer, upstream | búfer, servidor de destino |
| progress title (AI Agent) | título de avance |
| LLM API key | clave de API del modelo de lenguaje |

An example question to the AI Agent is in Spanish, with metric and field names in English as the model has them: *¿Cuál fue la Gross Margin Rate por región en 2025?*

The AI Agent's pages:

| English | Spanish |
| --- | --- |
| dispatch worker, routing worker, launcher | proceso de análisis, proceso de enrutamiento, lanzador |
| co-located / split deployment | en el mismo servidor / en servidores separados |
| model profile, stage, scheme, structured output (LLM) | perfil de modelo, etapa, esquema, salida estructurada |
| model author, metric owner | autor del modelo, responsable de la métrica |
| composer, model selector, answer card, basis, follow-up | cuadro de preguntas, selector de modelo, tarjeta de respuesta, base, pregunta de seguimiento |
| investigation, evidence, ties | investigación, evidencias, empates |
| contribution / share | contribución / participación |
| drift, governance notes, index build | desviación, notas de gobierno, construcción |

A label with an accent missing in the product (*Pongase*, *limite*) is written correctly.

The system pages:

| English | Spanish |
| --- | --- |
| seat (License) | plaza |
| check-in; lease, lease code | registro de la licencia; arrendamiento, código de arrendamiento |
| allow-list | lista de permitidos |
| preflight | solicitud previa (preflight), on first use |
| hand over (private content) | transferir |
| machine code | código de máquina |
| embed token | token de incrustación; the label stays **Tokens de inserción (JWT)** |
| Viewing (audit category) | label **Consultas**; in text *aperturas*, since *consultas* reads as database queries |

Switches differ by screen and the page follows the screen: single sign-on **Activar**, JWT and CORS **Habilitar**, user form **Activo**.

The model pages:

| English | Spanish |
| --- | --- |
| caption | nombre visible (the label is **Subtítulo**) |
| bridge table; conformed dimension; role-playing table | tabla puente; dimensión común; tabla que cumple varios roles |
| badge | distintivo |
| foreign / primary key | clave foránea / primaria |
| sensitive connection | conexión sensible |
| expand / collapse | expandir / contraer |
| display scale K, M, B | **mil**, **M**, **mil M** |

Clients, embedding, lineage and tenants:

| English | Spanish |
| --- | --- |
| gross profit | ganancia bruta |
| disclosures (of an answer) | avisos |
| host page | página contenedora |
| view / edit / embed mode | modo de vista / de edición / de incrustación |
| dry run | simulación |
| metric switch | selector de métrica |
| developer mode, workspace (ChatGPT) | modo de desarrollador, espacio de trabajo |
| impact list; lineage graph | lista de impacto; gráfico de linaje |
| field-level record | registro a nivel de campo |
| platform / tenant administrator | administrador de la plataforma / del inquilino |

The analysis pages:

| English | Spanish |
| --- | --- |
| along the rows | a lo largo de las filas |
| row limit | límite de filas (the menu item is **Top/Bottom N**) |
| "others" item | elemento *Otros* |
| same parent (member) | mismo elemento superior (*padre* only in the MDX reference) |
| drill-down / drill-through mode | modo de profundizar / modo de perforación |
| placeholder (title, URL) | marcador |
| chip of a field | etiqueta |
| bin (histogram) | intervalo |
| case-insensitive | sin distinguir mayúsculas de minúsculas |
| garbage collection; swap | recolección de basura; memoria de intercambio |

Paginated reports:

| English | Spanish |
| --- | --- |
| parent-child table | tabla padre-hijo |
| structure dataset | conjunto de datos de estructura |
| account form; statement | forma de cuenta; estado, estado detallado |
| top level; lowest level | primer nivel; último nivel |
| raw SQL permission | permiso de SQL nativo |
| Parameter Management | gestión de parámetros (**Herramientas › Parámetros** at first mention) |
| value source | origen del valor |
| *manage schedules* | permiso para administrar programaciones |
| formatted / data only / flat export | con formato / solo datos / plano |
| background task; drawer | tarea en segundo plano; panel lateral |

Charts:

| English | Spanish |
| --- | --- |
| slot, box, field group | cuadro |
| palette (component library) | biblioteca (*paleta* is for colours) |
| data point menu | menú del punto de datos |
| to merge axes | fusionar |
| segment; stack; slice (pie, donut) | segmento; pila; sector |
| tick marks; basemap | marcas; mapa base |
| gauge pointer | aguja (the label is **Color del puntero**) |
| whisker, outlier, quartile, sample, cohort | bigote, valor atípico, cuartil, muestra, cohorte |
| normalised; additive | normalizado; aditiva |
| share (of a total); milestone | proporción (*participación* for a market or contribution); hito |
| average order value | valor promedio del pedido |

Subscriptions, alerts and messaging apps:

| English | Spanish |
| --- | --- |
| IM app; direct message; group robot | aplicación de mensajería; mensaje directo; robot de grupo |
| owner (of a subscription or alert) | propietario (the interface says **Creador**, also the user type) |
| render (noun); headless Chromium | un renderizado; Chromium sin interfaz gráfica |
| retention | retención |
| placeholder (template) | marcador |
| opt out, stop receiving | dejar de recibir |
| attribution | *atribución* in labels, *desglose* or *análisis de IA* in text |
| ticketing tool | herramienta de incidencias |
| HTTP headers | encabezados (the label is **Cabeceras**) |
| directory sync; trigger (of a run) | sincronización del directorio; disparador |
| bin (histogram) | intervalo (the label is **Rangos**) |
| node, link (Sankey); spoke (radar); end caps (Range column) | nodo, enlace; radio; remates de los extremos |
| running total (Waterfall) | acumulado |
| cycle tooltips | recorrido automático |
| automatic chart title | *Net Sales por Month* |

API pages, fixed sentences and words:

| English | Spanish |
| --- | --- |
| Parameters / Errors / Permission: None | Ninguno |
| Content type: none | ninguno |
| Administrators (permission) | Administrador |
| Creator or Administrator user type | Tipo de usuario Creador o Administrador |
| the caller | quien hace la llamada |
| object[] | array de object |
| Default `false`. Include… / Add… | Valor predeterminado: `false`. Incluye… / Añade… |
| Omit / Leave it out | Se omite para… |
| Administrators only: … | Solo administradores: … |
| Ignored when `x` is set | No se tiene en cuenta si se envía `x` |
| ID from X | ID que devuelve X |
| Comma-separated IDs | ID …, separados por comas |
| Lists… / Returns… | Devuelve la lista de… / Devuelve… |
| This is **X** in the console | Equivale a **X** en la consola |
| Each X is reported separately. | El resultado se indica por separado para cada X. |
| The response is abridged | La respuesta está abreviada |
| as a JSON string | como cadena JSON (`string` only as a type) |
| epoch milliseconds | milisegundos desde la época Unix |
| HTTP 200 with `success: false`, `code` `"500"`, and the reason in `msg`. | HTTP 200 con `success: false` y `code` `"500"`; el motivo está en `msg`. |
| HTTP 200 with `success: false` and a `msg`. | HTTP 200 con `success: false` y un `msg`. |
| Per entry in `data`, with `success: false`: | En cada elemento de `data`, con `success: false`: |
| The caller lacks X on Y. | Quien hace la llamada no tiene **X** sobre Y. |
| The caller's user type cannot create content. | El tipo de usuario de quien hace la llamada no puede crear contenido. |
| A required field is missing. | Falta un campo obligatorio. |
| `x` is empty. | `x` está vacío. |
| No X has this ID/name. | Ningún/Ninguna X tiene este ID/nombre. |
| Any other failure; Other text | Cualquier otro error; Otro texto |
| raw SQL; target; unrecognized target | SQL directo; destino; destino no identificado |
| repository item / path; parent, home, target folder | elemento del repositorio / ruta en el repositorio; carpeta superior, personal, de destino |
| locked policy; grants (ACL) | política bloqueada; permisos concedidos |
| condition builder; manifest | editor de condiciones; manifiesto |

Visualization:

| English | Spanish |
| --- | --- |
| tile (component palette); tile (map) | mosaico; tesela |
| swatch | muestra |
| truncated results | resultados cortados |
| required single selection | selección única obligatoria |
| upstream / downstream filter | filtro anterior, filtro del que depende / filtro dependiente |
| apply-on-demand mode | modo Aplicar |
| map toolbox | herramienta GeoJSON |
| outline groups, frozen panes (Excel) | grupos de esquema, paneles inmovilizados |
| expand / collapse (tree tables) | desplegar / contraer |

Release notes: headings and fixed phrases:

| English | Spanish |
| --- | --- |
| title and H1 | *Notas de la versión 10.00* (no "v", no "Datafor") |
| Highlights; Upgrade notes | *Lo más destacado*; *Notas de actualización* |
| New Features; Bug Fixes; Important bug fixes | *Novedades*; *Correcciones*; *Correcciones importantes* |
| Report editor and viewer | *Editor y visor de informes* |
| Charts; Charts and tables; Charts and maps; Filters | *Gráficos*; *Gráficos y tablas*; *Gráficos y mapas*; *Filtros* |
| Modeling and data; Calculations and the query engine | *Modelado y datos*; *Cálculos y motor de consultas* |
| AI Agent; Paginated reports | *Agente de IA*; *Informes paginados* |
| Console and administration; Sharing and embedding | *Consola y administración*; *Uso compartido e incrustación* |
| Security and sign-in; Multi-tenancy; Platform and operations | *Seguridad e inicio de sesión*; *Arquitectura multiinquilino*; *Plataforma y operación* |
| (new); off / on by default; no longer | *(nuevo)*; *desactivado / activado de forma predeterminada*; *ya no* |
| Existing reports keep their setting | *Los informes existentes conservan su ajuste* |
| a version in running text | *la 10.02*, *antes de la 10.00* |
| Top N; week to date; year on year | *los N primeros*; *acumulado de la semana*; *comparación interanual* (measure: *variación interanual*) |
| fact table; display name; platform patch | *tabla de hechos*; *nombre visible*; *revisión de la plataforma* |
| self-registration; sign-in lock; headless Chromium | *registro por cuenta propia*; *bloqueo de inicio de sesión*; *Chromium sin interfaz gráfica* |

Visualization, second part:

| English | Spanish |
| --- | --- |
| geocoder | geocodificador |
| top-level row; parent row; direct reports | fila de primer nivel; fila superior; personas que dependen directamente de… |
| stem, bar, branches (fork connector) | tronco, barra, ramas |
| live value | valor que se actualiza solo |
| Pre-change (Web page) | the label is **Antes del cambio** |

| English (API, second part) | Spanish |
| --- | --- |
| nodes / edges; fingerprint (of a revision) | nodos / aristas; huella |
| registration code; self-registration | código de registro; registrarse por cuenta propia |
| built-in role; enabled / disabled users | rol integrado; usuarios activos / desactivados |
| New in 10.00; legacy (endpoint) | Disponible desde la versión 10.00; método antiguo |

Older release notes:

| English | Spanish |
| --- | --- |
| Model Editor | editor de modelos (old name of the modeler) |
| topology view; tenant template | vista de topología; inquilino plantilla |
| primary key; append files or sheets | clave primaria; anexar |
| mix / rate effect | efecto de composición / efecto de la tasa |
| metrics, metric card (4.x to 6.06) | medidas, tarjeta de medida |
| subscribed components (4.00, 7.05) | the components whose filters a chart receives, never "suscripción" |
