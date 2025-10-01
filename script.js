// Product data
const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

// Key for sessionStorage
const CART_STORAGE_KEY = "shoppingCart";


const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const clearCartBtn = document.getElementById("clear-cart-btn");
function getCart() {
  const cartJson = sessionStorage.getItem(CART_STORAGE_KEY);
  return cartJson ? JSON.parse(cartJson) : [];
}
function saveCart(cart) {
  sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}
function renderProducts() {
  // Clear any existing content
  productList.innerHTML = '';
  
  products.forEach((product) => {
    const li = document.createElement("li");
    // Using a class for event delegation later
    const button = `<button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>`;
    
    li.innerHTML = `${product.name} - $${product.price} ${button}`;
    productList.appendChild(li);
  });
}
function renderCart() {
  const cart = getCart();
  // Clear the existing cart list for a fresh render
  cartList.innerHTML = '';

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });
}

function addToCart(productId) {
  const productToAdd = products.find(p => p.id === productId);
  
  if (productToAdd) {
    const cart = getCart();
    cart.push(productToAdd);
    saveCart(cart);

    renderCart();
  }
}
function clearCart() {

  saveCart([]); 
  renderCart();
}


productList.addEventListener('click', (event) => {
  if (event.target.classList.contains('add-to-cart-btn')) {
  
    const productId = parseInt(event.target.dataset.id);
    addToCart(productId);
  }
});


clearCartBtn.addEventListener('click', clearCart);


function initialize() {

  renderProducts(); 
  
 
  renderCart(); 
}

initialize();