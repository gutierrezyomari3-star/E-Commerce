// ===== DATOS DE PRODUCTOS =====
const PRODUCTS = [
  // HOMBRE - CAMISAS
  { id:1, name:'Camisa Oxford Clásica', category:'camisas', gender:'hombre', emoji:'👔', price:45, oldPrice:65, rating:4.8, reviews:124, badge:'sale', featured:true, isNew:false, description:'Camisa oxford de algodón 100%' },
  { id:2, name:'Camisa Lino Premium', category:'camisas', gender:'hombre', emoji:'🤵', price:58, oldPrice:null, rating:4.6, reviews:89, badge:'new', featured:false, isNew:true, description:'Perfecta para el verano' },
  { id:3, name:'Polo Ralph Estilo', category:'camisas', gender:'hombre', emoji:'👕', price:38, oldPrice:50, rating:4.5, reviews:210, badge:'sale', featured:true, isNew:false },
  { id:4, name:'Camisa Franela Escocesa', category:'camisas', gender:'hombre', emoji:'🧥', price:42, oldPrice:null, rating:4.3, reviews:67, badge:null, featured:false, isNew:true },

  // HOMBRE - PANTALONES
  { id:5, name:'Jeans Slim Fit Oscuro', category:'pantalones', gender:'hombre', emoji:'👖', price:65, oldPrice:90, rating:4.7, reviews:198, badge:'sale', featured:true, isNew:false },
  { id:6, name:'Pantalón Chino Beige', category:'pantalones', gender:'hombre', emoji:'🩳', price:52, oldPrice:null, rating:4.4, reviews:85, badge:null, featured:false, isNew:false },
  { id:7, name:'Jogger Premium Negro', category:'pantalones', gender:'hombre', emoji:'🩱', price:40, oldPrice:55, rating:4.6, reviews:143, badge:'sale', featured:false, isNew:false },

  // HOMBRE - ZAPATOS
  { id:8, name:'Oxford Negro Clásico', category:'zapatos', gender:'hombre', emoji:'👞', price:95, oldPrice:130, rating:4.9, reviews:312, badge:'sale', featured:true, isNew:false },
  { id:9, name:'Sneaker Urbano Blanco', category:'zapatos', gender:'hombre', emoji:'👟', price:75, oldPrice:null, rating:4.7, reviews:256, badge:'new', featured:false, isNew:true },
  { id:10, name:'Bota Chelsea Camel', category:'zapatos', gender:'hombre', emoji:'🥾', price:110, oldPrice:145, rating:4.8, reviews:178, badge:'sale', featured:false, isNew:false },

  // HOMBRE - ACCESORIOS
  { id:11, name:'Cinturón Cuero Italiano', category:'accesorios', gender:'hombre', emoji:'👜', price:35, oldPrice:50, rating:4.5, reviews:94, badge:'sale', featured:false, isNew:false },
  { id:12, name:'Corbata Seda Azul', category:'accesorios', gender:'hombre', emoji:'👔', price:28, oldPrice:null, rating:4.2, reviews:42, badge:null, featured:false, isNew:false },
  { id:13, name:'Reloj Minimalista', category:'accesorios', gender:'hombre', emoji:'⌚', price:120, oldPrice:180, rating:4.9, reviews:425, badge:'sale', featured:true, isNew:false },
  { id:14, name:'Gorra Dad Hat Premium', category:'accesorios', gender:'hombre', emoji:'🧢', price:25, oldPrice:null, rating:4.4, reviews:110, badge:'new', featured:false, isNew:true },

  // MUJER - VESTIDOS
  { id:15, name:'Vestido Floral Verano', category:'vestidos', gender:'mujer', emoji:'👗', price:68, oldPrice:95, rating:4.8, reviews:287, badge:'sale', featured:true, isNew:false },
  { id:16, name:'Vestido Midi Elegante', category:'vestidos', gender:'mujer', emoji:'👘', price:85, oldPrice:null, rating:4.7, reviews:165, badge:'new', featured:false, isNew:true },
  { id:17, name:'Maxi Vestido Ibiza', category:'vestidos', gender:'mujer', emoji:'🌺', price:72, oldPrice:100, rating:4.6, reviews:198, badge:'sale', featured:true, isNew:false },
  { id:18, name:'Vestido Coctel Negro', category:'vestidos', gender:'mujer', emoji:'🖤', price:98, oldPrice:140, rating:4.9, reviews:342, badge:'sale', featured:false, isNew:false },

  // MUJER - BLUSAS
  { id:19, name:'Blusa Seda Rosa', category:'blusas', gender:'mujer', emoji:'🌸', price:48, oldPrice:65, rating:4.5, reviews:132, badge:'sale', featured:false, isNew:false },
  { id:20, name:'Top Cropped Rayado', category:'blusas', gender:'mujer', emoji:'👚', price:32, oldPrice:null, rating:4.3, reviews:89, badge:'new', featured:false, isNew:true },
  { id:21, name:'Blusa Lino Blanca', category:'blusas', gender:'mujer', emoji:'🤍', price:42, oldPrice:58, rating:4.6, reviews:167, badge:'sale', featured:true, isNew:false },

  // MUJER - ZAPATOS
  { id:22, name:'Tacones Stiletto Nude', category:'zapatos', gender:'mujer', emoji:'👠', price:88, oldPrice:120, rating:4.7, reviews:245, badge:'sale', featured:true, isNew:false },
  { id:23, name:'Sneakers Chunky Blancos', category:'zapatos', gender:'mujer', emoji:'👟', price:79, oldPrice:null, rating:4.8, reviews:389, badge:'new', featured:false, isNew:true },
  { id:24, name:'Sandalias Strappy Doradas', category:'zapatos', gender:'mujer', emoji:'👡', price:62, oldPrice:85, rating:4.6, reviews:212, badge:'sale', featured:false, isNew:false },
  { id:25, name:'Botines Tacon Bloque', category:'zapatos', gender:'mujer', emoji:'🥿', price:92, oldPrice:130, rating:4.5, reviews:143, badge:'sale', featured:false, isNew:false },

  // MUJER - BOLSOS
  { id:26, name:'Bolso Tote Cuero', category:'bolsos', gender:'mujer', emoji:'👜', price:135, oldPrice:190, rating:4.9, reviews:567, badge:'sale', featured:true, isNew:false },
  { id:27, name:'Clutch Fiesta Dorado', category:'bolsos', gender:'mujer', emoji:'✨', price:48, oldPrice:65, rating:4.4, reviews:98, badge:'sale', featured:false, isNew:false },
  { id:28, name:'Mochila Urbana Negra', category:'bolsos', gender:'mujer', emoji:'🎒', price:75, oldPrice:null, rating:4.7, reviews:234, badge:'new', featured:false, isNew:true },

  // NIÑOS - ROPA
  { id:29, name:'Conjunto Casual Niño', category:'ropa', gender:'ninos', emoji:'🧒', price:38, oldPrice:52, rating:4.6, reviews:87, badge:'sale', featured:true, isNew:false },
  { id:30, name:'Vestido Princesa Niña', category:'ropa', gender:'ninos', emoji:'👧', price:42, oldPrice:null, rating:4.8, reviews:156, badge:'new', featured:true, isNew:true },
  { id:31, name:'Uniforme Deportivo Niño', category:'ropa', gender:'ninos', emoji:'⚽', price:28, oldPrice:38, rating:4.5, reviews:124, badge:'sale', featured:false, isNew:false },
  { id:32, name:'Pijama Dibujos Animados', category:'ropa', gender:'ninos', emoji:'🌙', price:22, oldPrice:30, rating:4.7, reviews:209, badge:'sale', featured:false, isNew:false },
  { id:33, name:'Jeans Skinny Niña', category:'ropa', gender:'ninos', emoji:'👖', price:30, oldPrice:null, rating:4.4, reviews:78, badge:'new', featured:false, isNew:true },
  { id:34, name:'Camiseta Superhéroe', category:'ropa', gender:'ninos', emoji:'🦸', price:18, oldPrice:25, rating:4.8, reviews:312, badge:'sale', featured:true, isNew:false },

  // NIÑOS - ZAPATOS
  { id:35, name:'Tenis Coloridos Niño', category:'zapatos', gender:'ninos', emoji:'👟', price:45, oldPrice:62, rating:4.7, reviews:178, badge:'sale', featured:false, isNew:false },
  { id:36, name:'Zapatillas Led Niña', category:'zapatos', gender:'ninos', emoji:'✨', price:52, oldPrice:null, rating:4.9, reviews:256, badge:'new', featured:true, isNew:true },
  { id:37, name:'Sandalias Playa Niño', category:'zapatos', gender:'ninos', emoji:'🏖️', price:28, oldPrice:38, rating:4.3, reviews:65, badge:'sale', featured:false, isNew:false },

  // NIÑOS - JUGUETES
  { id:38, name:'Lego Creator Pro', category:'juguetes', gender:'ninos', emoji:'🧱', price:55, oldPrice:75, rating:4.9, reviews:432, badge:'sale', featured:true, isNew:false },
  { id:39, name:'Muñeca Fashion Deluxe', category:'juguetes', gender:'ninos', emoji:'🪆', price:35, oldPrice:null, rating:4.8, reviews:298, badge:'new', featured:false, isNew:true },
  { id:40, name:'Pelota Futbol Profesional', category:'juguetes', gender:'ninos', emoji:'⚽', price:25, oldPrice:35, rating:4.6, reviews:187, badge:'sale', featured:false, isNew:false },
  { id:41, name:'Kit Pinturas Artista', category:'juguetes', gender:'ninos', emoji:'🎨', price:28, oldPrice:null, rating:4.7, reviews:143, badge:'new', featured:true, isNew:true },
  { id:42, name:'Control Remoto RC Car', category:'juguetes', gender:'ninos', emoji:'🚗', price:48, oldPrice:68, rating:4.8, reviews:321, badge:'sale', featured:false, isNew:false },
];

