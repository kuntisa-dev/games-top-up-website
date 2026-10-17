import { register, setNotFound, start } from "./router.js";
import { setupHeader, updateActiveNav } from "./components/header.js";
import { updateBackButton } from "./components/back-button.js";
import { setupFooter } from "./components/footer.js";
import { renderHome } from "./pages/home.js";
import { renderCategory } from "./pages/category.js";
import { renderProduct } from "./pages/product.js";
import { renderPayment } from "./pages/payment.js";
import { renderReceipt } from "./pages/receipt.js";
import { renderOrders } from "./pages/orders.js";
import { renderAbout } from "./pages/about.js";
import { renderNotFound } from "./pages/not-found.js";

// Routes ----------------------------------------------------------------------
register("/", () => renderHome());
register("/category/:id", (params, query) => renderCategory(params, query));
register("/product/:id", (params) => renderProduct(params));
register("/pay", () => renderPayment());
register("/receipt/:id", (params, query) => renderReceipt(params, query));
register("/orders", () => renderOrders());
register("/about", () => renderAbout());
setNotFound(() => renderNotFound());

// Bootstrap -------------------------------------------------------------------
setupHeader();
setupFooter();

const app = document.getElementById("app");
start({
  mountEl: app,
  onRender: (path) => {
    updateActiveNav();
    updateBackButton(path);
  },
});
