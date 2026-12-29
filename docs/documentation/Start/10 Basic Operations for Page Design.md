---
title: Report Editor Basics
permalink: /documentation/Start/Basic-Operations-for-Report-Design/
tags:
  - Design
description: The parts of the report editor and how to open panes, select, place, arrange, copy, style several components, zoom, undo, preview and save.
createTime: 2026/09/01 22:03:26
---

# Report Editor Basics

The report editor opens when you click **Create report** on the Home page or **Edit** on a report. While you edit, the console's left navigation is hidden so the canvas gets the width.

![The report editor with the Retail Chain Performance report: toolbar (1), canvas (2), zoom (3), and the Layers (4), Visualizations (5) and Analysis model (6) panes, opened from the pane switch strip (7)](./images/editor-overview.png)

The canvas is the report page. Everything else sits around it: the toolbar above, the zoom control at its lower right, and up to four panes on its right side. The panes are opened from the narrow strip at the far right.

## Panes

| Pane | Shortcut | What it holds |
| --- | --- | --- |
| **Visualizations** | Alt+1 | With nothing selected: the **Page** pane, with the component library on **Components**, and **Style** and **Settings** of the page. With a component selected: its tabs, such as **Data**, **Style**, **Analytics** and **Actions**. The pane title names what is selected. |
| **Analysis model** | Alt+2 | The fields, measures and parameters of a model, to drag or click into components. See [Adding Components](/documentation/Visualization/Adding-Charts/#the-analysis-model-pane). |
| **AI Agent** | Alt+3 | The AI Agent conversation for this report. See [AI Chat](/documentation/AI-Agent/AI-Chat/). |
| **Layers** | Alt+4 | The components of the page in stacking order. See [Layers](#layers). |

Click an icon in the strip, or press its shortcut, to open or collapse a pane; **>|** in a pane's header collapses it too. Several panes can be open side by side. **Ctrl+\\** (the last icon in the strip, **Collapse all panes**) collapses every open pane, and pressing it again (**Restore panes**) brings back the same ones.

Drag the left edge of a pane to make it wider or narrower; double-click the edge to return to the default width. The editor keeps at least 600 px of canvas. When opening a pane would leave less, it temporarily hides other panes, Layers first and the Visualizations pane last; their icons in the strip get a small dot, and they come back when there is room again, for example after you collapse a pane or widen the window. A pane you collapsed yourself stays collapsed.

The AI Agent pane floats over the right side of the canvas instead of pushing it when docking it would leave the canvas narrower than 900 px. The button in its header switches between **Float over the canvas** and **Dock beside the canvas**, and the editor remembers your choice.

Which panes are open, their widths and the AI Agent placement are remembered in this browser, not in the report. Layers and AI Agent always start collapsed. In a window narrower than 1440 px, the first time you open the editor only the Visualizations pane is open.

## The toolbar

![The editor toolbar with a chart selected: refresh, Grid, Undo, Redo, the page display list, W(px) and H(px), Delete, Create copy, Format painter, Move layer, align, distribute and Chart switch; on the right Share, Mobile layout, Manage parameters, View item lineage, Save as, Save and Preview](./images/editor-toolbar.png)

From left to right:

- **Refresh** reloads the data of all components. It first saves the changes you have not saved yet, without asking. **Grid** turns an alignment grid on or off and sets its size.
- **Undo** (Ctrl+Z) and **Redo** (Ctrl+Y).
- The page display list (**Fit to page**, **Fit to width**, **Stretch**, **Actual size**) sets how readers' windows show the page and is saved with the report; see [Page Settings](/documentation/Visualization/Size-Display/#display-mode). It does not change the zoom you edit at.
- **W(px)** and **H(px)** show and change the size of the selection, or of the page when nothing is selected. Press **Enter** after typing a value.
- Buttons for the selection: **Delete**, **Create copy**, **Format painter**, **Move layer**, align, distribute and **Chart switch**.
- Buttons for the whole report, on the right: **Share**, **Mobile layout**, **Manage parameters**, **View item lineage** and [**Version history**](/documentation/Console/Version-History/), then **Save as**, **Save** and **Preview**.

Point to a button to see its name and shortcut, for example *Undo (Ctrl+Z)*. A dimmed button says why it is unavailable, for example *Select a component first*, *Select 2 or more components to align* or *Nothing to undo*. When the window is too narrow for every button, the ones that do not fit move into **…**.

## Select, place and size

- Click a component to select it. **Ctrl**+click adds components to the selection; **Ctrl+A** selects every component on the page. **Esc** clears the selection.
- Clicking a chart in the editor also cross-filters the other charts, as in the finished report, so you can test interactions without previewing. To select a chart without filtering, click its title area or its row in [Layers](#layers).
- Drag a selected component to move it, or press the arrow keys. Drag a handle to resize it, or type **W(px)** and **H(px)**.
- To add a component, drag its tile from **Components** onto the canvas, or drag a field from the Analysis model pane onto empty canvas. See [Adding Components](/documentation/Visualization/Adding-Charts/).

An empty page tells you where to start: *Choose a model in Analysis model on the right, then drag fields here or pick a visual from Visualizations* when the report has no model yet, and *Drag fields here from Analysis model, or pick a visual from Visualizations* once it has one.

## Layers

![The Layers pane of the Larkwood Sales Overview sample: a Tabs component with its components listed under Page 1 · Overview, Page 2 · Products and Page 3 · Customers & Promotions; pointing to Net sales by region outlines that chart on the canvas and shows its lock button](./images/layers-pane.png)

**Layers** (Alt+4) lists the components of the page from front to back: the top row is the component in front. Components inside a Tabs component are listed under the tab page they are on, for example *Page 2 · Products*. A component without a title is listed by its type, numbered when there are several.

- Click a row to select the component, also one that is covered by others or sits on a tab page that is not showing; the editor switches to that tab page. **Ctrl**+click selects several.
- Point to a row to outline the component on the canvas.
- Drag rows to change the stacking order. Rows can be moved only among the components of the same level, the page or one tab page. Selected rows on the same level are dragged together.
- Click the lock in a row to lock or unlock the component's position, the same as **Lock Position** on the component's toolbar. A locked component cannot be dragged to another position.
- Double-click a row to do what double-clicking the component does, for example open a Tabs component for editing.

## Arrange

| Toolbar button | Use |
| --- | --- |
| **Delete**, **Create copy** | Remove (also **Delete** key) or duplicate the selection. A copy keeps model, fields, filters and style. |
| **Move layer** | **Move up**, **Move to top**, **Move down**, **Move to bottom**, for example to put a shape behind charts. |
| Align | Align two or more selected components on an edge or centre. |
| Distribute | Space three or more components evenly. |
| **Chart switch** | Change the type of the selected chart. See [Adding Components](/documentation/Visualization/Adding-Charts/#change-the-chart-type). |

## Copy and paste

**Ctrl+C**, **Ctrl+X** and **Ctrl+V** copy, cut and paste the selected components through the system clipboard, so you can paste into another report, also in another browser tab. Copying text in another program replaces the components on the clipboard; **Ctrl+V** then has nothing to paste.

- After pasting or **Create copy**, only the new copies are selected, so the next arrow key or **Delete** acts on them and not on the originals.
- With a Tabs component selected, the copies go into its current tab page.
- Pasting into another report also brings the report calculated measures and report parameters the components use. When the target report already has one with the same name, it keeps its own.
- Copies are not placed in the [mobile layout](/documentation/Visualization/Mobile-Layout-View/); add them there yourself.

## Format painter

**Format painter** copies the Style tab settings of one component to others.

1. Select the component whose look you want to copy.
2. Click **Format painter** to apply the style once, or double-click it to keep applying it.
3. Click the components to change. You can also click their rows in Layers.
4. A single click stops after one component. After a double-click, click **Format painter** again or press **Esc** to stop.

A component of the same type gets the whole style: settings the source does not have are cleared on the target, and the two look alike. A component of another type gets only the settings both types have; its other settings stay. Text (titles, axis names, button text), data-bound settings (conditional formatting, member colors, axis minimum and maximum, targets, sorting) and size and position are never copied. If two components share no style setting, a message says so and nothing changes.

## Change several components at once

![Three measure cards selected: the pane title reads 3 components selected, the Style tab is open, and the three rows are highlighted in Layers](./images/multi-select-style.png)

Select several components, for example with **Ctrl**+click. The pane title shows *{count} components selected* and the **Style** tab of the last component you clicked. A change you make there applies to all selected components and is undone with a single **Undo**. Only the setting you changed is copied; the other settings of each component stay as they are.

Components of the same type can share every Style setting. Components of different types share only the settings both have; if they have none, the tab says so. The **Data**, **Analytics** and **Actions** tabs work on one component at a time. This does not apply in the mobile layout, where you format one component at a time.

## Zoom

The control at the lower right of the canvas sets the zoom you edit at. The percentage is the real scale of the page. **Zoom out**, **Zoom in** and the slider change it; **Fit to page** shows the whole page, **Fit to width** fills the canvas width, and **Actual size (100%)** (1:1) shows the page at its real size.

The zoom affects only the editor. How readers see the page is the page display list in the toolbar.

## Component toolbar

Point to a component to show its own toolbar in the top-right corner: **Lock Position** (in the editor), drill buttons where the chart supports drilling, **Conditions** when filters apply, **Zoom in**, and **⋮** for **Export**, **Execution cost** and **Delete**, plus **Data preview** on charts, cards, Tree table and Parent-child table (not on Table or Pivot table).

## Undo, preview and save

- **Undo** and **Redo** keep the last 100 steps. The history is cleared when you save or leave the editor.
- **Preview** shows the report as readers see it; **Edit** returns to the editor.
- **Save** (the highlighted button) stores the report; the first save asks for a folder and a name. **Save as** stores a separate copy and leaves the original unchanged.
- Every dialog in the editor has **×** at the top right, which does the same as **Cancel**.
- Leaving the editor for another console page with unsaved changes asks **Unsaved changes** with **Keep editing** or **Discard changes**.
- The last save wins: if two people, or two browser tabs, edit the same report, the later save replaces the earlier one.

For a worked example, follow [Create Your First Analysis Report](/documentation/Start/Create-Your-First-Analysis-Report/).
