// Base de datos simulada de productos
const products = [
  {
    id: 1,
    name: "Zapatillas Running Velocity Pro",
    category: "calzado",
    price: 95000,
    image: "https://unsplash.com"
  },
  {
    id: 2,
    name: "Remera Dry-Fit Training",
    category: "indumentaria",
    price: 32000,
    image: "https://unsplash.com"
  },
  {
    id: 3,
    name: "Mancuernas Hexagonales 10kg (Par)",
    category: "accesorios",
    price: 54000,
    image: "https://unsplash.com"
  },
  {
    id: 4,
    name: "Zapatillas Trail Grip X",
    category: "calzado",
    price: 112000,
    image: "https://unsplash.com"
  },
  {
    id: 5,
    name: "Short Deportivo Flex",
    category: "indumentaria",
    price: 28500,
    image: "https://unsplash.com"
  },
  {
    id: 6,
    name: "Bolso Deportivo Gym 45L",
    category: "accesorios",
    price: 46000,
    image: "https://unsplash.com"
  }
];

// Estado del carrito (persistido en localStorage)
let cart = JSON.parse(localStorage.getItem("apex_cart")) || [];

// Referencias al DOM
const productsGrid = document.getElementById("products-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Formateador de moneda (ARS)
const formatPrice = (price) => {
  return "$" + price.toLocaleString("es-AR");
};

// Renderizar productos en pantalla
function renderProducts(category = "todos") {
  const filtered = category === "todos"
    ? products
    : products.filter((p) => p.category === category);

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
          <button class="add-btn" onclick="addToCart(${product.id})">
            Agregar al carrito
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// Agregar producto al carrito
function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  openCart();
}

// Cambiar cantidad o eliminar ítem
function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCart();
}

// Actualizar UI y localStorage del carrito
function updateCart() {
  localStorage.setItem("apex_cart", JSON.stringify(cart));

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color: #6b7280; text-align: center; margin-top: 2rem;">Tu carrito está vacío.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)} c/u</p>
        </div>
        <div class="cart-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Abrir y cerrar drawer del carrito
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("active");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("active");
}

// Eventos de filtros
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// Eventos del carrito
cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Agregá al menos un producto antes de finalizar la compra.");
    return;
  }
  alert("¡Gracias por tu compra en APEX SPORT! Tu pedido ha sido procesado.");
  cart = [];
  updateCart();
  closeCart();
});

// Inicialización
renderProducts();
updateCart();
