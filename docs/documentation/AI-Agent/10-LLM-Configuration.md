---
title: LLM Configuration
permalink: /documentation/AI-Agent/LLM-Configuration/
description: Set up LLM model profiles, assign the 15 Agent stages and the embedding model, and switch or export schemes.
createTime: 2025/08/11 16:44:13
---

# LLM Configuration

LLM configuration has three layers:

| Layer | What it controls |
| --- | --- |
| **Model profile** | Provider connection, model ID, API key, and request parameters. |
| **Assignment** | The profile used by each Agent stage and by the embedding system role. |
| **Scheme** | A reusable snapshot of profiles and assignments. |

## 1. Open LLM configuration

1. Click **AI Agent** in the left navigation, directly below **Home**.
2. Click **LLM** in the top toolbar.

The LLM panel is available to administrators in the full AI Agent view. It opens on **Assignments** and shows the current scheme and assignment status.

There are 15 Agent stages and one **Embedding Model** role: 16 assignments. **16/16 assigned** means that every role has a compatible profile and every chat profile has current structured-output verification. It is not a continuous provider-health check.

::: tip After an upgrade to 10.00
The stage **Model Resolution** is new in 10.00. While it has no assignment of its own, it runs on the **Workflow Routing** profile, and **Assignments** shows that profile in its row, so an upgraded installation still reads **16/16 assigned**. Clicking **Save** records it as the stage's own assignment; choose a different profile first if you want one. You only have to assign it by hand when **Workflow Routing** is unassigned as well.
:::

## 2. Create and enable a model profile

From **Assignments**, click **Manage models →**, then click **Add Model**.

<div align="left"><img src="./images/llm-models-panel.png" alt="Models list in the LLM panel with the model count, Add Model, search, and model cards showing Used by n stages" width="420px" /></div>

<div align="left"><img src="./images/llm-add-model-form.png" alt="Add Model form with Verify and enable, Create, Model Name, Display name, Provider, API Endpoint, API Key and Extra Parameters with its help text" width="420px" /></div>

| Field | Required | Description |
| --- | --- | --- |
| **Model Name** | Yes | Exact provider model ID used at runtime. |
| **Display name** | No | Label shown in model lists and assignment selectors. |
| **Provider** | No | Endpoint preset and provider identifier. Options are OpenAI, Qwen, DeepSeek, Gemini, Anthropic, and Custom; OpenAI is the default. |
| **API Endpoint** | Yes | HTTP(S) provider base endpoint. |
| **API Key** | To verify | Required by **Verify and enable**. When editing, leave it blank to keep the saved key. |
| **Extra Parameters** | No | Valid JSON object merged into the provider request. The default is `{}`. |

For Agent stages, use an OpenAI Responses or OpenAI-compatible Chat endpoint. A provider appearing in the menu does not guarantee that its native API is compatible; **Verify and enable** is the acceptance check.

With the provider **Qwen**, an embedding profile calls the embeddings API at the profile's **API Endpoint**. A key from an Alibaba Cloud Model Studio workspace or from the international site works only at that workspace's or site's address, so put that address in **API Endpoint**.

The form has no capability selector. A new profile is classified as an embedding profile when its model ID, display name, or description contains `embed` or `embedding`; otherwise it is classified as chat. Prefer a supplied scheme or import file when you need an explicitly defined capability.

### Correct activation order

1. Click **Create** for a new profile, or **Update** after editing an existing profile.
2. Open the saved profile and click **Verify and enable**.
3. Wait for the live provider verification to succeed.
4. Assign the profile to the required stages.

Verification of an unsaved draft is not retained. Changing the provider, model ID, endpoint, API key, or effective request parameters clears the previous verification; save the change and run **Verify and enable** again.

For chat profiles, verification checks real structured output against the provider. It is not a local ping and can make multiple provider calls. Unverified chat profiles cannot be assigned to Agent stages.

## 3. Configure Extra Parameters

Use **Extra Parameters** only for provider request settings such as `temperature`, `max_output_tokens`, `top_p`, reasoning effort, embedding `dimensions`, `encoding_format`, `seed`, or vendor-specific flags.

The value must be a JSON object. Do not put credentials, authorization headers, endpoints, `response_format`, `tools`, `tool_choice`, or structured-output controls here; the runtime removes those keys. Do not set both `reasoning_effort` and `thinking_budget`.

Parameter shape depends on the adapter. For example, OpenAI Responses uses `{"reasoning":{"effort":"medium"}}`, while an OpenAI-compatible Chat endpoint may use `{"reasoning_effort":"medium"}`.

## 4. Manage model profiles

Model cards show the display name, provider model ID, assignment usage, missing-key status, and structured-output verification status.

