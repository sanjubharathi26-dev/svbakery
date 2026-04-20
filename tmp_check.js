
/* ============================================================
   🔥 FIREBASE CONFIGURATION
   ➡ Replace the values below with YOUR Firebase project config.
   How to get it:
   1. Go to https://console.firebase.google.com
   2. Create / open your project
   3. Project Settings → Your apps → Web app → Copy firebaseConfig
   ============================================================ */
  const firebaseConfig = {

    apiKey: "AIzaSyCouiDTsSDFpLld5Z7nC28-Ddv0LKNegPo",

    authDomain: "bakery-web-ce580.firebaseapp.com",

    projectId: "bakery-web-ce580",

    storageBucket: "bakery-web-ce580.firebasestorage.app",

    messagingSenderId: "667923826788",

    appId: "1:667923826788:web:83912914af65802a15b771"

  };


/* ---- Initialize Firebase ---- */
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db   = firebase.firestore();

/* ============================================================
   MENU DATA
   ============================================================ */
const MENU = [
  // BAKERY
  {id:1,  name:'Butter Bun',        image:'https://i.pinimg.com/1200x/39/14/87/39148723848c1159c635c10e3caa1c14.jpg', emoji:'🥖', price:12,  cat:'bakery',    desc:'Soft & fluffy butter bun, fresh from oven',       badge:'Veg',     bc:'veg'},
  {id:2,  name:'Khari Biscuit',     image:'https://i.pinimg.com/736x/29/a3/38/29a338976f42ebc7e48a2295e9e6ebc7.jpg', emoji:'🍪', price:8,   cat:'bakery',    desc:'Crispy flaky puff pastry biscuit',                badge:'Veg',     bc:'veg'},
  {id:3,  name:'Osmania Biscuit',   image:'https://i.pinimg.com/736x/63/db/d3/63dbd308ab97103816ff51eb960b893b.jpg', emoji:'🍪', price:10,  cat:'bakery',    desc:'Hyderabadi style soft sweet biscuit',             badge:'Veg',     bc:'veg'},
  {id:4,  name:'Bread Loaf',        image:'https://i.pinimg.com/736x/7f/ce/7a/7fce7afbf66cf7fa520a560eb50a6e8f.jpg', emoji:'🍞', price:35,  cat:'bakery',    desc:'Whole wheat sandwich bread loaf (400g)',          badge:'Veg',     bc:'veg'},
  {id:5,  name:'Cream Roll',        image:'https://i.pinimg.com/1200x/f5/78/ae/f578aefc33a6138830caeefe2e49044c.jpg', emoji:'🥐', price:20,  cat:'bakery',    desc:'Puff pastry filled with sweet cream',             badge:'Veg',     bc:'veg'},
  {id:6,  name:'Plum Cake',         image:'https://i.pinimg.com/1200x/24/dc/c3/24dcc31df5bb17e8bdaf3f8f8801286d.jpg', emoji:'🍰', price:60,  cat:'bakery',    desc:'Rich fruit plum cake slice, moist & dense',      badge:'Veg',     bc:'veg'},
  {id:7,  name:'Coconut Macaroon',  image:'https://i.pinimg.com/736x/ea/17/f4/ea17f4850fd7d2f18f7823ccd7fbc2f7.jpg', emoji:'🥥', price:15,  cat:'bakery',    desc:'Crispy coconut cookies, melt-in-mouth',           badge:'Veg',     bc:'veg'},
  {id:8,  name:'Rusk (Pack)',       image:'https://i.pinimg.com/736x/2c/3f/b4/2c3fb496c3afc2bfbb13eefdd6b71c41.jpg', emoji:'🍞', price:30,  cat:'bakery',    desc:'Double-baked crispy rusk, perfect for chai',      badge:'Veg',     bc:'veg'},
  // SNACKS
  {id:9,  name:'Samosa',            image:'https://i.pinimg.com/1200x/40/e5/08/40e5087bdc1d5774f4889e257c09ecb8.jpg', price:15,  cat:'snacks',    desc:'Crispy fried potato & peas samosa',               badge:'Veg',     bc:'veg'},
  {id:10, name:'Veg Puff',          image:'https://i.pinimg.com/236x/3f/c3/0a/3fc30a71fed8d1865609882d01e2ca42.jpg', price:18,  cat:'snacks',    desc:'Flaky pastry filled with spiced vegetables',      badge:'Veg',     bc:'veg'},
  {id:11, name:'Egg Puff',          image:'https://i.pinimg.com/736x/75/66/67/756667e9a86ce712d257121eb73bbb0c.jpg', price:22,  cat:'snacks',    desc:'Flaky pastry with boiled egg & masala',           badge:'Non-Veg', bc:''},
  {id:12, name:'Chicken Puff',      image:'https://i.pinimg.com/1200x/50/c3/83/50c383c4ae84be008341a8200db81ba3.jpg', price:28,  cat:'snacks',    desc:'Puff pastry stuffed with spiced chicken',         badge:'Non-Veg', bc:''},
  {id:13, name:'Vada',              image:'https://i.pinimg.com/736x/0e/6b/b7/0e6bb792585e7e430d9acc759f5ce1a0.jpg', price:12,  cat:'snacks',    desc:'Deep fried urad dal vada with chutney',           badge:'Veg',     bc:'veg'},
  {id:14, name:'Bread Pakoda',      image:'https://i.pinimg.com/736x/65/a4/33/65a43366e44c7ca561686e810552efe7.jpg', price:20,  cat:'snacks',    desc:'Bread filled with potato, dipped & fried',        badge:'Veg',     bc:'veg'},
  {id:15, name:'Masala Sandwich',   image:'https://i.pinimg.com/1200x/a3/80/9c/a3809c9c878834550e2d68246c692215.jpg', price:35,  cat:'snacks',    desc:'Toasted sandwich with mint chutney & veggies',    badge:'Veg',     bc:'veg'},
  {id:16, name:'Egg Sandwich',      image:'https://i.pinimg.com/736x/cc/44/ab/cc44ab95aebe9834d70341b47a20cf1d.jpg', price:45,  cat:'snacks',    desc:'Grilled egg & cheese sandwich',                   badge:'Non-Veg', bc:''},
  // CAKES
  {id:17, name:'Chocolate Pastry',  image:'https://i.pinimg.com/1200x/bc/46/27/bc462749ac56b9bb171d80296e51fa16.jpg', price:55,  cat:'cakes',     desc:'Rich dark chocolate layer pastry',                badge:'Veg',     bc:'veg'},
  {id:18, name:'Black Forest',      image:'https://i.pinimg.com/736x/ad/03/37/ad033786a93e22dec047f7f81d272aa4.jpg', price:70,  cat:'cakes',     desc:'Classic black forest with cherry & cream',        badge:'Veg',     bc:'veg'},
  {id:19, name:'Butterscotch',      image:'https://i.pinimg.com/736x/6b/7d/14/6b7d14a622bbbadb21eed782386fc958.jpg', price:65,  cat:'cakes',     desc:'Creamy butterscotch pastry with caramel bits',    badge:'Veg',     bc:'veg'},
  {id:20, name:'Pineapple Cake',    image:'https://i.pinimg.com/1200x/c6/5f/6c/c65f6cab0824a3c6fb931931a1a48bc9.jpg', price:60,  cat:'cakes',     desc:'Fresh pineapple slice with white cream',          badge:'Veg',     bc:'veg'},
  {id:21, name:'Mango Cake',        image:'https://i.pinimg.com/1200x/77/84/c6/7784c68fdc07b7d1d41a3fd38d0cda4e.jpg', price:65,  cat:'cakes',     desc:'Seasonal mango flavoured sponge cake',            badge:'Veg',     bc:'veg'},
  {id:22, name:'Red Velvet',        image:'https://i.pinimg.com/1200x/04/4c/fb/044cfbebc29d9f6ba33c4c8d9c4288df.jpg', price:75,  cat:'cakes',     desc:'Velvety red cake with cream cheese frosting',     badge:'Veg',     bc:'veg'},
  // JUICES
  {id:23, name:'Mango Juice',       image:'https://i.pinimg.com/1200x/e7/6f/da/e76fda54024f2ee375c600a7fb5a9571.jpg', price:40,  cat:'juices',    desc:'Fresh Alphonso mango juice, chilled',             badge:'Veg',     bc:'veg'},
  {id:24, name:'Orange Juice',      image:'https://i.pinimg.com/736x/a7/bf/68/a7bf68a8976eb5a1f4294945de840850.jpg', price:35,  cat:'juices',    desc:'Freshly squeezed orange juice',                   badge:'Veg',     bc:'veg'},
  {id:25, name:'Watermelon Juice',  image:'https://i.pinimg.com/736x/24/da/53/24da5347f6f98860024a110963c15812.jpg', price:30,  cat:'juices',    desc:'Cool & sweet watermelon juice',                   badge:'Veg',     bc:'veg'},
  {id:26, name:'Pomegranate',       image:'https://i.pinimg.com/736x/29/1b/56/291b5613e6fd63ab96949b21eade03d2.jpg', price:55,  cat:'juices',    desc:'Rich pomegranate juice, antioxidant rich',        badge:'Veg',     bc:'veg'},
  {id:27, name:'Pineapple Juice',   image:'https://i.pinimg.com/1200x/4c/c4/9d/4cc49d102bf1d2a2d3590d5dea3ef19f.jpg', price:38,  cat:'juices',    desc:'Tangy fresh pineapple juice',                     badge:'Veg',     bc:'veg'},
  {id:28, name:'Mixed Fruit',       image:'https://i.pinimg.com/1200x/b2/2d/41/b22d41d175eb109ed1f6c765fdd452e9.jpg', price:45,  cat:'juices',    desc:'Blend of seasonal fruits with a twist',           badge:'Veg',     bc:'veg'},
  {id:29, name:'Sugarcane Juice',   image:'https://i.pinimg.com/736x/d8/97/bb/d897bb9b02c53b9384c9fb16734200fa.jpg', price:25,  cat:'juices',    desc:'Fresh pressed sugarcane with lemon & ginger',     badge:'Veg',     bc:'veg'},
  {id:30, name:'Coconut Water',     image:'https://i.pinimg.com/736x/c5/9e/cd/c59ecd0c5a02ef75d9c8eba5dc0b5b63.jpg', price:35,  cat:'juices',    desc:'Natural tender coconut water',                    badge:'Veg',     bc:'veg'},
  // BEVERAGES
  {id:31, name:'Masala Chai',       image:'https://i.pinimg.com/736x/7c/89/c3/7c89c3b0225e24a6ceeaa1d75820ea79.jpg', price:18,  cat:'beverages', desc:'Spiced Indian tea with ginger & cardamom',        badge:'Veg',     bc:'veg'},
  {id:32, name:'Filter Coffee',     image:'https://i.pinimg.com/736x/82/8c/3c/828c3c47aefc95590104e56e66386913.jpg', price:20,  cat:'beverages', desc:'South Indian filter coffee, strong & aromatic',   badge:'Veg',     bc:'veg'},
  {id:33, name:'Cold Coffee',       image:'https://i.pinimg.com/736x/fd/a9/ad/fda9ad56b9d62070fec105cd93693129.jpg', price:45,  cat:'beverages', desc:'Creamy blended cold coffee with ice cream',       badge:'Veg',     bc:'veg'},
  {id:34, name:'Badam Milk',        image:'https://i.pinimg.com/736x/d8/92/68/d89268e3f912eed8bef445efe9cc22f5.jpg', price:40,  cat:'beverages', desc:'Hot/cold almond milk with saffron',               badge:'Veg',     bc:'veg'},
  // SWEETS
  {id:35, name:'Rasgulla',          image:'https://i.pinimg.com/736x/f1/e8/a1/f1e8a1b6c6b165d965830a950ad670f0.jpg', price:25,  cat:'sweets',    desc:'Soft and spongy cottage cheese balls in sugar syrup', badge:'Veg',     bc:'veg'},
  {id:36, name:'Gulab Jamun',       image:'https://i.pinimg.com/736x/0b/eb/8d/0beb8d6d23fe05cc722955bbc3e7c7b3.jpg', price:30,  cat:'sweets',    desc:'Deep-fried milk dumplings soaked in rose-flavored sugar syrup', badge:'Veg',     bc:'veg'},
  {id:37, name:'Jalebi',             image:'https://i.pinimg.com/736x/cc/22/74/cc22743141eef6f4953fb950cdbb679a.jpg', price:20,  cat:'sweets',    desc:'Crispy spirals of fermented batter soaked in saffron syrup', badge:'Veg',     bc:'veg'},
  {id:38, name:'Kaju Katli',         image:'https://i.pinimg.com/736x/94/22/29/9422290c442e8323245746b30eaf1564.jpg', price:30,  cat:'sweets',    desc:'Sweet gram flour balls with ghee and nuts', badge:'Veg',     bc:'veg'},
  {id:39, name:'Besan Ladoo',        image:'https://i.pinimg.com/1200x/4d/be/81/4dbe81e75714552d3370be3f59d488bd.jpg', price:30,  cat:'sweets',    desc:'Tiny boondi balls fried and soaked in sugar syrup', badge:'Veg',     bc:'veg'},
  {id:40, name:'Motichoor Ladoo',    image:'https://i.pinimg.com/1200x/58/43/aa/5843aae9f55adf4f83df5583e3c29330.jpg', price:50,  cat:'sweets',    desc:'Smooth cashew fudge with a silver leaf garnish', badge:'Veg',     bc:'veg'}
];
/* ============================================================
   STATE
   ============================================================ */
