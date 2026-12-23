---
title: Text
permalink: /documentation/Visualization/Text/
description: Add headings and short text with one style, insert live values such as the selected region or today's date, and let a notice scroll across a wall screen.
createTime: 2026/09/01 22:03:26
---

# Text

**Text** shows a heading, label or note in one style. For mixed formatting, lists or measure values inside the text, use [Rich text](/documentation/Visualization/TextBox/).

## Add and edit

1. In **Components › Assists**, click **Text**, then click the canvas.
2. Select the component, then double-click it to type. An empty Text shows *Type text here* in the editor.
3. Click outside to finish.

## Style → Content

| Setting | Options |
| --- | --- |
| **Alignment**, **Vertical alignment** | Left / centre / right; Top / Middle / Bottom |
| **Font**, **Decoration** | Font, size, color, bold, italic; None / Underline / Strikethrough |
| **Line height**, **Letter spacing** | 1–3 (default 1.4); 0–10 px |
| **Wrap text** | On for new Text components; text in older reports does not wrap |
| **Overflow** | **Scroll bar** (default), **Cut off**, **Ellipsis** |
| **Insert dynamic value** | Today's date, Current user, Report name, a report parameter value or a filter selection |

![Insert dynamic value](./images/text-dynamic-values.png)

The inserted value goes where the cursor was, as a placeholder such as `{{filter.Region}}` or `{{date:YYYY-MM-DD}}`. Readers see the current value, updated when filters or parameters change. See [Dynamic Values](/documentation/Visualization/Dynamic-Values/).

**Style › Effects** sets the background (solid or gradient), border, padding (default 5 px), opacity and hover effect.

## Scrolling text

**Actions › Playback › Scrolling text** moves the text in an endless loop, for example a notice along the bottom of a wall screen. It is off by default.

| Setting | Default | Options |
| --- | --- | --- |
| **Direction** | **Left** | **Left** runs the text on one line, also when it is short. **Up** is for text of several lines and moves only when the text is taller than the component. |
| **Speed** | **Medium** | **Slow**, **Medium**, **Fast**. The speed follows the font size, so large text on a wall screen reads at the same pace as small text. |

<div align="left"><img src="./images/text-scrolling-settings.png" alt="Actions tab of a text with the Playback group open: Scrolling text on, Direction Left, Speed Medium" width="280" /></div>

Dynamic values work in scrolling text: `Data as of {{date:YYYY-MM-DD}} · Region: {{filter.Region}}`. The text stands still in the editor, use **Preview** to see it move, and it pauses while the pointer is on it. See [Building a Wallboard](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Actions

**Visibility**: show the text only for some parameter values, users or roles. Text has no click action; to make text clickable, use a [Rich text](/documentation/Visualization/TextBox/) link or an [Action button](/documentation/Visualization/Action-Button/).

See [Click Actions and Visibility](/documentation/Visualization/Click-Actions-and-Visibility/).

Text is shown as written: HTML in the text is not run.
