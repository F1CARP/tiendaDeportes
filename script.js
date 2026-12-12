// PONÉ TU NÚMERO REAL DE WHATSAPP ACÁ (549 + código de área + número, sin espacios ni "+")
const STORE_PHONE_DISPLAY = "+54 9 249 412-3456";
const STORE_WHATSAPP_NUMBER = "5492494123456";

// Base de datos de productos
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

const productsGrid = document.getElementById("products-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

// Ocultar el botón del carrito del header si quedó en el HTML
const cartBtn = document.getElementById("cart-btn");
if (cartBtn) cartBtn.style.display = "none";

const formatPrice = (price) => "$" + price.toLocaleString("es-AR");

// Crear el modal dinámicamente si no existe en el HTML
function ensureModalExists() {
  let modal = document.getElementById("product-modal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "product-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.75);
    z-index: 9999; display: none; align-items: center;
    justify-content: center; padding: 1rem;
  `;

  modal.innerHTML = `
    <div id="modal-box" style="
      background: #fff; width: 100%; max-width: 900px; border-radius: 14px;
      overflow: hidden; position: relative; box-shadow: 0 20px 40px rgba(0,0,0,0.3);
      display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    ">
      <button id="close-modal-btn" aria-label="Cerrar" style="
        position: absolute; top: 12px; right: 14px; width: 38px; height: 38px;
        border-radius: 50%; border: none; background: #fff; font-size: 1.6rem;
        cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.2); z-index: 10;
        line-height: 1;
      ">&times;</button>

      <div style="background: #f3f4f6; min-height: 340px;">
        <img id="modal-img" src="" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block;">
      </div>

      <div style="padding: 2rem; display: flex; flex-direction: column; justify-content: center;">
        <span id="modal-category" style="font-size: 0.8rem; text-transform: uppercase; color: #ff4d00; font-weight: 700;"></span>
        <h2 id="modal-title" style="font-size: 1.7rem; margin: 0.4rem 0 0.75rem; color: #111827;"></h2>
        <p id="modal-price" style="font-size: 1.85rem; font-weight: 800; color: #111827; margin-bottom: 1rem;"></p>
        <p id="modal-desc" style="color: #4b5563; font-size: 1rem; line-height: 1.6; margin-bottom: 1.5rem;"></p>

        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-left: 4px solid #16a34a; padding: 1rem; border-radius: 8px;">
          <span style="display: block; font-size: 0.85rem; color: #166534; font-weight: 600; margin-bottom: 0.35rem;">
            💬 Hacé tu pedido por WhatsApp o teléfono:
          </span>
          <a id="modal-phone-link" href="#" target="_blank" rel="noopener noreferrer" style="
            display: inline-block; font-size: 1.2rem; font-weight: 800; color: #15803d; text-decoration: none;
          "></a>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Cerrar al tocar la X o el fondo oscuro
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.id === "close-modal-btn") {
      closeProductDetail();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProductDetail();
  });

  return modal;
}

// Renderizar tarjetas del catálogo
function renderProducts(category = "todos") {
  const filtered = category === "todos"
    ? products
    : products.filter((p) => p.category === category);

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card" style="cursor: pointer;" onclick="openProductDetail(${product.id})">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
          <button type="button" class="add-btn">Ver producto y teléfono</button>
        </div>
      </article>
    `
    )
    .join("");
}

// Mostrar el producto en grande con foto a la izquierda y datos a la derecha
function openProductDetail(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const modal = ensureModalExists();

  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-img").alt = product.name;
  document.getElementById("modal-category").textContent = product.category;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = formatPrice(product.price);
  document.getElementById("modal-desc").textContent = product.description;

  const mensaje = encodeURIComponent(
    `Hola! Quiero consultar/pedir este producto: ${product.name} (${formatPrice(product.price)})`
  );
  const phoneLink = document.getElementById("modal-phone-link");
  phoneLink.textContent = `📲 ${STORE_PHONE_DISPLAY}`;
  phoneLink.href = `https://wa.me{STORE_WHATSAPP_NUMBER}?text=${mensaje}`;

  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}

function closeProductDetail() {
  const modal = document.getElementById("product-modal");
  if (modal) {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  }
}

// Filtros por categoría
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// Inicialización
renderProducts();
