---
title: Search and Paginate
permalink: /documentation/Visualization/Search-and-Paginate/
description: Filter by a typed keyword that a member contains, starts or ends with, or step through the members of a field one at a time.
createTime: 2026/10/09 14:00:00
---

# Search and Paginate

![Search with the keyword zhou and Paginate on East China, both linked to a Net Sales by City chart that now shows Hangzhou and Suzhou](./images/search-paginate-linked.jpg)

## Search

**Search** filters linked components to the members whose display name matches the keyword the reader types, for example *Shang* for Shanghai.

1. Add **Components › Filters › Search**.
2. In **Data**, choose the **Analysis model** and the **Search field**, for example **City**.
3. In **Actions › Keyword › Condition**, choose how the keyword is matched (below).
4. In **Actions › Interactions**, check the **Linked components**. **Cascade other filters** is available here too.

| Condition | Keeps the members whose name | *ville* keeps |
| --- | --- | --- |
| **Contains** (default) | contains the keyword anywhere | Nashville, Villeneuve |
| **Does not contain** | does not contain it | every other city |
| **Starts with** | begins with it | Villeneuve |
| **Ends with** | ends with it | Nashville |
| **Is** | is exactly the keyword | none |

Matching ignores case, and special characters are matched literally. With **Multiple keywords** enabled, readers separate keywords with spaces or a slash (**Separator**), and **Match** decides whether a member must match **All** of them or **Any item**. With **Does not contain**, *All* removes members that contain every keyword and *Any item* removes members that contain any of them.

Readers type a keyword and press Enter or click the search button; with **Auto search** enabled, the search runs after a short **Delay** while they type. The keyword is kept when another filter changes, and **Clear selections** in the toolbar removes it.

## Paginate

**Paginate** shows one member at a time with **‹** and **›** arrows, for example to step through regions in a presentation.

1. Add **Components › Filters › Paginate**.
2. In **Data**, choose the **Analysis model**, the **Field** and, optionally, a **Default** member.
3. Check the **Linked components**.

With no selection the control shows **All**. From the first member, **‹** returns to **All**; **›** stops at the last member and does not wrap around. Paging also works in edit mode, where it sets the default and marks the report as changed. Paginate has no **Clear selections** button and no relative defaults.

Related: [Filters](/documentation/Visualization/Filters/) · [Linking and Cascading Filters](/documentation/Visualization/Filter-Subscriptions/)
