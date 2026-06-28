/* ---------- LOADER ---------- */
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader")?.classList.add("done"), 1700);
});

/* ---------- CUSTOM CROSSHAIR CURSOR ---------- */
const cross = document.getElementById("crosshair");
if (cross && window.matchMedia("(pointer:fine)").matches) {
  let x = 0, y = 0, cx = 0, cy = 0;
  document.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  document.addEventListener("mousedown", () => cross.classList.add("click"));
  document.addEventListener("mouseup", () => cross.classList.remove("click"));
  // Smooth trailing follow
  (function loop() {
    cx += (x - cx) * 0.25;
    cy += (y - cy) * 0.25;
    cross.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- MOBILE HAMBURGER MENU ---------- */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
if (burger && mobileMenu) {
  const toggle = (open) => {
    const isOpen = open ?? !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", isOpen);
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggle());
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
}

/* ---------- FLOATING PARTICLES ---------- */
const pField = document.getElementById("particles");
if (pField) {
  const COLORS = ["#0fdbbd", "#ff4655", "#ffb648"];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const size = 2 + (i % 4);
    p.style.left = ((i * 37) % 100) + "%";
    p.style.bottom = "-10px";
    p.style.width = p.style.height = size + "px";
    p.style.background = COLORS[i % COLORS.length];
    p.style.animationDuration = 8 + (i % 10) + "s";
    p.style.animationDelay = (i % 12) * -1.3 + "s";
    pField.appendChild(p);
  }
}

/* ---------- SCROLL REVEAL ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); revealObserver.unobserve(e.target); } }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- ANIMATED STAT COUNTERS ---------- */
const counters = document.querySelectorAll(".stat__num");
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    let cur = 0;
    const step = Math.max(1, Math.round(target / 60));
    const tick = () => {
      cur += step;
      if (cur >= target) { el.textContent = target; }
      else { el.textContent = cur; requestAnimationFrame(tick); }
    };
    tick();
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach((c) => countObserver.observe(c));

/* ---------- SHOPPING CART ---------- */
(function () {
  const $ = (id) => document.getElementById(id);
  const drawer = $("cartDrawer"), overlay = $("cartOverlay");
  const countEl = $("cartCount"), itemsEl = $("cartItems"), totalEl = $("cartTotal");
  if (!drawer) return;

  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("ngg_cart") || "[]"); } catch (e) { cart = []; }

  const save = () => { try { localStorage.setItem("ngg_cart", JSON.stringify(cart)); } catch (e) {} };
  const openDrawer = (open) => {
    drawer.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  function render() {
    const totalQty = cart.reduce((n, i) => n + i.qty, 0);
    const totalPrice = cart.reduce((n, i) => n + i.qty * i.price, 0);

    countEl.textContent = totalQty;
    countEl.classList.toggle("show", totalQty > 0);
    totalEl.textContent = "$" + totalPrice;

    if (!cart.length) {
      itemsEl.innerHTML = '<p class="cart-drawer__empty">Your cart is empty. Go rep the squad! 🛒</p>';
      return;
    }
    itemsEl.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item__info">
          <h4>${item.name}</h4>
          <small>$${item.price}</small>
        </div>
        <div class="cart-item__qty">
          <button data-act="dec" data-idx="${idx}">−</button>
          <span>${item.qty}</span>
          <button data-act="inc" data-idx="${idx}">+</button>
        </div>
      </div>`).join("");
  }

  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function addToCart(name, price) {
    const existing = cart.find((i) => i.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    save(); render();
    countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump");
    toast(`Added "${name}" to cart 🛒`);
  }

  // Wire ADD TO CART buttons
  document.querySelectorAll(".product__btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.name, +btn.dataset.price));
  });

  // Quantity +/- inside drawer (event delegation)
  itemsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const idx = +b.dataset.idx;
    if (b.dataset.act === "inc") cart[idx].qty++;
    else if (--cart[idx].qty <= 0) cart.splice(idx, 1);
    save(); render();
  });

  // Open / close
  $("cartBtn").addEventListener("click", () => openDrawer(true));
  $("cartClose").addEventListener("click", () => openDrawer(false));
  overlay.addEventListener("click", () => openDrawer(false));
  $("cartCheckout").addEventListener("click", () => {
    if (!cart.length) return toast("Your cart is empty!");
    toast("✅ Demo checkout — wire this to your store/Stripe.");
  });

  render();
})();

/* ---------- NAV HIDE-ON-SCROLL-DOWN ---------- */
let lastY = 0;
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (nav) nav.style.transform = y > lastY && y > 120 ? "translateY(-100%)" : "translateY(0)";
  if (nav) nav.style.transition = "transform 0.3s ease";
  lastY = y;
});
