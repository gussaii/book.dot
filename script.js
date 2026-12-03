const CART_KEY = 'bookdot_cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}


function getBookImage(id) {

  if (['4', '5', '6'].includes(id)) {
    return 'horror.jpg';
    
  }
 
  return 'newyear.jpg';
}


document.addEventListener('click', (e) => {
  if (!e.target.classList.contains('add-btn')) return;
  const card = e.target.closest('[data-book]');
  const book = {
    id: card.dataset.book,
    title: card.dataset.title,
    author: card.dataset.author,
    price: +card.dataset.price,
    qty: 1
  };
  const cart = getCart();
  const found = cart.find(b => b.id === book.id);
  if (found) found.qty++;
  else cart.push(book);
  saveCart(cart);

  e.target.textContent = 'Добавлено ✓';
  setTimeout(() => e.target.textContent = 'Добавить в корзину', 1200);
});


function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(b => b.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.splice(cart.indexOf(item), 1);
  saveCart(cart);
  renderCart();
}
function removeItem(id) {
  saveCart(getCart().filter(b => b.id !== id));
  renderCart();
}

function renderCart() {
  const wrap = document.getElementById('cart-items');
  if (!wrap) return;

  const cart = getCart();
  document.getElementById('cart-count').textContent =
    cart.reduce((s, b) => s + b.qty, 0);

  if (cart.length === 0) {
    wrap.innerHTML = '<p class="empty">Корзина пуста. Загляните в категорию <a href="category.html">«Ужасы»</a> 👻</p>';
  } else {
    wrap.innerHTML = cart.map(b => `
      <div class="cart-item">
        <div class="thumb"><img src="${getBookImage(b.id)}" alt="Обложка"></div>
        <div class="info">
          <h3>${b.title}</h3>
          <div class="author">${b.author}</div>
          <div class="price">${b.price} ₽</div>
        </div>
        <div class="qty">
          <button onclick="changeQty('${b.id}', -1)">−</button>
          <span>${b.qty}</span>
          <button onclick="changeQty('${b.id}', 1)">+</button>
        </div>
        <button class="remove" onclick="removeItem('${b.id}')">Удалить</button>
      </div>
    `).join('');
  }

  const total = cart.reduce((s, b) => s + b.price * b.qty, 0);
  document.getElementById('cart-total').textContent = total + ' ₽';
}


function checkout() {
  const cart = getCart();
  if (cart.length === 0) {
    alert('Корзина пуста — сначала добавьте книги.');
    return;
  }
  alert('Заказ оформлен! Курьер скоро будет у вас 📦');
  saveCart([]);
  renderCart();
}


const searchInput = document.querySelector('.search input');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('[data-book]').forEach(el => {
      const text = (el.dataset.title + ' ' + el.dataset.author).toLowerCase();
      el.style.display = text.includes(q) ? '' : 'none';
    });
  });
}

renderCart();


