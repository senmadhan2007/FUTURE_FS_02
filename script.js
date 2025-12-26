function generateImage(name, c1, c2) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="300" height="150">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="55%" text-anchor="middle"
      font-size="20" fill="white" font-weight="bold">${name}</text>
  </svg>`;
  return "data:image/svg+xml;base64," + btoa(svg);
}

const names = [
  "Wireless Mouse","Keyboard","Bluetooth Speaker","Headphones","Smart Watch",
  "Power Bank","USB Hub","Webcam","Laptop Stand","Earbuds",
  "HDMI Cable","Charger","Mouse Pad","Extension Board","Screen Guard",
  "T-Shirt","Jeans","Jacket","Cap","Shoes",
  "Hoodie","Track Pants","Formal Shirt","Shorts","Socks",
  "Wallet","Sunglasses","Backpack","Handbag","Perfume",
  "Notebook","Pen Set","Diary","Calculator","Marker Set",
  "Stapler","File Folder","Highlighter","Geometry Box","Eraser Pack",
  "Water Bottle","Desk Lamp","Coffee Mug","Lunch Box","Thermos",
  "Alarm Clock","Wall Clock","Table Organizer","Mirror","Flower Vase",
  "Travel Bag","Key Chain","Bracelet","Ring","Watch Strap"
];

const categories = ["Electronics","Fashion","Accessories","Stationery","Home"];
const colors = [
  ["#ff6a00","#ee0979"],
  ["#36d1dc","#5b86e5"],
  ["#11998e","#38ef7d"],
  ["#fc4a1a","#f7b733"],
  ["#8e2de2","#4a00e0"]
];

const products = names.map((name, i) => {
  const c = colors[i % colors.length];
  return {
    id: i + 1,
    name,
    price: Math.floor(Math.random() * 2000) + 199,
    category: categories[Math.floor(i / 12)],
    image: generateImage(name, c[0], c[1])
  };
});

let cart = [];

// DISPLAY
function displayProducts(list) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";
  list.forEach(p => {
    const qty = cart.find(i => i.id === p.id)?.qty || 0;
    productList.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>${p.category}</p>
        <button onclick="addToCart(${p.id})">
          Add to Cart ${qty ? `<span class="badge">${qty}</span>` : ""}
        </button>
      </div>
    `;
  });
}

// CART
function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) item.qty++;
  else cart.push({ ...products.find(p => p.id === id), qty: 1 });
  updateCart();
  displayProducts(products);
}

function updateCart() {
  document.getElementById("cartCount").innerText = cart.length;
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(i => {
    total += i.price * i.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        ${i.name} x ${i.qty}
        <div>
          <button onclick="changeQty(${i.id},-1)">-</button>
          <button onclick="changeQty(${i.id},1)">+</button>
        </div>
      </div>
    `;
  });
  document.getElementById("totalPrice").innerText = total;
}

function changeQty(id, c) {
  const item = cart.find(p => p.id === id);
  item.qty += c;
  if (item.qty <= 0) cart = cart.filter(p => p.id !== id);
  updateCart();
  displayProducts(products);
}

// FILTER & SEARCH
function filterCategory(cat) {
  displayProducts(cat === "All" ? products : products.filter(p => p.category === cat));
}

document.getElementById("search").addEventListener("input", e => {
  const v = e.target.value.toLowerCase();
  displayProducts(products.filter(p => p.name.toLowerCase().includes(v)));
});

// MODALS
function openCart() {
  document.getElementById("cartModal").style.display = "block";
}
function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}
function openCheckout() {
  document.getElementById("cartModal").style.display = "none";
  document.getElementById("checkoutModal").style.display = "block";
}
function closeCheckout() {
  document.getElementById("checkoutModal").style.display = "none";
}

// CHECKOUT FORM
document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Order placed successfully!");
  cart = [];
  updateCart();
  displayProducts(products);
  closeCheckout();
});

// LOAD
displayProducts(products);
