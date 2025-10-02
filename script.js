// (CSS code removed. Please place it in a separate style.css file and link it in your HTML.)
// Fade-in on scroll
const sections = document.querySelectorAll("section, header, footer");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});

// Cart logic
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add items to cart (on index.html)
document.querySelectorAll(".btn-add").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    cart.push({ name: product, price: getPrice(product) });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product} added to cart!`);
  });
});

// Load cart (on cart.html)
if (document.getElementById("cart-items")) {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");

  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name} - $${item.price}</span>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsContainer.appendChild(div);
    });

    cartTotalEl.textContent = total.toFixed(2);

    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });
    });
  }

  renderCart();

  // Checkout button (dummy for now)
  document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Checkout coming soon!");
  });
}

// Dummy pricing (you can update with real DB later)
function getPrice(product) {
  if (product === "Silky Straight Wig") return 50;
  if (product === "Body Wave Wig") return 65;
  if (product === "Curly Lace Front") return 70;
  return 0;
}
