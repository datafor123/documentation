---
source: e91e6c8b6a
title: Configuração do sistema
description: Fusos horários da plataforma e dos locatários, padrões de cada locatário para relatórios e modelos, como o tema padrão dos relatórios, limites de consulta e de atualização, primeiro dia da semana, pasta de exemplos da página inicial e local onde ficam os dados de arquivos.
---

# Configuração do sistema

Em **Configurações › Geral › Configuração do sistema** ficam o fuso horário e os padrões que valem para o locatário inteiro. Só administradores veem a página.

![Configuração do sistema no locatário padrão: a seção Fuso horário, com o fuso horário da plataforma definido como Asia/Shanghai e a descrição dele, acima das configurações de relatórios](./images/settings-sysconfig-top.png)

## Fuso horário

Em cada locatário, o fuso horário define:

- quando são executados as assinaturas, os alertas e as assinaturas de relatórios paginados, e o que *hoje*, *mês passado* ou *este ano* significam nos filtros e períodos de alerta deles, nas datas das mensagens e nos nomes dos arquivos;
- nos aplicativos de mensagens, as datas das perguntas feitas sem um fuso horário do usuário, os horários de silêncio e o agendamento da sincronização de contatos;
- em que dia cada registro é contado nos painéis do [registro de auditoria](/documentation/System/Audit-Log/#overview-tab).

Há dois níveis. No locatário padrão, a linha se chama **Fuso horário da plataforma** e vale para todos os locatários que não definiram o próprio. Nos outros, ela se chama **Fuso horário do sistema**, e a primeira opção, **Igual à plataforma (*fuso*)**, faz o locatário seguir o fuso da plataforma, inclusive quando ele muda.

![O fuso horário de um locatário recorre ao da plataforma, e este ao do servidor; ele define agendamentos, datas relativas, datas das mensagens, aplicativos de mensagens e estatísticas de auditoria. Uma assinatura diária das 08:00 é executada às 08:00 de Xangai nos locatários que seguem a plataforma e às 08:00 de Los Angeles em um locatário definido como America/Los_Angeles](./images/time-zone-resolution.svg)

| | Locatário padrão | Outros locatários |
| --- | --- | --- |
| Nome da linha | **Fuso horário da plataforma** | **Fuso horário do sistema** |
| Padrão | **Igual ao servidor (*fuso*)**: o do sistema operacional do servidor do Datafor | **Igual à plataforma (*fuso*)** |
| Quem pode mudar | Administradores da plataforma (*Somente administradores da plataforma podem alterá-lo.*) | Administradores daquele locatário (*Somente administradores deste locatário podem alterá-lo.*) |
| A mudança afeta | O fuso da plataforma e todos os locatários que o seguem | Só este locatário |

Escolha o fuso em que são contados os seus dias de trabalho. A lista só oferece nomes de região, como *Asia/Shanghai*, *Europe/Berlin* ou *America/New_York*, e *UTC*: eles incluem as regras de horário de verão, o que um deslocamento fixo como UTC+08:00 não faz. Digite na lista para pesquisar. A pesquisa compara o texto exibido; por isso, digitar *Igual* encontra de novo a opção de seguir a plataforma ou o servidor depois que você já escolheu um fuso.

A mudança de fuso é salva junto com as outras configurações da página. Em cerca de 30 segundos, as próximas execuções das assinaturas e dos alertas dos locatários afetados são reagendadas. As estatísticas de auditoria deles também são refeitas, o que pode demorar se houver muitos registros. Os outros locatários não são afetados. A mudança fica no registro de auditoria como **Editar configurações do sistema**.

## Configurações

Algumas configurações só servem de ponto de partida para relatórios ou modelos **novos**; outras valem para **todos** os relatórios depois de reabertos.

| Grupo | Configuração | Padrão | Vale para |
| --- | --- | --- | --- |
| **Relatórios** | **Fonte padrão dos relatórios** | Padrão do sistema | Relatórios novos. Independe da fonte da interface. |
| | **Tema padrão dos relatórios**: Clássico, Simples, Negócios, Verde-azulado, Quente, Suave, Escuro, Azul tech, Grafite | Clássico | Relatórios novos. O tema define o fundo da página, a paleta e os estilos dos componentes; veja [Configurações da página](/documentation/Visualization/Size-Display/). |
| | **Esquema de cores padrão**: Padrão, Clássico, Amigável ao daltonismo, Pastel, Em pares, Escuro | Padrão | Relatórios novos |
| | **Estilo padrão da dica**: Escuro, Claro | Escuro | Relatórios novos |
| | **Mensagem sem dados**: **Mostrar** e **Texto** (até 100 caracteres) | Mostrar ativado, texto vazio | Todos os relatórios e componentes que não têm configuração própria para a falta de dados, depois de reabertos. Com o texto vazio, aparece *Sem dados* no idioma de cada pessoa. |
| **Modelagem** | **Formato padrão das medidas**: **Número** (`#,##0`, `#,##0.0`, `#,##0.00`) e **Porcentagem** (`0%`, `0.0%`, `#,##0.00%`) | `#,##0.00` e `#,##0.00%` | Medidas novas, depois de reabrir o modelador. **Número** é usado nas medidas e nas medidas calculadas novas. **Porcentagem** não é aplicada automaticamente: se a unidade de uma medida for %, defina você mesmo o formato. |
| | **Expiração de cache padrão dos modelos** (segundos, 0 = sem cache) | 0 | Modelos novos, depois de reabrir o modelador |
| | **Primeiro dia da semana**: Segunda-feira, Domingo | Segunda-feira | Todos os relatórios depois de reabertos: “esta semana”, “semana passada”, seletores de data, gráfico de calendário. Use a mesma definição de semana do modelo. |
| **Consultas e atualização** | **Limite padrão de linhas das consultas de gráficos** (de 100 a 200.000 linhas) | 20.000 | Todos os relatórios depois de reabertos, a menos que a página defina **Máx. registros de consulta** |
| | **Intervalo mínimo de atualização automática** (de 1 a 86.400 s) | 2 | Todos os relatórios, inclusive os compartilhados e os incorporados: intervalos menores passam a este valor |

<div align="left"><img src="./images/settings-sysconfig-report-theme.png" alt="Tema padrão dos relatórios definido como Clássico, com a lista aberta (Clássico, Simples, Negócios, Verde-azulado, Quente, Suave, Escuro e Azul tech) e a nota de que se aplica a novos relatórios e os existentes mantêm suas próprias configurações" width="790px" /></div>

Os relatórios novos guardam a fonte, o tema, o esquema de cores e o estilo da dica quando são salvos pela primeira vez, com **Salvar** ou **Salvar como**; mudanças feitas aqui depois não os alteram. Os relatórios criados antes da versão 11.00 usam o tema **Clássico** e continuam com a mesma aparência.

O **Limite padrão de linhas das consultas de gráficos** restringe as linhas que um gráfico busca. Se há mais pontos de dados do que o limite, o gráfico não é desenhado e pede que se adicione um filtro. O limite protege o navegador, não o banco de dados: a consulta enviada ao banco é a mesma. Antes da versão 11.00 o padrão era 5.000; por isso, gráficos com 5.000 a 20.000 pontos, que antes pediam um filtro, agora são desenhados. Um relatório cuja página define **Máx. registros de consulta** mantém esse valor.

A mensagem sem dados não fica guardada nos relatórios: é lida quando cada um é aberto. Os relatórios novos também começam com o estilo de tabela **Minimalista**, que não pode ser configurado aqui.

O tempo limite e a concorrência das consultas estão na página [Mecanismo de consulta](/documentation/System/Query-Engine/). O link para ela, em **Consultas e atualização**, aparece para os administradores do locatário padrão; os dos outros locatários não podem mudar esses valores. Os relatórios esperam uma consulta pelo tempo limite do mecanismo mais 10 segundos.

A chave **Construir automaticamente o índice de conhecimento**, que ficava aqui até a versão 10.02, está agora no alto de **Configurações › Agente de IA › Índices de conhecimento**; veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).

