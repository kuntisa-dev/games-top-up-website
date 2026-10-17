import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { categories, getProductById, products, productsInCategory } from "../data/products.js";
import { productCard } from "../components/product-card.js";
import { kh } from "../utils/kh.js";
import { getState } from "../store.js";
import { money, timeAgo } from "../utils/format.js";

/* ── Banner data ─────────────────────────────────────── */

const BANNERS = [
  {
    image: "images/banner-mlbb.jpg",
    tag: "Limited Offer",
    tagKm: "ការផ្តល់ជូនមានកំណត់",
    title: "MLBB Diamonds — Up to 18% Bonus",
    titleKm: "ពេជ្រ MLBB — បូនុសរហូតដល់ 18%",
    desc: "Top up Mobile Legends Diamonds with the best bonus rates. Instant delivery guaranteed.",
    cta: "Top Up Now",
    ctaKm: "បញ្ចូលឥឡូវ",
    href: "#/product/mlbb-diamonds",
  },
  {
    image: "images/banner-pubg.jpg",
    tag: "Best Seller",
    tagKm: "លក់ដាច់បំផុត",
    title: "PUBG UC — Best Prices Guaranteed",
    titleKm: "PUBG UC — ធានាតម្លៃល្អបំផុត",
    desc: "Get Unknown Cash at the lowest market prices. Fast, secure, and 24/7 available.",
    cta: "Buy UC",
    ctaKm: "ទិញ UC",
    href: "#/product/pubg-uc",
  },
  {
    image: "images/banner-genshin.png",
    tag: "Popular",
    tagKm: "ពេញនិយម",
    title: "Genshin Genesis Crystals — Instant",
    titleKm: "Genesis Crystals Genshin — ទទួលបានភ្លាមៗ",
    desc: "Summon your favorite characters. All servers supported with instant crystal delivery.",
    cta: "Get Crystals",
    ctaKm: "ទិញ Crystals",
    href: "#/product/genshin-crystals",
  },
  {
    image: "images/banner-freefire.jpg",
    tag: "Hot Deal",
    tagKm: "ប្រូម៉ូសិនពិសេស",
    title: "Free Fire Diamonds — 25% Bonus",
    titleKm: "ពេជ្រ Free Fire — បូនុស 25%",
    desc: "Grab Free Fire Diamonds with massive bonus on large denominations. Don't miss out!",
    cta: "Shop Now",
    ctaKm: "ទិញឥឡូវ",
    href: "#/product/free-fire",
  },
];

const AUTO_PLAY_MS = 5000;

/* ── Scroll-reveal observer ──────────────────────────── */

function setupReveal(root) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  // Observe after a microtask so DOM is ready
  requestAnimationFrame(() => {
    root.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => observer.observe(el));
  });
}

/* ── Banner Carousel component ───────────────────────── */

