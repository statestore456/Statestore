const products = [
  {
    id: 1,
    title: "Nike SB dunk beu",
    category: "Nike",
    price: "21.000 XOF",
    seller: "Yann kouame",
    img: "img/nikeSB.jpg",
    description: "Pairs de baskets bass pour homme et  femme",
  },
  {
    id: 2,
    title: "Nike shox R4 blanche",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "img/nikeShoxR4_1.jpg",
    description: "pairs de basket basse pour homme et femme",
  },
  {
    id: 3,
    title: "Air force one rose",
    category: "Nike",
    price: "18.000 XOF",
    seller: "ibrahshop",
    img: "img/airMaxRose.jpg",
    description: "Casque sans fil, autonomie 20h, micro intégré.",
  },
  {
    id: 4,
    title: "Montre connectée",
    category: "Électronique",
    price: "129.99 €",
    seller: "DigitalWorld",
    img: "https://via.placeholder.com/640x480?text=Montre+connectée",
    description: "Suivi d'activité, notifications et autonomie 7 jours.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "img/nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "img/nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "img/nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
  {
    id: 5,
    title: "Nike Shox R4",
    category: "Nike",
    price: "23.000 XOF",
    seller: "ibrahshop",
    img: "nikeShoxR4.jpg",
    description: "Baskets unisexes confortables et stylées.",
  },
];

const grid = document.getElementById("productGrid");
const search = document.getElementById("search");
const categorySelect = document.getElementById("category");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const categories = ["Tous", ...new Set(products.map((p) => p.category))];
categorySelect.innerHTML = categories
  .map((c) => `<option value="${c}">${c}</option>`)
  .join("");

function render() {
  const query = search.value.toLowerCase();
  const cat = categorySelect.value;
  const filtered = products.filter((p) => {
    const matchCat = cat === "Tous" || p.category === cat;
    const matchQuery =
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  grid.innerHTML = filtered
    .map(
      (p) => `
      <div class="card">
        <img src="${p.img}" alt="${p.title}">
        <div class="card-content">
          <h3>${p.title}</h3>
          <p><strong>${p.price}</strong></p>
          <p>${p.description}</p>
          <p><em>Vendu par : ${p.seller}</em></p>
          <button onclick="addToCart(${p.id})">🛒 Ajouter au panier</button>
        </div>
      </div>
    `
    )
    .join("");

  if (filtered.length === 0) {
    grid.innerHTML = `<p style='text-align:center;width:100%;'>Aucun produit trouvé.</p>`;
  }
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.title} ajouté au panier.`);
  updateCart();
}

function updateCart() {
  const count = cart.length;
  document.getElementById("cartCount").textContent = count;

  const cartContainer = document.getElementById("cartItems");
  cartContainer.innerHTML = cart
    .map(
      (item, i) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div>
          <strong>${item.title}</strong><br>
          <small>${item.price} — ${item.seller}</small>
        </div>
        <button onclick="removeFromCart(${i})">❌</button>
      </div>
    `
    )
    .join("");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function clearCart() {
  if (confirm("Vider le panier ?")) {
    cart = [];
    localStorage.removeItem("cart");
    updateCart();
  }
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  let message = "Bonjour, voici ma commande :%0A%0A";

  cart.forEach((item, i) => {
    message += `${i + 1}. *${item.title}* - ${item.price}%0A`;
    message += `Vendeur : ${item.seller}%0A`;
    message += `Image : ${item.img}%0A%0A`;
  });

  message += "Merci de me confirmer la disponibilité.%0A";

  const phone = "000000000"; // ← mets ton numéro WhatsApp ici
  const url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, "_blank");
}

search.addEventListener("input", render);
categorySelect.addEventListener("change", render);
document.getElementById("year").textContent = new Date().getFullYear();

render();
updateCart();
