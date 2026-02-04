document.addEventListener("DOMContentLoaded", () => {
  displayCart();
});

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContent = document.getElementById("cartContent");
  let totalPrice = document.getElementById("totalPrice");

  cartContent.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContent.innerHTML = `<p class="empty">Your cart is empty 🛒</p>`;
    totalPrice.innerText = "Total: ₹0";
    return;
  }

  cart.forEach((product, i) => {
    product.quantity = product.quantity || 1;

    let priceInRupees = Math.round(product.price * 90);
    let itemTotal = priceInRupees * product.quantity;
    total += itemTotal;

    cartContent.innerHTML += `
      <div class="cart-item">
        <img src="${product.thumbnail}" alt="${product.title}">

        <div class="cart-details">
          <h4>${product.title}</h4>
          <p class="price">₹${priceInRupees}</p>

          <div class="qty-controls">
            <button onclick="decreaseQty(${i})">−</button>
            <span>${product.quantity}</span>
            <button onclick="increaseQty(${i})">+</button>
          </div>
        </div>

        <div class="right">
          <p class="item-total">₹${itemTotal}</p>
          <button class="remove-btn" onclick="removeFromCart(${i})">
            Remove
          </button>
        </div>
      </div>
    `;
  });

  totalPrice.innerText = `Total: ₹${total}`;
}

function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart[index].quantity++;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  if (cart[index].quantity >1)
    cart[index].quantity--;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
document.addEventListener("DOMContentLoaded", () => {
  displayCart();

  document.getElementById("backBtn").addEventListener("click", () => {
    window.location.href = "../Home.html";
  });
});