function bannerCarousel() {
  let current = 0;
  let autoTimer = null;
  let progressTimer = null;
  let progressStart = 0;

  const slides = BANNERS.map((b, i) =>
    el("div", { class: "banner-carousel__slide" + (i === 0 ? " is-active" : "") }, [
      el("img", { src: b.image, alt: b.title, loading: i === 0 ? "eager" : "lazy" }),
      el("div", { class: "banner-carousel__content" }, [
        el("span", { class: "banner-carousel__tag" }, [b.tag, kh(b.tagKm, { inline: true })]),
        el("h2", { class: "banner-carousel__title" }, [b.title, kh(b.titleKm)]),
        el("p", { class: "banner-carousel__desc" }, b.desc),
        el("a", { class: "banner-carousel__cta", href: b.href }, [b.cta, kh(b.ctaKm, { inline: true })]),
      ]),
    ]),
  );

  const track = el("div", { class: "banner-carousel__track" }, slides);

  const dots = BANNERS.map((_, i) =>
    el("button", {
      class: "banner-carousel__dot" + (i === 0 ? " is-active" : ""),
      type: "button",
      "aria-label": `Go to slide ${i + 1}`,
      onclick: () => goTo(i),
    }),
  );
  const dotsContainer = el("div", { class: "banner-carousel__dots" }, dots);

  const progressBar = el("div", { class: "banner-carousel__progress", style: { width: "0%" } });

  function chevronSvg(dir) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.innerHTML = dir === "left"
      ? '<polyline points="15 18 9 12 15 6"/>'
      : '<polyline points="9 18 15 12 9 6"/>';
    return svg;
  }

  const prevArrow = el(
    "button",
    {
      class: "banner-carousel__arrow banner-carousel__arrow--prev",
      type: "button",
      "aria-label": "Previous slide",
      onclick: () => goTo(current - 1),
    },
    [chevronSvg("left")],
  );

  const nextArrow = el(
    "button",
    {
      class: "banner-carousel__arrow banner-carousel__arrow--next",
      type: "button",
      "aria-label": "Next slide",
      onclick: () => goTo(current + 1),
    },
    [chevronSvg("right")],
  );

  function goTo(index) {
    slides[current].classList.remove("is-active");
    current = ((index % BANNERS.length) + BANNERS.length) % BANNERS.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
    slides[current].classList.add("is-active");
    restartAutoPlay();
  }

  function startProgress() {
    progressStart = Date.now();
    progressBar.style.width = "0%";
    if (progressTimer) cancelAnimationFrame(progressTimer);

    function tick() {
      const elapsed = Date.now() - progressStart;
      const pct = Math.min((elapsed / AUTO_PLAY_MS) * 100, 100);
      progressBar.style.width = `${pct}%`;
      if (pct < 100) progressTimer = requestAnimationFrame(tick);
    }
    progressTimer = requestAnimationFrame(tick);
  }

  function restartAutoPlay() {
    clearInterval(autoTimer);
    if (progressTimer) cancelAnimationFrame(progressTimer);
    startProgress();
    autoTimer = setInterval(() => goTo(current + 1), AUTO_PLAY_MS);
  }

  const wrapper = el("div", { class: "banner-carousel animate-in" }, [
    track,
    prevArrow,
    nextArrow,
    dotsContainer,
    progressBar,
  ]);

  wrapper.addEventListener("mouseenter", () => {
    clearInterval(autoTimer);
    if (progressTimer) cancelAnimationFrame(progressTimer);
  });

  wrapper.addEventListener("mouseleave", () => restartAutoPlay());

  let touchStartX = 0;
  wrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  wrapper.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  restartAutoPlay();

  // Stop timers when the carousel is removed from the DOM.
  // This prevents leaks from stacking when the user navigates away.
  function teardown() {
    clearInterval(autoTimer);
    if (progressTimer) cancelAnimationFrame(progressTimer);
  }
  if (typeof MutationObserver !== "undefined") {
    const mo = new MutationObserver(() => {
      if (!wrapper.isConnected) {
        teardown();
        mo.disconnect();
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  return wrapper;
}

/* ── Recent orders (returning customers, this device) ── */

function recentOrders() {
  const orders = getState().orders.slice(0, 3);
  if (!orders.length) return null;

  return el("section", { class: "recent-orders" }, [
    el("div", { class: "recent-orders__head" }, [
      el("h2", { class: "recent-orders__title" }, ["Your recent orders", kh("ការបញ្ជាទិញថ្មីៗរបស់អ្នក")]),
      el("a", { class: "btn btn--ghost", href: "#/orders" }, ["View all", kh("មើលទាំងអស់", { inline: true }), icon("arrow-right", 16)]),
    ]),
    el(
      "div",
      { class: "recent-orders__list" },
      orders.map((order) => {
        const line = order.items[0];
        const product = getProductById(line.productId);
        return el("article", { class: "recent-order" }, [
          el(
            "a",
            { class: "recent-order__info", href: `#/receipt/${order.id}`, "aria-label": `View receipt for ${line.productName}` },
            [
              product?.thumbnail
                ? el("img", { class: "recent-order__thumb", src: product.thumbnail, alt: "", loading: "lazy" })
                : el("span", { class: "recent-order__thumb" }, icon(line.productIcon || "gamepad", 20)),
              el("div", { class: "recent-order__text" }, [
                el("strong", {}, line.productName),
                el("span", {}, line.denominationLabel),
                el("small", {}, `${timeAgo(order.createdAt)} · ${money(order.total)}`),
              ]),
            ],
          ),
          product
            ? el("a", { class: "btn btn--primary recent-order__again", href: `#/product/${product.id}` }, [
                icon("zap", 14),
                "Top up again",
              ])
            : null,
        ]);
      }),
    ),
  ]);
}

/* ── Trust badges section ────────────────────────────── */

function trustBadges() {
  const items = [
    { icon: "zap", title: "Instant Delivery", titleKm: "ទទួលបានភ្លាមៗ", desc: "Credits arrive in seconds, not hours" },
    { icon: "shield", title: "100% Secure", titleKm: "សុវត្ថិភាព 100%", desc: "All transactions fully encrypted" },
    { icon: "clock", title: "24/7 Support", titleKm: "សេវាជំនួយ 24/7", desc: "We're here whenever you need help" },
    { icon: "star", title: "Best Prices", titleKm: "តម្លៃល្អបំផុត", desc: "Price-match guarantee on all games" },
  ];

  return el("section", { class: "reveal", style: { paddingTop: "var(--space-2)" } }, [
    el(
      "div",
      { class: "trust-bar reveal-stagger" },
      items.map((item) =>
        el("div", { class: "trust-item" }, [
          el("div", { class: "trust-item__icon" }, icon(item.icon, 22)),
          el("div", { class: "trust-item__text" }, [
            el("div", { class: "trust-item__title" }, [item.title, kh(item.titleKm)]),
            el("div", { class: "trust-item__desc" }, item.desc),
          ]),
        ]),
      ),
    ),
  ]);
}

/* ── Category grid ───────────────────────────────────── */

function categoryGrid() {
  return el("section", { class: "section reveal" }, [
    el("div", { class: "section__header" }, [
      el("div", {}, [
        el("h2", { class: "section__title" }, ["Shop by category", kh("ទិញតាមប្រភេទហ្គេម")]),
        el("p", { class: "section__subtitle" }, ["Find your game in seconds.", kh("រកហ្គេមរបស់អ្នកបានក្នុងពេលប៉ុន្មានវិនាទី។")]),
      ]),
      el("a", { class: "btn btn--ghost", href: "#/category/all" }, ["View all", kh("មើលទាំងអស់", { inline: true }), icon("arrow-right", 16)]),
    ]),
    el(
      "div",
      { class: "category-grid reveal-stagger" },
      categories.map((c) => {
        const games = productsInCategory(c.id);
        return el(
          "a",
          { class: "category-card", href: `#/category/${c.id}` },
          [
            el("div", { class: "category-card__top" }, [
              el("div", { class: "category-card__icon" }, icon(c.icon, 22)),
              el(
                "div",
                { class: "category-card__thumbs", "aria-hidden": "true" },
                games
                  .filter((g) => g.thumbnail)
                  .slice(0, 3)
                  .map((g) => el("img", { src: g.thumbnail, alt: "", loading: "lazy" })),
              ),
            ]),
            el("div", { class: "category-card__title" }, [c.name, kh(c.nameKm)]),
            el("div", { class: "category-card__meta" }, c.description),
            el("div", { class: "category-card__footer" }, [
              el("span", {}, [`${games.length} ${games.length === 1 ? "game" : "games"}`, kh(`${games.length} ហ្គេម`, { inline: true })]),
              icon("arrow-right", 16),
            ]),
          ],
        );
      }),
    ),
  ]);
}

/* ── Trending products ───────────────────────────────── */

function trending() {
  const rank = (p) => ((p.badges || []).includes("hot") ? 0 : (p.badges || []).includes("new") ? 1 : 2);
  const top = products
    .slice()
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 8);
  return el("section", { class: "section reveal" }, [
    el("div", { class: "section__header" }, [
      el("div", {}, [
        el("h2", { class: "section__title" }, ["Trending now", kh("កំពុងពេញនិយម")]),
        el("p", { class: "section__subtitle" }, ["What players are buying this week.", kh("ហ្គេមដែលអ្នកលេងកំពុងទិញច្រើនជាងគេសប្តាហ៍នេះ។")]),
      ]),
      el("a", { class: "btn btn--ghost", href: "#/category/all" }, ["All games", kh("ហ្គេមទាំងអស់", { inline: true }), icon("arrow-right", 16)]),
    ]),
    el("div", { class: "product-grid reveal-stagger" }, top.map(productCard)),
  ]);
}

/* ── Marquee strip — social proof / catalog hint ─────── */

const MARQUEE_TITLES = [
  "PUBG MOBILE", "GENSHIN IMPACT", "VALORANT", "MOBILE LEGENDS",
  "FREE FIRE", "HONOR OF KINGS", "ROBLOX", "CALL OF DUTY",
  "HONKAI STAR RAIL", "CLASH OF CLANS",
];

function marqueeStrip() {
  const items = MARQUEE_TITLES.map((title) =>
    el("span", { class: "marquee-strip__item" }, [
      el("span", { class: "marquee-strip__glyph" }, "✦"),
      title,
    ]),
  );

  // Duplicate the row for seamless looping
  const track = el("div", { class: "marquee-strip__track" }, [
    ...items,
    ...MARQUEE_TITLES.map((title) =>
      el("span", { class: "marquee-strip__item" }, [
        el("span", { class: "marquee-strip__glyph" }, "✦"),
        title,
      ]),
    ),
  ]);

  return el("div", { class: "marquee-strip" }, [
    el("div", { class: "marquee-strip__fade-left" }),
    track,
    el("div", { class: "marquee-strip__fade-right" }),
  ]);
}

/* ── Page export ─────────────────────────────────────── */

export function renderHome() {
  const page = el("div", {}, [bannerCarousel(), recentOrders(), marqueeStrip(), trustBadges(), trending(), categoryGrid()]);
  setupReveal(page);
  return page;
}