// ===== ESTADO DE LA APP =====
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');
let user = JSON.parse(localStorage.getItem('luxe_user') || 'null');
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist') || '[]');
let currentView = 'grid';
let cartOpen = false;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderNewArrivals();
  renderCatalog(PRODUCTS);
  renderOffers();
  updateCartUI();
  updateUserUI();
});

// ===== RENDERIZADO =====
function createProductCard(p) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(p.rating));
  const badgeHTML = p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'new' ? 'NUEVO' : 'OFERTA'}</span>` : '';
  const oldPriceHTML = p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : '';
  const discountHTML = discount ? `<span class="price-discount">-${discount}%</span>` : '';
  const heartClass = wishlist.includes(p.id) ? '❤️' : '🤍';

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${badgeHTML}
        <button class="product-wishlist" onclick="toggleWishlist(${p.id}, this)">${heartClass}</button>
        <div class="img-overlay">
          <button onclick="quickAdd(${p.id})">🛒 Agregar</button>
          <button onclick="viewProduct(${p.id})">👁 Ver</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.gender.toUpperCase()} · ${p.category}</p>
        <p class="product-name">${p.name}</p>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${p.price}</span>
          ${oldPriceHTML}
          ${discountHTML}
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})">Agregar al Carrito</button>
      </div>
    </div>`;
}

