/* cart.js
   Рендерит корзину, управление количеством, удаление.
   Отправка заказа: интеграция с Google Forms (см. инструкции).
*/

const STORAGE_KEY = "noutbor_cart_v1";
const PRODUCTS = {
  /* Словарь товаров должен совпадать с main.js — замените/синхронизируйте при правках */
  "p01": { id:"p01", name:"Acer Swift 3", price:4990000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p02": { id:"p02", name:"Dell Inspiron 15", price:5590000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p03": { id:"p03", name:"HP Pavilion", price:4290000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p04": { id:"p04", name:"Lenovo IdeaPad", price:3890000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p05": { id:"p05", name:"ASUS ZenBook", price:6290000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p06": { id:"p06", name:"MacBook Air M1", price:9990000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p07": { id:"p07", name:"MSI GF63", price:7490000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p08": { id:"p08", name:"Huawei MateBook", price:4890000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p09": { id:"p09", name:"Razer Blade", price:15990000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p10": { id:"p10", name:"Toshiba Tecra", price:3190000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p11": { id:"p11", name:"Samsung Galaxy Book", price:5590000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" },
  "p12": { id:"p12", name:"Google Pixelbook", price:6990000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d85a4e8c8e4a1d7b8f1d320a6f1f3c5" }
};

function formatPrice(num){
  return new Intl.NumberFormat('ru-RU').format(num) + " сум";
}
function getCart(){ return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
function saveCart(cart){ localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); updateHeaderCount(); }

function updateHeaderCount(){
  const cart = getCart();
  const totalCount = Object.values(cart).reduce((s, q)=> s+q, 0);
  const el = document.getElementById('cartCountHeader');
  if(el) el.textContent = totalCount;
  const el2 = document.getElementById('cartCount');
  if(el2) el2.textContent = totalCount;
}

function renderCart(){
  const cart = getCart();
  const keys = Object.keys(cart);
  const list = document.getElementById('cartList');
  const empty = document.getElementById('cartEmpty');
  const summary = document.getElementById('cartSummary');

  list.innerHTML = '';
  if(keys.length === 0){
    empty.hidden = false;
    summary.hidden = true;
    return;
  }
  empty.hidden = true;
  summary.hidden = false;

  let total = 0;
  keys.forEach(id => {
    const qty = cart[id];
    const p = PRODUCTS[id];
    if(!p) return;
    const row = document.createElement('div');
    row.className = 'cart-item';
    const subtotal = p.price * qty;
    total += subtotal;
    row.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <div class="meta">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${p.name}</strong>
          <button class="remove-btn" data-id="${id}">Удалить</button>
        </div>
        <div class="muted">${formatPrice(p.price)} за шт.</div>
      </div>
      <div style="text-align:right;">
        <div class="qty-control">
          <button class="qty-decr" data-id="${id}">−</button>
          <div style="min-width:36px;text-align:center;">${qty}</div>
          <button class="qty-incr" data-id="${id}">+</button>
        </div>
        <div style="margin-top:8px;font-weight:700;">${formatPrice(subtotal)}</div>
      </div>
    `;
    list.appendChild(row);
  });

  document.getElementById('cartTotal').textContent = formatPrice(total);

  // attach listeners
  list.querySelectorAll('.qty-incr').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.dataset.id;
      const cart = getCart();
      cart[id] = (cart[id]||0) + 1;
      saveCart(cart);
      renderCart();
    });
  });
  list.querySelectorAll('.qty-decr').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.dataset.id;
      const cart = getCart();
      cart[id] = (cart[id]||0) - 1;
      if(cart[id] <= 0) delete cart[id];
      saveCart(cart);
      renderCart();
    });
  });
  list.querySelectorAll('.remove-btn').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.dataset.id;
      const cart = getCart();
      delete cart[id];
      saveCart(cart);
      renderCart();
    });
  });

  updateHeaderCount();
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('yearFooter').textContent = new Date().getFullYear();
  updateHeaderCount();
  renderCart();

  // cart button on header -> index
  const cartBtn = document.getElementById('cartButtonHeader');
  if(cartBtn){
    cartBtn.addEventListener('click', ()=> window.location.href = "cart.html");
  }

  const orderForm = document.getElementById('orderForm');
  orderForm.addEventListener('submit', handleOrderSubmit);
});

/* ========== Order submit logic ========== */

/*
  ВАЖНО:
  - По умолчанию Google Forms имеет action URL вида:
      https://docs.google.com/forms/d/e/FORM_ID/formResponse
    и input name для каждого поля — entry.XXXXXX
  - Ниже примерно показано как отправить данные в Google Forms: замените
    GOOGLE_FORM_ACTION и поля entry.XXXXX на свои.
  - Если у вас нет FORM_ID / entry ID, откройте свою форму -> отправить -> встраивание
    или смотрите HTML формы (inspect) чтобы получить имена entry.XXXXX.
  - Загрузка файлов в Google Forms требует, чтобы отправитель был авторизован в Google (ограничение Google).
    Если файл не загружается — используйте поле "Ссылка на чек" (receiptLink) как альтернативу:
    загрузите чек в облако (например, Google Drive, Dropbox, file.io и т.п.) и вставьте ссылку.
*/

const GOOGLE_FORM_ACTION = "PASTE_GOOGLE_FORM_ACTION_URL_HERE"; // <-- Замените на ваш URL
// Примерная карта: local field name -> Google Forms entry ID
const GOOGLE_FORM_FIELDS = {
  buyerName: "entry.1234567890",
  buyerPhone: "entry.2345678901",
  buyerAddress: "entry.3456789012",
  payment: "entry.4567890123",
  receiptLink: "entry.5678901234",
  // cart details (вы можете отправлять как один большой текст)
  cartData: "entry.6789012345"
};

async function handleOrderSubmit(e){
  e.preventDefault();
  const cart = getCart();
  if(Object.keys(cart).length === 0){
    alert("Корзина пуста. Добавьте товар перед оформлением.");
    return;
  }

  const name = document.getElementById('buyerName').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  const address = document.getElementById('buyerAddress').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const receiptLink = document.getElementById('receiptLink').value.trim();

  // Соберём данные корзины в читабельный формат
  let cartLines = [];
  let total = 0;
  for(const id of Object.keys(cart)){
    const qty = cart[id];
    const p = PRODUCTS[id] || { name:id, price:0 };
    const subtotal = p.price * qty;
    total += subtotal;
    cartLines.push(`${p.name} — ${qty} шт. — ${formatPrice(subtotal)}`);
  }
  const cartText = `Итого: ${formatPrice(total)}\n` + cartLines.join("\n");

  // если у пользователя вставлен GOOGLE_FORM_ACTION — отправим через POST
  if(GOOGLE_FORM_ACTION && !GOOGLE_FORM_ACTION.includes("PASTE_GOOGLE_FORM")){
    // формируем payload для Google Forms: обычный form submit
    const formData = new FormData();
    // map local fields -> entry ids
    formData.append(GOOGLE_FORM_FIELDS.buyerName, name);
    formData.append(GOOGLE_FORM_FIELDS.buyerPhone, phone);
    formData.append(GOOGLE_FORM_FIELDS.buyerAddress, address);
    formData.append(GOOGLE_FORM_FIELDS.payment, payment);
    formData.append(GOOGLE_FORM_FIELDS.receiptLink, receiptLink || "—");
    formData.append(GOOGLE_FORM_FIELDS.cartData, cartText);

    // При желании можно попытаться приложить файл, но Google Forms для upload требует авторизации отправителя:
    const fileInput = document.getElementById('receiptFile');
    if(fileInput && fileInput.files && fileInput.files.length > 0){
      // NOTE: Google Forms file upload cannot be reliably used client-side for anonymous users.
      // Оставим файл неотправленным в форму Google — вместо этого предложим загрузить к облако и вставить ссылку.
      // Можно также попытаться отправить его на сторонний файл-хост (см. инструкции).
      console.warn("Файл выбран — но автоматическая загрузка в Google Forms с клиента обычно не работает из-за ограничений Google. Используйте поле 'Ссылка на чек' или загрузите файл вручную в облако.");
    }

    // Отправим форму через fetch. Google Forms поддерживает CORS? В большинстве случаев нет — поэтому
    // безопасный способ — создать <form> и отправить ее в скрытом iframe, но это может привести к переходу.
    // Попробуем fetch и, если придёт ошибка CORS, попробуем отправить классическим submit на фоне.
    try {
      // Попытка отправить fetch (чаще всего приведет к CORS ошибке)
      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors', // try no-cors so browser doesn't block JS, response will be opaque
        body: formData
      });
      // Если мы дошли сюда — скорее всего запрос отправлен (opaque). Показываем сообщение.
      showSuccessAndClear();
    } catch(err){
      console.warn("Ошибка отправки через fetch:", err);
      // fallback: create form and submit to new tab (user stays informed)
      try {
        const tempForm = document.createElement('form');
        tempForm.action = GOOGLE_FORM_ACTION;
        tempForm.method = 'POST';
        tempForm.target = "_blank";
        tempForm.style.display = 'none';
        for(const pair of formData.entries()){
          const inp = document.createElement('input');
          inp.type = 'hidden';
          inp.name = pair[0];
          inp.value = pair[1];
          tempForm.appendChild(inp);
        }
        document.body.appendChild(tempForm);
        tempForm.submit();
        tempForm.remove();
        showSuccessAndClear("Форма открыта в новой вкладке. Пожалуйста, проверьте её отправку (Google может попросить войти).");
      } catch(subErr){
        console.error("fallback submit failed", subErr);
        alert("Не удалось автоматически отправить заказ в Google Forms. Проверьте правильность GOOGLE_FORM_ACTION и entry IDs в файле cart.js.");
      }
    }
  } else {
    // GOOGLE_FORM_ACTION не задан — просто показываем данные и очищаем корзину.
    // (это для тестирования локально)
    console.log("Order data (preview):", { name, phone, address, payment, receiptLink, cartText });
    showSuccessAndClear("Форма Google не настроена. Это демонстрация — данные показаны в консоли. Корзина очищена.");
  }
}

function showSuccessAndClear(msg = "Спасибо за заказ!"){
  const m = document.getElementById('orderMessage');
  m.hidden = false;
  m.textContent = msg;
  // очистка корзины
  localStorage.removeItem(STORAGE_KEY);
  // обновить UI
  updateHeaderCount();
  renderCart();
  // optionally scroll to message
  m.scrollIntoView({behavior:'smooth', block:'center'});
}
