---
title: TV Mode and Wall Displays
permalink: /documentation/Visualization/TV-Mode/
description: Show a report on a TV or wall display. Covers TV mode, opening a link straight into it, keeping the data fresh, what happens when a refresh fails, and setting up the display's browser.
createTime: 2026/12/11 10:30:00
---

# TV Mode and Wall Displays

TV mode is for a report that stays on a TV, a wall screen or a control-room monitor. The report fills the screen, the toolbar and component menus are hidden, and nobody has to touch the screen to keep it running. Any dashboard can be shown this way, and the report needs no special setting. To build a report for a wall screen, with dark styles, a clock and content that plays by itself, see [Building a Wallboard](/documentation/Visualization/Wallboard/).

## Enter and exit

| To | Do this |
| --- | --- |
| Enter from the report | Open the report on a page of its own: **Open in a new window** in the report's **⋮** menu on a content page, **Open** next to it under **Recent work** on the Home page, or a share link. Then click **TV mode** on the report toolbar. The browser also switches to full screen. A report opened inside the console has no **TV mode** button, because the console's menus would stay on screen. |
| Open a link in TV mode | Add `__kiosk=true` to the report's URL, or tick **Open in TV mode** when you create a [share link](/documentation/Embedded/Share-link/#create-a-share-link). |
| Exit | Press **Esc**, or move the pointer to the top edge of the screen and click **Exit TV mode**. On a touch screen, tap the top edge. If you entered with the button, leaving full screen also leaves TV mode. |

Browsers do not let a page switch to full screen by itself, so a link with `__kiosk=true` opens in TV mode inside the browser window. Press **F11** to make it full screen, or start the browser in kiosk mode (see [Set up the display](#set-up-the-display)).

## What changes in TV mode

- The report toolbar, the component toolbars that appear on hover, and the notification area are hidden. Filters, clicks and drill-downs still respond if someone uses them.
- The pointer hides after 3 seconds without movement.
- If the page does not fill the screen in **Fit to page**, the margins take the page background color.
- On HTTPS sites, the browser is asked to keep the screen on.
- The page reloads once a day at 04:00, the display's local time, so a screen that runs for weeks starts each day clean.
- If a refresh fails for a reason that may go away, the component keeps its last picture. See [When a refresh fails](#when-a-refresh-fails).

When you exit, all of this is undone and the report looks as it did before.

## Keep the data fresh

TV mode does not refresh anything on its own. Turn on **Auto page refresh** on the page's **Settings** tab. Every component that shows data then refreshes at the page interval, and single components can be given their own interval. See [Data refresh](/documentation/Visualization/Size-Display/#data-refresh).

- Filters whose default is **Latest period** look for the newest period once per page interval. The screen moves on to a new day or month by itself.
- Leave **Cache expire** at `0` on the models behind a wall display. If a model caches results, an automatic refresh can keep showing cached data until someone clicks **Refresh**. See [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/).

## When a refresh fails

In TV mode, a component whose automatic refresh fails keeps showing its last picture instead of an error, as long as the error may go away. That covers a timeout, a lost network connection or a temporary server error. A small amber dot appears in the component's top-right corner; hover over it to see the reason. The component tries again at its next refresh, and the dot disappears when a query succeeds.

After three failures in a row, the dot becomes a label such as *Data as of 09:36*, the time of the last successful refresh. People in front of the screen can then see that the data is old.

Errors that a retry cannot fix are shown as usual. These include no permission to the data, an expired or disabled share link, and a model or field that no longer exists. Outside TV mode, refresh errors are shown as before.

## Daily reload

| URL option | Result |
| --- | --- |
| none | The page reloads every day at 04:00, the display's local time. |
| `__kioskReload=HH:MM` | Reloads at that time instead, in 24-hour format, for example `__kioskReload=05:30`. |
| `__kioskReload=off` | Never reloads. |

Before reloading, the page checks that the server answers. If it does not, the current picture stays and the page checks again every 5 minutes.

## Set up the display

1. Create a [share link](/documentation/Embedded/Share-link/) for the report: **Read-only**, an **Expires** setting that suits the display, and **Open in TV mode** ticked (it is ticked already for a [wallboard](/documentation/Visualization/Wallboard/)). A share link needs no sign-in, so the display keeps working after the server restarts or a sign-in session ends.

   Everything opened through a share link runs as the user who created it. For a screen in a public place, create the link from an account that can see only what the screen shows.

2. On the page's **Style** tab, set **Page size** to the screen's resolution: **Full HD 1920×1080**, **4K 3840×2160**, or **Dual Full HD 3840×1080** for two Full HD screens side by side. See [Page size](/documentation/Visualization/Size-Display/#page-size).

3. On the display's computer, start the browser in kiosk mode with the link. Kiosk mode opens the page full screen without an address bar; close it with **Alt+F4**.

   | Browser | Command |
   | --- | --- |
   | Chrome on Windows | `chrome.exe --kiosk "<link>"` |
   | Edge on Windows | `msedge.exe --kiosk "<link>" --edge-kiosk-type=fullscreen` |
   | Chrome on macOS | `open -a "Google Chrome" --args --kiosk "<link>"` |
   | Chromium on Linux | `chromium --kiosk "<link>"` |

   To open the report when the computer starts, put the command in a shortcut in the system's startup folder or autostart settings. Smart TVs and signage players usually have their own kiosk or signage browser; give it the link.

4. Turn off sleep and the screen saver on the display's computer.

Related: [Building a Wallboard](/documentation/Visualization/Wallboard/) · [Page Settings](/documentation/Visualization/Size-Display/) · [Share Link](/documentation/Embedded/Share-link/) · [Tabs](/documentation/Visualization/Multi-Tabbed-Page/)
