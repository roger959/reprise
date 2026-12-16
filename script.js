const products = [
  { id: "gourde", name: "Gourde Nomade", description: "Isotherme · 500 ml", price: 29, category: "En route", tag: "LE COUP DE CŒUR", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80", imageAlt: "Une gourde verte", details: ["Acier inoxydable à double paroi · 500 ml", "Maintien indicatif : 6 h au chaud, 12 h au froid", "Lavage à la main conseillé"], colors: [{ name: "Sauge", hex: "#a9bca1" }, { name: "Rose", hex: "#e7c9b8" }, { name: "Bleu", hex: "#cad7da" }] },
  { id: "tasse", name: "Tasse Pause", description: "Avec couvercle · 350 ml", price: 24, category: "En route", tag: "À EMPORTER", image: "https://images.unsplash.com/photo-1669824774762-65ddf29bee56?auto=format&fit=crop&w=700&q=80", imageAlt: "Deux tasses de voyage tenues à la main", details: ["Acier inoxydable · 350 ml", "Couvercle avec ouverture pour boire", "Lavage à la main conseillé"], colors: [{ name: "Corail", hex: "#d9aa95" }, { name: "Crème", hex: "#e8ddc8" }, { name: "Sauge", hex: "#849a87" }] },
  { id: "sac", name: "Sac Pli’", description: "Léger & facile à ranger", price: 16, category: "Au quotidien", tag: "LE PRATIQUE", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80", imageAlt: "Un sac de courses réutilisable beige", details: ["Tissu en coton · format 38 × 42 cm", "Se replie dans sa pochette intégrée", "Lavage en machine à 30 °C"], colors: [{ name: "Sauge", hex: "#b6c4a4" }, { name: "Rose", hex: "#d9b8a8" }, { name: "Sable", hex: "#e8d8a6" }] },
  { id: "lunch", name: "Lunch Box Midi", description: "Compartimentée · 1 L", price: 32, category: "À table", tag: "BON APPÉTIT", image: "https://images.unsplash.com/photo-1784979472083-dd3c4c109345?auto=format&fit=crop&w=700&q=80", imageAlt: "Une boîte repas compartimentée contenant un déjeuner", details: ["Boîte en acier inoxydable · 1 L", "Deux compartiments et couvercle en silicone", "Lavage à la main conseillé"], colors: [{ name: "Sauge", hex: "#bccba9" }, { name: "Corail", hex: "#dcb9a5" }, { name: "Crème", hex: "#e6dec6" }] },
  { id: "paille", name: "Kit Paille", description: "Pailles, brosse & étui", price: 12, category: "À table", tag: "LE PETIT PLUS", image: "https://images.unsplash.com/photo-1589365409162-0231447caa99?auto=format&fit=crop&w=700&q=80", imageAlt: "Une paille métallique et sa brosse de nettoyage", details: ["Deux pailles en acier inoxydable", "Une brosse de nettoyage et un étui en tissu", "Nettoyer les pailles après chaque utilisation"], colors: [{ name: "Sauge", hex: "#c2cfb7" }, { name: "Rose", hex: "#e0b3a5" }] },
  { id: "dejeuner", name: "Kit Déjeuner", description: "Le déjeuner bien accompagné", price: 45, category: "Les kits", tag: "LE DUO MALIN", image: "https://images.unsplash.com/photo-1556807539-98320ad1e615?auto=format&fit=crop&w=700&q=80", imageAlt: "Des boîtes repas et une cuillère", details: ["Une boîte repas compartimentée de 1 L", "Une fourchette en acier et une serviette en coton", "Boîte et fourchette : lavage à la main conseillé"], colors: [{ name: "Sauge", hex: "#9ab59b" }, { name: "Corail", hex: "#dcb7a3" }] },
  { id: "courses", name: "Kit Courses", description: "Sac pliable & petits sacs", price: 29, category: "Les kits", tag: "PRÊT À PARTIR", image: "https://images.unsplash.com/photo-1792736945970-f784416e56d9?auto=format&fit=crop&w=700&q=80", imageAlt: "Plusieurs sacs en tissu remplis de tomates", details: ["Un sac pliable et trois petits sacs en coton", "Petits sacs pratiques pour les fruits et légumes", "Lavage en machine à 30 °C"], colors: [{ name: "Sauge", hex: "#b4c39f" }, { name: "Sable", hex: "#e4d7b6" }] }
];

const productGrid = document.querySelector("#products");
const search = document.querySelector("#recherche");
const filters = document.querySelectorAll(".filter");
const cart = new Map();
const selectedColors = new Map();
const cartDialog = document.querySelector("#cart-dialog");
const formatPrice = price => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(price);
let activeFilter = "Tous";

function renderProducts() {
  const query = search.value.trim().toLocaleLowerCase("fr");
  const visible = products.filter(product =>
    (activeFilter === "Tous" || product.category === activeFilter) &&
    `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase("fr").includes(query)
  );
  productGrid.innerHTML = visible.map(product => `
    <article class="product-card" data-product="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.imageAlt}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
        <button class="add-button" type="button" data-add="${product.id}" aria-label="Ajouter ${product.name} au panier"><svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg></button>
      </div>
      <div class="product-info"><div><h3>${product.name}</h3><p>${product.description}</p></div><span class="product-price">${formatPrice(product.price)}</span></div>
      <p class="color-label">Coloris : <strong class="color-name">${product.colors[selectedColors.get(product.id) || 0].name}</strong></p>
      <div class="product-colors" role="group" aria-label="Choisir le coloris de ${product.name}">${product.colors.map((color, index) => `<button class="color-option" type="button" data-color="${index}" aria-label="${color.name}" aria-pressed="${index === (selectedColors.get(product.id) || 0)}"><span style="background:${color.hex}"></span></button>`).join("")}</div>
      <details class="product-details"><summary aria-label="Caractéristiques de ${product.name}">Caractéristiques</summary><ul>${product.details.map(detail => `<li>${detail}</li>`).join("")}</ul></details>
    </article>
  `).join("");
  document.querySelector(".results-count").textContent = `${visible.length} objet${visible.length > 1 ? "s" : ""} à découvrir`;
  document.querySelector(".empty-results").hidden = visible.length !== 0;
}

function setFilter(filter) {
  activeFilter = filter;
  filters.forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderProducts();
}

function renderCart() {
  const items = [...cart.entries()].map(([key, quantity]) => {
    const [id, colorIndex] = key.split(":");
    const product = products.find(item => item.id === id);
    return { ...product, key, color: product.colors[Number(colorIndex)].name, quantity };
  });
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector(".cart-count").textContent = count;
  document.querySelector(".cart-trigger").setAttribute("aria-label", `Ouvrir le panier, ${count} article${count > 1 ? "s" : ""}`);
  document.querySelector("#cart-total").textContent = formatPrice(total);
  document.querySelector("#cart-items").innerHTML = items.length ? items.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="">
      <div><h3>${item.name}</h3><p>Coloris : ${item.color}</p><p>${item.quantity} × ${formatPrice(item.price)}</p></div>
      <button class="remove-item" type="button" data-remove="${item.key}" aria-label="Retirer ${item.name}, coloris ${item.color}, du panier">Retirer</button>
    </div>
  `).join("") : '<p class="cart-empty">Votre panier est encore vide. Une petite place pour vos futurs favoris ?</p>';
}

function updateView() {
  const hash = window.location.hash;
  document.body.classList.toggle("shop-view", hash === "#boutique");
  if (hash) {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
  }
}

window.addEventListener("hashchange", updateView);
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#contenu").focus();
});
const everydayOptions = document.querySelectorAll(".everyday-option");
everydayOptions.forEach(button => button.addEventListener("click", () => {
  everydayOptions.forEach(option => option.setAttribute("aria-pressed", String(option === button)));
  document.querySelector("#everyday-tip").textContent = button.dataset.tip;
}));
filters.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
search.addEventListener("input", renderProducts);
document.querySelectorAll("[data-collection]").forEach(link => link.addEventListener("click", () => {
  search.value = "";
  setFilter(link.dataset.collection);
}));
productGrid.addEventListener("click", event => {
  const colorButton = event.target.closest("[data-color]");
  if (colorButton) {
    const card = colorButton.closest("[data-product]");
    const product = products.find(item => item.id === card.dataset.product);
    const index = Number(colorButton.dataset.color);
    selectedColors.set(product.id, index);
    card.querySelector(".color-name").textContent = product.colors[index].name;
    card.querySelectorAll("[data-color]").forEach(option => option.setAttribute("aria-pressed", String(option === colorButton)));
    return;
  }
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === button.dataset.add);
  const colorIndex = selectedColors.get(product.id) || 0;
  const key = `${product.id}:${colorIndex}`;
  cart.set(key, (cart.get(key) || 0) + 1);
  renderCart();
  document.querySelector("#cart-status").textContent = `${product.name}, coloris ${product.colors[colorIndex].name}, ajouté au panier.`;
});
document.querySelector(".cart-trigger").addEventListener("click", () => cartDialog.showModal());
document.querySelectorAll(".close-cart").forEach(button => button.addEventListener("click", () => cartDialog.close()));
document.querySelector("#cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart.delete(button.dataset.remove);
  renderCart();
  document.querySelector("#cart-status").textContent = "Article retiré du panier.";
});
renderProducts();
renderCart();
updateView();
