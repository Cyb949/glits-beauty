// Load cart items on page load
function loadCart(){
  const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
  const cartContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  cartContainer.innerHTML = "";

  let total = 0;

  cartItems.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-details">
        <h3>${item.name}</h3>
        <p>₦${item.price}</p>
        <label>Quantity:</label>
        <input type="number" value="${item.quantity}" min="1" data-index="${index}">
      </div>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;
    cartContainer.appendChild(div);
  });

  cartTotal.textContent = "₦" + total.toLocaleString();

  // Quantity change
  document.querySelectorAll(".item-details input").forEach(input => {
    input.addEventListener("change", e => {
      const i = e.target.dataset.index;
      cartItems[i].quantity = parseInt(e.target.value);
      localStorage.setItem("cart", JSON.stringify(cartItems));
      loadCart();
    });
  });

  // Remove button
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const i = e.target.dataset.index;
      cartItems.splice(i, 1);
      localStorage.setItem("cart", JSON.stringify(ca