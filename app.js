// ----- Data -----
const cartKey = "cart";
const state = {
  inventario: [
    {
      codigo: "EPP-001",
      nombre: "Casco de seguridad ABS",
      descripcion:
        "Casco resistente a impactos con suspensión ajustable para uso industrial.",
      precio: 1800,
      tendencia: true,
      oferta: false,
      imagen: "/images/products/casco-seguridad-abs.avif",
    },
    {
      codigo: "EPP-002",
      nombre: "Guantes de nitrilo industrial",
      descripcion:
        "Guantes resistentes a químicos y abrasión para trabajos exigentes.",
      precio: 300,
      tendencia: true,
      oferta: true,
      imagen: "/images/products/guantes-nitrilo.jpg",
    },
    {
      codigo: "EPP-003",
      nombre: "Lentes de seguridad antiempañantes",
      descripcion:
        "Protección ocular con tratamiento antiempañante y filtro UV.",
      precio: 500,
      tendencia: false,
      oferta: false,
      imagen: "/images/products/lentes-seguridad.jpg",
    },
    {
      codigo: "EPP-004",
      nombre: "Chaleco reflectivo alta visibilidad",
      descripcion:
        "Chaleco con bandas reflectantes para trabajos en carretera o construcción.",
      precio: 600,
      tendencia: true,
      oferta: false,
      imagen: "/images/products/chaleco-reflectivo.jpg",
    },
    {
      codigo: "EPP-005",
      nombre: "Botas de seguridad punta de acero",
      descripcion:
        "Calzado industrial con protección reforzada y suela antideslizante.",
      precio: 4200,
      tendencia: true,
      oferta: true,
      imagen: "https://picsum.photos/seed/Botas/500/300",
    },
    {
      codigo: "EPP-006",
      nombre: "Mascarilla N95 certificada",
      descripcion: "Protección respiratoria contra partículas y contaminantes.",
      precio: 180,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Mascarilla/500/300",
    },
    {
      codigo: "EPP-007",
      nombre: "Protector auditivo tipo copa",
      descripcion:
        "Reduce el ruido en ambientes industriales de alto nivel sonoro.",
      precio: 700,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/Protector/500/300",
    },
    {
      codigo: "EPP-008",
      nombre: "Arnés de seguridad cuerpo completo",
      descripcion:
        "Sistema de protección contra caídas con múltiples puntos de anclaje.",
      precio: 5500,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Arnes/500/300",
    },
    {
      codigo: "EPP-009",
      nombre: "Línea de vida con absorbedor de impacto",
      descripcion: "Equipo diseñado para detener caídas y reducir el impacto.",
      precio: 4800,
      tendencia: false,
      oferta: true,
      imagen: "https://picsum.photos/seed/Linea/500/300",
    },
    {
      codigo: "EPP-010",
      nombre: "Careta facial transparente",
      descripcion:
        "Protección facial completa contra salpicaduras y partículas.",
      precio: 700,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/Careta/500/300",
    },
    {
      codigo: "EPP-011",
      nombre: "Respirador media cara con filtros",
      descripcion: "Protección contra vapores y gases industriales.",
      precio: 2500,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Respirador/500/300",
    },
    {
      codigo: "EPP-012",
      nombre: "Guantes anticorte nivel 5",
      descripcion:
        "Alta resistencia a cortes para manipulación de objetos filosos.",
      precio: 1200,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Guantes/500/300",
    },
    {
      codigo: "EPP-013",
      nombre: "Delantal de PVC impermeable",
      descripcion: "Protección contra líquidos y sustancias químicas.",
      precio: 700,
      tendencia: false,
      oferta: true,
      imagen: "https://picsum.photos/seed/Delantal/500/300",
    },
    {
      codigo: "EPP-014",
      nombre: "Rodilleras industriales",
      descripcion:
        "Protección ergonómica para trabajos prolongados en el suelo.",
      precio: 650,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/Rodilleras/500/300",
    },
    {
      codigo: "EPP-015",
      nombre: "Faja lumbar ergonómica",
      descripcion: "Soporte para prevenir lesiones en la zona lumbar.",
      precio: 1000,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Faja/500/300",
    },
    {
      codigo: "EPP-016",
      nombre: "Señal de advertencia piso mojado",
      descripcion:
        "Señalización preventiva para evitar accidentes en áreas húmedas.",
      precio: 450,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/Señal/500/300.jpg",
    },
    {
      codigo: "EPP-017",
      nombre: "Extintor portátil ABC 5lb",
      descripcion: "Equipo contra incendios para uso en oficinas e industria.",
      precio: 3200,
      tendencia: true,
      oferta: true,
      imagen: "https://picsum.photos/seed/Extintor/500/300",
    },
    {
      codigo: "EPP-018",
      nombre: "Botiquín de primeros auxilios",
      descripcion: "Kit completo para atención de emergencias básicas.",
      precio: 1600,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Botiquin/500/300",
    },
    {
      codigo: "EPP-019",
      nombre: "Tapones auditivos desechables",
      descripcion: "Protección auditiva económica y cómoda.",
      precio: 100,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/Tapones/500/300",
    },
    {
      codigo: "EPP-020",
      nombre: "Gafas soldador tono oscuro",
      descripcion:
        "Protección ocular especializada para trabajos de soldadura.",
      precio: 900,
      tendencia: false,
      oferta: true,
      imagen: "https://picsum.photos/seed/Gafas/500/300",
    },
    {
      codigo: "EPP-021",
      nombre: "Overol de protección desechable",
      descripcion: "Traje completo contra polvo y partículas contaminantes.",
      precio: 450,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Overol/500/300",
    },
    {
      codigo: "EPP-022",
      nombre: "Guantes térmicos resistentes al calor",
      descripcion:
        "Protección para manipulación de objetos a altas temperaturas.",
      precio: 1200,
      tendencia: false,
      oferta: false,
      imagen: "https://picsum.photos/seed/termicos/500/300",
    },
    {
      codigo: "EPP-023",
      nombre: "Detector portátil de gas",
      descripcion:
        "Dispositivo para monitoreo de gases peligrosos en ambientes cerrados.",
      precio: 12000,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Detector/500/300",
    },
    {
      codigo: "EPP-024",
      nombre: "Cinta antideslizante industrial",
      descripcion: "Previene resbalones en superficies lisas o húmedas.",
      precio: 350,
      tendencia: false,
      oferta: true,
      imagen: "https://picsum.photos/seed/Cinta/500/300",
    },
    {
      codigo: "EPP-025",
      nombre: "Casco con visor integrado",
      descripcion: "Protección completa de cabeza y rostro en un solo equipo.",
      precio: 2600,
      tendencia: true,
      oferta: false,
      imagen: "https://picsum.photos/seed/Casco/500/300",
    },
  ],
  carouselPrevBtn: document.getElementById("carousel-prev"),
  carouselNextBtn: document.getElementById("carousel-next"),
  carouselContainer: document.getElementById("carousel-container"),
  itemsGrid: document.getElementById("items-grid"),
  cartSidebar: document.getElementById("cart-sidebar"),
  cartOverlay: document.getElementById("cart-overlay"),
  cartItems: document.getElementById("cart-items"),
  itemModalOverlay: document.getElementById("item-modal-overlay"),
  itemModal: document.getElementById("item-modal"),
  itemDetailContainer: document.getElementById("item-detail-container"),
};

