// Product data
const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

// DOM elements
const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const clearCartBtn = document.getElementById("clear-cart-btn");
const CART_KEY = "shoppingCart";
function getCart() {
  const cartJSON = window.sessionStorage.getItem(CART_KEY);
  return cartJSON ? JSON.parse(cartJSON) : [];
}
function saveCart(cart) {
  window.sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Render product list with Add to Cart buttons
function renderProducts() {
  products.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${product.name} - $${product.price} 
      <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
    `;
    productList.appendChild(li);
  });
}
function renderCart() {
  // Clear current cart display
  cartList.innerHTML = "";

  const cart = getCart();

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });
}
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  cart.push(product);
  saveCart(cart);
  renderCart();
}
function clearCart() {
  window.sessionStorage.removeItem(CART_KEY);
  renderCart();
}
productList.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-to-cart-btn")) {
    const productId = Number(event.target.getAttribute("data-id"));
    addToCart(productId);
  }
});
clearCartBtn.addEventListener("click", () => {
  clearCart();
});

renderProducts();
renderCart();
