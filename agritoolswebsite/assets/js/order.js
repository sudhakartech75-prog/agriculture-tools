if (document.getElementById('order-form')) {
  const cart = getStorage('cart', []);
  let total = cart.reduce((s, p) => s + p.price, 0);
  const summaryDiv = document.getElementById('order-summary');
  if (summaryDiv) summaryDiv.innerHTML = `<h3>Total: ₹${total}</h3>`;
  const form = document.getElementById('order-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const order = { id: Date.now(), items: cart, total, date: new Date(), status: 'confirmed' };
    let orders = getStorage('orders', { orders: [] });
    orders.orders.push(order);
    setStorage('orders', orders);
    setStorage('cart', []);
    window.location.href = 'order-success.html';
  });
}