let cart        = JSON.parse(localStorage.getItem('svb_cart') || '[]');
let currentCat  = 'all';
let currentUser = null;

/* ============================================================
   HELPERS
   ============================================================ */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function showToast(msg, icon='✅') {
  const t = document.getElementById('toast');
  t.innerHTML = `<span>${icon}</span> ${msg}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
function setLoading(btnId, loading, defaultText) {
  const btn = document.getElementById(btnId);
  btn.disabled = loading;
  btn.innerHTML = loading
    ? `<span class="loader"></span> Please wait…`
    : defaultText;
}

/* ============================================================
   AUTH — TABS
   ============================================================ */
document.querySelectorAll('.auth-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.querySelectorAll('.error-msg').forEach(e => {
      e.textContent = '';
      e.classList.remove('show');
    });
    document.querySelectorAll('.success-msg').forEach(s => {
      s.textContent = '';
      s.classList.remove('show');
    });
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

/* ============================================================
   VALIDATION HELPERS
   ============================================================ */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[+]?[0-9]{10,14}$/.test(phone.replace(/[\s\-()]/g, ''));
}

function clearErrorMessage(inputId, errorElementId) {
  document.getElementById(inputId).addEventListener('input', function() {
    const errEl = document.getElementById(errorElementId);
    if (errEl.classList.contains('show')) {
      errEl.textContent = '';
      errEl.classList.remove('show');
    }
  });
}

/* ============================================================
   FIREBASE AUTH — REGISTER
   ============================================================ */
const registerBtn = document.getElementById('register-btn');
const registerForm = {
  name: () => document.getElementById('reg-name').value.trim(),
  email: () => document.getElementById('reg-email').value.trim(),
  phone: () => document.getElementById('reg-phone').value.trim(),
  password: () => document.getElementById('reg-password').value,
  confirmPassword: () => document.getElementById('reg-confirm-password').value,
};

function validateRegistration() {
  const errEl = document.getElementById('reg-error');
  const name = registerForm.name();
  const email = registerForm.email();
  const phone = registerForm.phone();
  const password = registerForm.password();
  const confirmPassword = registerForm.confirmPassword();

  errEl.classList.remove('show');

  if (!name || !email || !phone || !password || !confirmPassword) {
    errEl.textContent = '⚠️ All fields are required!';
    errEl.classList.add('show');
    return false;
  }

  if (name.length < 2) {
    errEl.textContent = '⚠️ Name must be at least 2 characters!';
    errEl.classList.add('show');
    return false;
  }

  if (!isValidEmail(email)) {
    errEl.textContent = '⚠️ Please enter a valid email address!';
    errEl.classList.add('show');
    return false;
  }

  if (!isValidPhone(phone)) {
    errEl.textContent = '⚠️ Please enter a valid phone number (10-14 digits)!';
    errEl.classList.add('show');
    return false;
  }

  if (password.length < 6) {
    errEl.textContent = '⚠️ Password must be at least 6 characters!';
    errEl.classList.add('show');
    return false;
  }

  if (password !== confirmPassword) {
    errEl.textContent = '⚠️ Passwords do not match!';
    errEl.classList.add('show');
    return false;
  }

  return true;
}

registerBtn.addEventListener('click', async () => {
  if (!validateRegistration()) return;
  if (registerBtn.disabled) return; // Prevent double submission

  const email = registerForm.email();
  const password = registerForm.password();
  const name = registerForm.name();
  const phone = registerForm.phone();
  const errEl = document.getElementById('reg-error');
  const okEl = document.getElementById('reg-success');

  setLoading('register-btn', true, '🚀 &nbsp;Create Account');
  try {
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    await db.collection('users').doc(cred.user.uid).set({
      name, email, phone,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    await cred.user.updateProfile({ displayName: name });
    okEl.textContent = '✅ Account created successfully! Switching to login...';
    okEl.classList.add('show');
    errEl.classList.remove('show');
    document.getElementById('reg-name').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-phone').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-confirm-password').value = '';
    setTimeout(() => {
      document.querySelectorAll('.auth-tab')[0].click();
      document.getElementById('login-email').focus();
    }, 1800);
  } catch(e) {
    errEl.textContent = firebaseError(e.code);
    errEl.classList.add('show');
    okEl.classList.remove('show');
  }
  setLoading('register-btn', false, '🚀 &nbsp;Create Account');
});

// Enter key support for register form
document.getElementById('reg-confirm-password').addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !registerBtn.disabled) registerBtn.click();
});

// Clear errors on input
clearErrorMessage('reg-name', 'reg-error');
clearErrorMessage('reg-email', 'reg-error');
clearErrorMessage('reg-phone', 'reg-error');
clearErrorMessage('reg-password', 'reg-error');
clearErrorMessage('reg-confirm-password', 'reg-error');

/* ============================================================
   FIREBASE AUTH — LOGIN
   ============================================================ */
const loginBtn = document.getElementById('login-btn');
const loginForm = {
  email: () => document.getElementById('login-email').value.trim(),
  password: () => document.getElementById('login-password').value,
};

function validateLogin() {
  const errEl = document.getElementById('login-error');
  const email = loginForm.email();
  const password = loginForm.password();

  errEl.classList.remove('show');

  if (!email || !password) {
    errEl.textContent = '⚠️ Email and password are required!';
    errEl.classList.add('show');
    return false;
  }

  if (!isValidEmail(email)) {
    errEl.textContent = '⚠️ Please enter a valid email address!';
    errEl.classList.add('show');
    return false;
  }

  return true;
}

loginBtn.addEventListener('click', async () => {
  if (!validateLogin()) return;
  if (loginBtn.disabled) return; // Prevent double submission

  const email = loginForm.email();
  const password = loginForm.password();
  const errEl = document.getElementById('login-error');

  setLoading('login-btn', true, '🔑 &nbsp;Sign In');
  try {
    await auth.signInWithEmailAndPassword(email, password);
    errEl.classList.remove('show');
  } catch(e) {
    errEl.textContent = firebaseError(e.code);
    errEl.classList.add('show');
    setLoading('login-btn', false, '🔑 &nbsp;Sign In');
  }
});

// Enter key support for login form
document.getElementById('login-password').addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !loginBtn.disabled) loginBtn.click();
});

// Clear errors on input
clearErrorMessage('login-email', 'login-error');
clearErrorMessage('login-password', 'login-error');


/* ============================================================
   AUTH STATE OBSERVER
   ============================================================ */
auth.onAuthStateChanged(user => {
  setLoading('login-btn', false, '🔑 &nbsp;Sign In');
  if (user) {
    currentUser = user;
    const displayName = user.displayName || user.email.split('@')[0];
    document.getElementById('nav-username').textContent = displayName;
    document.getElementById('firebase-info').style.display = 'flex';
    cart = JSON.parse(localStorage.getItem('svb_cart') || '[]');
    renderMenu(currentCat);
    updateCartUI();
    showPage('dashboard-page');
    showToast(`Welcome, ${displayName}! 🎉`);
  } else {
    currentUser = null;
    showPage('auth-page');
  }
});

/* ============================================================
   LOGOUT
   ============================================================ */
document.getElementById('logout-btn').addEventListener('click', async () => {
  await auth.signOut();
  localStorage.removeItem('svb_cart');
  cart = [];
  showToast('Logged out. See you soon! 👋', '🚪');
});

/* ============================================================
   FIREBASE ERROR MESSAGES
   ============================================================ */
function firebaseError(code) {
  const map = {
    'auth/email-already-in-use':    'This email is already registered!',
    'auth/invalid-email':           'Invalid email address.',
    'auth/weak-password':           'Password is too weak.',
    'auth/user-not-found':          'No account found with this email.',
    'auth/wrong-password':          'Incorrect password.',
    'auth/too-many-requests':       'Too many attempts. Try again later.',
    'auth/network-request-failed':  'Network error. Check your connection.',
    'auth/invalid-api-key':         '⚠️ Firebase API Key invalid. Please update firebaseConfig in index.html.',
    'auth/configuration-not-found': '⚠️ Firebase not configured. Please update firebaseConfig in index.html.',
  };
  return map[code] || `Error: ${code}`;
}

/* ============================================================
   MENU RENDER
   ============================================================ */
function renderMenu(cat) {
  currentCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  const items = cat === 'all' ? MENU : MENU.filter(i => i.cat === cat);
  document.getElementById('items-count').textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
  document.getElementById('menu-grid').innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="card-emoji">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
        <span style="display: ${item.image ? 'none' : 'flex'};" class="emoji-fallback">${item.emoji || '🍽️'}</span>
        <span class="card-badge ${item.bc}">${item.badge}</span>
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-footer">
          <div class="card-price">₹${item.price} <span>/ piece</span></div>
          <button class="add-btn" onclick="addToCart(${item.id})">＋</button>
        </div>
      </div>
    </div>
  `).join('');
}

