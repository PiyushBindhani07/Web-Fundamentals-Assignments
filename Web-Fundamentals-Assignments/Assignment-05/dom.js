
const products = [
  {
    id: 1,
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    price: 199.99,
    rating: 4.8,
    description: "High-fidelity audio with active noise cancellation and 30-hour battery life.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    category: "Accessories",
    price: 129.50,
    rating: 4.5,
    description: "Classic design with a genuine leather strap and scratch-resistant sapphire glass.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 3,
    name: "Ergonomic Mechanical Keyboard",
    category: "Computers",
    price: 89.99,
    rating: 4.7,
    description: "RGB backlit mechanical keyboard with tactile switches for maximum typing comfort.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80"
  },
  {
    id: 4,
    name: "Smart Fitness Tracker",
    category: "Wearables",
    price: 49.99,
    rating: 4.3,
    description: "Track your daily steps, heart rate, sleep quality, and workouts effortlessly.",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80"
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    category: "Audio",
    price: 59.95,
    rating: 4.6,
    description: "Waterproof compact speaker delivering deep bass and 12 hours of continuous playback.",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&q=80"
  },
  {
    id: 6,
    name: "Stainless Steel Water Bottle",
    category: "Lifestyle",
    price: 24.99,
    rating: 4.9,
    description: "Double-wall insulated bottle keeping beverages cold for 24 hours or hot for 12 hours.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80"
  }
];
function renderProducts() {
  const container = document.getElementById("product-grid");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.classList.add("product-card");
    card.innerHTML = `
      <div class="product-image-container">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h2 class="product-name">${product.name}</h2>
        <div class="product-rating">★ ${product.rating} / 5.0</div>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="buy-btn" onclick="handleBuyNow(${product.id})">Buy Now</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}
function handleBuyNow(productId) {
  const selectedProduct = products.find(p => p.id === productId);
  alert(`Thank you for purchasing: ${selectedProduct.name}`);
}
document.addEventListener("DOMContentLoaded", renderProducts);