- **Structured output not verified**: save the profile, then run **Verify and enable**.
- **Used by _n_ stages**: reassign those stages and save before deleting the profile.
- **No API key**: edit the profile and provide a key before verification.

Saved keys are masked in the UI and API. Leaving the API Key field blank while editing preserves the saved key.

## 5. Assign models to runtime stages

Return to **Assignments**. All 16 rows must be assigned before **Save** is enabled.

| Assignment | Runtime key | Used for |
| --- | --- | --- |
| Workflow Routing | `workflow.routing` | Choosing the governed workflow for the request. |
| Model Resolution | `model.resolution` | Choosing the analysis model for a request that names none, from the user's visible models and the Metrics Library bindings (**Auto-select model** in the AI Agent, and MCP calls without a model). |
| Semantic Binding | `semantic.binding` | Judging business meaning against the model's implementation: the Metrics Library drift check, the **business questionnaire** in the modeler and **AI-drafted calculated measures**. Assign a stronger reasoning model here; the built-in OpenAI template uses GPT-5.6 Sol with medium reasoning. Answering questions does not use this stage. |
| Semantic Draft | `semantic.draft` | Producing the semantic query draft. |
| Analysis Strategy | `analysis.strategy` | Planning a bounded multi-step investigation. |
| Investigation Step Query | `analysis.investigation_step_query` | Generating the governed query for one investigation step. |
| Evidence Analysis | `analysis.evidence` | Interpreting query results as evidence-backed findings. |
| Follow-up Suggestions | `analysis.follow_up` | Proposing bounded next questions. |
| Investigation Observation | `analysis.investigation_observation` | Normalizing one investigation result into an observation. |
| Investigation Replan | `analysis.investigation_replan` | Deciding whether the investigation plan needs adjustment. |
| Investigation Synthesis | `analysis.investigation_synthesis` | Producing the final answer from investigation evidence. |
| Model Brief | `model.brief` | Summarizing model metadata and analytical capabilities. |
| Dashboard Review | `dashboard.review` | Analyzing the supplied dashboard context. |
| Question Suggestions | `model.question_suggestions` | Generating model-grounded sample questions. |
| Failure Explanation | `workflow.failure_explanation` | Wording a failure that the workflow has already decided. |
| Embedding Model | `retrieval_embedding` | Vector search, metadata retrieval, and semantic matching. |

::: tip Semantic Binding after an upgrade to 11.0.0
The business questionnaire and AI-drafted calculated measures need a model that reasons well. Upgrading does not change existing assignments, and older OpenAI template setups have GPT-5.6 Luna with low reasoning on **Semantic Binding**. Set the row to the profile that **Workflow Routing** uses in the OpenAI template (GPT-5.6 Sol, medium reasoning) or another strong reasoning profile, and click **Save**. The drift check moves to that model too.
:::

Agent-stage selectors list verified chat profiles. The **Embedding Model** selector lists embedding profiles. A profile can be reused across multiple stages.

Click the **Save** button at the top of **Assignments** after any change. Assignment changes are not saved automatically. Saved assignments are read for each subsequent stage call and do not require a service restart. A required stage does not fall back to an old model ID or an unassigned spare profile. The one exception is **Model Resolution**: while it has no assignment of its own (see the note in section 1), it uses the **Workflow Routing** assignment.

::: tip Models configured in Datafor
Questions in the AI Agent use only the assignments on this page. A few features fall back to a model configured in Datafor when their stage has no assignment, for example dashboard insight, the model brief and sample questions. For users who are not administrators, that fallback works only when the AI Agent and the Datafor server share the same secret. See [AI Agent Shared Secret](/documentation/AI-Agent/Agent-Shared-Secret/).
:::

## 6. Use schemes

**Current scheme** records the template that was last applied or saved. Later manual assignment changes do not rename it, so the scheme name is not proof that the live configuration still matches the template.

<div align="left"><img src="./images/llm-switch-scheme-templates.png" alt="Switch scheme listing 5 templates, with the built-in DeepSeek template (2 models, 16 assignments) and the built-in OpenAI template (5 models, 16 assignments), each with Apply template" width="420px" /></div>

<div align="left"><img src="./images/llm-switch-scheme-import.png" alt="Import from file card in Switch scheme with the Choose file button" width="410px" /></div>

Three templates are built in. Each assigns all 15 stages and the embedding model:

| Template | Chat models | Embedding model | Keys to enter |
| --- | --- | --- | --- |
| **OpenAI** | GPT-5.6 Sol (medium reasoning) for routing, model resolution and Semantic Binding, GPT-5.6 Terra for the semantic draft, GPT-5.6 Luna for the other stages | `text-embedding-3-large` | One OpenAI key |
| **Qwen**, listed as *通义千问（国内站）* | `qwen4-max` with low reasoning for Semantic Draft and Investigation Step Query, without thinking for the other stages | `text-embedding-v4`, 1024 dimensions | One Alibaba Cloud Model Studio key |
| **DeepSeek** | `deepseek-flash` for every stage | Qwen `text-embedding-v4`, because DeepSeek has no embedding model | A DeepSeek key and a Model Studio key |