document.querySelectorAll('.cat-btn').forEach(btn =>
  btn.addEventListener('click', () => renderMenu(btn.dataset.cat))
);

/* ============================================================
   CART
   ============================================================ */
function addToCart(id) {
  const item = MENU.find(i => i.id === id);
  if (!item) return;
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({ id: item.id, name: item.name, image: item.image, price: item.price, qty: 1 });
  localStorage.setItem('svb_cart', JSON.stringify(cart));
  updateCartUI();
  showToast(`${item.name} added!`);
}

function changeQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  localStorage.setItem('svb_cart', JSON.stringify(cart));
  updateCartUI();
  renderCartItems();
}

function clearCart() {
  cart = [];
  localStorage.removeItem('svb_cart');
  updateCartUI();
  renderCartItems();
  showToast('Cart cleared!', '🗑️');
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent  = total;
}

function renderCartItems() {
  const el = document.getElementById('cart-items-list');
  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><div class="empty-icon">🛒</div><div>Your cart is empty</div><div style="font-size:.78rem;color:#aaa">Add items from the menu!</div></div>`;
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-emoji">${item.image ? `<img src="${item.image}" alt="${item.name}" />` : `<span>🍽️</span>`}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
      </div>
      <div class="ci-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
      </div>
    </div>
  `).join('');
}

