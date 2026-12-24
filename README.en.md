# Algolab stock widget for iPhone, iPad and Android

[Tiếng Việt](README.md) · **English**

A Home Screen widget for the Vietnamese stock market: VN-Index, VN30… (indices you can choose), your watchlist, portfolio,
news, broker research and AlgolabX stock rankings — right on your Home Screen, with no app to open.

The widget runs in the **Claude app** (Claude's Home Screen widgets) and reads live data through
[Algolab MCP](https://mcp.algolab.vn) with your own Algolab account. This repo holds the widget's source code, screenshots
and a guide to make the widget on your own phone.

<p>
  <img src="screenshots/ios-medium.webp" width="520" alt="Algolab widget, medium, iPhone">
  <img src="screenshots/ios-small.webp" width="246" alt="Algolab widget, small, iPhone">
</p>

## Contents

- [Screens](#screens)
- [Features](#features)
- [What you need](#what-you-need)
- [Step-by-step install](#step-by-step-install)
- [Using the widget](#using-the-widget)
- [Data, requests and permissions](#data-requests-and-permissions)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)
- [Repo layout](#repo-layout)
- [Version history](#version-history)

## Screens

### iPhone and iPad

| Small | Large | Extra large (iPad) |
| --- | --- | --- |
| <img src="screenshots/ios-small.webp" width="200" alt="Small"> | <img src="screenshots/ios-large.webp" width="260" alt="Large"> | <img src="screenshots/ios-xl.webp" width="260" alt="Extra large"> |
| VN-Index and VN30 | 3 indices and the 7-icon bar | Adds a 5-minute candle chart for the 9:00–15:00 session |

| Medium — Watchlist | Medium — News | Dark mode |
| --- | --- | --- |
| <img src="screenshots/ios-medium.webp" width="300" alt="Medium, watchlist"> | <img src="screenshots/ios-medium-news.webp" width="300" alt="Medium, news"> | <img src="screenshots/ios-large-dark.webp" width="220" alt="Dark mode"> |

**Lock Screen (iPhone):** the line above the time shows VN-Index level and %, the rectangle below the time shows 3 indices,
and the circle shows VN-Index's % change.

<img src="screenshots/ios-lock.webp" width="520" alt="Algolab widget on the iPhone Lock Screen">

### Android

| Large | Tall | Wide | Single row |
| --- | --- | --- | --- |
| <img src="screenshots/and-large.webp" width="240" alt="Android large"> | <img src="screenshots/and-tall.webp" width="110" alt="Android tall"> | <img src="screenshots/and-wide.webp" width="300" alt="Android wide"> | <img src="screenshots/and-flat.webp" width="260" alt="Android single row"> |

On Android you resize freely by dragging the widget's corner; each size picks what fits. Android has no Lock Screen widget.

> Screenshots use data from the 18/12/2026 session, with the watchlist VIC, VCB, HPG, FPT. Data is for reference, not
> investment advice.

## Features

- **Market:** VN-Index, VN30… with price and % change; you choose which indices show (sector indices, futures…); iPhone
  also has Lock Screen widgets.
- **Watchlist:** prices like `46,950 (▲0.2%)`, total volume and value (order-matched plus put-through). Add or remove symbols
  right on the widget: type a symbol and pick from suggestions ranked by market cap.
- **Portfolio:** weight and P/L of each holding in your Algolab portfolio.
- **News and reports:** AlgolabX market news, company news on the stocks you follow, broker research with its time; tap to
  open the item on algolab.vn.
- **Rankings and signals:** stock rankings from Algolab's default model (its name, scoring time and ATC/ATO come from the MCP) and
  from Bellatrix (end-of-day), and Kochab and Polaris futures signals by session.
- **Intraday chart:** 5-minute candles from 9:00 to 15:00 with volume; tap a symbol for its own chart; switch 5-minute → monthly.
- **Settings:** 6 colour themes from algolab.vn, Vietnamese or English, a daily request counter.
- **Light on requests:** each refresh reads only the open view; one quotes call covers every symbol.

## What you need

| | Requirement |
| --- | --- |
| Phone | iPhone or iPad on **iOS/iPadOS 26.4** or later, or an **Android 12+** phone (Android System WebView 140+) |
| App | The latest **Claude** app (App Store / Google Play) |
| Claude plan | **Pro, Max or Ultra** — Claude's Home Screen widgets are in beta and not on the Free plan |
| Algolab account | Free. Adding or removing symbols from the widget is an edit made through AI, so it needs **Plus** or higher |
| Connector | Algolab MCP connected in Claude, with the **connector named exactly `Algolab`** |

## Step-by-step install

Claude widgets are not installed from a file or a shared link: each person asks Claude to make the widget in their own
account, from the source code in this repo. It takes a few minutes.

### Step 1 — Connect Algolab MCP under the name `Algolab`

1. On [claude.ai](https://claude.ai) (computer or browser), open **Customize → Connectors** (some versions place it under
   **Settings → Connectors**).
2. Click **+** → **Add custom connector**.
3. **Name:** `Algolab` — exactly this, because the widget finds the connector by name.
   **Remote MCP server URL:** `https://mcp.algolab.vn`. Click **Add**.
4. Click **Connect**, sign in to Algolab (or create a free account) and click **Allow**.

Already have the Algolab connector under another name (for example "Algolab MCP")? Rename it to `Algolab`; the address stays
the same. Illustrated guide: [Connect Claude to stock-market data](https://mcp.algolab.vn/knowledge/ket-noi-claude-du-lieu-chung-khoan).

### Step 2 — Ask Claude to make the widget

1. Open the **Claude app on your phone**, signed in to the same account as in step 1.
2. Start a **new typed chat** (not voice mode, an incognito chat or a shared chat).
3. Paste the prompt for your phone and send it:

**iPhone, iPad**

```text
Make me the iPhone Home Screen widget "Algolab Hôm Nay" from Algolab's open source code:
https://raw.githubusercontent.com/algolabx/algolab-widget/main/ios/widget.js
https://raw.githubusercontent.com/algolabx/algolab-widget/main/ios/widget.json
Keep its look, features and Lock Screen sizes; use the connector named Algolab.
```

**Android**

```text
Make me the Android Home Screen widget "Algolab" from Algolab's open source code:
https://raw.githubusercontent.com/algolabx/algolab-widget/main/android/widget.js
https://raw.githubusercontent.com/algolabx/algolab-widget/main/android/widget.json
Keep its look and features; use the connector named Algolab.
```

Claude reads the code, checks it at every widget size and returns a **widget card** in the chat. If Claude asks which
connector to use, choose **Algolab**.

### Step 3 — Allow it and add it to your Home Screen

1. On the widget card, tap **Review** / **Allow** so the widget can use the Algolab connector.
2. **iPhone, iPad:** touch and hold the Home Screen → **Edit** → **Add Widget** → **Claude** → swipe to **Widgets** → pick a
   size → **Add Widget**. Touch and hold the widget → **Edit Widget** → choose "Algolab Hôm Nay".
   **Lock Screen:** touch and hold the Lock Screen → **Customize** → add Claude's **Widgets** → tap it to choose the widget.
3. **Android:** on the widget card, pick a size and tap **Add to home screen**. Drag the corner to resize.

## Using the widget

- **Switch views (iPhone large):** the icon bar Watchlist · Portfolio · News · Rankings · Alerts · Settings · Refresh.
- **Pages:** the `<` `>` arrows at the top (iPhone); on Android the lists scroll.
- **Add a symbol:** tap Add, type a symbol (for example `FPT`) and pick a suggestion. **Remove:** tap the symbol → Remove.
- **One symbol's chart:** tap the symbol in the list.
- **Settings:** colour theme, language, today's request count, links to your account and portfolio on algolab.vn.

## Data, requests and permissions

- **Updates:** the widget asks for new data every 5 minutes, also with Claude closed; iOS and Android decide when it actually
  runs, usually every 15–60 minutes. Tap the refresh button for fresh numbers right away. Open the Claude app at least once a
  week: after 7 days without it, the widget gets nothing new. On Android, Battery Saver pauses automatic updates.
- **Algolab requests:** count toward your account's Algolab MCP quota. With 5 symbols the widget uses about 70 requests per
  trading day; the count shows in Settings.
- **Claude usage:** making and changing the widget counts toward your Claude plan's limits.
- **Permissions:** the widget uses only your own Algolab connector — reading prices, watchlists, portfolios, news, reports
  and rankings; its only write is adding or removing watchlist symbols. It places no orders, does not read your brokerage
  account and sends no notifications. To revoke access: open the widget in Claude's **Artifacts** → menu → **Permissions**.
- **Source code:** contains no API key or personal data; every figure is fetched at run time through the user's connector.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Cannot find the Algolab connector | Name the connector exactly `Algolab` (step 1), then open the widget card in the chat and tap Allow again |
| "This widget isn't available for this account" / needs Pro | Claude widgets need Pro, Max or Ultra; check which account is signed in to the app |
| Claude missing from Add Widget (iPhone) | Update the Claude app and iOS 26.4+; turn off Require Face ID/Touch ID for the Claude app (iOS hides widgets of locked apps) |
| Widget missing on the Lock Screen | Update to the latest Claude app; Android has no Lock Screen widgets |
| Widget shows "Load" or waits for a tap | Open the widget card in the chat and tap Review/Allow; it then updates by itself |
| Old numbers | Tap refresh; open the Claude app (after 7 days without it the widget stops updating); turn off Battery Saver (Android) |
| Adding a symbol fails with a plan error | Editing through AI needs Algolab Plus or higher; you can edit the list on algolab.vn |
| Saved choices reset after renaming the connector | Expected: renaming or reconnecting the connector resets theme, language and open view |

Don't sign out of or reinstall the Claude app to "fix" the widget: it can erase the widget's data saved on the phone.

## FAQ

**Is the widget free?** A free Algolab account is enough to view data; Claude widgets need a Claude Pro, Max or Ultra plan.
Adding or removing symbols from the widget needs Algolab Plus or higher.

**Why is there no ready-made install link?** Claude widgets can't be shared: a widget's link opens only for its maker. Each
person makes their own widget from the code in this repo (step 2).

**Will my widget look exactly like the screenshots?** Claude builds it from this source code, so the look and features are
the same; the data is your own watchlist and portfolio.

**Can it place orders?** No. The widget only reads data and adds or removes watchlist symbols.

**Can I change the look?** In the chat where you made the widget, ask Claude (for example "make the background blue"). The
change applies to your widget only.

## Repo layout

```text
ios/widget.js        iPhone, iPad widget code (Home Screen, Lock Screen, iPad extra large)
ios/widget.json      name, Algolab connector and the MCP tools it uses
android/widget.js    Android widget code
android/widget.json  name, Algolab connector, MCP tools, symbol input
screenshots/         widget screenshots
```

Algolab MCP tools the widget uses: `get_quotes`, `get_my_watchlist`, `get_my_portfolio`, `get_news`,
`get_research_reports`, `get_price_history`, `call_function` (rankings, signals, symbol suggestions), `edit_watchlist`; the
iPhone version also uses `get_my_alerts`, `get_macro`, `get_intelligence`. Tool reference:
[mcp.algolab.vn/library/tools](https://mcp.algolab.vn/library/tools).

## Version history

- **23/12/2026** — The first ranking board always follows the default model the MCP returns: when Algolab changes the
  model, the widget follows with no update. Removed the "rank 1–5" line and the algorithm name.
- **18/12/2026** — First release, with Algolab MCP 4.3: iPhone/iPad (with Lock Screen) and Android widgets; full
  Rigel/Bellatrix rankings, intraday put-through, one-tap watchlist edits.
  MCP details: [Algolab MCP version history](https://mcp.algolab.vn/library/changelog).

## Links

- Widget page: [algolab.vn/widget](https://algolab.vn/widget)
- Guide: [Stock widgets on your phone](https://mcp.algolab.vn/knowledge/widget-chung-khoan-dien-thoai)
- Algolab MCP: [mcp.algolab.vn](https://mcp.algolab.vn) · Support: contact@algolab.vn
- Claude widgets (Anthropic): [Home Screen widgets](https://support.claude.com/en/articles/18999074)

Data is for reference, not investment advice.
