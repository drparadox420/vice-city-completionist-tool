# Vice City Completionist Tool (VCCT) — `v0.1-alpha`

A living **Playthrough 2 Companion** for *Grand Theft Auto VI*—built for players who already beat the game blind and want a second run that delivers **both**: maxing out stats and permanent buffs early, and actually experiencing all the hidden lore, bonus encounters, and story additions discovered since launch.

> **Author's Note:** Guides and checklists prioritize **maxing criminal rank gains** and **relationship bonuses**, focusing primarily on **stealth and non-lethal duo tactics**. Where going **loud and aggressive** offers a useful shortcut or unique bonus, those tactics are highlighted too (`LOUD PERK`).

## Why This Project Exists

*GTA 6* is massive, and most players rush their first run just to see where the story goes and avoid spoilers. On a second playthrough, you already know the main path—so the goal shifts to getting the most out of every chapter.

This project balances two goals that usually get split across separate guides:
1. **Early Optimization:** Maxing out stats and grabbing permanent buffs as early as possible (especially in Chapters 1–2) so your characters are dialed in for the rest of the game.
2. **Deeper Story & World Experience:** Catching the hidden lore, missable random events, extra characters, and encounter twists that players are still uncovering every day.

## The Core Approach

- **First Run Blind, Second Run Complete:** Beat the game your own way first. Use this when you're ready for round two.
- **Chain Events Before Grinding:** Highlights random events and bonus encounters you can trigger *before* walking into nearby hideouts or story jobs—whether they add extra loot, permanent buffs, unique characters, or simply a better moment.
- **Living Discovery Log:** Verified mechanics, patched-vs-active glitches, and new finds are added in staged updates rather than dumped into one static wall of text.
- **100% Offline & Non-Intrusive:** Runs locally or on GitHub Pages with zero external CDNs, accounts, mods, or game-file edits.

## What's Inside (`v0.1-alpha`)

- **Option 3 Dossier Layout:** Fixed top bar, collapsible slide-out menu drawer, and responsive two-column dossier cards (`768px+`) designed for fast at-a-glance tablet, foldable, phone, and laptop use beside the TV.
- **1:1 In-Game Menu Order:** Mirrors all 9 `ROBBERIES > ILLEGAL OPERATIONS` categories ending with `Other Criminals`, with **Confirmed Routes** highlighted and filterable.
- **3-Line Tactical Hideout Template:** Every card strips out walkthrough fluff for **Park / Entry / Bodies**, tap-to-reveal safe codes, tactical radar/loot previews, Quick Extras, and auto-saved Field Notes.
- **Global Tips & Tricks + 3-State Glitch Tracker:** Tested stealth/getaway mechanics plus `WORKING` / `NEEDS TESTING` / `PATCHED` glitch tracking with a one-click patch-check prompt.
- **Cross-Device JSON Backup & Split Reset:** Export/import `.json` between devices, toggle `Standard` / `Ultimate` edition content, and reset run checkmarks without wiping field notes.

## Repository Layout

- `index.html` — Main application shell (Option 3 Dossier layout)
- `styles.css` — Responsive Vice City dark-mode styling (`1400px` container, `768px` 2-col flip)
- `app.js` — State controller, filters, spoiler reveals, and `localStorage` / JSON backup logic
- `data.js` — Decoupled hideout routes, tips, and glitch tracker data
- `assets/` — Custom tactical radar mini-maps and weapon/vehicle preview graphics
- `testing/` — Standalone UI layout sandbox

## Quick Start

1. Open the live site on GitHub Pages, **or** clone/download this repository locally.
2. Open `index.html` directly in Chrome, Safari, Firefox, or Edge—no build step required.

## Credits & Permissions (Pending)

*External resource links and map integrations are held until `v0.9-beta.2` pending developer permission.*
- **GTABase** — *Permission pending*
- **MapGenie** — *Permission pending*