function renderFeatured() {
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 8);
  document.getElementById('featuredGrid').innerHTML = featured.map(createProductCard).join('');
}

function renderNewArrivals() {
  const newItems = PRODUCTS.filter(p => p.isNew).slice(0, 8);
  document.getElementById('newArrivalsGrid').innerHTML = newItems.map(createProductCard).join('');
}

function renderCatalog(products) {
  const grid = document.getElementById('catalogGrid');
  const noRes = document.getElementById('noResults');
  const count = document.getElementById('productCount');
  if (products.length === 0) {
    grid.innerHTML = '';
    noRes.classList.remove('hidden');
    count.textContent = '0 productos';
  } else {
    noRes.classList.add('hidden');
    grid.innerHTML = products.map(createProductCard).join('');
    count.textContent = `${products.length} producto${products.length !== 1 ? 's' : ''}`;
  }
  if (currentView === 'list') grid.classList.add('list-view');
}

function renderOffers() {
  const offers = PRODUCTS.filter(p => p.badge === 'sale');
  document.getElementById('offersGrid').innerHTML = offers.map(createProductCard).join('');
}

// ===== NAVEGACIÓN =====
function showSection(name) {
  document.getElementById('homeSection').classList.add('hidden');
  document.getElementById('catalogSection').classList.add('hidden');
  document.getElementById('offersSection').classList.add('hidden');
  if (name === 'home') document.getElementById('homeSection').classList.remove('hidden');
  else if (name === 'catalog') document.getElementById('catalogSection').classList.remove('hidden');
  else if (name === 'offers') document.getElementById('offersSection').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCategory(gender, category) {
  showSection('catalog');
  // Set radio buttons
  document.querySelectorAll('input[name="fGen"]').forEach(r => r.checked = r.value === gender);
  document.querySelectorAll('input[name="fCat"]').forEach(r => r.checked = r.value === category);
  // Update title
  const titles = { hombre:'Colección Hombre', mujer:'Colección Mujer', ninos:'Colección Niños' };
  const subs = { camisas:'Camisas & Tops', pantalones:'Pantalones', vestidos:'Vestidos', blusas:'Blusas', zapatos:'Calzado', accesorios:'Accesorios', bolsos:'Bolsos & Carteras', ropa:'Ropa Infantil', juguetes:'Juguetes' };
  document.getElementById('catalogTitle').textContent = titles[gender] || 'Catálogo Completo';
  document.getElementById('catalogSubtitle').textContent = subs[category] || 'Todos los productos';
  applyFilters();
}

function filterAll() {
  document.querySelectorAll('input[name="fGen"]').forEach(r => r.checked = r.value === '');
  document.querySelectorAll('input[name="fCat"]').forEach(r => r.checked = r.value === '');
  document.getElementById('catalogTitle').textContent = 'Catálogo Completo';
  document.getElementById('catalogSubtitle').textContent = 'Todos nuestros productos';
  applyFilters();
}

function applyFilters() {
  const gender = document.querySelector('input[name="fGen"]:checked')?.value || '';
  const cat = document.querySelector('input[name="fCat"]:checked')?.value || '';
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  const sort = document.getElementById('sortSelect').value;
  const search = document.getElementById('searchInput').value.toLowerCase();

  let filtered = PRODUCTS.filter(p => {
    if (gender && p.gender !== gender) return false;
    if (cat && p.category !== cat) return false;
    if (p.price > maxPrice) return false;
    if (search && !p.name.toLowerCase().includes(search) && !p.category.includes(search)) return false;
    return true;
  });

  if (sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  else if (sort === 'name') filtered.sort((a,b) => a.name.localeCompare(b.name));
  else if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);

  renderCatalog(filtered);
  showSection('catalog');
}

function resetFilters() {
  document.querySelectorAll('input[name="fGen"]').forEach(r => r.checked = r.value === '');
  document.querySelectorAll('input[name="fCat"]').forEach(r => r.checked = r.value === '');
  document.getElementById('priceRange').value = 300;
  document.getElementById('priceLabel').textContent = '$300';
  document.getElementById('sortSelect').value = 'default';
  document.getElementById('searchInput').value = '';
  document.getElementById('catalogTitle').textContent = 'Catálogo Completo';
  document.getElementById('catalogSubtitle').textContent = 'Todos nuestros productos';
  renderCatalog(PRODUCTS);
}

function updatePrice(val) {
  document.getElementById('priceLabel').textContent = `$${val}`;
}

function searchProducts() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  if (!q) { renderCatalog(PRODUCTS); return; }
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.includes(q) || p.gender.includes(q)
  );
  showSection('catalog');
  document.getElementById('catalogTitle').textContent = `Resultados para "${q}"`;
  document.getElementById('catalogSubtitle').textContent = `${results.length} productos encontrados`;
  renderCatalog(results);
}

