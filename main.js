const STORAGE_KEY = "noutbor_cart_v1";

const PRODUCTS = [
  { id: "p01", name: "Acer Swift 3", price: 4990000 },
  { id: "p02", name: "Dell Inspiron 15", price: 5590000 },
  { id: "p03", name: "HP Pavilion", price: 4290000 },
  { id: "p04", name: "Lenovo IdeaPad", price: 3890000 },
  { id: "p05", name: "ASUS ZenBook", price: 6290000 },
  { id: "p06", name: "MacBook Air M1", price: 9990000 },
  { id: "p07", name: "MSI GF63", price: 7490000 },
  { id: "p08", name: "Huawei MateBook", price: 4890000 },
  { id: "p09", name: "Razer Blade", price: 15990000 },
  { id: "p10", name: "Toshiba Tecra", price: 3190000 },
  { id: "p11", name: "Samsung Galaxy Book", price: 5590000 },
  { id: "p12", name: "Google Pixelbook", price: 6990000 }
];

function formatPrice(num){
  return new Intl.NumberFormat('ru-RU').format(num) + " сум";
}

function getCart(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(e){
    console.error("Не удалось прочитать корзину", e);
    return {};
  }
}

function renderCart(){
  const cart = getCart();
  const container = document.getElementById('cartContainer');
  container.innerHTML = '';

  if(Object.keys(cart).length === 0){
    container.textContent = "Корзина пуста";
    return;
  }

  let totalSum = 0;

  const table = document.createElement('table');
  table.className = 'cart-table';

  // Заголовки
  const thead = document.createElement('thead');
  thead.innerHTML = `<tr>
    <th>Товар</th><th>Количество</th><th>Цена за шт.</th><th>Сумма</th>
  </tr>`;
  table.appendChild(thead);

  const tbody = document.createElement('tbody');

  for(const productId in cart){
    const qty = cart[productId];
    const product = PRODUCTS.find(p => p.id === productId);
    if(!product) continue;

    const sum = product.price * qty;
    totalSum += sum;

    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${product.name}</td>
                    <td>${qty}</td>
                    <td>${formatPrice(product.price)}</td>
                    <td>${formatPrice(sum)}</td>`;
    tbody.appendChild(tr);
  }

  table.appendChild(tbody);

  // Итог
  const tfoot = document.createElement('tfoot');
  tfoot.innerHTML = `<tr>
    <td colspan="3" style="text-align:right; font-weight:bold;">Итого:</td>
    <td style="font-weight:bold;">${formatPrice(totalSum)}</td>
  </tr>`;
  table.appendChild(tfoot);

  container.appendChild(table);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});
