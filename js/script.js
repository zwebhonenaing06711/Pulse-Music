const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function setupFilterButtons(groupSelector, itemSelector, dataName) {
  const buttons = $$(groupSelector);
  const items = $$(itemSelector);
  if (!buttons.length || !items.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.filter;
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      items.forEach((item) => {
        const itemValue = item.dataset[dataName] || "";
        const visible = value === "all" || itemValue.includes(value);
        item.classList.toggle("hide", !visible);
      });
    });
  });
}

function setupMerchCart() {
  const buttons = $$(".add-cart");
  const cartList = $("#cartList");
  const cartEmpty = $("#cartEmpty");
  const cartTotal = $("#cartTotal");
  const clearCart = $("#clearCart");
  if (!buttons.length || !cartList || !cartTotal) return;

  const cart = [];

  function renderCart() {
    cartList.innerHTML = "";
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartEmpty.classList.toggle("hide", cart.length > 0);

    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `<span>${item.name}</span><strong>RM ${item.price}</strong>`;
      cartList.appendChild(row);
    });

    cartTotal.textContent = `RM ${total}`;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      cart.push({
        name: button.dataset.name,
        price: Number(button.dataset.price)
      });
      renderCart();
    });
  });

  clearCart?.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });
}

function setupResourceSearch() {
  const search = $("#resourceSearch");
  const type = $("#resourceType");
  const cards = $$(".resource-card");
  if (!search || !type || !cards.length) return;

  function applyResourceFilters() {
    const query = search.value.trim().toLowerCase();
    const selectedType = type.value;

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const matchesText = text.includes(query);
      const matchesType = selectedType === "all" || card.dataset.type === selectedType;
      card.classList.toggle("hide", !(matchesText && matchesType));
    });
  }

  search.addEventListener("input", applyResourceFilters);
  type.addEventListener("change", applyResourceFilters);
}

function setupModal() {
  const modal = $("#infoModal");
  if (!modal) return;

  const title = $("#modalTitle");
  const body = $("#modalBody");
  const image = $("#modalImage");

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  $$(".open-modal").forEach((button) => {
    button.addEventListener("click", () => {
      title.textContent = button.dataset.title || "Details";
      body.textContent = button.dataset.body || "";
      if (image) {
        image.src = button.dataset.image || "";
        image.alt = button.dataset.title || "Preview image";
        image.classList.toggle("hide", !button.dataset.image);
      }
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  $$(".close-modal").forEach((button) => button.addEventListener("click", closeModal));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

setupFilterButtons(".sponsor-filter", ".sponsor-card", "tier");
setupFilterButtons(".highlight-filter", ".highlight-card", "year");
setupMerchCart();
setupResourceSearch();
setupModal();