// observable
const cartItemFromStorage = localStorage.getItem(cartKey);
const cart = ((items) => {
  // hago una copia, nuevo objeto, de los items para evitar mutaciones directas
  let cart = [...items];
  const subscribers = [];

  return {
    getItems: () => cart,
    addItem: (itemCodigo, cantidad = 1) => {
      const item = state.inventario.find((i) => i.codigo === itemCodigo);

      if (!item) return; // si el artículo no existe, no hacemos nada

      if (!cart.some((i) => i.codigo === item.codigo)) {
        // si el artículo no está ya en el carrito, lo agregamos
        // {...item} para crear una nueva referencia y evitar mutaciones externas
        cart.push({ ...item, cantidad });
        subscribers.forEach((callback) => callback(cart));
        return;
      }

      cart = cart.map((i) =>
        i.codigo === item.codigo
          ? { ...i, cantidad: i.cantidad + cantidad }
          : i,
      );
      subscribers.forEach((callback) => callback(cart));
    },
    subItem: (itemCodigo, cantidad = 1) => {
      if (!cart.some((i) => i.codigo === itemCodigo)) return; // si el artículo no está en el carrito, no hacemos nada

      cart = cart.map((i) =>
        i.codigo === itemCodigo ? { ...i, cantidad: i.cantidad - cantidad } : i,
      );

      // eliminamos los artículos con cantidad 0 para mantener el carrito limpio
      cart = cart.filter((i) => i.cantidad > 0);

      subscribers.forEach((callback) => callback(cart));
    },
    removeItem: (itemCodigo) => {
      if (!cart.some((i) => i.codigo === itemCodigo)) return;

      cart = cart.filter((i) => i.codigo !== itemCodigo);

      subscribers.forEach((callback) => callback(cart));
    },
    pay: () => {
      // crear orden
      // reducir del inventario
      // vaciar el carrito
      cart = [];
      subscribers.forEach((callback) => callback(cart));
      // notificar al usuario

      setTimeout(() => alert("Compra realizada con éxito"), 0);
    },
    subscribe: (callback) => {
      subscribers.push(callback);
    },
  };
})(cartItemFromStorage ? JSON.parse(cartItemFromStorage) : []);

