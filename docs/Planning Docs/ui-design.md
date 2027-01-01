# UI Design and Resource Bars

Design conversation #9. Status tags are explained in `README.md`.

## Goals

- **[Decided]** The player can always tell what can be done, their current state, whether the game is moving, and what it is moving toward.
- **[Decided]** At least a decent-looking UI before getting far into M2: panels and buttons in the right places, with correct spacing and highlights. Themes and the map can wait, but build the styling hooks now.
- **[Decided]** Function close to Terraformental's layout, with our own skin.

## Look and feel

- **[Decided]** A bare, sterile but considered space station: white metal and stark shadow, carried into a **darker theme** with light and shadow that is not blinding. No green-text terminal look.
- **[Decided]** Mostly monochrome. Red, blue and yellow mark important information.
- **[Decided]** Spacious, with sparse lists. Reading, especially the log, is easy and inviting. A technological font feel is welcome if it stays readable.
- **[Decided]** One theme for now. Story-driven looks are outside the MVP. Only a hook for area tinting is built now.
- **[Decided]** Desktop (maybe tablet). Phone and touch are not a concern.
- **[Proposed]** All colours, spacing and fonts are CSS variables in one place.

## Layout

- **[Decided]** Panel order: actions, inventory, queue. The log is large and at the bottom.
- **[Decided]** Panel positions are fixed. Everything needed during play fits on one screen.
- **[Decided]** **Equipment**, **Codex** (map, journal, codex) and **Options** (save, quit, menu, end loop) buttons sit lower left. Their screens cover almost the whole window, with the normal UI visible at the edges. The game pauses while one is open.
- **[Decided]** Resources are in the upper left panel, with actions, inventory and queue to their right.
- **[Decided]** The three lower left buttons sit beside the log.

## First seconds and reveals

- **[Decided]** A new player sees only the actions list and the log.
- **[Decided]** The queue fades in on the first action click. Resources appear as they start ticking down, fading in with a log line.
- **[Decided]** A discovered panel stays on later loops. (Resource bars still reveal each loop; see `survival.md`.)
- **[Decided]** The inventory panel appears with the first item.

## Resource bars

### Shape and grouping
- **[Decided]** Bars are sideways tanks inside a rounded grey box: name, "current // max", and a segmented fill that empties right to left. Fairly wide. Values show decimals, on the game's own scale.
- **[Decided]** All container-style bars share one style and are grouped by owner: Personal Resources, Area Resources (room, vehicles, power). Mental resources will look different.
- **[Decided]** Segment marks stand for a fixed amount, so a bigger maximum shows more segments. **[Decided]** one mark per 20 for now.
- **[Decided]** Air has two bars: personal and room. Personal air always drains and the room resupplies it.
- **[Decided]** Glitch has a bar that counts nanite points. It is narrowly segmented (about 10) and lives with the resources.

### Colour and state
- **[Decided]** Each resource keeps an identity colour (configurable later) and its name, even when empty. No "EMPTY" label. Water is a deeper blue.
- **[Decided]** Glitch uses bright sky blue with some teal and purple.
- **[Decided]** The **empty part** of a bar is black while refills are held (for personal air, while the room has air) and red when there are none.
- **[Decided]** At the warning: auto-pause, a colour change and a slow pulse.
- **[Decided]** Abnormal drain shows as a glow around the fill, and is announced to the player.
- **[Decided]** A number, or ∞, beside each personal bar shows the order they will run out.
- **[Open]** A "low" text label, and accessibility versions (parked).

### Tooltips and item use
- **[Decided]** Rates show only on hover. The tooltip is like Terraformental's and cannot be pinned: a vital note, how much is stored and carried and how long it lasts, and the rate with its source. It lists no items, and says when no refills remain.
- **[Decided]** Hovering "Personal Resources" shows the time until the first one runs out.
- **[Decided]** Area resources show only the current value; sources and time to fill or empty are on hover.
- **[Decided]** On item use the count drops by one, and the item greys out and clears right to left over its cooldown.

## Actions

- **[Decided]** Row: icon, name, front-of-queue button, back-of-queue button. Partial progress is a green bar along the bottom, filling left to right. The running action shows progress on its row, and the separate progress bar goes away.
- **[Decided]** Rows show uses left. Duration is in the tooltip.
- **[Decided]** Right-click on a queue button means "stop just before completion". Right-click elsewhere on the row shows a hide checkbox.
- **[Decided]** Unavailable actions have a muted red tint and an icon, list unmet requirements in red in the tooltip, and can still be queued.
- **[Decided]** Collapsible groups: "collect" actions at the top, terminal actions, vehicle actions, travel at the bottom, then **Hidden Actions** (always visible, collapsed, hidden choices persist across loops). Areas are kept small.
- **[Decided]** New actions get a "New" badge, which clears on first hover.
- **[Decided]** Tooltip: name, flavor text, effects, base, modified and remaining time, times completed (this loop and overall), maximum if any, familiarity, and left and right click hints.

## Queue panel

- **[Decided]** Rows: icon, name, cancel button, a flag and a line near the bar's end if set to stop early, a small left-to-right progress bar, and x2/x3 that counts down. The top row runs first.
- **[Decided]** Clear running or paused status. Clicking it pauses. The Wait button sits above it.
- **[Decided]** Under the queue: estimated time for everything queued, and loop time.

## Inventory panel

- **[Decided]** Priority is cycled by clicking an icon on a resource item: High, Mid, Low, None. Higher priority is used first. Manual use is by double click only.

## Log

- **[Decided]** Reads like a running first-person novel. Timestamps, newest at the bottom.
- **[Decided]** New entries fade in with a short highlight. Warnings look different but not very eye-catching, as they are frequent.
- **[Decided]** Glitch's lines look very different (the only planned NPC).
- **[Decided]** Filtering is later.

## Icons

- **[Decided]** You can draw simple icons given requirements.
- **[Decided]** Square SVG (or 64x64 PNG), one light colour on transparent, readable at 20 px. First set: water, food, air, Glitch, generic action, travel, terminal, unavailable, flag, priority.

## Other screens

- **[Decided]** They follow the main style and stay simple and functional for testing.

## Build order

- **[Decided]** Idle-rule ticket, layout skeleton with empty panels, then bars, actions, log. Tickets: `tickets/m2-g.json`.
