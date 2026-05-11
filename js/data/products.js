/**
 * Mock product catalog. All prices are in USD. No real purchases occur.
 */

export const categories = [
  {
    id: "moba",
    name: "MOBA",
    icon: "⚔️",
    description: "Mobile Legends, AOV, and other 5v5 battle arenas.",
  },
  {
    id: "battle-royale",
    name: "Battle Royale",
    icon: "🪂",
    description: "PUBG Mobile, Free Fire, and the kings of the drop.",
  },
  {
    id: "open-world",
    name: "Open World",
    icon: "🗺️",
    description: "Genshin Impact, Honkai Star Rail, and adventure RPGs.",
  },
  {
    id: "shooter",
    name: "Shooter",
    icon: "🎯",
    description: "Call of Duty, Valorant, and competitive FPS.",
  },
  {
    id: "casual",
    name: "Casual",
    icon: "🎲",
    description: "Roblox, Clash of Clans, and play-anywhere classics.",
  },
];

/**
 * Each product has a list of denominations (in-game currency amounts) with USD prices
 * and optional bonus percentages. Pick a sensible "from" price for the catalog card.
 */
export const products = [
  {
    id: "mlbb-diamonds",
    name: "Mobile Legends Diamonds",
    short: "MLBB Diamonds",
    categoryId: "moba",
    icon: "💎",
    art: "mlbb",
    publisher: "Moonton",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "Player ID + Server",
        placeholder: "123456789(1234)",
        hint: "Format: PlayerID(ServerID). e.g. 123456789(1234)",
        pattern: "^\\d{6,12}\\(\\d{3,5}\\)$",
        message: "Format must be PlayerID(ServerID), e.g. 123456789(1234)",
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
  },
  {
    id: "pubg-uc",
    name: "PUBG Mobile UC",
    short: "PUBG UC",
    categoryId: "battle-royale",
    icon: "🔫",
    art: "pubg",
    publisher: "Krafton",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "PUBG ID",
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
  },
  {
    id: "free-fire",
    name: "Free Fire Diamonds",
    short: "Free Fire",
    categoryId: "battle-royale",
    icon: "💠",
    art: "ff",
    publisher: "Garena",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Free Fire ID",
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
  },
  {
    id: "genshin-crystals",
    name: "Genshin Genesis Crystals",
    short: "Genshin Crystals",
    categoryId: "open-world",
    icon: "🌌",
    art: "gi",
    publisher: "HoYoverse",
    badges: ["hot"],
    fields: [
      {
        key: "userId",
        label: "UID",
        placeholder: "800123456",
        hint: "9-digit Genshin UID (visible in-game).",
        pattern: "^[1-9]\\d{8}$",
        message: "Genshin UID must be 9 digits and start with 1–9.",
      },
      {
        key: "server",
        label: "Server",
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
  },
  {
    id: "honkai-sr",
    name: "Honkai: Star Rail Oneiric Shard",
    short: "HSR Shards",
    categoryId: "open-world",
    icon: "✨",
    art: "gi",
    publisher: "HoYoverse",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "UID",
        placeholder: "800123456",
        pattern: "^[1-9]\\d{8}$",
        message: "Star Rail UID must be 9 digits.",
      },
      {
        key: "server",
        label: "Server",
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
  },
  {
    id: "cod-mobile",
    name: "Call of Duty Mobile CP",
    short: "CODM CP",
    categoryId: "shooter",
    icon: "🪖",
    art: "cod",
    publisher: "Activision",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "CODM Player ID",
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
  },
  {
    id: "valorant-points",
    name: "Valorant Points",
    short: "VP",
    categoryId: "shooter",
    icon: "🕹️",
    art: "valorant",
    publisher: "Riot Games",
    badges: ["new"],
    fields: [
      {
        key: "userId",
        label: "Riot ID + Tagline",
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
    categoryId: "casual",
    icon: "🟥",
    art: "roblox",
    publisher: "Roblox",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "Roblox Username",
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
  },
  {
    id: "clash-of-clans",
    name: "Clash of Clans Gems",
    short: "CoC Gems",
    categoryId: "casual",
    icon: "🏰",
    art: "clash",
    publisher: "Supercell",
    badges: [],
    fields: [
      {
        key: "userId",
        label: "Supercell ID Email",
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
  },
];

export const paymentMethods = [
  {
    id: "card",
    name: "Credit / Debit Card",
    icon: "💳",
    hint: "Visa, Mastercard, JCB",
  },
  {
    id: "khqr",
    name: "KHQR",
    icon: "📱",
    hint: "Scan to pay with any KH bank",
  },
  {
    id: "aba",
    name: "ABA Pay",
    icon: "🅰️",
    hint: "Pay from ABA Mobile",
  },
  {
    id: "wing",
    name: "Wing",
    icon: "🕊️",
    hint: "Wing Money transfer",
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: "🅿️",
    hint: "Pay with PayPal balance",
  },
  {
    id: "wallet",
    name: "TopUp Wallet",
    icon: "👛",
    hint: "Use store credit (demo only)",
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
