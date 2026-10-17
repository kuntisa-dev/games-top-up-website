/**
 * Mock product catalog. All prices are in USD. No real purchases occur.
 */

export const categories = [
  {
    id: "moba",
    name: "MOBA",
    icon: "swords",
    description: "Mobile Legends, AOV, and other 5v5 battle arenas.",
    nameKm: "ហ្គេមប្រយុទ្ធ 5v5",
    descriptionKm: "Mobile Legends, AOV និងហ្គេមប្រយុទ្ធ 5v5 ផ្សេងទៀត។",
  },
  {
    id: "battle-royale",
    name: "Battle Royale",
    icon: "parachute",
    description: "PUBG Mobile, Free Fire, and the kings of the drop.",
    nameKm: "ប្រយុទ្ធរស់រានមានជីវិត",
    descriptionKm: "PUBG Mobile, Free Fire និងហ្គេមប្រយុទ្ធរស់រានមានជីវិតល្បីៗ។",
  },
  {
    id: "open-world",
    name: "Open World",
    icon: "compass",
    description: "Genshin Impact, Honkai Star Rail, and adventure RPGs.",
    nameKm: "ពិភពបើកចំហ",
    descriptionKm: "Genshin Impact, Honkai Star Rail និងហ្គេមផ្សងព្រេង RPG។",
  },
  {
    id: "shooter",
    name: "Shooter",
    icon: "target",
    description: "Call of Duty, Valorant, and competitive FPS.",
    nameKm: "ហ្គេមបាញ់ប្រហារ",
    descriptionKm: "Call of Duty, Valorant និងហ្គេមបាញ់ FPS បែបប្រកួតប្រជែង។",
  },
  {
    id: "casual",
    name: "Casual",
    icon: "dice",
    description: "Roblox, Clash of Clans, and play-anywhere classics.",
    nameKm: "ហ្គេមកម្សាន្ត",
    descriptionKm: "Roblox, Clash of Clans និងហ្គេមលេងបានគ្រប់ទីកន្លែង។",
  },
];

/**
 * Each product has a list of denominations (in-game currency amounts) with USD prices
 * and optional bonus percentages. Pick a sensible "from" price for the catalog card.
 *
 * `currencyImage` (optional) is the in-game currency picture shown on each
 * package card; without it the card falls back to the drawn `icon`.
 *
 * `passes` (optional) are fixed-price memberships, passes and bundles such as
 * MLBB's Weekly Diamond Pass or Genshin's Welkin Moon. Demo prices only. A pass
 * without its own `image` shows the game's currency picture (or cover) instead.
 */
