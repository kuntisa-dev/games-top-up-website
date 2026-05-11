import { register, setNotFound, start } from "./router.js";
import { setupHeader, updateActiveNav } from "./components/header.js";
import { setupCartDrawer } from "./components/cart-drawer.js";
import { renderHome } from "./pages/home.js";
import { renderCategory } from "./pages/category.js";
import { renderProduct } from "./pages/product.js";
import { renderCheckout, renderProcessing } from "./pages/checkout.js";
import { renderReceipt } from "./pages/receipt.js";
import { renderOrders } from "./pages/orders.js";
import { renderAbout } from "./pages/about.js";
import { renderNotFound } from "./pages/not-found.js";

// Routes ----------------------------------------------------------------------
register("/", () => renderHome());
register("/category/:id", (params, query) => renderCategory(params, query));
register("/product/:id", (params) => renderProduct(params));
register("/checkout", () => renderCheckout());
register("/processing", () => renderProcessing());
register("/receipt/:id", (params) => renderReceipt(params));
register("/orders", () => renderOrders());
register("/about", () => renderAbout());
setNotFound(() => renderNotFound());

// Bootstrap -------------------------------------------------------------------
setupHeader();
setupCartDrawer();

const app = document.getElementById("app");
start({
  mountEl: app,
  onRender: () => updateActiveNav(),
});