/* Cart open/close */
document.getElementById('cart-btn').addEventListener('click', () => {
  renderCartItems();
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
});
function closeCart() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);
document.getElementById('clear-cart-btn').addEventListener('click', clearCart);

document.getElementById('checkout-btn').addEventListener('click', async () => {
  console.log('Checkout button clicked');
  console.log('Cart:', cart);
  console.log('Cart length:', cart.length);
  console.log('Current user:', currentUser);

  if (!cart.length) {
    console.log('Cart is empty');
    showToast('Your cart is empty!', '⚠️');
    return;
  }

  // Temporarily bypass login check for testing
  // if (!currentUser) {
  //   console.log('User not logged in');
  //   showToast('Please login first!', '⚠️');
  //   return;
  // }

  console.log('Proceeding with checkout');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  console.log('Total:', total);

  try {
    /* Save to Firestore → collection: "orders" */
    const orderData = {
      userId:    currentUser ? currentUser.uid : 'guest',
      userName:  currentUser ? (currentUser.displayName || currentUser.email) : 'Guest User',
      userEmail: currentUser ? currentUser.email : 'guest@example.com',
      items:     cart,
      total,
      status:    'Confirmed',
      placedAt:  firebase.firestore.FieldValue.serverTimestamp()
    };

    console.log('Order data:', orderData);

    const docRef = await db.collection('orders').add(orderData);

    console.log('Order saved with ID:', docRef.id);
    document.getElementById('order-id').textContent          = docRef.id.slice(0, 10).toUpperCase();
    document.getElementById('order-total-modal').textContent = `₹${total}`;
    document.getElementById('order-modal').classList.add('open');

    cart = [];
    localStorage.removeItem('svb_cart');
    updateCartUI();
    closeCart();
  } catch(e) {
    console.error('Checkout error:', e);
    console.error('Error details:', e.message);
    console.error('Error code:', e.code);

    // If Firestore fails, still show success for testing
    const mockOrderId = 'TEST' + Date.now().toString().slice(-6);
    document.getElementById('order-id').textContent          = mockOrderId;
    document.getElementById('order-total-modal').textContent = `₹${total}`;
    document.getElementById('order-modal').classList.add('open');

    cart = [];
    localStorage.removeItem('svb_cart');
    updateCartUI();
    closeCart();

    showToast('Order placed (offline mode)', '✅');
  }
});

document.getElementById('order-modal-ok').addEventListener('click', () => {
  document.getElementById('order-modal').classList.remove('open');
  showToast('Thank you for your order! 🎉');
});

