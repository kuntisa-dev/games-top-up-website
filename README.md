# TopUp — Game Credits Store

A polished **game top-up website** built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build step, no backend. Demo / student project: all payments are simulated and orders are stored locally on the device.

> Built as a web development course assignment to demonstrate fluency with modern HTML, CSS, and JavaScript without leaning on any framework.

## Live demo

Open `index.html` directly in a modern browser, or run a local static server:

```bash
# any of these works:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- **Polished UI** — hero, category browsing, product detail, cart drawer, checkout, receipt, order history
- **Hash routing** — `#/`, `#/category/:id`, `#/product/:id`, `#/checkout`, `#/receipt/:id`, `#/orders`, `#/about`
- **Reactive store** — custom publish/subscribe store backed by `localStorage`
- **Cart drawer** — slide-over, quantity controls, persistence, total + service fee calculation
- **Multi-step checkout** — contact + payment method (KHQR, ABA, Wing, card, PayPal, wallet) → animated processing → receipt
- **Real form validation** — game-specific Player ID patterns, phone, email, with inline errors
- **Order history** — past transactions saved locally, viewable in a sortable table
- **Dark + light themes** — toggleable, persisted to localStorage
- **Responsive** — mobile-first layout, breakpoints at 720 / 900 px
- **Accessible** — semantic HTML, focus trap in cart drawer, keyboard nav, ARIA labels, skip-link, focus-visible rings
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
├── styles/
│   ├── tokens.css        # design tokens, colors, spacing, shadows
│   ├── base.css          # reset, typography, accessibility primitives
│   ├── layout.css        # header, footer, container, nav
│   └── components.css    # buttons, cards, modal, drawer, toast, receipt
├── js/
│   ├── main.js           # bootstrap + route registration
│   ├── router.js         # hash router
│   ├── store.js          # reactive store + localStorage persistence
│   ├── data/
│   │   └── products.js   # mock catalog (games, denominations, fields, payments)
│   ├── pages/
│   │   ├── home.js
│   │   ├── category.js
│   │   ├── product.js
│   │   ├── checkout.js   # checkout + processing
│   │   ├── receipt.js
│   │   ├── orders.js
│   │   ├── about.js
│   │   └── not-found.js
│   ├── components/
│   │   ├── header.js
│   │   ├── cart-drawer.js
│   │   └── toast.js
│   └── utils/
│       ├── dom.js        # tiny DOM helpers + focus trap
│       ├── format.js     # money, dates, relative time
│       ├── validate.js   # phone, email, game ID validators
│       └── id.js         # transaction ID + uuid helpers
└── README.md
```

## Tech stack

| Layer | Choice |
|---|---|
| Markup | HTML5 — semantic landmarks, dialogs, forms |
| Styling | CSS3 — Grid, Flexbox, custom properties, color-mix, container queries |
| Behavior | JavaScript (ES2022+) — modules, classes, async/await |
| State | Custom reactive store + localStorage |
| Routing | Custom hash router (~50 lines, supports `:param` patterns) |
| Build | **None** — just open `index.html` in a browser |
| Backend | **None** — fully client-side simulation |

## Why no frameworks?

This is a web development course assignment focused on demonstrating **mastery of the browser platform itself**. Every feature you'd typically get from React/Vue/Svelte (reactivity, routing, components, theming) is implemented from scratch in roughly **600 lines of JavaScript**, giving a clear view of the underlying primitives.

## Accessibility checklist

- [x] Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<aside>`)
- [x] Skip-to-content link
- [x] Focus trap inside the cart drawer (Tab cycles within, Esc closes)
- [x] Focus-visible rings on all interactive elements
- [x] Form labels associated with inputs (`<label for>`)
- [x] Inline validation errors with `aria-describedby`
- [x] ARIA on the cart button (`aria-haspopup`, `aria-expanded`)
- [x] `prefers-reduced-motion` honored
- [x] Color contrast meets WCAG AA in both themes

## Roadmap (stretch features)

- Promo codes (`SAO10` for 10% off)
- KHQR QR code generator on the payment step
- PWA: installable + offline shell with service worker
- Receipt download as PNG
- Admin dashboard view (totals, top products, status updates)
- Multi-currency display (USD ↔ KHR)
- Khmer / English i18n toggle

## License

MIT — feel free to use as a learning reference.
