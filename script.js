const productsData = [
  {
    id: 1,
    name: "OKAZU Chili Miso",
    price: 12.99,
    type: "single",
    category: "condiment",
    rating: 5,
    img: "images/chilli miso.jpg",
  },
  {
    id: 2,
    name: "Miso Soup Original",
    price: 9.99,
    type: "single",
    category: "soup",
    rating: 4,
    img: "images/miso soup.jpg",
  },
  {
    id: 3,
    name: "OKAZU Curry Miso",
    price: 13.5,
    type: "single",
    category: "condiment",
    rating: 5,
    img: "images/curry miso.jpg",
  },
  {
    id: 4,
    name: "Instant Matcha Tin",
    price: 24.0,
    type: "single",
    category: "drink",
    rating: 4,
    img: "images/instant matcha.jpg",
  },
  {
    id: 5,
    name: "OKAZU Lovers Set (12 Jars)",
    price: 135.0,
    oldPrice: 167.88,
    type: "set",
    category: "condiment",
    rating: 5,
    img: "images/lovvers set.jpg",
  },
  {
    id: 6,
    name: "Spicy Chili Miso",
    price: 11.5,
    type: "single",
    category: "condiment",
    rating: 3,
    img: "images/curry miso.jpg",
  },
];

const currencyRates = {
  USD: { rate: 1, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  INR: { rate: 91, symbol: "₹" },
};

let currentCurrency = localStorage.getItem("abokichiCurrency") || "USD";

function convertPrice(priceInUSD) {
  const currency = currencyRates[currentCurrency];
  const converted = priceInUSD * currency.rate;
  return `${currency.symbol}${converted.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  setupCurrency();
  setupSearch();
  updateCartUI();
});

function setupCurrency() {
  const selector = document.getElementById("currency-select");
  if (selector) {
    selector.value = currentCurrency;
    selector.addEventListener("change", (e) => {
      currentCurrency = e.target.value;
      localStorage.setItem("abokichiCurrency", currentCurrency);
      location.reload();
    });
  }
}

function setupSearch() {
  const searchIcon = document.getElementById("search-icon-btn");
  const searchContainer = document.getElementById("search-container");
  const searchInput = document.getElementById("search-input");

  if (searchIcon && searchContainer) {
    searchIcon.addEventListener("click", () => {
      searchContainer.classList.toggle("active");
      if (searchContainer.classList.contains("active")) {
        searchInput.focus();
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = productsData.filter((p) =>
          p.name.toLowerCase().includes(term)
        );

        if (document.getElementById("product-grid")) {
          renderProducts(filtered);
        }
      });
    }
  }
}

function getCart() {
  return JSON.parse(localStorage.getItem("abokichiCart")) || [];
}
function saveCart(cart) {
  localStorage.setItem("abokichiCart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cart-count");
  if (badge) badge.innerText = totalQty;
}

function addToCart(productId) {
  let cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.qty++;
  else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
  alert("Item added to cart!");
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  renderCartPage();
}

function renderProducts(data) {
  const grid = document.getElementById("product-grid");
  const totalLabel = document.getElementById("product-total");
  if (!grid) return;

  grid.innerHTML = "";
  if (totalLabel) totalLabel.innerText = data.length;

  const isListView = grid.classList.contains("list-view");

  data.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.onclick = () =>
      (window.location.href = `detail.html?id=${product.id}`);

    const displayPrice = convertPrice(product.price);

    if (isListView) {
      card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <div class="price">${displayPrice}</div>
                    <p style="margin-top:10px; font-size:14px; color:#666;">A delicious product for your kitchen.</p>
                </div>
            `;
    } else {
      card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h4>${product.name}</h4>
                <div class="price">${displayPrice}</div>
            `;
    }
    grid.appendChild(card);
  });
}

function setupShopControls() {
  const filterBtn = document.getElementById("filter-toggle-btn");
  const sidebar = document.getElementById("shop-sidebar");
  if (filterBtn && sidebar) {
    filterBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
    });
  }

  const gridBtn = document.getElementById("view-grid-btn");
  const listBtn = document.getElementById("view-list-btn");
  const grid = document.getElementById("product-grid");

  if (gridBtn && listBtn && grid) {
    gridBtn.addEventListener("click", () => {
      grid.classList.remove("list-view");
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
      renderProducts(productsData);
    });

    listBtn.addEventListener("click", () => {
      grid.classList.add("list-view");
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
      renderProducts(productsData);
    });
  }

  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  const sortSelect = document.getElementById("sort-select");

  function filterAndSort() {
    const cats = Array.from(
      document.querySelectorAll('input[name="category"]:checked')
    ).map((cb) => cb.value);
    const types = Array.from(
      document.querySelectorAll('input[name="type"]:checked')
    ).map((cb) => cb.value);
    const ratings = Array.from(
      document.querySelectorAll('input[name="rating"]:checked')
    ).map((cb) => parseInt(cb.value));

    let filtered = productsData.filter((p) => {
      const matchCat = cats.length === 0 || cats.includes(p.category);
      const matchType = types.length === 0 || types.includes(p.type);
      const matchRating = ratings.length === 0 || ratings.includes(p.rating);
      return matchCat && matchType && matchRating;
    });

    const sortMode = sortSelect ? sortSelect.value : "az";
    if (sortMode === "low-high") filtered.sort((a, b) => a.price - b.price);
    else if (sortMode === "high-low")
      filtered.sort((a, b) => b.price - a.price);
    else if (sortMode === "az")
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortMode === "za")
      filtered.sort((a, b) => b.name.localeCompare(a.name));

    renderProducts(filtered);
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", filterAndSort));
  if (sortSelect) sortSelect.addEventListener("change", filterAndSort);
}

function renderCartPage() {
  const container = document.getElementById("cart-container");
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-cart-msg">Your cart is currently empty. <br><a href="products.html" class="btn-primary" style="margin-top:20px;">Return to Shop</a></div>`;
    return;
  }

  let total = 0;
  let tableHtml = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
    `;

  cart.forEach((item) => {
    const product = productsData.find((p) => p.id === item.id);
    if (product) {
      const rate = currencyRates[currentCurrency].rate;
      const priceVal = product.price * rate;
      const rowTotal = priceVal * item.qty;
      total += rowTotal;

      tableHtml += `
                <tr>
                    <td>
                        <img src="${product.img}" class="cart-item-img">
                        ${product.name}
                    </td>
                    <td>${convertPrice(product.price)}</td>
                    <td>${item.qty}</td>
                    <td>${
                      currencyRates[currentCurrency].symbol
                    }${rowTotal.toFixed(2)}</td>
                    <td><button class="btn-remove" onclick="removeFromCart(${
                      item.id
                    })">Remove</button></td>
                </tr>
            `;
    }
  });

  tableHtml += `</tbody></table>`;
  const summaryHtml = `
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>${currencyRates[currentCurrency].symbol}${total.toFixed(
    2
  )}</span>
            </div>
            <p style="font-size:12px; color:#666; margin-bottom:15px;">Shipping calculated at checkout.</p>
            <a href="order.html" class="btn-black" style="display:block; text-align:center;">CHECKOUT</a>
        </div>
    `;
  container.innerHTML = tableHtml + summaryHtml;
}

function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const product = productsData.find((p) => p.id === id);

  if (!product) return;

  document.getElementById("bread-name").innerText = product.name;
  document.getElementById("main-img").src = product.img;
  document.getElementById("p-title").innerText = product.name;
  document.getElementById("p-price").innerText = convertPrice(product.price);

  const oldPriceEl = document.getElementById("p-old-price");
  if (product.oldPrice) {
    oldPriceEl.innerText = convertPrice(product.oldPrice);
    oldPriceEl.style.display = "inline";
  } else {
    oldPriceEl.style.display = "none";
  }

  document.getElementById("add-to-cart").onclick = () => addToCart(product.id);
  document.getElementById("buy-now").onclick = () => {
    addToCart(product.id);
    window.location.href = "cart.html";
  };
}
