import { el } from "../utils/dom.js";
import { kh } from "../utils/kh.js";

export function renderAbout() {
  return el("section", { class: "about-section" }, [
    el("h1", {}, ["About Tisa TopUp", kh("អំពី Tisa TopUp")]),
    el(
      "p",
      {},
      [
        "Tisa TopUp is a student demo project that simulates a game top-up store. It's built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, no backend.",
        kh("Tisa TopUp គឺជាគម្រោងសាកល្បងរបស់សិស្ស ដែលធ្វើត្រាប់តាមហាងបញ្ចូលហ្គេម។ វាត្រូវបានបង្កើតឡើងទាំងស្រុងដោយ HTML, CSS និង JavaScript សុទ្ធ។"),
      ],
    ),
    el("h2", { class: "product-page__section-title" }, ["How it works", kh("របៀបប្រើប្រាស់")]),
    el("ul", {}, [
      el("li", {}, [
        "Pick a game from the catalog (Mobile Legends, PUBG, Free Fire, Genshin, and more).",
        kh("ជ្រើសរើសហ្គេមពីបញ្ជីហ្គេម (Mobile Legends, PUBG, Free Fire, Genshin និងច្រើនទៀត)។"),
      ]),
      el("li", {}, [
        "Choose how many in-game currency you want. Larger denominations include bonus credits.",
        kh("ជ្រើសរើសចំនួនរូបិយប័ណ្ណក្នុងហ្គេម។ កញ្ចប់ធំៗមានបូនុសបន្ថែម។"),
      ]),
      el("li", {}, [
        "Enter your Player ID, then tap Pay.",
        kh("បញ្ចូលលេខសម្គាល់អ្នកលេង រួចចុចបង់ប្រាក់។"),
      ]),
      el("li", {}, [
        "Check out with a simulated KHQR payment: scan the QR, confirm in the phone simulator.",
        kh("ទូទាត់ប្រាក់តាម KHQR សាកល្បង៖ ស្កេន QR ហើយបញ្ជាក់នៅក្នុងទូរស័ព្ទសាកល្បង។"),
      ]),
      el("li", {}, [
        "Receive an instant transaction receipt. Order history is saved locally on your device.",
        kh("ទទួលបានវិក្កយបត្រភ្លាមៗ។ ប្រវត្តិការបញ្ជាទិញត្រូវបានរក្សាទុកនៅលើឧបករណ៍របស់អ្នក។"),
      ]),
    ]),
    el("h2", { class: "product-page__section-title" }, ["Tech stack", kh("បច្ចេកវិទ្យាដែលប្រើ")]),
    el("ul", {}, [
      el("li", {}, "HTML5 semantic markup with full keyboard navigation."),
      el("li", {}, "Modern CSS — Grid, Flexbox, custom properties, color-mix, container-aware sizing."),
      el("li", {}, "JavaScript modules with a custom reactive store, hash router, and DOM helpers."),
      el("li", {}, "Persistence via localStorage — your orders survive a page refresh."),
      el("li", {}, "Fully responsive layout with mobile-first breakpoints."),
      el("li", {}, "Dark / light mode with smooth theme switching."),
    ]),
    el(
      "p",
      { class: "muted", style: { marginTop: "32px" } },
      [
        "No real payments are processed. Built for a web development course assignment.",
        kh("មិនមានការកាត់ប្រាក់ពិតប្រាកដទេ។ បង្កើតឡើងសម្រាប់កិច្ចការវគ្គសិក្សាអភិវឌ្ឍន៍គេហទំព័រ។"),
      ],
    ),
  ]);
}
