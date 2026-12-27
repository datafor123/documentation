---
title: Connect AI Clients (MCP)
permalink: /documentation/AI-Agent/Connect-AI-Clients/
description: Ask Datafor from Claude, claude.ai, ChatGPT, Codex, Cursor and other MCP clients under your own permissions, sign in with a personal token from My account, and prepare the server as an administrator.
createTime: 2026/10/09 18:00:00
---

# Connect AI Clients (MCP)

Datafor offers an MCP (Model Context Protocol) server, so you can ask about your data from the AI assistant you already use: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor, VS Code, Cherry Studio, or any agent that supports MCP. Each question runs as a governed query in Datafor under your own account. The AI client sees only the analysis models and data you can see in Datafor.

By default Datafor returns the result rows, the query behind them and any disclosures, and the AI client writes the answer from those rows. Datafor instructs the client never to change a value and to label anything it calculates itself as its own work.

This page applies to Datafor 10.00 and later.

To try Datafor quickly in Claude or ChatGPT, start with [Try Datafor in Claude and ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

## 1. What the AI client can do

Once connected, the client has five Datafor tools:

| Tool | What it does |
| --- | --- |
| `list_models` | Lists the analysis models you may query, with search and paging. |
| `explore_model` | Describes one model as you may see it: its metrics, dimensions and time fields, and the Metrics Library metrics bound to it (section `governed_metrics`: definition, unit, whether higher is better, suggested dimensions). With `values`, it lists the members of up to eight fields instead, for example the regions or channels you can see; `value_search` narrows them by text. |
| `ask_datafor` | Asks one question in natural language and returns the result rows, the query behind them, the disclosures and an `analysis_context_id` for follow-ups. It is also used to answer a clarification. |
| `compose_report` | Builds a Datafor report from the results of earlier `ask_datafor` calls and returns a link to open it. See [Build a report from the conversation](#build-a-report-from-the-conversation). |
| `describe_report` | Reads the structure of a report you can open, found by name, link or path: its tabs, components, their metrics and groupings, the current filter values and the report's theme. It returns no data values. |

`generate_sample_questions` was removed in 10.03: clients write sample questions themselves from what `explore_model` returns.

- **Same permissions as in Datafor.** A model you cannot open in Datafor is not listed, and row-level policies apply as usual.
- **Nothing changes in Datafor without you.** The tools run queries and read. `compose_report` stores a report draft that only you can open; it becomes a report only when you save it in Datafor. Building indexes, editing models and other administration are not available.
- **No raw access.** The client gets no SQL, MDX, back-end payloads or other users' data.
- **Answers are written by the client.** The wording therefore differs from an answer on the **AI Agent** page. If you want Datafor's own written analysis, say so; the client then asks with `detail: "insight"` (see section 5).

## 2. Create your personal token

An AI client signs in to Datafor with a **personal token**. The token stands for you and your permissions: it contains only your user name and an expiry date, not your roles, so signing in with it gives you the permissions you have in Datafor at that moment. It never contains your password, it expires, and you can revoke it on its own.

1. In the portal, open the account menu at the top right and choose **My account**, then the **Personal tokens** tab.
2. Note the **MCP address** at the top of the page. "This address only works on the computer Datafor is installed on…" means the server listens on that computer only; to connect from another computer, your administrator must publish an address (section 8.2). "No public address is configured…" means the administrator opened the server to the network without naming a public address; if it does not connect, ask for the public MCP address.
3. Click **New token**, give it a name (for example the client it is for), choose how long it stays valid (7, 30, 90 or 180 days, up to the maximum your administrator set, never more than 365), and confirm.
4. The token is shown **once**. Copy it now and paste it into your client as described in section 3.

The page lists every token you have created: name, creation and expiry time, last use and status:

| Status | Meaning |
| --- | --- |
| **Active** | The token works. Only active tokens have **Revoke**. |
| **Expired** | Past its expiry date |
| **Inactive** | Not used for 90 days in a row (or never used in the 90 days after it was created). It does not come back; create a new token. |
| **Revoked** | Revoked by you or an administrator |

Expired, inactive and revoked tokens disappear from the list after 90 days. When you change computers or a token may have leaked, click **Revoke** on that row and create a new one. A revoked token stops working at once, and the sessions opened with it end. An AI client connected over MCP can keep working for up to a minute, because the MCP server caches token checks for 60 seconds; other nodes of a cluster also follow within a minute.

| The page says | What it means |
| --- | --- |
| "Your administrator has not turned on personal tokens." | Self-service tokens are off on the server. Ask your administrator to enable them (section 8.1). Without them the AI client cannot connect. |
| "This session was signed in with a token…" | You opened the portal with a token. Sign in with your account to create or revoke tokens. |
| No MCP address | The AI Agent service is not reachable from the portal, or the MCP channel is switched off (section 8.4). |

In the sections below, `<MCP address>` and `<token>` stand for these two values.

## 3. Set up your AI client

### Claude Desktop

Claude Desktop reaches Datafor through the Datafor extension, `datafor.mcpb`. Node.js 18 or later must be installed, because the extension runs `npx`. On its first start, `npx` downloads the `mcp-remote` package.

1. Download [datafor.mcpb](/downloads/datafor.mcpb). The same file is in every Datafor installation, at `bi-server/ai-agent/claude-extension/datafor.mcpb` on the Datafor computer; if you cannot download it, ask your administrator for that copy. One file serves Windows and macOS.
2. In Claude Desktop, open **Settings › Desktop app**, click **Manage** next to **Extensions**, then **Advanced settings › Install extension**, and choose the file. You can also drag the file into the Claude window.
3. Fill in the extension settings:

   | Field | Value |
   | --- | --- |
   | **URL** | `<MCP address>`. Default `http://127.0.0.1:38081/mcp`. |
   | **Personal token** | `<token>`. |
   | **npx path** | Usually empty. Fill in the full path only when Claude cannot find `npx`. |

4. Open a **new** conversation (open conversations do not load a new extension) and ask: "Use Datafor to list the analysis models I can access."

If Claude Desktop starts before Datafor is up, the extension keeps retrying for about two and a half minutes on its first connection. Without a token the extension does not start and writes the reason to its log. To upgrade the extension, uninstall the old version first, then install the new one.

### Claude Code

Run this command in a terminal with your two values, then reopen Claude Code:

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

`claude mcp list` should show the server as connected. Claude Code and Claude Desktop keep separate configurations: a server added with `claude mcp add` does not appear in Claude Desktop conversations, and the other way round.

### Codex and the ChatGPT desktop app (desktop app, CLI and IDE extension)

1. Open your Codex user configuration: `~/.codex/config.toml` on macOS and Linux, `%USERPROFILE%\.codex\config.toml` on Windows, or `config.toml` in `$CODEX_HOME` when that is set.
2. Add this section and keep the rest of the file. If a `datafor` server is already there, update its section instead of adding a second one.

   ```toml
   [mcp_servers."datafor"]
   url = "<MCP address>"
   tool_timeout_sec = 600

   [mcp_servers."datafor".http_headers]
   "Authorization" = "Bearer <token>"
   ```

3. Save, restart Codex, open a new conversation and ask: "Use Datafor to list the analysis models I can access."

The desktop app, the CLI and the IDE extension on one computer share this configuration, and so do the ChatGPT desktop app's MCP servers (**Settings › Plugins › MCP**). Write the header value as `Bearer ` followed by the token; the token alone is also accepted. Codex connects to the HTTP server directly: no extension, Node.js or `codex mcp login` is needed. `tool_timeout_sec = 600` leaves time for slower analyses. In the CLI, `codex mcp list` shows the configuration and `/mcp` the connection status. Codex cloud tasks do not read the configuration on your computer.

### claude.ai custom connectors and ChatGPT apps

claude.ai (and its custom connectors in the Claude desktop and mobile apps) and ChatGPT on the web connect from Anthropic's and OpenAI's cloud, not from your computer. They cannot send a fixed request header for each user, so they sign in through OAuth instead:

1. You add Datafor with `<MCP address>`. This works only when the address is published on the internet over HTTPS (section 8.3).
2. The app registers itself with Datafor and opens a Datafor page in your browser. If you are not signed in to Datafor, you sign in first (single sign-on works as usual) and come back to the page automatically.
3. The page names the app and the site it will send you back to, and shows the account you are signed in with. Click **Allow**. Datafor creates a personal token for the app and hands it over; you do not create, copy or paste anything. **Cancel** aborts the connection.

The app holds the token until the token expires (one year) or has not been used for 90 days, then asks you to connect again: click **Allow** once more. The token is listed on **My account › Personal tokens** as "AI client · *app name* · *date*"; revoking it there disconnects the app. Connecting an app that is already connected replaces its connection: the page says *… is already connected to Datafor. Allowing replaces that connection, and the token it was given before is revoked.*

Users of a tenant connect with the same address and are signed in to their own tenant. If they are not signed in, Datafor sends them to the sign-in page of the tenant they last signed in to; on the platform sign-in page they see *Tenant users: sign in at your tenant's sign-in address first, then connect again from your AI client.*

If the page asks you to paste a personal token instead, the Datafor server does not have the connection page yet (it is older than the MCP server). Create a token as in section 2 and paste it. Adding `?manual=1` to the sign-in address opens that page on purpose.

- **claude.ai:** **Customize › Connectors › + Add › Add custom connector**, URL `<MCP address>`, authentication **Sign in now**, OAuth client **Register automatically** (Datafor does not accept Claude's published identity), no request headers. On Team and Enterprise plans an owner adds the connector under **Organization settings › Connectors**, and each member connects with their own Datafor account.
- **ChatGPT:** an app in developer mode, available in Business, Enterprise and Edu workspaces: **Apps › Create**, MCP server URL `<MCP address>`, authentication **OAuth**, then **Scan Tools** and **Create**. An admin publishes it for the workspace, and each member connects with their own Datafor account.

Step-by-step instructions are in [Try Datafor in Claude and ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

### Cursor, VS Code, Cherry Studio and other clients with a JSON configuration

Paste this into the client's MCP configuration file (see the client's own documentation for where it is), then restart the client:

```json
{
  "mcpServers": {
    "datafor": {
      "type": "http",
      "url": "<MCP address>",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

If the client cuts tool calls off after a short time, raise its tool timeout. A question usually takes under a minute; with Datafor's written analysis it can take about three minutes.

### Any agent that supports MCP

Any client that speaks MCP over Streamable HTTP can connect: the server address is `<MCP address>` and the request header is `Authorization: Bearer <token>`. Write the token only into the client's configuration or secret store, never into a chat. Once connected, Datafor hands the agent its own usage notes as server instructions (settle the model first, explore an unknown model, ask one step at a time, pass the context for follow-ups, keep Datafor's numbers), so no prompt needs to be pasted.

## 4. Check the connection

Ask these three questions in order. When all three return results, the connection works end to end:

1. "Use Datafor to list the analysis models I can access."
2. "Use Datafor to show the metrics and dimensions of the model "_model name_", then suggest a few questions I could ask."
3. "Use Datafor to analyze: _a business question you care about_."

Back on **My account › Personal tokens**, the token's **Last used** time updates.

## 5. Asking from an AI client

- **One step at a time.** Ask a question that one query can answer: a metric, the dimensions and the time range. The client should split a complex question into such steps itself.
- **The model is optional.** Name it when you know it. Otherwise Datafor picks one from your models and the Metrics Library bindings, or asks you to choose; the client should tell you which model answered (`data.resolved_model`).
- **Follow-ups keep the context.** "Now by month" or "only East" continues the earlier analysis; the client passes back the `analysis_context_id` of the step you build on, which can be any earlier step.
- **Answer clarifications.** When Datafor needs a choice, the client shows the options; pick one and the analysis continues.
- **Disclosures are relayed.** Assumptions, member mappings, omitted parts and truncation come back as disclosures, and the client must tell you each one.
- **Forecasts and causes go to Datafor first.** The client relays what Datafor answers and computes beyond it only if you ask, labelled as its own work.
- **Data or insight.** The default (`detail: "data"`) returns rows, the query and disclosures, and Datafor writes no analysis or follow-ups. With `detail: "insight"`, Datafor also writes its own analysis, may run several queries for a complex question and can take about three minutes. Ask for it explicitly.
- **Row limit.** A result returns up to 200 rows by default. Ask for more and the client passes `max_rows`, up to 1000.
- **Long analyses come back later.** If the answer is not ready within the wait time (200 seconds by default), the call returns `pending` with a `run_id`, and the client collects the answer by calling again with that `run_id` alone. The analysis keeps running in the meantime.
- **Metrics Library notes come back as disclosures.** When a result uses a measure bound to a Metrics Library metric, its notes come with the rows as disclosures with the code `metric_definition.<kind>`, also in the default data mode: `draft` (the definition is not certified), `drift` (the model formula contradicts the definition), `stale_version` and `stale_impl` (the definition or the implementation changed and was not compared again), `uncertain` (the comparison reached no verdict) and `grain_uncertified` (a grouping lies outside the metric's effective grain). The client relays them like any disclosure. What each means for the reader is in [Read the governance notes in an answer](/documentation/AI-Agent/Improving-Answer-Quality/#_1-2-read-the-governance-notes-in-an-answer).
- **Another model may be suggested.** When a follow-up needs something the conversation's model lacks, the response lists up to three models that have it (`data.model_handoff.options`). With one, the client asks again on it; with several, it lets you pick. It should tell you which model answered and why.
- **The data's date range is disclosed.** When a comparison reaches past the last date with data, or the period lies outside the data, a disclosure gives the date the data ends or starts. When your wording of a metric was answered with a differently named measure, a disclosure names both.

### Build a report from the conversation

For a worked example, what you can ask for and tips, see [Build Dashboards from Claude and ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/).

Ask the client to turn the answers into a report, for example *Make a one-page report of these results for the regional managers*. It may first ask who reads the report and what it should focus on. It then calls `compose_report` with the `run_id`s of the results, in order of importance, and a title, and Datafor returns a link:

1. Open the link (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). Datafor builds the report in the dashboard editor from the draft: *Building the report from the AI results…*. Sign in first if the browser asks.
2. Adjust it, and click **Save**. The file name is filled in from the title. Until you save, the report exists only as a draft in the AI Agent: closing the tab leaves nothing in your folders, and the link opens the draft again.
3. To change a saved report, ask the client for the change in the same conversation. It calls `compose_report` again with the same draft, and the link opens your saved report with the change applied: *AI changes applied to this report: 1 updated, 1 added, 0 removed. Save the report to keep them.* Components that did not change keep your own edits, and components you added stay.

- **Only results Datafor computed.** The report is built from results of your own `ask_datafor` calls in the conversation, not from numbers the client wrote. Each component runs its own governed query when the report opens, so it shows current data under the reader's permissions.
- **What it can lay out.** KPI cards, about 40 chart types (column, line, pie, combo, waterfall, heat map, map, Sankey, gauge, bullet, box plot …), pivot, tree and plain tables, text with live values, filters, metric switches, tabs and pages, up to 24 items a page and 8 pages. A chart that does not fit its result is refused with the reason, for example *A pie shows at most 12 slices; use bar.*, and the client corrects it.
- **Theme.** `compose_report` takes `theme.preset`, one of the report themes: `simple` (light gray page, white cards, thin borders), `business` (navy title bands), `teal` (borderless cards with shadows), `warm` (cream page, ruled tables), `soft` (muted grays; **Muted** in the editor), `dark`, `tech` (deep blue with cyan highlights, for wall screens; **Tech Blue** in the editor) and `graphite` (charcoal with amber highlights). Without it a new report is `simple`, and a revision of a saved report keeps the theme the report has. `describe_report` returns the theme of an existing report, so a client can build a new one in the same look. The **Classic** theme cannot be chosen here. An accent color, a palette and single style settings the client sends go on top of the theme.
- **Preview.** Clients that can show images can ask for a picture of the report, drawn by the render service, before you open it. In Claude Desktop the picture and an **Open in Datafor** button appear in the conversation.
- **Drafts are private.** Only the user who created a draft can open it. Others, or a link to a deleted draft, get *This AI report draft could not be opened: it does not exist, was replaced, or you do not have access.* Saving needs your usual right to save reports in that folder.

### What a response can say

| Status | Meaning | What the client should do |
| --- | --- | --- |
| `ok` | The query ran and returned its rows. | Write the answer from the rows and relay the disclosures. |
| `partial` | Part of the question could not be answered, for example a comparison that could not be computed. | Answer with what is there and say what is missing. |
| `clarification_needed` | Datafor needs a choice from you, such as the model or a member. | Show the message and the options, then reply with your choice. |
| `needs_split` | The question needs several dependent queries. This is not a failure. | Split it and ask the parts one at a time. |
| `unsupported` | The question is outside what the model can answer. | Relay Datafor's message; do not answer from general knowledge. |
| `pending` | The answer was not ready within the wait time (`MCP_ASK_TIMEOUT_SECONDS`, 200 seconds by default). The analysis is still running. | Call `ask_datafor` again with only the `run_id` from the response, not the question. |
| `error` | The call failed. | Retry once only if the response says it is retryable; otherwise report the failure. |

## 6. Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| **Personal tokens** shows "Your administrator has not turned on personal tokens." | Self-service tokens are off. The administrator enables them in the JWT configuration (section 8.1). |
| Claude Desktop shows no Datafor tools | Open a new conversation; check that the extension is enabled and that a token is filled in. If Claude started before Datafor and the retries ran out, turn the extension off and on in **Settings › Desktop app › Extensions › Manage**, or restart Claude. |
| Claude Desktop cannot find `npx` | Install Node.js 18 or later, or enter the full path in the extension's **npx path**. |
| Codex shows no Datafor tools | Check that the section is in the user `config.toml` that Codex actually uses, save, restart Codex, and check that the MCP address is reachable. |
| Codex reports a duplicate section | A server name may appear only once. Update the existing `datafor` section and keep the other servers. |
| `Missing Datafor MCP authentication` or `Unsupported Authorization scheme` | No usable credential reached the server: the token is missing, or the header has a word other than `Bearer` in front of it. Send `Authorization: Bearer <token>`. |
| claude.ai or ChatGPT cannot reach the server when Datafor is added | The MCP address is not published on the internet over HTTPS, or the reverse proxy does not forward the sign-in paths (section 8.3). |
| claude.ai reports an error about the OAuth client | The connector was added with **Use Claude's published identity**. Remove it and add it again with **Register automatically**. |
| Datafor's connection page says the link is invalid or has expired | The page is valid for 15 minutes, and only in the browser it opened in. Start the connection again from the app. |
| The connection page says personal tokens are not turned on | Self-service tokens are off. The administrator enables them in the JWT configuration (section 8.1). |
| The connection page says this session was signed in with a token | You opened Datafor with a token. Sign in with your account, then start the connection again. |
| You get a page that asks for a personal token instead of **Allow** | The Datafor server is older than the MCP server, or the two do not share the same secret. `mcp-server.log` says which (section 8.3). You can still connect by pasting a token. |
| The paste-a-token page does not accept the token | The token was copied incompletely, has expired or was revoked: create a new one. If the page says Datafor could not be reached, the MCP server cannot reach Datafor at `DATAFOR_URL`. |
| 401 or a sign-in failure on a tool call | The token has expired, was revoked or is wrong, or the account is disabled. Create a new token and update the client configuration. |
| `password_auth_disabled` | The client still sends user name and password headers. Switch it to a personal token (section 8.4). |
| `421 Invalid Host header` | The server is reached under a host name that is not in `MCP_ALLOWED_HOSTS` (section 8.2). |
| Cannot connect, or the call times out | The MCP server is not running, or the address only works on the Datafor computer. Ask your administrator. |
| The report link opens a blank report with "This AI report draft could not be opened…" | The draft belongs to another user, was replaced by a newer call, or was deleted by the retention settings. Ask the client to build the report again. |
| The report link points to `127.0.0.1` or a wrong host | **Settings › Access & Integration › Site address** is not set. Set it to the address users open (see [Site Address](/documentation/System/Site-Address/)). |
| `compose_report` reports a preview error | The draft was created; only the picture failed. "Render service is not running" or "browser unavailable" means the render service on the Datafor server needs a restart. Open the link without the picture. |
| Claude Desktop shows no report picture | Turn the Datafor extension off and on once in **Settings › Desktop app › Extensions** after upgrading. |
| A question about a specific store or region loses its filter or cannot be answered | The model's knowledge index is not built or out of date. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/). |
| The answer says Datafor cannot answer this | A capability limit, not a fault. Rephrase, or split the question. |

The Claude Desktop extension writes its log to `%LOCALAPPDATA%\Claude\logs\mcp-server-Datafor.log` (in some versions under `%APPDATA%\Claude\logs\`). Check its last lines first when the connection fails. The server log is `ai-agent/logs/mcp-server.log` (and `mcp-server-err.log`) on the Datafor server.

## 7. Security

- A personal token stands for you and all your permissions. Keep it only in your own AI client's configuration; do not paste it into a chat, commit it to a repository or forward it. On a shared computer, remove the configuration when you are done.
- Use a separate token for each client and each computer, so that a leak costs you one token, not all of them.
- Click **Allow** on Datafor's connection page only during a connection you started yourself from claude.ai or ChatGPT, and check the app name and the site the page says it will return to. The app receives a token and acts with your permissions until the token expires or you revoke it. Removing the connector in the app does not revoke the token; revoke it on **My account › Personal tokens**.
- If a token may have leaked, revoke it on **My account › Personal tokens** and create a new one. Revocation takes effect at once and ends the sessions opened with the token; MCP clients and other nodes of a cluster follow within a minute. An administrator can also invalidate every token of a configuration at once by changing its integration key (section 8.1).

## 8. For administrators

### 8.1 Turn on personal tokens

AI clients connect with personal tokens, and users create them for themselves once you allow it. On **Settings › Access & Integration › Embed tokens (JWT)**, create a configuration for this purpose:

| Field | Value |
| --- | --- |
| **Configuration name** | For example `ai-connect`. |
| **Integration key**, **Signature algorithm** | A key of at least 32 random characters, with an HMAC algorithm such as `HS256`. |
| **Login validity** | The longest validity a user may choose, in days, hours or seconds, for example 90 days. The **Personal tokens** page offers shorter choices up to this value. Personal tokens never last more than one year: a larger value counts as one year, and AI client tokens always get the full value. |
| **Create an account on first login** | Off. It is under **Advanced settings**. |
| **Allow users to create personal access tokens** | On. |
| **Share with all tenants** | Shown in the default tenant once the option above is on. Tick it to let users of every tenant without its own configuration create personal tokens from this one; such a token signs in only to its owner's tenant. |

See [JSON Web Token (JWT)](/documentation/System/JWT/) for the other fields. A token created on this configuration carries only the user name and an expiry; the user's roles and row-level permissions are read from Datafor at every sign-in.

Whatever the expiry, a personal token that is not used for 90 days in a row stops working (status **Inactive**). Use counts once an hour, so a client in daily use never runs into it.

Changing the **Integration key** of the configuration invalidates every token issued from it at once. Users revoke individual tokens themselves on **My account › Personal tokens**.

### 8.2 Let other computers connect

By default the MCP server listens on `127.0.0.1:38081`, so only AI clients on the Datafor computer can connect. It accepts the host names in `MCP_ALLOWED_HOSTS`, and sends each `ask_datafor` call under the user's own sign-in through Datafor's `/datafor/ai`:

![AI clients connect to the MCP address shown on the Personal tokens page (MCP_PUBLIC_URL) with a Bearer personal token; the MCP server on 38081 checks the host against MCP_ALLOWED_HOSTS and sends ask_datafor through Tomcat's /datafor/ai to the AI Agent API on 28081](./images/ai-agent-deployment-topology.svg)

Set these keys in `.env` in the AI Agent folder (`bi-server/ai-agent/.env`). Since 10.03 the file is created on the first start from `.env.example`, where these keys are listed commented out: remove the `#` and fill in the value. To see the value a process actually uses, read the configuration table at the start of its log in `ai-agent/logs/`; it names the source of each value and masks secrets. The keys:

| Key | Default | Purpose |
| --- | --- | --- |
| `MCP_HTTP_HOST` | `127.0.0.1` | Listen address. Set `0.0.0.0` to listen on the network, or keep `127.0.0.1` behind a reverse proxy on the same computer. |
| `MCP_HTTP_PORT` | `38081` | Listen port. |
| `MCP_ALLOWED_HOSTS` | empty | Comma-separated `Host` header values accepted besides the local addresses, for example `bi.example.com,bi.example.com:*`. Any other host name gets `421 Invalid Host header`. If `MCP_HTTP_HOST` is a network address and this key is empty, the server does not check the `Host` header at all and logs a warning; list your names to keep the check. |
| `MCP_ALLOWED_ORIGINS` | empty | Comma-separated `Origin` values accepted besides the local ones, for browser-based clients. |
| `MCP_PUBLIC_URL` | empty | The address shown on **My account › Personal tokens**, for example `https://bi.example.com/mcp`, and the address the MCP server gives cloud AI apps for signing in (section 8.3). When it is empty, the page shows `http://127.0.0.1:<port>/mcp` for a local listen address, or builds the address from the host name the user opened Datafor with. |

Then restart the AI Agent from its folder with `app-console.bat restart` (Windows) or `./app-console.sh restart` (Linux). Without a target this restarts the AI Agent and the MCP server, which both read these settings.

Behind a reverse proxy, forward `/mcp` to the MCP server, use HTTPS, list the public host name in `MCP_ALLOWED_HOSTS` and set `MCP_PUBLIC_URL` to the public address. For claude.ai and ChatGPT also forward the sign-in paths listed in section 8.3. Allow responses of up to five minutes. The server keeps no session between calls, so the proxy needs no sticky sessions, and connected clients keep working after Datafor or the AI Agent restarts or is upgraded.

### 8.3 Let cloud AI apps sign in

claude.ai custom connectors and ChatGPT apps connect from Anthropic's and OpenAI's cloud and sign in through OAuth (section 3). The MCP server is its own OAuth authorization server for this: it lets the app register itself and sends the user's browser to Datafor, where the signed-in user confirms the connection. Datafor then issues a personal token for that user and passes it to the MCP server sealed with the shared secret, and the MCP server gives it to the app. With a Datafor server that does not have the connection page yet, the MCP server shows a page of its own where the user pastes a personal token. Clients configured with a token keep working as before.

Sign-in is on by default when the AI Agent is started with `app-console.bat` or `app-console.sh`, because the launcher provides the [shared secret](/documentation/AI-Agent/Agent-Shared-Secret/) it needs. For the cloud apps to reach it:

1. **Publish the MCP server over HTTPS on the internet**, usually behind a reverse proxy, and set `MCP_PUBLIC_URL` to that address, for example `https://bi.example.com/mcp` (section 8.2). Without it, the server announces its local address and the apps cannot sign in.
2. **Forward the sign-in paths too.** Besides `/mcp` and everything below it (the sign-in page is `/mcp/oauth/connect`), forward `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`, including anything after them, from the root of the public host name to the MCP server. The apps look these up there to find out how to sign in.
3. **Let the providers in.** If a firewall restricts access, allow the IP ranges Anthropic and OpenAI publish for their connectors.

| Key in `ai-agent/.env` | Default | Effect |
| --- | --- | --- |
| `MCP_OAUTH_ENABLED` | on | `false` turns OAuth sign-in off; only clients configured with a token can connect. |
| `DATAFOR_PUBLIC_URL` | `DATAFOR_URL` | Used only when **Settings › Access & Integration › Site address** is empty. Since 10.03 the confirmation page and the report links of `compose_report` use the site address; set it to the Datafor address users open in their browser. It must be reachable from their browsers, not only from the MCP server. |

On start, `mcp-server.log` says "MCP OAuth sign-in is on" with the public address, or "MCP OAuth sign-in is off" with the reason. On the first connection it adds whether users confirm in the Datafor console or get the paste-a-token page, and in the second case why. The apps that registered and the one-time codes are kept in the AI Agent database, so every node of a cluster can serve any step of a sign-in. No refresh token is issued: when the token expires, the app asks the user to connect again. How long that takes is the **Login validity** of the personal-token configuration (section 8.1).

Restart with `app-console.bat restart` or `./app-console.sh restart` after a change.

### 8.4 Switch the channel off, or allow password sign-in

| Key | Default | Effect |
| --- | --- | --- |
| `AGENT_VNEXT_MCP_ENABLED` | `true` | `false` switches the MCP channel off. The **Personal tokens** page then shows no MCP address. |
| `AGENT_MCP_COMPOSE_REPORT` | on | `0` (or `false`, `no`, `off`) removes `compose_report` and `describe_report`; clients can then only ask. |
| `AGENT_MCP_REPORT_VIEW` | on | `0` turns off the report picture with **Open in Datafor** in clients that show MCP apps; `compose_report` still returns the link. |
| `MCP_PASSWORD_SESSION_AUTH_ENABLED` | `false` | `true` also accepts the `X-Datafor-Username` / `X-Datafor-Password` headers. Off by default: a password in a client configuration file cannot be revoked on its own, and accounts that sign in through SSO have none. Use it only as a bridge for an installation that has not turned on personal tokens yet. |

Restart with `app-console.bat restart` or `./app-console.sh restart` after a change.

### 8.5 Wait time and time zone

| Key | Default | Effect |
| --- | --- | --- |
| `MCP_ASK_TIMEOUT_SECONDS` | `200` | Seconds one `ask_datafor` call waits for the answer before it returns `pending` with the `run_id`. Keep it below the AI client's own tool-call limit (claude.ai: 240 seconds; Codex: 60 seconds unless `tool_timeout_sec` is raised). |
| `MCP_DEFAULT_TIMEZONE` | empty | IANA time zone, for example `Europe/Berlin`, in which relative dates such as "last month" resolve when the AI client sends none. Empty: the current UTC offset of the server, or UTC if that offset is not a whole number of hours. |

Set them in `ai-agent/.env` and restart with `app-console.bat restart` or `./app-console.sh restart`.

### 8.6 Prepare the models and the server

- Build the knowledge index of each model users will ask about (older versions called it the vector index). Without it, questions that name specific members can lose their filter. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/).
- Set **Settings › Access & Integration › Site address** to the address users open, so that report links from `compose_report` work outside the server. Report pictures need the render service (port 38082), the same one subscriptions use.
- Report drafts stay in the AI Agent database until the retention settings delete them; see [Agent data retention](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- Users of Claude Desktop download [datafor.mcpb](/downloads/datafor.mcpb) themselves. Where they cannot reach this site, hand them the copy that ships with the installation, `bi-server/ai-agent/claude-extension/datafor.mcpb`.

### 8.7 After upgrading

- **11.00:** `compose_report` no longer accepts `theme.mode` (light or dark); a call that sends it is refused with a spec error, and the client corrects it with `theme.preset` (for example `dark`). Clients pick up the new tool description on their next connection.
- **10.03:** `generate_sample_questions` is gone and `compose_report` and `describe_report` are new; clients pick up the list on their next connection. Claude Desktop users turn the extension off and on once to get report pictures. On Linux servers upgraded from 10.02, the MCP server listens on port 38081 again without any change to `ai-agent/.env`.
- Claude Desktop users reinstall the extension: uninstall the old version first, then install the new [datafor.mcpb](/downloads/datafor.mcpb) (also in `bi-server/ai-agent/claude-extension/` of the upgraded installation). The current version takes only the personal token; user name and password fields are gone.
- Clients that were set up with user name and password headers stop working unless `MCP_PASSWORD_SESSION_AUTH_ENABLED=true` is set. Turn on personal tokens (section 8.1) and let users switch their clients to a token instead.
- **10.02: idle tokens.** The 90-day rule starts from the last use already recorded, without a grace period. Personal tokens unused for 90 days or more, or never used and older than 90 days, are **Inactive** right after the upgrade; their users create new ones. Tokens issued with more than one year of validity keep their expiry date.
- **10.02: tenants.** A tenant's users can create personal tokens only when the tenant has its own configuration or the default tenant's configuration has **Share with all tenants** ticked, and use AI clients only within the tenant's AI user limit. See [Multi-tenancy](/documentation/Multi-tenancy/Multi-tenancy/#signing-in-to-a-tenant).
- Tokens generated by the former **Connect AI** panel keep working until they expire. They do not appear on **My account › Personal tokens** and cannot be revoked individually; users should create a new token there and update their clients.
