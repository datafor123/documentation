---
title: LDAP
permalink: /documentation/System/LDAP/
tags: null
description: Let users sign in to Datafor with their LDAP directory account, configured on the Single sign-on settings page.
createTime: 2026/09/01 22:03:26
---

LDAP is set up on **Settings › Access & Integration › Single sign-on**. For the page, the other sign-in methods and the **New users** settings, see [Single Sign-On Overview](/documentation/System/Single-Sign-On/).

<div align="left"><img src="./images/settings-sso.png" alt="Single sign-on page with the LDAP card selected and the LDAP Server settings below" width="80%" /></div>

## 1. LDAP settings

Select the **LDAP** card ("Sign in with a directory account and password"). Fields marked * are required while **Enable** is on.

| Section | Field | What to enter | Notes |
| --- | --- | --- | --- |
| Server | **Enable** | Turn on to use LDAP sign-in. | Turn on before editing the other fields. |
| Server | **LDAP URL** * | Directory server address with protocol and port, e.g. `ldap://127.0.0.1:389` or an `ldaps://` address. | While empty, the card shows **Not set up**. |
| Server | **Context factory (JNDI)** * | `com.sun.jndi.ldap.LdapCtxFactory` | The only option, selected by default. |
| Authentication | **Authentication method** * | **Simple authentication** or **Anonymous authentication**. | |
| Authentication | **Bind DN** | DN of the account Datafor uses to connect to the directory, e.g. `cn=admin,dc=example,dc=com`. | |
| Authentication | **Bind password** | Password of the **Bind DN** account. | |
| New users | **User DN pattern** * | Template that builds a user's DN from the name typed at sign-in, e.g. `cn=${username},dc=example,dc=com`. | `${username}` is replaced by the sign-in name. |
| New users | **Create users on first sign-in** | Select to create the Datafor user automatically the first time a directory user signs in. | |
| New users | **Default user type** | User type given to users created this way, e.g. `Reader`. | Available only when **Create users on first sign-in** is selected. |
| New users | **Default role** | One or more roles given to users created this way. | Same as above. |

## 2. Test and save

1. Click **Test connection**, at the end of the **Authentication** settings, to check the connection to the LDAP server with the values currently in the form; you don't have to save first. The button is available only while **Enable** is on. A successful check shows **Validation successful**; otherwise the error is shown.
2. Click **Save** in the bar that appears at the bottom once something has changed; **Discard** drops the changes.

- To switch LDAP off, turn off **Enable** and click **Save**. With **Enable** off, Datafor saves without checking the required fields.
- If **Create users on first sign-in** is cleared when you save, **Default user type** and **Default role** are cleared as well.

## 3. What happens at sign-in

Users type their directory user name and password on the Datafor sign-in page. Datafor builds the user's DN from **User DN pattern** and binds to the directory as that DN with the typed password, using the **Authentication method**. Then:

- **The Datafor account decides the permissions.** Datafor looks up the user with the same login name in the tenant the sign-in page belongs to, and the user gets that account's user type and roles. Roles are not read from the directory. In a tenant, each tenant's LDAP settings and accounts are used.
- **A disabled account is refused**, even when the directory accepts the password.
- **A user without a Datafor account** is created when **Create users on first sign-in** is selected, with **Default user type** and **Default role**. Since 11.0.0 such an account does not keep the directory password as its Datafor password: it gets a random one, so the person signs in through LDAP only. Without automatic creation the sign-in fails; create the account in advance with the same login name.
- **When the directory rejects the password**, Datafor tries the account's own Datafor password instead. Accounts created by Datafor, such as `admin`, can therefore still sign in with their Datafor password.
- **Anonymous authentication** cannot confirm a password, so LDAP sign-in is refused while it is selected. Use **Simple authentication** for sign-in.

## 4. Troubleshooting

| Problem | Likely cause | What to do |
| --- | --- | --- |
| **Test connection** fails to reach the server | Wrong **LDAP URL**, port or protocol, or a firewall in between | Check the address and that the Datafor server can reach the directory port. |
| **Test connection** reports an authentication error | Wrong **Bind DN** or **Bind password**, or the wrong **Authentication method** | Check the bind account, or use **Anonymous authentication** if the directory allows it. |
| Users cannot sign in | **User DN pattern** does not match the directory structure | Compare the pattern with a real user DN in the directory. |
| No Datafor user is created on first sign-in | **Create users on first sign-in** is off | Select it, set **Default user type** and **Default role**, then save. |
| A directory user is refused although the password is right | The Datafor account is disabled, or **Authentication method** is **Anonymous authentication** | Enable the account on the **Users** page, or switch to **Simple authentication**. |
| An account created at first LDAP sign-in cannot sign in with a password after LDAP is turned off | Such accounts have no usable Datafor password | Set a password for the user on the **Users** page. |
