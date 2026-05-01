// Simulate delivery tracking
if (document.getElementById('delivery-status')) {
  const orders = getStorage('orders', { orders: [] });
  const latest = orders.orders[orders.orders.length-1];
  if (latest) {
    document.getElementById('delivery-status').innerHTML = `
      <p>Order #${latest.id}</p>
      <p>Status: ${latest.status}</p>
      <p>Estimated delivery: ${new Date(Date.now() + 3*24*60*60*1000).toDateString()}</p>
    `;
  } else {
    document.getElementById('delivery-status').innerHTML = '<p>No orders yet.</p>';
  }
}