// Paste the DoorDash store URL here when the owner has it.
// Leave this empty, or set it to "#", until then.
const DOORDASH_STORE_URL = "";

// Every Order on DoorDash control calls this function.
function orderOnDoorDash(event) {
  if (event) {
    event.preventDefault();
  }

  const url = typeof DOORDASH_STORE_URL === "string" ? DOORDASH_STORE_URL.trim() : "";
  if (url === "" || url === "#") {
    return;
  }

  let destination;
  try {
    destination = new URL(url);
  } catch {
    return;
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    return;
  }

  window.open(destination.href, "_blank", "noopener,noreferrer");
}

const CART_KEY = "seoul-fresh-cart";
const cart = new Map();

function money(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function readQty(card) {
  const shown = Number(card.querySelector(".qty-value").textContent);
  return Number.isFinite(shown) && shown >= 1 ? shown : 1;
}

function setQty(card, next) {
  const qty = Math.max(1, next);
  card.querySelector(".qty-value").textContent = String(qty);
  card.querySelector('[data-qty="-1"]').disabled = qty <= 1;
}

function saveCart() {
  const rows = [...cart.values()];
  sessionStorage.setItem(CART_KEY, JSON.stringify(rows));
}

function renderCart() {
  const root = document.querySelector(".cart");
  const list = root.querySelector(".cart-lines");
  const total = root.querySelector(".cart-total span");
  const count = document.querySelector("#cart-count");
  list.replaceChildren();

  let cents = 0;
  let items = 0;
  for (const line of cart.values()) {
    cents += line.price * line.qty;
    items += line.qty;
    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = line.name + " × " + line.qty;
    const amount = document.createElement("span");
    amount.textContent = money(line.price * line.qty);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "cart-remove";
    remove.dataset.remove = line.id;
    remove.textContent = "Remove";
    row.append(name, amount, remove);
    list.append(row);
  }

  total.textContent = money(cents);
  count.textContent = String(items);
  root.classList.toggle("is-empty", cart.size === 0);
}

function addToCart(card) {
  const id = card.dataset.id;
  const qty = readQty(card);
  const existing = cart.get(id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.set(id, {
      id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      qty,
    });
  }
  saveCart();
  renderCart();
  setQty(card, 1);
}

document.addEventListener("click", (event) => {
  const step = event.target.closest("[data-qty]");
  if (step) {
    const card = step.closest(".card");
    setQty(card, readQty(card) + Number(step.dataset.qty));
    return;
  }

  const add = event.target.closest("[data-add]");
  if (add) {
    addToCart(add.closest(".card"));
    return;
  }

  const remove = event.target.closest("[data-remove]");
  if (remove) {
    cart.delete(remove.dataset.remove);
    saveCart();
    renderCart();
  }
});

try {
  const saved = JSON.parse(sessionStorage.getItem(CART_KEY) || "[]");
  if (Array.isArray(saved)) {
    for (const line of saved) {
      if (line && line.id && line.name && Number.isFinite(line.price) && line.qty >= 1) {
        cart.set(line.id, line);
      }
    }
  }
} catch {
  sessionStorage.removeItem(CART_KEY);
}

renderCart();