The Qwen and DeepSeek templates point at the mainland China endpoints (`https://dashscope.aliyuncs.com/compatible-mode/v1`, `https://api.deepseek.com/v1`). For a Model Studio workspace address or the international site, change the endpoint in the apply dialog.

Use the controls as follows:

- Top **Save**: saves the live stage and system-role assignments.
- **Save scheme › Save current configuration**: saves the current profiles and assignments as a custom template.
- **Save scheme › Export to file**: downloads the current profiles and resolvable assignments as JSON.
- **Switch scheme**: applies a built-in or custom template, or imports a previously exported JSON file.

Save live assignments before saving a scheme. Schemes and exports never contain API keys.

**Apply template** opens a dialog that lists the **Stage changes** against the current assignments and how many profiles it creates and overwrites. Below it is one **API Key** and one **API Endpoint** per provider the template uses. A template on one provider shows a single pair; the DeepSeek template shows **API Key · DeepSeek**, **API Endpoint · DeepSeek**, **API Key · Qwen** and **API Endpoint · Qwen**. Change an endpoint only for a gateway, a proxy or a provider address of your own.

<div align="left"><img src="./images/llm-apply-template-deepseek.png" alt="Apply template: DeepSeek dialog with the notice, Stage changes 0 of 15 stages, Creates 0 models, overwrites 2, writes 16 assignments, and empty API key fields plus the endpoints https://api.deepseek.com/v1 for DeepSeek and https://dashscope.aliyuncs.com/compatible-mode/v1 for Qwen" width="420px" /></div>

Datafor first checks each provider's key. If a provider rejects it, nothing is written and the dialog says *The provider rejected this API key. No model profile was written; your existing configuration is unchanged.* Then it creates or overwrites the profiles the template names, verifies their structured output, and writes the assignments last; profiles the template does not name are untouched. If verification is incomplete, assignments can remain pending. Return to **Assignments**, resolve any warnings, confirm **16/16 assigned**, and click **Save**.

After importing, add the missing API keys and run **Verify and enable** on the saved profiles before saving assignments. A scheme saved or exported before 10.00 has no **Model Resolution** assignment; applying it sets that row to the scheme's **Workflow Routing** model. Check the row afterwards if you want a different model for it.

If a scheme changes the **Embedding Model**, the dialog warns *Embedding changes from … to …*. Rebuild the knowledge index of every data model right after applying. Any change to the embedding profile, even only its endpoint, makes existing indexes unusable: **Settings › AI Agent › Knowledge indexes** shows them as **Invalid**, and **Rebuild index** on each row deletes and rebuilds it. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/#_4-review-knowledge-indexes).

## 7. Verify the configuration

1. Confirm **16/16 assigned** with no verification warning.
2. Click the top **Save** button.
3. Open **New Chat**, select an analysis model, and confirm that its brief and suggested questions load.
4. Run a representative analytical question that exercises routing, query generation, and answer synthesis.
5. Click **New Chat**, leave **Auto-select model** selected, and ask a question that names a metric. The answer card should name the model it was answered from.

| Symptom | Action |
| --- | --- |
| A model is absent from an Agent-stage selector | Confirm it is a chat profile, save it, and run **Verify and enable**. |
| **Structured output not verified** | Check provider access, endpoint, API key, model ID, and parameters; then verify the saved profile again. |
| The Assignments **Save** button is disabled | Complete all 16 rows and resolve every compatibility or verification warning. |
| **Model Resolution** is empty | **Workflow Routing** is unassigned too. Assign a verified chat profile to both, then click **Save**. |
| A previously assigned stage becomes unavailable after a profile edit | Save the profile and rerun **Verify and enable**; verification is tied to the effective runtime configuration. |
| Imported assignments remain pending | Add API keys, verify imported chat profiles, review all roles, then click **Save**. |
| Knowledge indexes show **Invalid** after changing the Embedding Model | Click **Rebuild index** for every invalid index, so that each is rebuilt with the new embedding profile. |
| Applying a template stops at *The provider rejected this API key* | The key does not belong to that provider or endpoint. A Model Studio key from a workspace or the international site needs that site's endpoint in **API Endpoint · Qwen**. |
| Non-administrators get model errors in dashboard insight or sample questions, administrators do not | Assign the stage in question here, or set up the shared secret: [AI Agent Shared Secret](/documentation/AI-Agent/Agent-Shared-Secret/). |