function setView(v) {
  currentView = v;
  document.getElementById('gridViewBtn').classList.toggle('active', v === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', v === 'list');
  const grid = document.getElementById('catalogGrid');
  if (v === 'list') grid.classList.add('list-view');
  else grid.classList.remove('list-view');
}

// ===== CARRITO =====
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  saveCart();
  updateCartUI();
  showToast(`✓ ${product.name} agregado al carrito`);
}

function quickAdd(id) { addToCart(id); }

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); renderCartItems(); }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast('🗑️ Carrito vaciado');
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  if (cart.length === 0) {
    el.innerHTML = `<div class="cart-empty"><span style="font-size:48px">🛍️</span><p>Tu carrito está vacío</p></div>`;
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</p>
        <div class="cart-item-qty">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
    </div>`).join('');
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  cartOpen = !cartOpen;
  if (cartOpen) {
    drawer.classList.remove('hidden');
    overlay.classList.remove('hidden');
    setTimeout(() => drawer.classList.add('open'), 10);
    renderCartItems();
  } else {
    drawer.classList.remove('open');
    overlay.classList.add('hidden');
    setTimeout(() => drawer.classList.add('hidden'), 350);
  }
}

function checkout() {
  if (!user) { toggleCart(); openLogin(); showToast('Inicia sesión para continuar'); return; }
  if (cart.length === 0) { showToast('Tu carrito está vacío'); return; }
  showToast('🎉 ¡Pedido procesado con éxito! Gracias ' + user.name);
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  toggleCart();
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    btn.textContent = '🤍';
    showToast('Eliminado de favoritos');
  } else {
    wishlist.push(id);
    btn.textContent = '❤️';
    showToast('❤️ Agregado a favoritos');
  }
  localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
}

function viewProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  showToast(`👁 ${p.name} — $${p.price}`);
}

// ===== LOGIN =====
function toggleLogin() {
  if (user) {
    if (confirm(`¿Cerrar sesión, ${user.name}?`)) {
      user = null;
      localStorage.removeItem('luxe_user');
      updateUserUI();
      showToast('👋 Sesión cerrada');
    }
  } else {
    openLogin();
  }
}

function openLogin() {
  document.getElementById('loginModal').classList.remove('hidden');
}

function closeLogin() {
  document.getElementById('loginModal').classList.add('hidden');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', (i === 0) === (tab === 'login')));
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  if (!email || !pass) { showToast('⚠️ Completa todos los campos'); return; }
  // Simulated login
  const stored = JSON.parse(localStorage.getItem('luxe_users') || '[]');
  const found = stored.find(u => u.email === email && u.pass === pass);
  if (found) {
    user = { name: found.name, email: found.email };
  } else {
    // Demo fallback
    user = { name: email.split('@')[0], email };
  }
  localStorage.setItem('luxe_user', JSON.stringify(user));
  updateUserUI();
  closeLogin();
  showToast(`¡Bienvenido, ${user.name}! 👋`);
}

function handleRegister() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const pass = document.getElementById('regPass').value;
  if (!name || !email || !pass) { showToast('⚠️ Completa todos los campos'); return; }
  if (pass.length < 6) { showToast('⚠️ La contraseña debe tener al menos 6 caracteres'); return; }
  const users = JSON.parse(localStorage.getItem('luxe_users') || '[]');
  if (users.find(u => u.email === email)) { showToast('⚠️ Este correo ya está registrado'); return; }
  users.push({ name, email, pass });
  localStorage.setItem('luxe_users', JSON.stringify(users));
  user = { name, email };
  localStorage.setItem('luxe_user', JSON.stringify(user));
  updateUserUI();
  closeLogin();
  showToast(`🎉 Cuenta creada. ¡Bienvenido, ${name}!`);
}

function updateUserUI() {
  const btn = document.getElementById('userLabel');
  if (user) btn.textContent = user.name.split(' ')[0];
  else btn.textContent = 'Entrar';
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.add('hidden'), 3000);
}

// ===== MODAL CLICK OUTSIDE =====
document.getElementById('loginModal').addEventListener('click', function(e) {
  if (e.target === this) closeLogin();
});

// ===== HERO AUTO SLIDE (visual only) =====
const dots = document.querySelectorAll('.dot');
const emojis = ['👗','👔','🎒'];
let currentDot = 0;
setInterval(() => {
  dots[currentDot].classList.remove('active');
  currentDot = (currentDot + 1) % dots.length;
  dots[currentDot].classList.add('active');
  const shape = document.querySelector('.mannequin');
  if (shape) shape.textContent = emojis[currentDot];
}, 3500);