const products_api = '/api/products';

const productsArea = document.getElementById('products-area');
const selectedCount = document.getElementById('selected-count');
const subtotalElem = document.getElementById('subtotal');
const taxElem = document.getElementById('tax');
const shippingElem = document.getElementById('shipping');
const totalElem = document.getElementById('total');
const checkoutBtn = document.getElementById('checkout-btn');

let products = [];
let selectedIds = new Set();
let quantities = {}; // { RecNumber: quantity }

function fmt(n) {
  return '$' + n.toFixed(2);
}

function renderProducts() {
  if (!products.length) {
    productsArea.innerHTML = '<p>Loading products...</p>';
    return;
  }

  const list = document.createElement('div');
  list.className = 'product-list';

  products.forEach(p => {
    if (!quantities[p.RecNumber]) quantities[p.RecNumber] = 1; // default quantity

    const item = document.createElement('div');
    item.className = 'product';
    item.innerHTML = `
      <label>
        <input type="checkbox" data-rec="${p.RecNumber}" ${selectedIds.has(String(p.RecNumber)) ? 'checked' : ''} />
        <strong>${p.Name}</strong> <span class="price">${fmt(p.Cost)}</span>
        <div class="desc">${p.Description}</div>
      </label>
      <div class="quantity">
        <label>Qty: <input type="number" class="qty-input" min="1" value="${quantities[p.RecNumber]}" data-rec="${p.RecNumber}"></label>
      </div>
    `;
    list.appendChild(item);
  });

  productsArea.innerHTML = '';
  productsArea.appendChild(list);

  // checkbox listeners
  document.querySelectorAll('#products-area input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', onSelectionChange);
  });

  // quantity listeners
  document.querySelectorAll('.qty-input').forEach(qi => {
    qi.addEventListener('input', e => {
      const rec = e.target.getAttribute('data-rec');
      const val = parseInt(e.target.value);
      if (val >= 1) quantities[rec] = val;
      updateSummary();
    });
  });
}

function onSelectionChange(e) {
  const rec = e.target.getAttribute('data-rec');
  if (e.target.checked) selectedIds.add(rec);
  else selectedIds.delete(rec);
  updateSummary();
}

function updateSummary() {
  const selected = products.filter(p => selectedIds.has(String(p.RecNumber)));
  let subtotal = 0;

  selected.forEach(p => {
    const qty = quantities[p.RecNumber] || 1;
    subtotal += Number(p.Cost) * qty;
  });

  const tax = subtotal * 0.07;
  const shipping = subtotal * 0.01;
  const total = subtotal + tax + shipping;

  selectedCount.textContent = `Selected items: ${selected.length}`;
  subtotalElem.textContent = `Subtotal: ${fmt(subtotal)}`;
  taxElem.textContent = `Tax (7%): ${fmt(tax)}`;
  shippingElem.textContent = `Shipping/Processing (1%): ${fmt(shipping)}`;
  totalElem.textContent = `Total: ${fmt(total)}`;

  checkoutBtn.disabled = selected.length === 0;
}

async function loadProducts() {
  try {
    const res = await fetch(products_api);
    if (!res.ok) throw new Error('Network error');
    products = await res.json();
    renderProducts();
    updateSummary();
  } catch (err) {
    productsArea.innerHTML = `<p class="error">Failed to load products: ${err.message}</p>`;
    console.error(err);
  }
}

loadProducts();

// Checkout with quantities
checkoutBtn.onclick = async () => {
  const selected = products.filter(p => selectedIds.has(String(p.RecNumber)));
  const payload = selected.map(p => ({
    ID: p.ID,
    Cost: Number(p.Cost),
    Quantity: quantities[p.RecNumber] || 1
  }));

  try {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: payload })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Checkout failed');

    alert(`Order successfully placed!\nOrder ID: ${data.orderId}\nTotal: $${data.total}`);

    // reset selections
    selectedIds.clear();
    renderProducts();
    updateSummary();
  } catch (err) {
    alert(`Error: ${err.message}`);
  }
};
