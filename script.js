// PONÉ TU NÚMERO REAL DE WHATSAPP ACÁ (549 + código de área + número, sin espacios ni "+")
const STORE_PHONE_DISPLAY = "+54 9 249 412-3456";
const STORE_WHATSAPP_NUMBER = "5492494123456";

// Base de datos de productos con descripción
const products = [
  {
    id: 1,
    name: "Zapatillas Running Velocity Pro",
    category: "calzado",
    price: 95000,
    image: "https://unsplash.com",
    description: "Calzado ultraliviano con mediasuela de espuma reactiva y malla respirable. Ideales para entrenamientos de fondo y carreras en asfalto."
  },
  {
    id: 2,
    name: "Remera Dry-Fit Training",
    category: "indumentaria",
    price: 32000,
    image: "https://unsplash.com",
    description: "Tejido microperforado que absorbe y evapora la transpiración rápidamente. Costuras planas anti-roce y corte ergonómico."
  },
  {
    id: 3,
    name: "Mancuernas Hexagonales 10kg (Par)",
    category: "accesorios",
    price: 54000,
    image: "https://unsplash.com",
    description: "Núcleo de hierro fundido con recubrimiento de caucho virgen para proteger el suelo. Agarre cromado moleteado antideslizante."
  },
  {
    id: 4,
    name: "Zapatillas Trail Grip X",
    category: "calzado",
    price: 112000,
    image: "https://unsplash.com",
    description: "Suela con tacos multidireccionales de 5 mm para tracción extrema en barro y piedra. Puntera reforzada y tejido repelente al agua."
  },
  {
    id: 5,
    name: "Short Deportivo Flex",
    category: "indumentaria",
    price: 28500,
    image: "https://unsplash.com",
    description: "Tela elástica en 4 direcciones con cintura ajustable y bolsillos laterales con cierre oculto para llevar llaves o celular."
  },
  {
    id: 6,
    name: "Bolso Deportivo Gym 45L",
    category: "accesorios",
    price: 46000,
    image: "https://unsplash.com",
    description: "Capacidad de 45 litros con compartimento independiente ventilado para calzado, base impermeable reforzada y correa acolchada."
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
        <div class="product-clickable" onclick="openProductDetail(${product.id})">
          <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <div class="product-clickable" onclick="openProductDetail(${product.id})">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-hint">Ver descripción y WhatsApp &rarr;</p>
          </div>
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
// --- LÓGICA DEL MODAL DE DETALLE ---
const productModal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");

function openProductDetail(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-img").alt = product.name;
  document.getElementById("modal-category").textContent = product.category;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = formatPrice(product.price);
  document.getElementById("modal-desc").textContent = product.description;

  const mensaje = encodeURIComponent(
    `Hola! Quiero hacer un pedido de: ${product.name} (${formatPrice(product.price)})`
  );
  const phoneLink = document.getElementById("modal-phone-link");
  phoneLink.textContent = STORE_PHONE_DISPLAY;
  phoneLink.href = `https://wa.me{STORE_WHATSAPP_NUMBER}?text=${mensaje}`;

  document.getElementById("modal-add-btn").onclick = () => {
    closeProductDetail();
    addToCart(product.id);
  };

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("active");
}

function closeProductDetail() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  if (!cartDrawer.classList.contains("open")) {
    overlay.classList.remove("active");
  }
}

closeModalBtn.addEventListener("click", closeProductDetail);
overlay.addEventListener("click", closeProductDetail);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProductDetail();
});
