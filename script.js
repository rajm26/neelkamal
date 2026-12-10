const PRODUCTS = [
  {
    id: 'plate-royal-floral',
    name: 'Jaipur Floral Wall Plate',
    category: 'plate',
    price: 1299,
    img: 'plate-floral.jpg',
    alt: 'Hand-painted Jaipur Blue Pottery floral ceramic plate',
    desc: '10-inch hand-painted decorative & serving plate with cobalt arabesque.'
  },
  {
    id: 'vase-mughal-neck',
    name: 'Mughal Garden Vase',
    category: 'vase',
    price: 1799,
    img: 'vase-jaipur.jpg',
    alt: 'Handcrafted Jaipur Blue Pottery ceramic flower vase',
    desc: '11-inch glazed ceramic vase crafted from traditional quartz stone dough.'
  },
  {
    id: 'bowl-turquoise-rim',
    name: 'Turquoise Lotus Bowl',
    category: 'bowl',
    price: 899,
    img: 'bowl-turquoise.jpg',
    alt: 'Handmade Jaipur Blue Pottery turquoise and cobalt ceramic bowl',
    desc: 'Deep serving bowl with lead-free turquoise glaze and floral border.'
  },
  {
    id: 'tile-heritage-set',
    name: 'Heritage Wall Tiles (Set of 4)',
    category: 'tile',
    price: 1499,
    img: 'tiles-set.jpg',
    alt: 'Set of four hand-painted Jaipur Blue Pottery ceramic wall tiles',
    desc: 'Four 6x6 inch hand-painted tiles in cobalt, turquoise, and marigold.'
  },
  {
    id: 'plate-mandala-mini',
    name: 'Cobalt Mandala Quarter Plate',
    category: 'plate',
    price: 749,
    img: 'plate-floral.jpg',
    alt: 'Cobalt mandala quarter plate in Jaipur Blue Pottery style',
    desc: 'Compact 7-inch accent plate ideal for table styling or wall display.'
  },
  {
    id: 'vase-atelier-pair',
    name: 'Atelier Table Vase',
    category: 'vase',
    price: 1450,
    img: 'vase-jaipur.jpg',
    alt: 'Artisanal Jaipur Blue Pottery table vase',
    desc: 'Classic narrow-neck silhouette painted by third-generation Jaipur artisans.'
  }
];

let cart = loadCart();
let currentCategory = 'all';
let toastTimer = null;

function loadCart() {
  try {
    const saved = localStorage.getItem('neel_kamal_cart');
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem('neel_kamal_cart', JSON.stringify(cart));
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderProducts(category) {
  currentCategory = category;
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const list = category === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(item => item.category === category);

  grid.innerHTML = list.map(item => `
    <article class="card">
      <img src="${item.img}" alt="${item.alt}">
      <div class="card-body">
        <h3>${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <p class="price">&#8377;${item.price.toLocaleString('en-IN')}</p>
        <button type="button" class="btn btn-primary add-cart-btn" data-id="${item.id}">Add to Cart</button>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  const listEl = document.getElementById('cartItems');
  const emptyMsg = document.getElementById('cartEmptyMsg');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');

  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  let totalItems = 0;
  let totalCost = 0;

  listEl.innerHTML = entries.map(([id, qty]) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return '';
    totalItems += qty;
    totalCost += product.price * qty;
    return `
      <li class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-title">${product.name}</div>
          <div class="cart-item-price">&#8377;${product.price.toLocaleString('en-IN')} &times; ${qty}</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="dec" data-id="${id}" aria-label="Decrease quantity">-</button>
          <span>${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>
      </li>
    `;
  }).join('');

  emptyMsg.style.display = entries.length ? 'none' : 'block';
  countEl.textContent = String(totalItems);
  totalEl.textContent = totalCost.toLocaleString('en-IN');
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function updateQty(id, delta) {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) {
    delete cart[id];
  } else {
    cart[id] = next;
  }
  saveCart();
  renderCart();
}

function setCartOpen(isOpen) {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  drawer.classList.toggle('open', isOpen);
  backdrop.classList.toggle('show', isOpen);
  drawer.setAttribute('aria-hidden', String(!isOpen));
}

function openBookingModal(workshopLabel) {
  const modal = document.getElementById('bookModal');
  const labelEl = document.getElementById('modalWorkshopName');
  const statusEl = document.getElementById('bookingStatus');
  labelEl.textContent = workshopLabel;
  statusEl.textContent = '';
  statusEl.className = 'form-feedback';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeBookingModal() {
  const modal = document.getElementById('bookModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  renderCart();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Category filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.category);
    });
  });

  // Product grid Add to Cart delegation
  document.getElementById('productsGrid').addEventListener('click', e => {
    const btn = e.target.closest('.add-cart-btn');
    if (btn) addToCart(btn.dataset.id);
  });

  // Cart drawer controls
  document.getElementById('cartToggleBtn').addEventListener('click', () => setCartOpen(true));
  document.getElementById('closeCartBtn').addEventListener('click', () => setCartOpen(false));
  document.getElementById('cartBackdrop').addEventListener('click', () => setCartOpen(false));

  document.getElementById('cartItems').addEventListener('click', e => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    updateQty(btn.dataset.id, btn.dataset.action === 'inc' ? 1 : -1);
  });

  // Checkout validation
  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const orderMsg = document.getElementById('orderMsg');
    const name = document.getElementById('cName').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const addr = document.getElementById('cAdd').value.trim();
    const hasItems = Object.values(cart).some(q => q > 0);

    if (!hasItems) {
      orderMsg.textContent = 'Your cart is empty. Please add an item first.';
      orderMsg.className = 'form-feedback err';
      return;
    }
    if (!name || phone.replace(/\D/g, '').length < 10 || !addr) {
      orderMsg.textContent = 'Please enter your name, a 10-digit phone number, and delivery address.';
      orderMsg.className = 'form-feedback err';
      return;
    }

    cart = {};
    saveCart();
    renderCart();
    e.target.reset();
    orderMsg.textContent = `Order confirmed for ${name}! We will share tracking details on ${phone}.`;
    orderMsg.className = 'form-feedback ok';
    showToast('Order placed successfully!');
  });

  // Workshop modal
  document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.workshop));
  });
  document.getElementById('closeModalBtn').addEventListener('click', closeBookingModal);
  document.getElementById('bookModal').addEventListener('click', e => {
    if (e.target.id === 'bookModal') closeBookingModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeBookingModal();
      setCartOpen(false);
    }
  });

  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('bName').value.trim();
    const phone = document.getElementById('bPhone').value.trim();
    const date = document.getElementById('bDate').value;
    const status = document.getElementById('bookingStatus');

    if (!name || phone.replace(/\D/g, '').length < 10 || !date) {
      status.textContent = 'Please fill in your name, 10-digit WhatsApp number, and preferred date.';
      status.className = 'form-feedback err';
      return;
    }

    status.textContent = `Workshop reserved for ${name} on ${date}. Studio details will arrive on WhatsApp.`;
    status.className = 'form-feedback ok';
    e.target.reset();
    showToast('Workshop booking confirmed!');
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg = document.getElementById('contactMsg').value.trim();
    const status = document.getElementById('contactStatus');

    if (!name || !email.includes('@') || !msg) {
      status.textContent = 'Please provide your name, a valid email, and your message.';
      status.className = 'form-feedback err';
      return;
    }

    status.textContent = `Thank you, ${name}! Our Jaipur studio team will reply to ${email} shortly.`;
    status.className = 'form-feedback ok';
    e.target.reset();
    showToast('Message sent!');
  });
});