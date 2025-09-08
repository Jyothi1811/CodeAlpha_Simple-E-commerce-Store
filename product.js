const params = new URLSearchParams(window.location.search);
const name = params.get('name');
const price = params.get('price');
const desc = params.get('desc');
const img = params.get('img');

// Validate and render
if (name && price && desc && img) {
  document.getElementById('product-name').textContent = name;
  document.getElementById('product-price').textContent = `₹${price}`;
  document.getElementById('product-desc').textContent = desc;
  document.getElementById('product-img').src = `/images/${img}`;
  document.getElementById('product-img').alt = name;

  document.getElementById('hidden-name').value = name;
  document.getElementById('hidden-price').value = price;

  document.getElementById('add-btn').addEventListener('click', () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price: parseInt(price), quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
  });
} else {
  document.querySelector('.product-detail').innerHTML = `
    <h2>⚠️ Product data missing</h2>
    <p>Please return to <a href="/home">Home</a> and try again.</p>
  `;
}