// ----- Componentes -----
function itemCard(item, classname) {
  const div = document.createElement("div");
  div.className = classname;
  div.onclick = (e) => {
    // Evitar navegar si hace clic en el botón de añadir al carrito
    if (!e.target.closest(".add-to-cart-btn")) {
      openItemModal(item);
    }
  };

  div.innerHTML = `
        <div class="item-img-wrapper">
            <div class="item-badges">
                ${item.tendencia ? '<span class="item-badge-hot">🔥 Hot</span>' : ""}
                ${item.oferta ? '<span class="item-badge-oferta">Oferta</span>' : ""}
            </div>
            <img src="${item.imagen}" alt="${item.nombre}" class="item-image" loading="lazy">
        </div>
        <div class="item-info">
            <h3 class="item-title">${item.codigo} - ${item.nombre}</h3>
            <p class="item-description">${item.descripcion}</p>
            <div class="item-footer">
                <span class="item-price">${item.precio <= 0 ? "Gratis" : "$" + item.precio}</span>
                <button class="add-to-cart-btn" onclick="addToCart('${item.codigo}')">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </div>
    `;
  return div;
}

function cartItem(item) {
  const div = document.createElement("div");
  div.className = "cart-item";
  div.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.codigo} - ${item.nombre}</h4>
                <div class="cart-item-quantity">
                    <span class="cart-item-price">$${item.precio}</span>

                    <button class="quantity-btn" onclick="minusFromCart('${item.codigo}')">
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span class="cart-item-quantity-value">${item.cantidad}</span>

                    <button class="quantity-btn" onclick="plusFromCart('${item.codigo}')">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.codigo}')">Eliminar</button>
            </div>
        `;
  return div;
}

function modalDetail(item) {
  return `
        <div class="item-img-wrapper">
            <div class="item-badges">
                ${item.tendencia ? '<span class="item-badge-hot">🔥 Hot</span>' : ""}
                ${item.oferta ? '<span class="item-badge-oferta">Oferta</span>' : ""}
            </div>
            <img src="${item.imagen}" alt="${item.nombre}" class="detail-img" loading="lazy">
        </div>

        <div class="detail-content">
            <h2 class="detail-title">${item.codigo} - ${item.nombre}</h2>
            <p class="detail-desc">${item.descripcion}</p>
        </div>

        <div class="detail-price">${item.precio === 0 ? "Gratis" : "$" + item.precio}</div>
        <div class="detail-actions">
            <input type="number" id="modal-input-quantity" value="1" min="1" class="modal-input-quantity" title="cantidad a comprar"/>
            <button class="add-to-cart-btn btn-large" onclick="modalAddToCart('${item.codigo}');">
                <i class="fa-solid fa-cart-plus"></i> Añadir al Carrito
            </button>
        </div>
    `;
}

// ----- Funciones -----
function navigateTo(page) {
  // buscar las vistas activas
  const activeViews = document.querySelectorAll(".view.active");

  // ocultar las vistas activas
  activeViews.forEach((view) => view.classList.remove("active"));

  // mostrar la vista seleccionada
  document.getElementById(`view-${page}`)?.classList.add("active");
}

function changeTheme(buttonId, theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const themeButtons = document.querySelectorAll(".theme-btn-container button");
  themeButtons.forEach((btn) => btn.classList.remove("active"));

  document.getElementById(buttonId)?.classList.add("active");
}

function fillTrendingSection() {
  if (!state.carouselContainer) return;

  // obtengo los artículos en tendencia
  const items = state.inventario.filter((item) => item.tendencia);

  // limpio el contenedor
  state.carouselContainer.innerHTML = "";

  // agrego cada artículo en tendencia al contenedor
  for (const item of items) {
    const itemElement = itemCard(item, "carousel-card");
    state.carouselContainer.appendChild(itemElement);
  }
}

function fillItemsGrid(search = "") {
  if (!state.itemsGrid) return;

  // obtengo los artículos que coincidan con la busqueda
  const items = state.inventario.filter(
    (item) =>
      item.nombre.toLowerCase().includes(search.toLowerCase()) ||
      item.descripcion.toLowerCase().includes(search.toLowerCase()),
  );

  // limpio el contenedor
  state.itemsGrid.innerHTML = "";

  // agrego cada artículo en tendencia al contenedor
  for (const item of items) {
    const itemElement = itemCard(item, "item-card");
    state.itemsGrid.appendChild(itemElement);
  }
}

function fillCart(items) {
  if (!state.cartItems) return;

  state.cartItems.innerHTML = "";

  for (const item of items) {
    const itemElement = cartItem(item);
    state.cartItems.appendChild(itemElement);
  }
}

function updateCarouselButtons() {
  if (!state.carouselContainer) return;

  const scrollLeft = state.carouselContainer.scrollLeft;
  const maxScrollLeft =
    state.carouselContainer.scrollWidth -
    state.carouselContainer.clientWidth -
    5; // pequeño margen para evitar problemas de redondeo

  // habilitar o deshabilitar el botón de retroceso
  if (state.carouselPrevBtn) {
    state.carouselPrevBtn.style.display = scrollLeft <= 0 ? "none" : "block";
  }
  // habilitar o deshabilitar el botón de avance
  if (state.carouselNextBtn) {
    state.carouselNextBtn.style.display =
      scrollLeft >= maxScrollLeft ? "none" : "block";
  }
}

function openCartSidebar() {
  state.cartSidebar?.classList.add("active");
  state.cartOverlay?.classList.add("active");
}

function closeCartSidebar() {
  state.cartSidebar?.classList.remove("active");
  state.cartOverlay?.classList.remove("active");
}

function addToCart(itemCodigo) {
  cart.addItem(itemCodigo);
}

function modalAddToCart(itemCodigo) {
  const input = document.getElementById("modal-input-quantity");
  const cantidad = input ? parseInt(input.value) : 1;

  cart.addItem(itemCodigo, cantidad);

  closeItemModal();
}

function minusFromCart(itemCodigo) {
  cart.subItem(itemCodigo);
}

function plusFromCart(itemCodigo) {
  cart.addItem(itemCodigo);
}

function removeFromCart(itemCodigo) {
  cart.removeItem(itemCodigo);
}

function process() {
  if (cart.getItems().length === 0) {
    alert("El carrito está vacío. Por favor selecciones productos.");
    return;
  }

  cart.pay();
}

function updateCartBadge(items) {
  const badge = document.getElementById("cart-badge");

  if (!badge) return;

  const total = items.reduce((acc, item) => acc + item.cantidad, 0);

  badge.innerHTML = total <= 99 ? total : "99+";
}

function updatePrices(items) {
  const subtotal = document.getElementById("cart-subtotal-price");
  const tax = document.getElementById("cart-tax-price");
  const total = document.getElementById("cart-total-price");

  if (!subtotal || !tax || !total) return;

  const subtotalValue = items.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0,
  );
  const taxValue = subtotalValue * 0.18;
  const totalValue = subtotalValue + taxValue;

  if (subtotal) subtotal.innerHTML = "$" + subtotalValue.toFixed(2);
  if (tax) tax.innerHTML = "$" + taxValue.toFixed(2);
  if (total) total.innerHTML = "$" + totalValue.toFixed(2);
}

function openItemModal(item) {
  if (!state.itemDetailContainer || !state.itemModal || !state.itemModalOverlay)
    return;

  state.itemDetailContainer.innerHTML = modalDetail(item);

  state.itemModalOverlay.classList.add("active");
  state.itemModal.classList.add("active");
}

function closeItemModal() {
  state.itemModalOverlay.classList.remove("active");
  state.itemModal.classList.remove("active");
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateFloatingActionButton() {
  const floatingActionBtn = document.getElementById("floating-action-btn");

  if (!floatingActionBtn) return;

  if (window.scrollY - 10 > 0) {
    floatingActionBtn.classList.add("active");
  } else {
    floatingActionBtn.classList.remove("active");
  }
}

// ----- Inicialización -----
// aqui llenamos las secciones y configuramos eventos al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  fillTrendingSection();

  //  aqui llamamos itemgrid o inventario
  fillItemsGrid();

  // Carousel listeners
  state.carouselPrevBtn?.addEventListener("click", () => {
    // al hacer clic en el botón de retroceso, desplazamos el contenedor del carrusel hacia la izquierda
    state.carouselContainer?.scrollBy({ left: -320, behavior: "smooth" });
  });
  state.carouselNextBtn?.addEventListener("click", () => {
    // al hacer clic en el botón de avance, desplazamos el contenedor del carrusel hacia la derecha
    state.carouselContainer?.scrollBy({ left: 320, behavior: "smooth" });
  });

  // al hacer scroll o redimensionar la ventana, verificamos si los botones de navegación del carrusel deben estar habilitados o deshabilitados
  state.carouselContainer?.addEventListener("scroll", updateCarouselButtons);
  window.addEventListener("resize", updateCarouselButtons);

  // al hacer scroll en la ventana, verificar si el boton flotante se debe ver
  window.addEventListener("scroll", updateFloatingActionButton);
  window.addEventListener("resize", updateFloatingActionButton);

  // al hacer click en el boton del carrito abrir el sidebar
  document
    .getElementById("cart-btn")
    ?.addEventListener("click", openCartSidebar);
  document
    .getElementById("cart-overlay")
    ?.addEventListener("click", closeCartSidebar);
  document
    .getElementById("close-cart")
    ?.addEventListener("click", closeCartSidebar);

  updateCarouselButtons();
  updateCartBadge(cart.getItems());
  updatePrices(cart.getItems());
  fillCart(cart.getItems());
});

// Guardar/sync cambios con el local storage
cart.subscribe((items) => {
  localStorage.setItem(cartKey, JSON.stringify(items));
});

// actualizar el cart badge
cart.subscribe(updateCartBadge);

// actualizar los precios en el carrito
cart.subscribe(updatePrices);

// actualizar los items en el carrito
cart.subscribe(fillCart);
