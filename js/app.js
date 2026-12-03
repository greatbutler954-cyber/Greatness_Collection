const products = [
  { id: 1, name: "Core Heavyweight Tee", category: "Tops", price: 48, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Foundation Overshirt", category: "Outerwear", price: 118, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Motion Cargo Trouser", category: "Bottoms", price: 96, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Core Canvas Tote", category: "Accessories", price: 42, image: "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Purpose Long Sleeve", category: "Tops", price: 58, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Ambition Varsity Jacket", category: "Outerwear", price: 148, image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Standard Relaxed Jean", category: "Bottoms", price: 88, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85" },
  { id: 8, name: "Legacy 5-Panel Cap", category: "Accessories", price: 38, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85" },
  { id: 9, name: "Everyday Boxy Tee", category: "Tops", price: 46, image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85" },
  { id: 10, name: "Off-Duty Pullover Hoodie", category: "Tops", price: 84, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85" },
  { id: 11, name: "Everyday Crew Sweatshirt", category: "Tops", price: 72, image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85" },
  { id: 12, name: "Weekend Utility Short", category: "Bottoms", price: 64, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85" },
  { id: 13, name: "Relaxed Straight Chino", category: "Bottoms", price: 82, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85" },
  { id: 14, name: "Essential Ribbed Tank", category: "Tops", price: 34, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85" },
  { id: 15, name: "Transit Track Jacket", category: "Outerwear", price: 126, image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85" },
  { id: 16, name: "Studio Knit Polo", category: "Tops", price: 68, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85" }
];

const productGrid = document.getElementById("productGrid");
const bagCount = document.getElementById("bagCount");
const drawerCount = document.getElementById("drawerCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
let cart = [];

function renderProducts(items = products) {
  productGrid.innerHTML = items.map(product => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-actions">
          <button class="quick-add" data-add="${product.id}">Quick add</button>
          <button class="product-action" data-search="${product.id}" aria-label="View ${product.name}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <span class="product-price">$${product.price}</span>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closePanels() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.getElementById("searchPanel").classList.remove("open");
  document.getElementById("searchPanel").setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
  showToast(`${product.name} added to bag`);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  bagCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  if (!cart.length) {
    cartItems.innerHTML = '<div class="cart-empty"><p>Your bag is empty.</p></div>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="">
      <div>
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
        <div class="quantity">
          <button data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-increase="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
}

renderProducts();
renderCart();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    renderProducts(filter === "All" ? products : products.filter(item => item.category === filter));
  });
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    const filter = link.dataset.categoryLink;
    const button = [...document.querySelectorAll(".filter")].find(item => item.dataset.filter === filter);
    if (button) button.click();
  });
});

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const viewButton = event.target.closest("[data-search]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (viewButton) {
    const product = products.find(item => item.id === Number(viewButton.dataset.search));
    showToast(product.name);
  }
});

cartItems.addEventListener("click", event => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");
  if (increase) cart.find(item => item.id === Number(increase.dataset.increase)).quantity++;
  if (decrease) {
    const item = cart.find(item => item.id === Number(decrease.dataset.decrease));
    item.quantity--;
    if (item.quantity === 0) cart = cart.filter(product => product.id !== item.id);
  }
  if (remove) cart = cart.filter(item => item.id !== Number(remove.dataset.remove));
  if (increase || decrease || remove) renderCart();
});

document.getElementById("bagButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchButton").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", closePanels);
document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  const matches = query ? products.filter(item => `${item.name} ${item.category}`.toLowerCase().includes(query)) : [];
  document.getElementById("searchResults").textContent = query
    ? `${matches.length} ${matches.length === 1 ? "result" : "results"} found`
    : "";
});

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

window.addEventListener("scroll", () => {
  document.getElementById("header").classList.toggle("scrolled", window.scrollY > 100);
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("You're on the list.");
  event.currentTarget.reset();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) showToast("Your bag is empty.");
  else showToast("Checkout is ready for integration.");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
});