export const products = [
  {
    id: "mlbb-diamonds",
    name: "Mobile Legends Diamonds",
    short: "MLBB Diamonds",
    unit: "Diamonds",
    categoryId: "moba",
    icon: "diamond",
    art: "mlbb",
    thumbnail: "images/thumb-mlbb.jpg",
    currencyImage: "images/currency/mlbb-diamond.png",
    publisher: "Moonton",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "User ID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "123456789",
        hint: "Tap your avatar in-game to see it.",
        pattern: "^\\d{6,12}$",
        message: "User ID must be 6–12 digits.",
      },
      {
        key: "zoneId",
        label: "Zone ID",
        labelKm: "លេខតំបន់",
        placeholder: "1234",
        hint: "Numbers only — shown in brackets next to your ID.",
        pattern: "^\\d{3,5}$",
        message: "Zone ID must be 3–5 digits.",
      },
    ],
    denominations: [
      { amount: 86, price: 1.5 },
      { amount: 172, price: 3.0 },
      { amount: 257, price: 4.5, bonus: 5 },
      { amount: 344, price: 6.0 },
      { amount: 429, price: 7.5, bonus: 5 },
      { amount: 514, price: 9.0 },
      { amount: 706, price: 12.0, bonus: 10 },
      { amount: 1412, price: 24.0, bonus: 12 },
      { amount: 2195, price: 36.0, bonus: 15 },
      { amount: 3688, price: 60.0, bonus: 18 },
    ],
    passes: [
      { name: "Weekly Diamond Pass", image: "images/passes/mlbb-weekly-diamond-pass.png", desc: "80 Diamonds now + 20 Diamonds a day for 7 days.", price: 1.99, tag: "Popular" },
      { name: "Starlight Member", image: "images/passes/mlbb-starlight.png", desc: "This month's Starlight skin, exclusive rewards and daily perks.", price: 4.99 },
      { name: "Twilight Pass", image: "images/passes/mlbb-twilight-pass.png", desc: "Exclusive Twilight hero skin plus bonus Diamonds.", price: 9.99 },
    ],
  },
  {
    id: "honor-of-kings",
    name: "Honor of Kings Tokens",
    short: "Honor of Kings",
    unit: "Tokens",
    categoryId: "moba",
    icon: "swords",
    art: "hok",
    thumbnail: "images/Hok.JPG",
    currencyImage: "images/currency/hok-token.png",
    publisher: "Level Infinite",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Player ID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "123456789",
        hint: "Enter your Honor of Kings Player ID.",
        pattern: "^\\d{6,15}$",
        message: "Player ID must be 6-15 digits.",
      },
    ],
    denominations: [
      { amount: 80, price: 0.99 },
      { amount: 240, price: 2.99 },
      { amount: 400, price: 4.99 },
      { amount: 800, price: 9.99, bonus: 5 },
      { amount: 1600, price: 19.99, bonus: 8 },
      { amount: 4000, price: 49.99, bonus: 12 },
    ],
    passes: [
      { name: "Weekly Card", image: "images/passes/hok-weekly-card.jpg", desc: "Tokens every day for 7 days.", price: 0.99, tag: "Popular" },
      { name: "Weekly Card Plus", image: "images/passes/hok-weekly-card-plus.jpg", desc: "More daily Tokens plus bonus items for 7 days.", price: 1.99 },
    ],
  },
  {
    id: "pubg-uc",
    name: "PUBG Mobile UC",
    short: "PUBG UC",
    unit: "UC",
    categoryId: "battle-royale",
    icon: "crosshair",
    art: "pubg",
    thumbnail: "images/thumb-pubg.jpg",
    publisher: "Krafton",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "PUBG ID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "5012345678",
        hint: "10–12 digit numeric Player ID.",
        pattern: "^\\d{9,12}$",
        message: "Player ID must be 9–12 digits.",
      },
    ],
    denominations: [
      { amount: 60, price: 0.99 },
      { amount: 325, price: 4.99, bonus: 8 },
      { amount: 660, price: 9.99, bonus: 10 },
      { amount: 1800, price: 24.99, bonus: 20 },
      { amount: 3850, price: 49.99, bonus: 28 },
      { amount: 8100, price: 99.99, bonus: 35 },
    ],
    passes: [
      { name: "Prime", desc: "Daily UC and shop discounts for 30 days.", price: 0.99 },
      { name: "Prime Plus", desc: "More daily UC, BP and exclusive perks for 30 days.", price: 9.99, tag: "Popular" },
      { name: "Elite Royale Pass", image: "images/passes/pubg-elite-royale-pass.jpg", desc: "Unlock this season's premium Royale Pass rewards.", price: 4.99 },
    ],
  },
  {
    id: "free-fire",
    name: "Free Fire Diamonds",
    short: "Free Fire",
    unit: "Diamonds",
    categoryId: "battle-royale",
    icon: "flame",
    art: "ff",
    thumbnail: "images/thumb-freefire.jpg",
    currencyImage: "images/currency/freefire-diamond.png",
    publisher: "Garena",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Free Fire ID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "1234567890",
        hint: "9–11 digit Free Fire Player ID.",
        pattern: "^\\d{9,11}$",
        message: "Free Fire ID must be 9–11 digits.",
      },
    ],
    denominations: [
      { amount: 100, price: 0.99 },
      { amount: 310, price: 2.99, bonus: 5 },
      { amount: 520, price: 4.99, bonus: 8 },
      { amount: 1060, price: 9.99, bonus: 12 },
      { amount: 2180, price: 19.99, bonus: 18 },
      { amount: 5600, price: 49.99, bonus: 25 },
    ],
    passes: [
      { name: "Weekly Membership", image: "images/passes/freefire-weekly-membership.png", desc: "Diamonds every day for 7 days.", price: 1.99, tag: "Popular" },
      { name: "Monthly Membership", image: "images/passes/freefire-monthly-membership.png", desc: "Diamonds every day for 30 days.", price: 9.99 },
      { name: "Level Up Pass", desc: "Earn Diamonds as your account levels up.", price: 2.99 },
      { name: "Booyah Pass", image: "images/passes/freefire-booyah-pass.jpg", desc: "Unlock this season's premium Booyah Pass rewards.", price: 3.99 },
    ],
  },
  {
    id: "genshin-crystals",
    name: "Genshin Genesis Crystals",
    short: "Genshin Crystals",
    unit: "Crystals",
    categoryId: "open-world",
    icon: "sparkles",
    art: "gi",
    thumbnail: "images/Genshin.JPG",
    currencyImage: "images/currency/genshin-genesis-crystal.png",
    publisher: "HoYoverse",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "UID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "800123456",
        hint: "9-digit Genshin UID (visible in-game).",
        pattern: "^[1-9]\\d{8}$",
        message: "Genshin UID must be 9 digits and start with 1–9.",
      },
      {
        key: "server",
        label: "Server",
        labelKm: "ម៉ាស៊ីនមេ",
        type: "select",
        options: [
          { value: "asia", label: "Asia" },
          { value: "america", label: "America" },
          { value: "europe", label: "Europe" },
          { value: "tw_hk_mo", label: "TW/HK/MO" },
        ],
      },
    ],
    denominations: [
      { amount: 60, price: 0.99 },
      { amount: 300, price: 4.99, bonus: 0 },
      { amount: 980, price: 14.99, bonus: 6 },
      { amount: 1980, price: 29.99, bonus: 10 },
      { amount: 3280, price: 49.99, bonus: 15 },
      { amount: 6480, price: 99.99, bonus: 20 },
    ],
    passes: [
      { name: "Blessing of the Welkin Moon", image: "images/passes/genshin-welkin-moon.png", desc: "300 Genesis Crystals now + 90 Primogems a day for 30 days.", price: 4.99, tag: "Popular" },
      { name: "Gnostic Hymn", image: "images/passes/genshin-gnostic-hymn.png", desc: "Unlock the premium Battle Pass tier for this version.", price: 9.99 },
      { name: "Gnostic Chorus", image: "images/passes/genshin-gnostic-hymn.png", desc: "Gnostic Hymn plus 10 instant Battle Pass levels.", price: 19.99 },
    ],
  },
  {
    id: "where-winds-meet",
    name: "Where Winds Meet Echo Beads",
    short: "Where Winds Meet",
    unit: "Echo Beads",
    categoryId: "open-world",
    icon: "compass",
    art: "wwm",
    thumbnail: "images/WWM.JPG",
    publisher: "NetEase Games",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Character ID",
        labelKm: "លេខសម្គាល់តួអង្គ",
        placeholder: "123456789",
        hint: "Enter your Where Winds Meet Character ID.",
        pattern: "^\\d{6,20}$",
        message: "Character ID must be 6-20 digits.",
      },
    ],
    denominations: [
      { amount: 60, price: 0.99 },
      { amount: 180, price: 2.99 },
      { amount: 300, price: 4.99 },
      { amount: 600, price: 9.99, bonus: 5 },
      { amount: 900, price: 14.99, bonus: 8 },
      { amount: 1800, price: 29.99, bonus: 10 },
      { amount: 3000, price: 49.99, bonus: 12 },
      { amount: 6000, price: 99.99, bonus: 15 },
    ],
  },
  {
    id: "honkai-sr",
    name: "Honkai: Star Rail Oneiric Shard",
    short: "HSR Shards",
    unit: "Shards",
    categoryId: "open-world",
    icon: "star",
    art: "gi",
    thumbnail: "images/honkai.JPG",
    currencyImage: "images/currency/hsr-oneiric-shard.png",
    publisher: "HoYoverse",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "UID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "800123456",
        pattern: "^[1-9]\\d{8}$",
        message: "Star Rail UID must be 9 digits.",
      },
      {
        key: "server",
        label: "Server",
        labelKm: "ម៉ាស៊ីនមេ",
        type: "select",
        options: [
          { value: "asia", label: "Asia" },
          { value: "america", label: "America" },
          { value: "europe", label: "Europe" },
          { value: "tw_hk_mo", label: "TW/HK/MO" },
        ],
      },
    ],
    denominations: [
      { amount: 60, price: 0.99 },
      { amount: 300, price: 4.99 },
      { amount: 980, price: 14.99, bonus: 6 },
      { amount: 1980, price: 29.99, bonus: 10 },
      { amount: 3280, price: 49.99, bonus: 15 },
      { amount: 6480, price: 99.99, bonus: 20 },
    ],
    passes: [
      { name: "Express Supply Pass", image: "images/passes/hsr-express-supply-pass.png", desc: "300 Oneiric Shards now + 90 Stellar Jade a day for 30 days.", price: 4.99, tag: "Popular" },
      { name: "Nameless Glory", image: "images/passes/hsr-nameless-glory.png", desc: "Unlock the premium Nameless Honor tier for this version.", price: 9.99 },
      { name: "Nameless Medal", image: "images/passes/hsr-nameless-glory.png", desc: "Nameless Glory plus 10 instant levels.", price: 19.99 },
    ],
  },
  {
    id: "cod-mobile",
    name: "Call of Duty Mobile CP",
    short: "CODM CP",
    unit: "CP",
    categoryId: "shooter",
    icon: "shield",
    art: "cod",
    thumbnail: "images/Codmobile.JPG",
    currencyImage: "images/currency/codm-cp.png",
    publisher: "Activision",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "CODM Player ID",
        labelKm: "លេខសម្គាល់អ្នកលេង",
        placeholder: "1234567890123",
        pattern: "^\\d{8,15}$",
        message: "CODM Player ID must be 8–15 digits.",
      },
    ],
    denominations: [
      { amount: 80, price: 0.99 },
      { amount: 420, price: 4.99 },
      { amount: 880, price: 9.99, bonus: 8 },
      { amount: 2400, price: 24.99, bonus: 12 },
      { amount: 5000, price: 49.99, bonus: 18 },
    ],
    passes: [
      { name: "Premium Battle Pass", image: "images/passes/codm-battle-pass.jpg", desc: "Unlock this season's premium Battle Pass rewards.", price: 2.99, tag: "Popular" },
      { name: "Battle Pass Bundle", image: "images/passes/codm-battle-pass.jpg", desc: "Premium Battle Pass plus 12 instant tier skips.", price: 7.99 },
    ],
  },
  {
    id: "valorant-points",
    name: "Valorant Points",
    short: "VP",
    unit: "VP",
    categoryId: "shooter",
    icon: "gamepad",
    art: "valorant",
    thumbnail: "images/thumb-valorant.jpg",
    currencyImage: "images/currency/valorant-points.png",
    publisher: "Riot Games",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Riot ID + Tagline",
        labelKm: "ឈ្មោះគណនី Riot",
        placeholder: "Username#TAG",
        pattern: "^.{3,16}#.{3,5}$",
        message: "Use the format Username#TAG (e.g. Sao#KH01).",
      },
    ],
    denominations: [
      { amount: 475, price: 4.99 },
      { amount: 1000, price: 9.99 },
      { amount: 2050, price: 19.99, bonus: 5 },
      { amount: 3650, price: 34.99, bonus: 8 },
      { amount: 5350, price: 49.99, bonus: 10 },
      { amount: 11000, price: 99.99, bonus: 14 },
    ],
  },
  {
    id: "roblox-robux",
    name: "Roblox Robux",
    short: "Robux",
    unit: "Robux",
    categoryId: "casual",
    icon: "cube",
    art: "roblox",
    thumbnail: "images/Roblox.JPG",
    currencyImage: "images/currency/robux.svg",
    publisher: "Roblox",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "Roblox Username",
        labelKm: "ឈ្មោះអ្នកប្រើ Roblox",
        placeholder: "yourusername",
        pattern: "^[A-Za-z0-9_]{3,20}$",
        message: "Roblox usernames are 3–20 letters, digits, or underscores.",
      },
    ],
    denominations: [
      { amount: 80, price: 0.99 },
      { amount: 400, price: 4.99 },
      { amount: 800, price: 9.99 },
      { amount: 1700, price: 19.99 },
      { amount: 4500, price: 49.99 },
      { amount: 10000, price: 99.99 },
    ],
    passes: [
      { name: "Roblox Premium 450", image: "images/passes/roblox-premium.svg", desc: "450 Robux every month, plus Premium perks (1 month).", price: 4.99 },
      { name: "Roblox Premium 1000", image: "images/passes/roblox-premium.svg", desc: "1,000 Robux every month, plus Premium perks (1 month).", price: 9.99, tag: "Popular" },
      { name: "Roblox Premium 2200", image: "images/passes/roblox-premium.svg", desc: "2,200 Robux every month, plus Premium perks (1 month).", price: 19.99 },
    ],
  },
  {
    id: "clash-of-clans",
    name: "Clash of Clans Gems",
    short: "CoC Gems",
    unit: "Gems",
    categoryId: "casual",
    icon: "castle",
    art: "clash",
    thumbnail: "images/Coc.JPG",
    currencyImage: "images/currency/coc-gem.png",
    publisher: "Supercell",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "Supercell ID Email",
        labelKm: "អ៊ីមែល Supercell ID",
        placeholder: "you@example.com",
        pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        message: "Enter the email linked to your Supercell ID.",
      },
    ],
    denominations: [
      { amount: 80, price: 0.99 },
      { amount: 500, price: 4.99 },
      { amount: 1200, price: 9.99 },
      { amount: 2500, price: 19.99 },
      { amount: 6500, price: 49.99 },
      { amount: 14000, price: 99.99 },
    ],
    passes: [
      { name: "Gold Pass", image: "images/passes/coc-gold-pass.png", desc: "This month's Gold Pass: faster upgrades, bonus loot and an exclusive hero skin.", price: 6.99, tag: "Popular" },
    ],
  },
];

export const paymentMethods = [
  {
    id: "khqr",
    name: "KHQR",
    icon: "smartphone",
    hint: "Scan with ABA, ACLEDA, Wing, or any Cambodian bank app",
    hintKm: "ស្កេនជាមួយ ABA, ACLEDA, Wing ឬកម្មវិធីធនាគារណាមួយនៅកម្ពុជា",
  },
];

export function getProductById(id) {
  return products.find((p) => p.id === id) || null;
}

export function getCategoryById(id) {
  return categories.find((c) => c.id === id) || null;
}

export function productsInCategory(categoryId) {
  if (categoryId === "all") return products.slice();
  return products.filter((p) => p.categoryId === categoryId);
}

/** Smallest USD price across a product's denominations. */
export function startingPrice(product) {
  return product.denominations.reduce(
    (min, d) => (d.price < min ? d.price : min),
    Number.POSITIVE_INFINITY,
  );
}
