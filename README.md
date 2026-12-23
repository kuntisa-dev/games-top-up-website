# Games Top-up Website

**Tisa TopUp** — a game credits store

A polished **game top-up website** built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build step, no backend. Demo / student project: all payments are simulated and orders are stored locally on the device.

> Built as a web development course assignment to demonstrate fluency with modern HTML, CSS, and JavaScript without leaning on any framework.

### 🌐 Live website: **[tisaa-no-smoke.github.io/games-top-up-website](https://tisaa-no-smoke.github.io/games-top-up-website/)**

💬 Contact on Telegram: [@kuntisa12](https://t.me/kuntisa12) · 📦 Source: [github.com/Tisaa-no-smoke/games-top-up-website](https://github.com/Tisaa-no-smoke/games-top-up-website) · [Sao Kuntisa’s portfolio](https://www.saokuntisa.com/)

## Screenshots

**Desktop**

| Home | Game page |
|---|---|
| ![Home page on desktop](docs/screenshots/desktop-home.jpg) | ![Game page on desktop](docs/screenshots/desktop-game.jpg) |

**Mobile**

| Home | Game page | KHQR payment | Receipt |
|---|---|---|---|
| ![Home page on mobile](docs/screenshots/mobile-home.jpg) | ![Game page on mobile](docs/screenshots/mobile-game.jpg) | ![KHQR payment on mobile](docs/screenshots/mobile-pay.jpg) | ![Receipt on mobile](docs/screenshots/mobile-receipt.jpg) |

## Run it locally

Open `index.html` directly in a modern browser, or run a local static server:

```bash
# any of these works:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- **Polished UI** — hero, category browsing, product detail, payment, receipt, order history
- **Hash routing** — `#/`, `#/category/:id`, `#/product/:id`, `#/pay`, `#/receipt/:id`, `#/orders`, `#/about`
- **Reactive store** — custom publish/subscribe store backed by `localStorage`
- **One-page buy flow** — on a game page: enter player ID → pick a package → Pay (KHQR is preselected) → scan → done, about 4 clicks. Mobile gets a pinned Pay bar
- **Automatic Player ID check (demo)** — once the customer stops typing, the ID is "looked up" and the in-game nickname shown, like Codashop. The lookup is simulated in `js/utils/player-lookup.js`; swap that one function for a real reseller API + backend to go live
- **Returning customers** — recent orders on the Home page with "Top up again", and the Player ID is filled in from the last order for that game
- **Khmer + English** — Khmer shown alongside English across the site (Kantumruy Pro font)
- **Passes & bundles** — weekly/monthly memberships and season passes (e.g. MLBB Weekly Diamond Pass and Starlight Member, Genshin Welkin Moon, PUBG Prime, Roblox Premium) sit above the currency packages on each game page. Demo prices
- **Simulated KHQR gateway** — PayWay-style "scan to pay" page with a QR code, USD/KHR amount, 3-minute expiry, live status, and a phone simulator that plays the customer's banking app. The QR holds a demo string, not a real KHQR, so no bank app can pay it
- **Real form validation** — game-specific Player ID patterns with inline errors
- **Order history** — past transactions saved in this browser (no login); a table on desktop, cards on phones
- **Dark + light themes** — toggleable, persisted to localStorage
- **Mobile-first** — bottom tab bar on phones, compact package grid, breakpoints at 520 / 720 / 900 px
- **Contact & payments** — floating Telegram button (set the link in `js/config.js`) and "We accept" KHQR / ABA / ACLEDA / Wing in the footer
- **Accessible** — semantic HTML, focus trap in the payment phone simulator, keyboard nav, ARIA labels, skip-link, focus-visible rings
- **Performance** — debounced search, no external runtime dependencies beyond the Google Fonts request

## Catalog

Includes denomination + bonus tables for:

- Mobile Legends Diamonds
- PUBG Mobile UC
- Free Fire Diamonds
- Genshin Impact Genesis Crystals
- Honkai: Star Rail Oneiric Shards
- Call of Duty Mobile CP
- Valorant Points
- Roblox Robux
- Clash of Clans Gems

Each product defines its own form fields with regex-based validation (e.g. Mobile Legends requires `PlayerID(ServerID)`, Genshin requires a 9-digit UID + server, Valorant requires `Username#TAG`).

## File structure

```
topup-website/
├── index.html
├── docs/screenshots/      # README screenshots
├── images/               # game art, currency + pass pictures, logo, payment logos
├── styles/
│   ├── tokens.css        # design tokens, colors, spacing, shadows
│   ├── base.css          # reset, typography, accessibility primitives
│   ├── layout.css        # header, footer, container, nav
│   ├── components.css    # buttons, cards, modal, drawer, toast, receipt
│   └── refresh.css       # UI/UX refresh layer (loaded last)
├── js/
│   ├── main.js           # bootstrap + route registration
│   ├── config.js         # store settings (Telegram link)
│   ├── router.js         # hash router
│   ├── store.js          # reactive store + localStorage persistence
│   ├── data/
│   │   └── products.js   # mock catalog (games, denominations, fields, payments)
│   ├── pages/
│   │   ├── home.js
│   │   ├── category.js
│   │   ├── product.js
│   │   ├── payment.js    # simulated KHQR gateway + phone simulator
│   │   ├── receipt.js
│   │   ├── orders.js
│   │   ├── about.js
│   │   └── not-found.js
│   ├── components/
│   │   ├── header.js
│   │   ├── footer.js        # "Top up now" game shortcuts
│   │   ├── back-button.js   # ← Back on every page except Home
│   │   ├── confetti.js
│   │   ├── product-card.js  # shared catalog card
│   │   └── toast.js
│   ├── vendor/
│   │   └── qrcode.js     # qrcode-generator 1.4.4 (MIT, Kazuhiko Arase)
│   └── utils/
│       ├── dom.js        # tiny DOM helpers + focus trap
│       ├── format.js     # money, dates, relative time
│       ├── icons.js      # inline SVG icon set
│       ├── kh.js         # Khmer companion-text helper
│       ├── player-lookup.js  # demo Player ID → nickname lookup
│       ├── validate.js   # game ID + required-field validators
│       └── id.js         # transaction ID + uuid helpers
└── README.md
```

## Tech stack

| Layer | Choice |
|---|---|
| Markup | HTML5 — semantic landmarks, dialogs, forms |
| Styling | CSS3 — Grid, Flexbox, custom properties, color-mix, container queries |
| CSS libraries | [Bootstrap 5.3 grid](https://getbootstrap.com/docs/5.3/layout/grid/) (`bootstrap-grid.min.css`: rows, columns, spacing/flex utilities) and [Bootstrap Icons 1.11](https://icons.getbootstrap.com/), both from the jsDelivr CDN |
| Behavior | JavaScript (ES2022+) — modules, classes, async/await |
| State | Custom reactive store + localStorage |
| Routing | Custom hash router (~50 lines, supports `:param` patterns) |
| Build | **None** — just open `index.html` in a browser |
| Backend | **None** — fully client-side simulation |

## Why no frameworks?

This is a web development course assignment focused on demonstrating **mastery of the browser platform itself**. Every feature you'd typically get from React/Vue/Svelte (reactivity, routing, components, theming) is implemented from scratch in roughly **600 lines of JavaScript**, giving a clear view of the underlying primitives.

The only outside CSS is Bootstrap's grid/utility file and its icon font. Bootstrap's component CSS and JavaScript are deliberately left out, so the custom buttons, badges, toasts, and other components keep their own styling.

## Accessibility checklist

- [x] Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<aside>`)
- [x] Skip-to-content link
- [x] Focus trap inside the payment phone simulator (Tab cycles within, Esc closes)
- [x] Focus-visible rings on all interactive elements
- [x] Form labels associated with inputs (`<label for>`)
- [x] Inline validation errors with `aria-describedby`
- [x] `prefers-reduced-motion` honored
- [x] Color contrast meets WCAG AA in both themes

## Roadmap (stretch features)

- Promo codes (`SAO10` for 10% off)
- PWA: installable + offline shell with service worker
- Receipt download as PNG
- Admin dashboard view (totals, top products, status updates)
- Multi-currency display (USD ↔ KHR)
- Khmer / English i18n toggle

## License

MIT — feel free to use as a learning reference.
