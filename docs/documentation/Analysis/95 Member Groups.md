---
title: "Member Groups"
permalink: /documentation/Analysis/Member-Groups/
description: Combine members of a dimension into named groups, such as regions made of provinces, without changing the model.
createTime: 2026/12/17 02:30:00
---

# Member Groups

**Member groups** combine members of a dimension field into one item, for example *East China* made of Shanghai, Jiangsu and Zhejiang. Each group shows as one row, bar or slice, and its value is re-aggregated with the measure's own aggregation. Groups belong to the component; the model does not change.

## Create groups

1. Select the component and open **Data**.
2. Hover the dimension (for example *Province*) and choose **⋮ › Member groups**.
3. On the left, check the members for the first group. Use the search box to find them; the check box at the bottom selects or clears everything currently listed.
4. Click **Group selected**. A card appears on the right with a default name such as *Group 1*; type the name you want.
5. Repeat for more groups. To add members to an existing group, check them and click **Add selected** on its card. To take a member out, click the **×** on its tag. Deleting a group's last member deletes the group.
6. Optional: turn on **Combine the rest as** and enter a name (the default is *Others*) to put every ungrouped member into one item.
7. Click **OK**.

Members that are already in a group no longer appear on the left, so a member is in at most one group.

A field with groups shows a check mark next to **Member groups** in its menu, and the sliders icon on the field chip lists *Member groups: N*.

## How groups behave

- **Values.** A group's value is the measure aggregated over its members: sums add up, while averages and ratios are recalculated for the group, not summed.
- **Filters.** Groups follow the current filters. A group shows only the members that pass them; a group with no visible member is hidden.
- **Totals and shares.** Totals and percentage shares are the same as without groups, because every member is still counted once.
- **Order.** Sorting by a measure places groups by their value among the other members. In the default order, a group comes after the ungrouped members of the same parent.
- **Row limit.** Groups take part in a [row limit](/documentation/Analysis/Top-Bottom-N/) like any other member, so a large group can make the top N.
- **Interaction.** A group is not a single member, so it cannot filter other charts, drill or jump, and right-click offers only **Copy value**.

## With a parent level on the axis

When the field below another level of the same hierarchy is on the axis, for example *Province* under *Region*:

- A group can only contain members under the same parent, because it is shown inside that parent.
- **Combine the rest as** is not offered.
- With a row limit, groups are always kept and do not count toward N.
- Groups apply only to the lowest level of a hierarchy on the axis, so **Member groups** is available only on that field.

## Where it is not available

Member groups are not offered on date fields (use date levels and date filters instead), on filter components, or on Funnel, Sankey, maps and the Calendar chart.

Related: [Row limit](/documentation/Analysis/Top-Bottom-N/) · [Sorting](/documentation/Analysis/Sorting/)