## Página inicial

![Seção Página inicial: Pasta de exemplos definida como /public/Samples, com a descrição e a indicação de que usa o valor padrão](./images/settings-sysconfig-samples-folder.png)

**Pasta de exemplos** é a pasta cujos relatórios a página inicial mostra em **Relatórios de exemplo**: os cinco modificados mais recentemente entre os que estão diretamente nela. **Ver tudo** abre a pasta. O padrão é **Público › Samples**; o seletor só oferece pastas de **Público**, e ao salvar o Datafor verifica se a pasta existe. A mudança aparece quando os usuários recarregam a página inicial. Como a lista e as capas são montadas está explicado em [Relatórios de exemplo](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

As permissões da pasta ficam por sua conta: quem pode ler um relatório dela o vê na página inicial, com a capa. Dê aos leitores acesso somente de leitura, para que alguém que abra um exemplo e o salve não o altere para todos.

## Dados de arquivos

A seção **Dados de arquivos** só aparece quando o administrador da plataforma permite que o locatário guarde os dados dos arquivos enviados em um PostgreSQL próprio. **Armazenamento dos dados de arquivos** informa então onde ficam os novos conjuntos de dados de arquivo, no banco interno do Datafor ou no banco do locatário, e **Alterar** troca de um para o outro. Os dados que ficam no banco do locatário não entram nos backups do Datafor. Veja [Conjunto de dados de arquivo](/documentation/Datasource/File-Dataset/).

## Trabalhar nesta página

- **Pesquisar configurações** filtra as linhas por nome e descrição.
- Cada linha mostra **Usar valores padrão** ou **Personalizado**; uma linha alterada mostra o valor padrão e **Restaurar padrão**.
- Assim que você altera algo, uma barra na parte de baixo conta as alterações (*n alterações não salvas*) e oferece **Ver alterações** (o valor anterior e o novo de cada configuração), **Descartar** e **Salvar**. Um valor que volta ao que era sai da conta. **Salvar** envia só as configurações alteradas, inclusive o fuso horário. Sair da página, ou fechar ou recarregar a aba do navegador, com alterações não salvas pede confirmação.
- Dois administradores podem salvar ao mesmo tempo sem que um sobrescreva as configurações do outro; se os dois mudarem a mesma, vale a que foi salva por último. Depois de salvar, a página mostra os valores mais recentes, com as mudanças dos outros administradores.
- Cada alteração salva fica no [registro de auditoria](/documentation/System/Audit-Log/) como **Editar configurações do sistema**, com o valor anterior e o novo.

As configurações são guardadas por locatário.

Veja também: [Visão geral das configurações](/documentation/System/Settings-Overview/) · [Configurações da página](/documentation/Visualization/Size-Display/) · [Fontes de texto](/documentation/Console/Fonts/)
