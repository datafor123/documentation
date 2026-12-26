---
title: JSON Web Token (JWT)
permalink: /documentation/System/JWT/
description: Create and manage embed tokens (JWT) that let external systems such as ERP or CRM sign users in to Datafor.
createTime: 2026/09/01 22:03:26
---

# JSON Web Token (JWT)

Embed tokens let an external system, such as an ERP or CRM, pass a signed JSON Web Token to Datafor so that its users are signed in without entering a Datafor password. Each embed token configuration defines how Datafor reads and verifies the token and which Datafor user it maps to.

## 1. Open the embed token list

Go to **Settings › Access & Integration › Embed tokens (JWT)**. The list shows:

| Column | Meaning |
| --- | --- |
| **Configuration name** | Click it to edit the configuration. |
| **Enabled** | **Yes** or **No**. |
| **Last modified** | Time of the last save. |
| **Created by** | User who created the configuration. |

Use the search box above the list to filter it.

## 2. Create or edit an embed token

1. Click **New integration configuration** at the left of the table toolbar, or click a **Configuration name** to edit it (the dialog title is then **Edit** followed by the name).
2. Fill in the fields below. Fields marked * are required.
3. Click **Save**. A name that is already used shows "Name already exists".

**Basic information**

| Field | What to enter | Notes |
| --- | --- | --- |
| **Enable** | Turn on to accept tokens for this configuration. | While it is off, the other fields are greyed out. |
| **Configuration name** * | Unique name of the configuration, e.g. `ERP`. | |
| **Login validity** * | How long tokens that Datafor itself issues for this configuration stay valid, in days, hours or seconds, e.g. 24 hours. | Has no effect on tokens issued by the external system: their own `exp` claim decides when they expire. Personal tokens issued from this configuration last at most one year. |

**Integration settings**

| Field | What to enter | Notes |
| --- | --- | --- |
| **Integration key** * | For **HS256**/**HS384**/**HS512**: the shared secret used to sign and verify tokens. For **RS*** and **ES*** algorithms: the external system's **public key**, Base64-encoded (the body of a PEM `PUBLIC KEY` without the `-----BEGIN`/`-----END` lines). | Keep an HS key confidential. With RS*/ES*, the private key stays with the issuer and is never entered here. |
| **Signature algorithm** * | Algorithm used to sign and verify the token: **HS256**, **HS384**, **HS512**, **RS256**, **RS384**, **RS512**, **ES256**, **ES384** or **ES512**. | Must match the external system. |

**Personal tokens**

| Field | What to enter | Notes |
| --- | --- | --- |
| **Allow users to create personal access tokens** | Select to let signed-in users create tokens for AI clients from this configuration. | See [Connect AI Clients](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens). |

**Advanced settings › New account settings**

| Field | What to enter | Notes |
| --- | --- | --- |
| **Create an account on first login** | Select to create user accounts automatically from the token. | The two fields below appear only while this is selected. |
| **Default user type for new accounts** | User type given to users created this way, e.g. `Reader`. | |
| **Default roles for new accounts** | One or more roles given to users created this way. | Applies only when a user is created. A user who already exists signs in with the user type and roles they have in Datafor. |

**Advanced settings › User field mapping**

| Field | What to enter | Notes |
| --- | --- | --- |
| **Login account field** * | Token field that holds the Datafor username, e.g. `loginname`. | |
| **Display name field** | Token field that holds the user's full name, e.g. `name`. | |
| **Email field** | Token field that holds the email address, e.g. `email`. | |

When you edit an existing configuration and **Enable** is off, **Save** stores it without checking the required fields.

![New integration configuration dialog with Advanced settings open: Basic information, Integration settings, Personal tokens, New account settings and User field mapping](./images/jwt-new-token.png)

## 3. Send a token

The external system signs a JWT whose payload contains at least the claim named in **Login account field**, with the Datafor login name as its value. Datafor verifies the signature with each enabled configuration's **Integration key** and **Signature algorithm**. If the token has an `exp` claim, an expired token is rejected, so give every token an `exp`.

Send the token in either form:

- HTTP header: `Authorization: Bearer your-jwt-token`
- URL parameter `token`, appended to the Datafor URL being opened, e.g. `?token=your-jwt-token`. A configuration from before 10.00 with another **Token name** keeps that name; the dialog no longer shows it.

Datafor reads the header first and uses the URL parameter only when there is no header.

Example payload, with **Login account field** `loginname`, **Display name field** `name` and **Email field** `email`:

```json
{
  "loginname": "analyst1",
  "name": "Analyst One",
  "email": "analyst1@example.com",
  "exp": 1767225600
}
```

## 4. Delete an embed token

Select one or more configurations and click **Delete** in the toolbar, or choose **Delete** in a row's action menu. Confirm the deletion; it cannot be undone.

## 5. Troubleshooting

| Problem | Likely cause | What to do |
| --- | --- | --- |
| Tokens are rejected | **Integration key** or **Signature algorithm** differs from the external system, or **Enable** is off | Use the same key and algorithm on both sides and turn on **Enable**. |
| The user is not recognized | **Login account field** does not match the field in the token payload | Set **Login account field** to the payload field that holds the username. |
| Tokens expire too soon | For tokens Datafor issues, **Login validity** is too short; for external tokens, the issuer sets a short `exp` | Increase **Login validity**, or the `exp` the external system sets. |
| Users are not created on first access | **Create an account on first login** is off | Select it and set the default user type and roles. |
| An existing user did not get the **Default roles for new accounts** | Default roles apply only to newly created users | Assign roles to existing users on the **Users** page. |
