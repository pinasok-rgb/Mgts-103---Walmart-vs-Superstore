const calculator = document.querySelector('#calculator');
const addButton = document.querySelector('#addItem');
const resetButton = document.querySelector('#resetBasket');

const defaults = [
  ['Milk', '4.49', '4.47'],
  ['Bread', '3.29', '3.18'],
  ['Eggs', '5.99', '5.74'],
  ['Rice', '6.49', '6.98'],
  ['Pasta', '2.79', '2.58']
];

function money(value) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(value);
}

function addItem(values = ['', '', '', '1']) {
  const row = document.createElement('div');
  row.className = 'calc-row';
  row.innerHTML = `
    <input class="item-name" type="text" aria-label="Item name" placeholder="Item name" value="${values[0]}">
    <input class="superstore-price" type="number" min="0" step="0.01" aria-label="Superstore unit price" placeholder="0.00" value="${values[1]}">
    <input class="walmart-price" type="number" min="0" step="0.01" aria-label="Walmart unit price" placeholder="0.00" value="${values[2]}">
    <input class="quantity" type="number" min="1" step="1" aria-label="Quantity" value="${values[3] || 1}">
  `;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'remove';
  remove.textContent = '×';
  remove.setAttribute('aria-label', 'Remove item');
  remove.addEventListener('click', () => { row.remove(); calculate(); });
  row.appendChild(remove);
  calculator.appendChild(row);

  row.querySelectorAll('input').forEach(input => input.addEventListener('input', calculate));
}

function calculate() {
  let superstore = 0;
  let walmart = 0;
  let hasPrice = false;

  document.querySelectorAll('.calc-row').forEach(row => {
    const s = parseFloat(row.querySelector('.superstore-price').value) || 0;
    const w = parseFloat(row.querySelector('.walmart-price').value) || 0;
    const q = Math.max(1, parseFloat(row.querySelector('.quantity').value) || 1);
    if (s > 0 || w > 0) hasPrice = true;
    superstore += s * q;
    walmart += w * q;
  });

  document.querySelector('#superstoreTotal').textContent = money(superstore);
  document.querySelector('#walmartTotal').textContent = money(walmart);

  const result = document.querySelector('#winnerText');
  if (!hasPrice) {
    result.textContent = 'Enter prices';
  } else if (Math.abs(superstore - walmart) < 0.005) {
    result.textContent = 'Basket is tied';
  } else {
    result.textContent = superstore < walmart
      ? `Superstore saves ${money(walmart - superstore)}`
      : `Walmart saves ${money(superstore - walmart)}`;
  }
}

function resetBasket() {
  document.querySelectorAll('.calc-row').forEach(row => row.remove());
  defaults.forEach(item => addItem([item[0], item[1], item[2], '1']));
  calculate();
}

addButton.addEventListener('click', () => addItem());
resetButton.addEventListener('click', resetBasket);
resetBasket();
