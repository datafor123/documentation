---
title: Settings Overview
permalink: /documentation/System/Settings-Overview/
description: Where each administration page is in the Settings area of the console.
createTime: 2026/10/09 17:30:00
---

# Settings Overview

Administrators open **Settings** (gear icon) in the left navigation. Pages are grouped as follows; a page appears only when its plugin is installed and licensed.

| Group | Page | Use it to | Guide |
| --- | --- | --- | --- |
| **General** | **License** | View and update the license, get the machine code | [License and Activation](/documentation/System/License/) |
| | **System configuration** | The platform or tenant time zone, defaults for new reports and models, query limits, first day of the week | [System Configuration](/documentation/System/System-Configuration/) |
| | **Branding** | Logo, product name, brand color, sign-in page, Home title, help menu | [Branding](/documentation/Console/Branding/) |
| | **Extension components** | Upload, publish and disable your own chart components, download the developer kit | [Custom Chart Components](/documentation/Advanced/Custom-Chart-Components/) |
| **Access & Integration** | **Single sign-on** | LDAP, OAuth 2.0, SAML 2.0 and CAS | [Single Sign-On Overview](/documentation/System/Single-Sign-On/), [LDAP](/documentation/System/LDAP/), [OAuth2](/documentation/System/OAuth2-Authentication/), [SAML2](/documentation/System/SAML2/), [CAS](/documentation/System/CAS-Authentication/) |
| | **Site address** | The public address of the server | [Site Address](/documentation/System/Site-Address/) |
| | **Embed tokens (JWT)** | Sign-in for embedded reports | [JSON Web Token (JWT)](/documentation/System/JWT/) |
| | **Cross-origin access (CORS)** | Allow other sites to call the server from the browser, for example the SDK | [Cross-Origin Access (CORS)](/documentation/System/CORS/) |
| **Notifications** | **Email** | Set the SMTP server for subscriptions and alerts, password-reset and registration codes, and upload approval results | [Mail Server Configuration](/documentation/System/Mail-Server-Configuration/) |
| | **IM platforms** | Connect WeCom, DingTalk, Feishu, Slack or Microsoft Teams apps for sign-in, directory sync, asking in chat and message delivery | [IM Platforms](/documentation/System/IM-Platforms/) |
| | **Delivery channels** | Group robots, webhooks and direct-message channels for subscriptions and alerts, and who may use them | [Delivery Channels](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| | **Subscriptions & alerts** | Status, everyone's subscriptions and alerts, run history, default delivery, limits and message templates | [Monitoring and Limits](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) |
| **Data** | **Database drivers** | Upload JDBC drivers | [JDBC Driver Management](/documentation/Datasource/JDBC-Driver-Management/) |
| | **Query engine** | Query limits and display of special values | [Query Engine](/documentation/System/Query-Engine/) |
| | **Maps** | Default basemap of new map components, and the Tianditu, Google and Mapbox keys | [GIS Map Settings](/documentation/Visualization/GIS-Map-Settings/) |
| **AI Agent** | **AI service** | Connect the AI Agent and language models | [How to Enable the AI Feature](/documentation/AI-Agent/AI-Feature/) |
| | **Knowledge indexes** | What the AI Agent has learned from each model, refresh schedules | [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| | **Platform settings** | Retention of AI Agent records for all tenants; platform administrators only | [AI Operations and Quotas](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| **Operations** | **Backup and restore** | Back up, schedule and restore | [Backup and Restore](/documentation/System/backup/) |
| | **Audit log** | Usage dashboards, searchable records of sign-ins, changes and views, and what is recorded for how long | [Audit Log](/documentation/System/Audit-Log/) |
| | **Lineage check** | Reports with broken references, models no report uses, metrics bound to deleted models; rebuild lineage data | [Lineage Check](/documentation/Lineage/Lineage-Check/) |
| | **Git integration** | Connect a Git repository, map data sources, deploy reports and models, roll back | [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/) |
| | **Multi-tenancy** | Create and manage tenants | [Multi-tenancy](/documentation/Multi-tenancy/Multi-tenancy/) |

Each page has its own address (for example `#/settings/sso/ldap`), so reloading stays on the page and the browser's Back button returns to the previous settings page. Form pages (System configuration, Branding, Single sign-on, Site address, Cross-origin access, Email, Query engine, Maps, AI service, and the **Settings** tabs of Subscriptions & alerts and Audit log) share one way of saving: once you change something, a bar at the bottom shows *n unsaved changes* with **Discard** and **Save**; setting a value back removes it from the count, and a save that fails validation scrolls to the first field in error. Leaving the page, switching tabs inside it, or closing or reloading the browser tab with unsaved changes asks first. Pages edited in dialogs or by switches (License, Embed tokens, Delivery channels, Database drivers, Knowledge indexes, Backup, Multi-tenancy) save each change on its own; **Lineage check** has nothing to save. Below 1,280 px window width the second-level navigation becomes a list at the top.

Names before 10.00: *White label* is now **Branding**, *Vector indexes* **Knowledge indexes**, the OLAP page **Query engine**, the JDBC page **Database drivers**; LDAP, OAuth2, SAML2 and CAS are cards on **Single sign-on**, and *Vector jobs* is the **Refresh schedule** column of Knowledge indexes.
