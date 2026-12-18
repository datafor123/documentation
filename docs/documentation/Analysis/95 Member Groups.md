---
title: "Member Groups"
permalink: /documentation/Analysis/Member-Groups/
description: Show several members of a dimension field as one named item in a chart or table, such as Digital for three sales channels, without changing the model.
createTime: 2026/12/17 02:30:00
---

# Member Groups

**Member groups** show several members of a dimension field as one item. In the Larkwood Retail Sales sample, grouping *Mobile App*, *Social Media* and *Website* as *Digital* turns five acquisition channels into three rows, bars or slices. The value of a group is calculated again from the data behind its members, with the measure's own aggregation.

![Net Sales by Acquisition Channel before and after grouping: Mobile App $1,561,191, Social Media $682,533 and Website $3,157,480 become one item, Digital $5,401,204, beside In-Store Sign-up and Referral](./images/member-groups-concept.svg)

Groups are saved with the component they are set on. The model does not change, and other components that use the same field keep showing its members one by one. A grouping that many reports need belongs in the model as a field of its own.

## Create groups

1. Select the component and open **Data**.
2. Hover the dimension field, for example *Acquisition Channel*, and choose **⋮ › Member groups**.

   ![The menu of the Acquisition Channel field on the Data tab of a pie chart, with Member groups between Row limit and Sort](./images/member-groups-menu.png)

3. In the list on the left, check the members of the first group. **Search members** narrows the list, and the check box under the list checks or clears everything the list shows. A long list shows its first 300 members: type part of a name to reach the others.
4. Click **Group selected**. A card for the group appears on the right, named *Group 1*; type the name you want over it.
5. For another group, check more members and click **Group selected** again. Members that are in a group leave the list on the left, so a member is in one group at most.
6. To show every member that is in no group as one more item, check **Combine the rest as** and type a name. Left empty, the item is called *Others*.
7. Click **OK**.

![The Member groups window for Acquisition Channel: In-Store Sign-up and Referral still in the list on the left, a group named Digital on the right holding Mobile App, Social Media and Website, and Combine the rest as checked](./images/member-groups-dialog.png)

The list holds every member of the field, including members that the current filters hide from the chart. A group name can be up to 50 characters and must be different from the other group names of the field; **OK** stays unavailable while a name is empty or used twice.

With *Digital* as the only group, the table and the chart show it after the two channels that are in no group:

![A pivot table and a column chart of Net Sales by Acquisition Channel, each with three items: In-Store Sign-up $4,508,006, Referral $1,182,047 and Digital $5,401,204](./images/member-groups-result.png)

A field with groups has a check mark beside **Member groups** in its menu and a sliders icon on its chip in the **Data** tab. Hover the icon to see how many groups the field has.

![The Acquisition Channel chip on the Data tab with a sliders icon, and its tooltip Data settings changed: Member groups: 1](./images/member-groups-mark.png)

## Change or remove groups

Open **⋮ › Member groups** on the field again.

| To | Do this |
| --- | --- |
| Add members to a group | Check them on the left, then click **Add selected** on the group's card. The button appears while members are checked. |
| Take a member out | Click the **×** on its tag. The member goes back to the list. Taking out the last member removes the group. |
| Rename a group | Type over its name. |
| Remove a group | Click the trash icon on its card (**Delete group**). Its members go back to the list. |

Remove every group and click **OK** to show the field's members one by one again.

## What a group shows

- **Value.** The measure is aggregated over all members of the group. Sums add up. A distinct count, an average or a ratio is worked out for the group as a whole. In the sample, *Customers* counts distinct customers: Illinois has 1,073, Michigan 521 and Ohio 597, and a group of the three shows 1,289, not 2,191, because a customer who bought in two of the states is counted once.
- **Filters.** A group follows the filters like any member does: it counts only its members that pass them, and a group with no member left is not shown.
- **Totals and shares.** Totals and percentage shares stay as they were without groups, because every member is still counted once.
- **Order.** Sorting by a measure places a group by its value among the other members. Without a sort, a group comes after the ungrouped members, and the item for the rest comes after the groups. Charts draw the item for the rest in grey.
- **Row limit.** A group is ranked by a [row limit](/documentation/Analysis/Top-Bottom-N/) like any member. A large group can be in the top N; a small one drops out, or goes into the row limit's *Others*.
- **Members that come and go.** A group is a fixed list of members. A member that appears in the data later is in no group: it shows on its own, or as part of the item for the rest. A member that no longer exists is left out, and a group with no member left disappears.
- **Interaction.** Clicking a group works as if you had clicked all of its members together: other charts are filtered to those members, drilling down shows what is under them, **View details** lists their rows, and a report opened from the click is filtered to them. The condition shows the group's name, for example *Region = MW+NE*. The item for the rest works the same way with the members that are in no group. If the members of a group no longer exist in the data, or a click would stand for more than 1,000 member combinations, a message says so and nothing is filtered. The row limit's *Others* can still only be copied.

## With more than one field on the axis

Fields from different dimensions do not limit each other. In a table with *Region* and *Acquisition Channel* on the rows, each region gets its own *Digital* row, and **Combine the rest as** is offered.

It is different when the field sits below another level of the same hierarchy, for example *State* under *Region*:

- A group can hold only members under the same parent, because it is shown inside that parent: three states of the Midwest, not two from the Midwest and one from the South. Checked members with different parents are not grouped or added; they stay checked, and a message under the list says why.
- **Combine the rest as** is not offered.
- With a row limit on the field, groups are always shown and do not count toward N.
- **Member groups** is offered only on the lowest level of the hierarchy that is on the axis, here *State* and not *Region*.

![The Member groups window for State with a group Great Lakes holding Illinois, Michigan and Ohio; Florida is checked and was not added, and a message says a group can only contain members under the same parent](./images/member-groups-same-parent.png)

*Great Lakes* then shows inside the Midwest, after the Midwest state that is in no group:

![A pivot table by Region and State: under Midwest, Minnesota $359,419 and Great Lakes $1,644,780, then the four states of the Northeast](./images/member-groups-under-region.png)

## Where it is not offered

- Date fields. Use the levels of the date hierarchy and [date filters](/documentation/Analysis/Relative-Date-Filtering/) instead.
- Filter components.
- Funnel and Sankey charts, maps and the Calendar chart.

Related: [Row limit](/documentation/Analysis/Top-Bottom-N/) · [Sorting](/documentation/Analysis/Sorting/)
